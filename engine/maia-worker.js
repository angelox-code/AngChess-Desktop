import { Chess } from "./chess.js";

const MODEL_REL_URL = "./maia/maia3-5m.onnx";
const ORT_BUNDLE_REL_URL = "./ort/ort.wasm.bundle.min.mjs";
const ORT_DIR_REL_URL = "./ort/";

const IDB_NAME = "angchess-maia3-v1";
const IDB_STORE = "models";
const MODEL_CACHE_KEY = "maia3-5m-onnx-v1";

const HISTORY_LENGTH = 8;
const CHANNELS_PER_BOARD = 12;
const NUM_SQUARES = 64;
const TOKENS_WIDTH = HISTORY_LENGTH * CHANNELS_PER_BOARD; // 96
const MOVE_VOCAB_SIZE = 4352;

const DEFAULT_ELO = 1500;
const MIN_ELO = 600;
const MAX_ELO = 2600;
const DEFAULT_TEMPERATURE = 0.65;
const DEFAULT_TOP_P = 0.90;
const DEFAULT_TIMEOUT_MS = 10000;
const BACKEND_LABEL = "maia3-5m-ort-wasm";

const FILES = "abcdefgh";
const PROMO_PIECES = ["q", "r", "b", "n"];
const PIECE_CHANNEL = {
  p: 0,
  n: 1,
  b: 2,
  r: 3,
  q: 4,
  k: 5,
};

/**
 * Build Maia 3's fixed 4,352-move action table matching maia3/utils.py:
 * - 0..4095: fromSq * 64 + toSq (sq = rank * 8 + file, a1=0..h8=63)
 * - 4096..4351: White-perspective rank-7 -> rank-8 promotions (q, r, b, n)
 */
function buildMoveVocabulary() {
  const allMoves = new Array(MOVE_VOCAB_SIZE);
  const moveToIndex = new Map();

  let idx = 0;
  for (let fromRank = 0; fromRank < 8; fromRank++) {
    for (let fromFile = 0; fromFile < 8; fromFile++) {
      const fromName = FILES[fromFile] + String(fromRank + 1);
      for (let toRank = 0; toRank < 8; toRank++) {
        for (let toFile = 0; toFile < 8; toFile++) {
          const uci = fromName + FILES[toFile] + String(toRank + 1);
          allMoves[idx] = uci;
          moveToIndex.set(uci, idx);
          idx++;
        }
      }
    }
  }

  for (let fromFile = 0; fromFile < 8; fromFile++) {
    for (let toFile = 0; toFile < 8; toFile++) {
      for (let p = 0; p < PROMO_PIECES.length; p++) {
        const uci = `${FILES[fromFile]}7${FILES[toFile]}8${PROMO_PIECES[p]}`;
        allMoves[idx] = uci;
        moveToIndex.set(uci, idx);
        idx++;
      }
    }
  }

  return { allMoves, moveToIndex };
}

const { moveToIndex: MOVE_TO_INDEX } = buildMoveVocabulary();

/**
 * Normalize FEN to 6 fields so chess.js accepts partial 4-field FENs safely.
 */
function normalizeFen(fen) {
  if (typeof fen !== "string") return "";
  const parts = fen.trim().split(/\s+/);
  if (parts.length < 2) return "";
  if (parts.length === 2) return `${parts[0]} ${parts[1]} - - 0 1`;
  if (parts.length === 3) return `${parts[0]} ${parts[1]} ${parts[2]} - 0 1`;
  if (parts.length === 4) return `${parts[0]} ${parts[1]} ${parts[2]} ${parts[3]} 0 1`;
  if (parts.length === 5) return `${parts[0]} ${parts[1]} ${parts[2]} ${parts[3]} ${parts[4]} 1`;
  return parts.slice(0, 6).join(" ");
}

/**
 * Extract canonical 4-field position key (placement, turn, castling, ep).
 */
function positionKeyFromFen(fen) {
  const parts = normalizeFen(fen).split(" ");
  return parts.slice(0, 4).join(" ");
}

function clampElo(elo) {
  const n = Number(elo);
  if (!Number.isFinite(n)) return DEFAULT_ELO;
  return Math.max(MIN_ELO, Math.min(MAX_ELO, Math.round(n)));
}

/**
 * Mirror a UCI move vertically (rank -> 9 - rank) to convert Black's moves
 * into White-to-move orientation, matching maia3/utils.py mirror_move().
 */
function mirrorUci(uci) {
  const r1 = String(9 - Number(uci[1]));
  const r2 = String(9 - Number(uci[3]));
  return uci[0] + r1 + uci[2] + r2 + uci.slice(4);
}

/**
 * Tokenize one chess position into a [64, 12] float32 array in side-to-move
 * orientation, matching maia3/dataset.py tokenize_board().
 */
function tokenizeBoard(fen) {
  const parts = normalizeFen(fen).split(" ");
  const placement = parts[0] || "";
  const isBlack = parts[1] === "b";
  const tokens = new Float32Array(NUM_SQUARES * CHANNELS_PER_BOARD);

  const ranks = placement.split("/");
  if (ranks.length !== 8) return tokens;

  for (let fenRankIdx = 0; fenRankIdx < 8; fenRankIdx++) {
    // FEN starts at rank 8 (index 7 in a1=0..h8=63 coordinates)
    const boardRank = 7 - fenRankIdx;
    const outRank = isBlack ? 7 - boardRank : boardRank;
    const row = ranks[fenRankIdx];
    let file = 0;

    for (let i = 0; i < row.length && file < 8; i++) {
      const ch = row[i];
      if (ch >= "1" && ch <= "8") {
        file += ch.charCodeAt(0) - 48;
        continue;
      }

      const lower = ch.toLowerCase();
      const baseChannel = PIECE_CHANNEL[lower];
      if (baseChannel !== undefined) {
        const isWhitePiece = ch !== lower;
        const isMoverPiece = isBlack ? !isWhitePiece : isWhitePiece;
        const channel = baseChannel + (isMoverPiece ? 0 : 6);
        const sq = outRank * 8 + file;
        tokens[sq * CHANNELS_PER_BOARD + channel] = 1.0;
      }
      file++;
    }
  }

  return tokens;
}

/**
 * Pack up to 8 historical [64, 12] boards into [64, 96] float32 tensor.
 * Short histories front-pad with the oldest board, matching get_historical_tokens().
 */
function buildHistoricalTokens(tokenQueue) {
  const out = new Float32Array(NUM_SQUARES * TOKENS_WIDTH);
  const count = tokenQueue.length;
  if (count === 0) return out;

  for (let slot = 0; slot < HISTORY_LENGTH; slot++) {
    const srcIdx = Math.max(0, count - HISTORY_LENGTH + slot);
    const src = tokenQueue[srcIdx];
    const slotOffset = slot * CHANNELS_PER_BOARD;

    for (let sq = 0; sq < NUM_SQUARES; sq++) {
      const srcBase = sq * CHANNELS_PER_BOARD;
      const dstBase = sq * TOKENS_WIDTH + slotOffset;
      for (let c = 0; c < CHANNELS_PER_BOARD; c++) {
        out[dstBase + c] = src[srcBase + c];
      }
    }
  }

  return out;
}

/**
 * Track recent consecutive half-moves so Maia 3 receives 8-ply history during games
 * while automatically resetting whenever the user jumps games or seeks.
 */
class HistoryTracker {
  constructor() {
    this.entries = [];
  }

  reset() {
    this.entries = [];
  }

  updateForPosition(fen, chessInstance) {
    const normFen = normalizeFen(fen);
    const curKey = positionKeyFromFen(normFen);
    const n = this.entries.length;

    if (n > 0) {
      const last = this.entries[n - 1];
      if (last.key === curKey) {
        return this.entries.map((e) => e.tokens);
      }

      // Check if curKey is also the previous entry (user stepped back 1 ply)
      if (n >= 2 && this.entries[n - 2].key === curKey) {
        this.entries.pop();
        return this.entries.map((e) => e.tokens);
      }

      // Check 1-ply forward continuity from last recorded board
      if (this._isOnePlyNext(last.fen, curKey, chessInstance)) {
        this.entries.push({ key: curKey, fen: normFen, tokens: tokenizeBoard(normFen) });
        if (this.entries.length > HISTORY_LENGTH) {
          this.entries.shift();
        }
        return this.entries.map((e) => e.tokens);
      }
    }

    // Discontinuity or fresh game: reset to single position (front-padded to 8)
    this.entries = [{ key: curKey, fen: normFen, tokens: tokenizeBoard(normFen) }];
    return [this.entries[0].tokens];
  }

  _isOnePlyNext(prevFen, targetKey, currentChess) {
    try {
      const prevBoard = new Chess(prevFen);
      if (prevBoard.turn() === currentChess.turn()) return false;

      const targetBoardRankParts = targetKey.split(" ");
      const targetPlacement = targetBoardRankParts[0];
      const moves = prevBoard.moves({ verbose: true });

      for (let i = 0; i < moves.length; i++) {
        prevBoard.move(moves[i]);
        const nextFen = prevBoard.fen();
        const nextKey = positionKeyFromFen(nextFen);
        prevBoard.undo();

        if (nextKey === targetKey) return true;
        // Tolerate trivial ep-square differences between UI FEN and chess.js FEN
        if (nextKey.split(" ")[0] === targetPlacement && prevFen.split(" ")[1] !== targetBoardRankParts[1]) {
          const nextParts = nextKey.split(" ");
          if (nextParts[2] === targetBoardRankParts[2]) return true;
        }
      }
    } catch {
      return false;
    }
    return false;
  }
}

/**
 * Convert raw value logits [loss, draw, win] to permille WDL { win, draw, loss } + cp,
 * matching maia3/uci.py wdl_from_value_logits() and cp_from_wdl().
 */
function wdlFromValueLogits(valueLogits) {
  const l0 = Number(valueLogits[0]) || 0;
  const d0 = Number(valueLogits[1]) || 0;
  const w0 = Number(valueLogits[2]) || 0;
  const maxL = Math.max(l0, d0, w0);

  const el = Math.exp(l0 - maxL);
  const ed = Math.exp(d0 - maxL);
  const ew = Math.exp(w0 - maxL);
  const sum = el + ed + ew || 1;

  // Report in UCI WDL order: [win, draw, loss] summing to 1000
  const probs = [ew / sum, ed / sum, el / sum];
  const scaled = probs.map((p) => p * 1000);
  const floors = scaled.map((x) => Math.floor(x));
  let remainder = 1000 - (floors[0] + floors[1] + floors[2]);

  if (remainder > 0) {
    const order = [0, 1, 2].sort((a, b) => (scaled[b] - floors[b]) - (scaled[a] - floors[a]));
    for (let i = 0; i < remainder; i++) {
      floors[order[i % 3]] += 1;
    }
  }

  const [win, draw, loss] = floors;
  return { win, draw, loss, cp: win - loss };
}

/**
 * Rank legal moves by policy logit and sample with Top-P + Temperature softmax,
 * matching maia3/uci.py sample_from_logits() while placing the chosen move first
 * for UI/autoplay consistency.
 */
function selectMovesFromLogits(logitsMove, legalEntries, multipv, temperature, topP, rng = Math.random) {
  if (!legalEntries.length) {
    return { bestMove: null, ordered: [] };
  }

  // Raw policy softmax (for UI ordering & prob display)
  let maxRaw = -Infinity;
  const scored = new Array(legalEntries.length);
  for (let i = 0; i < legalEntries.length; i++) {
    const entry = legalEntries[i];
    const logit = Number(logitsMove[entry.index]);
    const safeLogit = Number.isFinite(logit) ? logit : -1e9;
    if (safeLogit > maxRaw) maxRaw = safeLogit;
    scored[i] = { uci: entry.uci, index: entry.index, logit: safeLogit, prob: 0 };
  }

  scored.sort((a, b) => b.logit - a.logit);

  let rawSum = 0;
  for (let i = 0; i < scored.length; i++) {
    const e = Math.exp(scored[i].logit - maxRaw);
    scored[i].prob = e;
    rawSum += e;
  }
  const invRawSum = 1 / (rawSum || 1);
  for (let i = 0; i < scored.length; i++) {
    scored[i].prob *= invRawSum;
  }

  const temp = Number.isFinite(temperature) ? Math.max(0, temperature) : DEFAULT_TEMPERATURE;
  const clampedTopP = Number.isFinite(topP) ? Math.max(0.05, Math.min(1.0, topP)) : DEFAULT_TOP_P;

  let chosenIdx = 0;
  if (temp > 0 && scored.length > 1) {
    let scaledSum = 0;
    const scaled = new Array(scored.length);
    for (let i = 0; i < scored.length; i++) {
      const w = Math.exp((scored[i].logit - maxRaw) / temp);
      scaled[i] = w;
      scaledSum += w;
    }

    const kept = [];
    let cum = 0;
    let keptWeight = 0;
    for (let i = 0; i < scored.length; i++) {
      const p = scaled[i] / (scaledSum || 1);
      cum += p;
      // Mirror keep = cum <= top_p; keep[0] = true
      if (i === 0 || cum <= clampedTopP) {
        kept.push({ listIndex: i, weight: p });
        keptWeight += p;
      } else {
        break;
      }
    }

    let r = rng() * (keptWeight || 1);
    for (let i = 0; i < kept.length; i++) {
      r -= kept[i].weight;
      if (r <= 0) {
        chosenIdx = kept[i].listIndex;
        break;
      }
    }
  }

  const bestMove = scored[chosenIdx].uci;
  const k = Math.max(1, Math.min(Number(multipv) || 1, scored.length));

  // Put chosen move first at multipv=1, followed by remaining top policy candidates
  const ordered = [scored[chosenIdx]];
  for (let i = 0; i < scored.length && ordered.length < k; i++) {
    if (i !== chosenIdx) ordered.push(scored[i]);
  }

  return { bestMove, ordered };
}

function collectLegalMoveEntries(chessInstance) {
  const isBlack = chessInstance.turn() === "b";
  const moves = chessInstance.moves({ verbose: true });
  const entries = [];

  for (let i = 0; i < moves.length; i++) {
    const m = moves[i];
    const realUci = m.from + m.to + (m.promotion || "");
    const lookupUci = isBlack ? mirrorUci(realUci) : realUci;
    const index = MOVE_TO_INDEX.get(lookupUci);
    if (index !== undefined) {
      entries.push({ uci: realUci, index });
    }
  }
  return entries;
}

// --- Runtime state & IndexedDB cache (Web Worker environment only) ---

let ortModule = null;
let session = null;
let sessionPromise = null;
let loadedElo = DEFAULT_ELO;
let currentRequestId = null;
let stopped = false;
let runChain = Promise.resolve();
let mobileLiteMode = false;
let sessionMobileLite = false;
let inferenceCount = 0;
const SESSION_RECYCLE_INTERVAL = 120;
const historyTracker = new HistoryTracker();

function openWeightsDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      resolve(null);
      return;
    }
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("IndexedDB open failed"));
    } catch {
      resolve(null);
    }
  });
}

async function readModelFromCache() {
  let db = null;
  try {
    db = await openWeightsDb();
    if (!db) return null;
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(MODEL_CACHE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  } finally {
    try { db?.close(); } catch {}
  }
}

async function writeModelToCache(buffer) {
  let db = null;
  try {
    db = await openWeightsDb();
    if (!db) return;
    await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      const req = tx.objectStore(IDB_STORE).put(buffer, MODEL_CACHE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    });
  } catch {
    // Non-fatal cache failure
  } finally {
    try { db?.close(); } catch {}
  }
}

async function loadModelBytes() {
  const cached = await readModelFromCache();
  if (cached instanceof ArrayBuffer && cached.byteLength > 1_000_000) {
    return new Uint8Array(cached);
  }
  if (ArrayBuffer.isView(cached) && cached.byteLength > 1_000_000) {
    return new Uint8Array(cached.buffer, cached.byteOffset, cached.byteLength);
  }

  const modelUrl = new URL(MODEL_REL_URL, self.location.href).href;
  const res = await fetch(modelUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch Maia 3 model (${res.status})`);
  }
  const buffer = await res.arrayBuffer();
  writeModelToCache(buffer);
  return new Uint8Array(buffer);
}

async function ensureOrt() {
  if (ortModule) return ortModule;
  const bundleUrl = new URL(ORT_BUNDLE_REL_URL, self.location.href).href;
  const ortBaseUrl = new URL(ORT_DIR_REL_URL, self.location.href).href;

  const imported = await import(bundleUrl);
  const ort = imported.default || imported;

  // Single-threaded WASM SIMD avoids pthread worker startup & COOP/COEP nesting
  // overhead while still achieving ~40ms/move on Maia3-5M.
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.simd = true;
  ort.env.wasm.proxy = false;
  ort.env.wasm.wasmPaths = {
    mjs: ortBaseUrl + "ort-wasm-simd-threaded.mjs",
    wasm: ortBaseUrl + "ort-wasm-simd-threaded.wasm",
  };

  ortModule = ort;
  return ortModule;
}

async function ensureSession(elo) {
  loadedElo = clampElo(elo);
  if (session && sessionMobileLite === mobileLiteMode) return session;
  if (sessionPromise) {
    const existing = await sessionPromise;
    if (existing && sessionMobileLite === mobileLiteMode) return existing;
  }
  if (session && sessionMobileLite !== mobileLiteMode) {
    const oldSession = session;
    session = null;
    try { await oldSession.release?.(); } catch {}
  }

  self.postMessage({
    type: "STATUS",
    status: "LOADING_MODEL",
    elo: loadedElo,
    backend: BACKEND_LABEL,
  });

  sessionPromise = (async () => {
    try {
      const [ort, modelBytes] = await Promise.all([ensureOrt(), loadModelBytes()]);
      const lite = mobileLiteMode;
      const sessionOptions = {
        executionProviders: ["wasm"],
        graphOptimizationLevel: "all",
        ...(lite ? { enableCpuMemArena: false, enableMemPattern: false } : {}),
      };
      const created = await ort.InferenceSession.create(modelBytes, sessionOptions);
      session = created;
      sessionMobileLite = lite;
      inferenceCount = 0;
      self.postMessage({
        type: "STATUS",
        status: "MODEL_READY",
        elo: loadedElo,
        backend: BACKEND_LABEL,
      });
      return session;
    } catch (err) {
      session = null;
      sessionMobileLite = false;
      throw err;
    } finally {
      sessionPromise = null;
    }
  })();

  return sessionPromise;
}

async function runAnalyze(cmd) {
  const {
    fen,
    elo,
    multipv = 1,
    requestId,
    temperature = DEFAULT_TEMPERATURE,
    topP = DEFAULT_TOP_P,
    timeoutMs = DEFAULT_TIMEOUT_MS,
  } = cmd;
  if (typeof cmd.mobileLite === "boolean") {
    mobileLiteMode = cmd.mobileLite;
  }

  const startMs = Date.now();
  const normFen = normalizeFen(fen);
  if (!normFen) {
    self.postMessage({
      type: "FALLBACK_REQUIRED",
      requestId,
      fen,
      reason: "Invalid FEN",
    });
    return;
  }

  let chess;
  try {
    chess = new Chess(normFen);
  } catch (err) {
    self.postMessage({
      type: "FALLBACK_REQUIRED",
      requestId,
      fen,
      reason: `FEN parse failed: ${err?.message || err}`,
    });
    return;
  }

  if (chess.isGameOver()) {
    if (!stopped && requestId === currentRequestId) {
      self.postMessage({ type: "LINE", requestId, line: "bestmove 0000" });
    }
    return;
  }

  const legalEntries = collectLegalMoveEntries(chess);
  if (!legalEntries.length) {
    if (!stopped && requestId === currentRequestId) {
      self.postMessage({ type: "LINE", requestId, line: "bestmove 0000" });
    }
    return;
  }

  let activeSession;
  let ort;
  try {
    activeSession = await ensureSession(elo);
    ort = await ensureOrt();
  } catch (err) {
    self.postMessage({
      type: "FALLBACK_REQUIRED",
      requestId,
      fen,
      reason: `Maia 3 init failed: ${err?.message || err}`,
    });
    return;
  }

  if (stopped || requestId !== currentRequestId) return;
  if (Date.now() - startMs > timeoutMs) {
    self.postMessage({
      type: "FALLBACK_REQUIRED",
      requestId,
      fen,
      reason: "Maia 3 analyze timeout before inference",
    });
    return;
  }

  const targetElo = clampElo(elo);
  const historyQueue = historyTracker.updateForPosition(normFen, chess);
  const tokensData = buildHistoricalTokens(historyQueue);
  const eloData = new Float32Array([targetElo]);

  let outputs = null;
  let feeds = null;
  let baseWdl = { win: 333, draw: 334, loss: 333, cp: 0 };
  let picked = null;

  let ranSession = false;
  try {
    feeds = {
      tokens: new ort.Tensor("float32", tokensData, [1, NUM_SQUARES, TOKENS_WIDTH]),
      self_elos: new ort.Tensor("float32", eloData, [1]),
      oppo_elos: new ort.Tensor("float32", eloData, [1]),
    };
    outputs = await activeSession.run(feeds);
    ranSession = true;

    if (stopped || requestId !== currentRequestId) return;

    const logitsMove = outputs.logits_move?.data;
    const logitsValue = outputs.logits_value?.data;

    if (!logitsMove || logitsMove.length < MOVE_VOCAB_SIZE) {
      self.postMessage({
        type: "FALLBACK_REQUIRED",
        requestId,
        fen,
        reason: "Invalid Maia 3 output tensor",
      });
      return;
    }

    if (logitsValue) {
      baseWdl = wdlFromValueLogits(logitsValue);
    }

    picked = selectMovesFromLogits(
      logitsMove,
      legalEntries,
      multipv,
      temperature,
      topP
    );
  } catch (err) {
    // Reset broken session cleanly so subsequent calls can reinitialize ORT
    try { await activeSession.release?.(); } catch {}
    session = null;
    sessionMobileLite = false;
    inferenceCount = 0;
    self.postMessage({
      type: "FALLBACK_REQUIRED",
      requestId,
      fen,
      reason: `Maia 3 inference error: ${err?.message || err}`,
    });
    return;
  } finally {
    try {
      if (feeds && typeof feeds === "object") {
        for (const k of Object.keys(feeds)) feeds[k]?.dispose?.();
      }
      if (outputs && typeof outputs === "object") {
        for (const k of Object.keys(outputs)) outputs[k]?.dispose?.();
      }
    } catch {}
    feeds = null;
    outputs = null;
  }

  if (ranSession && session === activeSession) {
    inferenceCount += 1;
    if (inferenceCount >= SESSION_RECYCLE_INTERVAL) {
      inferenceCount = 0;
      const staleSession = session;
      session = null;
      sessionMobileLite = false;
      try { await staleSession?.release?.(); } catch {}
    }
  }

  if (stopped || requestId !== currentRequestId || !picked) return;

  const { bestMove, ordered } = picked;

  const topPolicyProb = ordered.reduce((mx, item) => Math.max(mx, item.prob), 0);

  for (let i = 0; i < ordered.length; i++) {
    const item = ordered[i];
    const penalty = i === 0 ? 0 : Math.round(Math.max(0, (topPolicyProb - item.prob) * 100));
    const cp = baseWdl.cp - penalty;
    self.postMessage({
      type: "LINE",
      requestId,
      line: `info depth 1 multipv ${i + 1} score cp ${cp} wdl ${baseWdl.win} ${baseWdl.draw} ${baseWdl.loss} pv ${item.uci}`,
    });
  }

  self.postMessage({
    type: "LINE",
    requestId,
    line: `bestmove ${bestMove || legalEntries[0].uci}`,
  });
}

// Guard global scope check so pure helpers can also be imported in Node tests
if (typeof self !== "undefined" && typeof self.postMessage === "function") {
  self.onmessage = (event) => {
    const cmd = event.data;
    if (!cmd || typeof cmd !== "object") return;

    if (cmd.type === "INIT") {
      stopped = false;
      if (typeof cmd.mobileLite === "boolean") {
        mobileLiteMode = cmd.mobileLite;
      }
      ensureOrt()
        .then(() => {
          self.postMessage({ type: "READY", backend: BACKEND_LABEL });
          return ensureSession(cmd.elo);
        })
        .catch((err) => {
          self.postMessage({
            type: "ERROR",
            message: err?.message || String(err),
          });
        });
      return;
    }

    if (cmd.type === "SET_MOBILE_LITE") {
      const nextLite = Boolean(cmd.mobileLite);
      if (nextLite !== mobileLiteMode) {
        mobileLiteMode = nextLite;
        if (session || sessionPromise) {
          runChain = runChain
            .then(() => ensureSession(loadedElo))
            .catch(() => {});
        }
      }
      return;
    }

    if (cmd.type === "PRELOAD") {
      stopped = false;
      if (typeof cmd.mobileLite === "boolean") {
        mobileLiteMode = cmd.mobileLite;
      }
      const targetElo = clampElo(cmd.elo);
      if (session && sessionMobileLite === mobileLiteMode) {
        loadedElo = targetElo;
        self.postMessage({
          type: "STATUS",
          status: "MODEL_READY",
          elo: loadedElo,
          backend: BACKEND_LABEL,
        });
      } else {
        runChain = runChain
          .then(() => ensureSession(targetElo))
          .catch((err) => {
            self.postMessage({
              type: "ERROR",
              message: err?.message || String(err),
            });
          });
      }
      return;
    }

    if (cmd.type === "RESET_HISTORY" || cmd.type === "NEW_GAME") {
      stopped = true;
      currentRequestId = null;
      historyTracker.reset();
      return;
    }

    if (cmd.type === "STOP") {
      if (!cmd.requestId || cmd.requestId === currentRequestId) {
        stopped = true;
        currentRequestId = null;
      }
      return;
    }

    if (cmd.type === "ANALYZE") {
      stopped = false;
      currentRequestId = cmd.requestId;
      // Serialize ORT session.run() strictly to prevent concurrent session crashes
      runChain = runChain
        .then(() => {
          if (stopped || cmd.requestId !== currentRequestId) return;
          return runAnalyze(cmd);
        })
        .catch((err) => {
          self.postMessage({
            type: "FALLBACK_REQUIRED",
            requestId: cmd.requestId,
            fen: cmd.fen,
            reason: err?.message || String(err),
          });
        });
    }
  };
}

export {
  buildMoveVocabulary,
  normalizeFen,
  mirrorUci,
  tokenizeBoard,
  buildHistoricalTokens,
  HistoryTracker,
  wdlFromValueLogits,
  selectMovesFromLogits,
  collectLegalMoveEntries,
};
