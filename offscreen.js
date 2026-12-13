(() => {
  const TARGET_OFFSCREEN = "angchess-offscreen";
  const TARGET_PANEL = "angchess-panel";
  const LRU_MAX_ENTRIES = 512;

  const lruCache = new Map();

  function normalizeFenKey(fen) {
    if (typeof fen !== "string") return "";
    const parts = fen.trim().split(/\s+/);
    return parts.length >= 4 ? parts.slice(0, 4).join(" ") : fen.trim();
  }

  function lruGet(key) {
    if (!lruCache.has(key)) return null;
    const val = lruCache.get(key);
    lruCache.delete(key);
    lruCache.set(key, val);
    return val;
  }

  function lruSet(key, val) {
    if (lruCache.has(key)) {
      lruCache.delete(key);
    } else if (lruCache.size >= LRU_MAX_ENTRIES) {
      const oldest = lruCache.keys().next().value;
      lruCache.delete(oldest);
    }
    lruCache.set(key, val);
  }

  function sendToPanel(session, payload) {
    if (!session) return;
    chrome.runtime.sendMessage({
      target: TARGET_PANEL,
      session,
      payload
    }).catch(() => {});
  }

  // --- Maia 3 Worker (maia3-5m.onnx via onnxruntime-web WASM) ---
  let maiaWorker = null;
  let maiaReady = false;
  let maiaLoadedElo = 0;
  let maiaSession = "";
  let maiaLastPanelSession = "";
  let maiaRequestId = 0;
  let maiaAbort = null;
  let maiaPendingLines = [];
  let maiaActiveCacheKey = "";
  let maiaActiveFen = "";
  let maiaFallbackActive = false;
  let maiaMobileLite = false;
  const maiaInitWaiters = new Set();

  function resetMaiaWorker() {
    if (maiaAbort) {
      try { maiaAbort.abort(); } catch {}
      maiaAbort = null;
    }
    if (maiaWorker) {
      try { maiaWorker.terminate(); } catch {}
    }
    maiaWorker = null;
    maiaReady = false;
    maiaLoadedElo = 0;
    maiaRequestId++;
    maiaActiveCacheKey = "";
    maiaActiveFen = "";
    maiaPendingLines = [];
    maiaFallbackActive = false;
  }

  function ensureMaiaWorker(session, forceRestart = false) {
    if (!crossOriginIsolated || typeof SharedArrayBuffer === "undefined") {
      sendToPanel(session, {
        type: "ERROR",
        message: "El contexto de Maia no está aislado; Chromium requiere soporte SharedArrayBuffer para extensiones"
      });
      return false;
    }
    if (forceRestart && maiaWorker) {
      resetMaiaWorker();
    }
    if (maiaWorker) return true;

    maiaWorker = new Worker(chrome.runtime.getURL("engine/maia-worker.js"), { type: "module" });
    maiaWorker.addEventListener("message", (event) => {
      const data = event.data;
      if (!data || typeof data !== "object") return;

      if (data.type === "READY") {
        maiaReady = true;
        for (const s of maiaInitWaiters) sendToPanel(s, data);
        maiaInitWaiters.clear();
        return;
      }

      if (data.type === "STATUS") {
        if (data.status === "MODEL_READY" && Number(data.elo)) {
          maiaLoadedElo = Number(data.elo);
        }
        const targetSession = maiaSession || maiaLastPanelSession;
        if (targetSession) sendToPanel(targetSession, data);
        return;
      }

      if (data.type === "ERROR") {
        const msg = String(data.message || "Error en Maia");
        // If WASM aborted/OOMed, reset worker so next request recovers cleanly
        if (/abort|oom|memory|unreachable|worker/i.test(msg)) {
          resetMaiaWorker();
        }
        if (maiaSession && maiaActiveFen && ensureStockfishWorker(maiaSession)) {
          // Seamless fallback to Stockfish on active turn instead of stalling
          const s = maiaSession;
          const reqId = maiaRequestId;
          const fen = maiaActiveFen;
          maiaActiveCacheKey = "";
          maiaPendingLines = [];
          maiaFallbackActive = true;
          runMaiaFallbackOnSf(s, reqId, fen);
          sendToPanel(s, { type: "ERROR", message: msg });
          return;
        }
        if (maiaSession) sendToPanel(maiaSession, { type: "ERROR", message: msg });
        for (const s of maiaInitWaiters) sendToPanel(s, { type: "ERROR", message: msg });
        maiaInitWaiters.clear();
        if (!maiaSession && maiaLastPanelSession) {
          sendToPanel(maiaLastPanelSession, { type: "ERROR", message: msg });
        }
        maiaSession = "";
        maiaActiveFen = "";
        maiaActiveCacheKey = "";
        maiaPendingLines = [];
        return;
      }

      if (data.requestId !== undefined && data.requestId !== maiaRequestId) {
        return;
      }

      if (data.type === "FALLBACK_REQUIRED") {
        if (maiaSession && typeof data.fen === "string") {
          maiaFallbackActive = true;
          maiaActiveCacheKey = "";
          maiaPendingLines = [];
          runMaiaFallbackOnSf(maiaSession, maiaRequestId, data.fen);
        }
        return;
      }

      if (data.type === "LINE" && typeof data.line === "string") {
        if (maiaActiveCacheKey && !maiaFallbackActive) {
          maiaPendingLines.push(data.line);
        }
        if (maiaSession) {
          sendToPanel(maiaSession, data);
        }
        if (data.line.startsWith("bestmove ")) {
          if (maiaActiveCacheKey && !maiaFallbackActive && !data.line.includes("(none)")) {
            lruSet(maiaActiveCacheKey, {
              lines: maiaPendingLines.slice(),
              bestMove: data.line,
              ts: Date.now()
            });
          }
          maiaActiveCacheKey = "";
          maiaActiveFen = "";
          maiaPendingLines = [];
          maiaFallbackActive = false;
          maiaSession = "";
        }
        return;
      }

      if (maiaSession) {
        sendToPanel(maiaSession, data);
      }
    });

    maiaWorker.addEventListener("error", (err) => {
      resetMaiaWorker();
      const msg = err?.message || "No se pudo iniciar Maia Worker";
      if (maiaSession && maiaActiveFen && ensureStockfishWorker(maiaSession)) {
        const s = maiaSession;
        const reqId = maiaRequestId;
        const fen = maiaActiveFen;
        maiaFallbackActive = true;
        maiaActiveCacheKey = "";
        maiaPendingLines = [];
        runMaiaFallbackOnSf(s, reqId, fen);
        sendToPanel(s, { type: "ERROR", message: msg });
        return;
      }
      const payload = { type: "ERROR", message: msg };
      if (maiaSession) sendToPanel(maiaSession, payload);
      for (const s of maiaInitWaiters) sendToPanel(s, payload);
      maiaInitWaiters.clear();
      maiaSession = "";
      maiaActiveFen = "";
      maiaActiveCacheKey = "";
      maiaPendingLines = [];
      maiaFallbackActive = false;
    });

    return true;
  }

  // --- Stockfish Worker (stockfish-19-lite-single.wasm) ---
  let sfWorker = null;
  let sfReady = false;
  let sfSession = "";
  let sfRequestId = 0;
  let sfActiveCacheKey = "";
  let sfPendingLines = [];
  let sfMode = "idle"; // "idle" | "analyze" | "premove" | "maia_fallback" | "threat" | "mate_check"
  let sfSearching = false;
  let sfFenceCount = 0;
  let sfPendingTask = null;
  let sfPremoveQueue = null;
  let sfThreatMeta = null;
  let sfMateCheckMeta = null;
  let sfMaiaFallbackMeta = null;
  let sfHashMb = 64;
  let sfAppliedHashMb = null;
  let sfThreads = Math.max(1, Math.min(4, Math.floor((globalThis.navigator?.hardwareConcurrency || 4) / 2) || 2));
  let sfMaxThreads = 1;
  const sfInitWaiters = new Set();

  function resetSfWorker() {
    if (sfWorker) {
      try { sfWorker.terminate(); } catch {}
    }
    sfWorker = null;
    sfReady = false;
    sfSearching = false;
    sfFenceCount = 0;
    sfPendingTask = null;
    sfPremoveQueue = null;
    sfThreatMeta = null;
    sfMateCheckMeta = null;
    sfMaiaFallbackMeta = null;
    sfAppliedHashMb = null;
    sfMaxThreads = 1;
    sfRequestId++;
    sfActiveCacheKey = "";
    sfPendingLines = [];
    sfMode = "idle";
  }

  function scheduleSfTask(session, taskFn) {
    if (!ensureStockfishWorker(session)) return;
    if (sfReady && !sfSearching && sfFenceCount === 0) {
      taskFn();
      return;
    }
    sfPendingTask = taskFn;
    if (sfReady) {
      if (sfSearching) {
        try { sfWorker.postMessage("stop"); } catch {}
      }
      sfFenceCount++;
      try { sfWorker.postMessage("isready"); } catch {}
    }
  }

  function runMaiaFallbackOnSf(session, reqId, fen) {
    scheduleSfTask(session, () => {
      sfMode = "maia_fallback";
      sfSession = session;
      sfSearching = true;
      sfMaiaFallbackMeta = { session, reqId };
      sfWorker.postMessage("setoption name UCI_LimitStrength value false");
      sfWorker.postMessage("setoption name MultiPV value 4");
      sfWorker.postMessage(`position fen ${fen}`);
      sfWorker.postMessage("go depth 7 movetime 100");
    });
  }

  function stepPremoveCheck() {
    if (!sfPremoveQueue || sfMode !== "premove") return;
    const q = sfPremoveQueue;

    while (q.idx < q.fens.length) {
      const fen = q.fens[q.idx];
      const fenKey = normalizeFenKey(fen);
      const cacheKey = fenKey ? `sfpm|${fenKey}|d${q.depth}` : "";
      const hit = cacheKey ? lruGet(cacheKey) : null;
      if (hit) {
        const bm = hit.bestMove;
        if (!bm || bm === "(none)") {
          sfPremoveQueue = null;
          sfMode = "idle";
          sendToPanel(q.session, { type: "SF_PREMOVE_RESULT", requestId: q.requestId, move: "" });
          return;
        }
        if (!q.commonMove) {
          q.commonMove = bm;
        } else if (q.commonMove !== bm) {
          sfPremoveQueue = null;
          sfMode = "idle";
          sendToPanel(q.session, { type: "SF_PREMOVE_RESULT", requestId: q.requestId, move: "" });
          return;
        }
        q.idx++;
        continue;
      }

      q.currentCacheKey = cacheKey;
      sfSearching = true;
      sfWorker.postMessage("setoption name UCI_LimitStrength value false");
      sfWorker.postMessage("setoption name MultiPV value 1");
      sfWorker.postMessage(`position fen ${fen}`);
      sfWorker.postMessage(`go depth ${q.depth} movetime ${q.movetime}`);
      return;
    }

    const finalMove = q.commonMove || "";
    sfPremoveQueue = null;
    sfMode = "idle";
    sendToPanel(q.session, { type: "SF_PREMOVE_RESULT", requestId: q.requestId, move: finalMove });
  }

  function ensureStockfishWorker(session, forceRestart = false) {
    if (forceRestart && sfWorker) {
      resetSfWorker();
    }
    if (sfWorker) return true;
    try {
      sfWorker = new Worker(chrome.runtime.getURL("engine/stockfish-19-lite-single.js"));
      sfWorker.addEventListener("message", (event) => {
        const raw = String(event.data ?? "");
        const lines = raw.split(/\r?\n/).filter(Boolean);
        for (const line of lines) {
          if (line.startsWith("option name Threads ")) {
            const maxM = line.match(/\bmax\s+(\d+)\b/);
            sfMaxThreads = maxM ? Math.max(1, Number(maxM[1]) || 1) : 1;
            continue;
          }
          if (line === "uciok") {
            const targetHash = Number.isFinite(sfHashMb) && sfHashMb > 0 ? sfHashMb : 64;
            sfWorker.postMessage(`setoption name Hash value ${targetHash}`);
            sfAppliedHashMb = targetHash;
            if (sfMaxThreads > 1) {
              const threads = Math.max(1, Math.min(sfMaxThreads, Number(sfThreads) || 2));
              sfWorker.postMessage(`setoption name Threads value ${threads}`);
            }
            sfWorker.postMessage("isready");
            continue;
          }
          if (line === "readyok") {
            if (!sfReady) {
              sfReady = true;
              for (const s of sfInitWaiters) {
                sendToPanel(s, { type: "SF_LINE", line: "readyok" });
              }
              sfInitWaiters.clear();
              if (sfPendingTask && !sfSearching && sfFenceCount === 0) {
                const task = sfPendingTask;
                sfPendingTask = null;
                task();
              }
              continue;
            }
            if (sfFenceCount > 0) {
              sfFenceCount--;
              if (sfFenceCount === 0) {
                sfSearching = false;
                if (sfPendingTask) {
                  const task = sfPendingTask;
                  sfPendingTask = null;
                  task();
                }
              }
            }
            continue;
          }

          // Ignore any residual output while waiting for an isready fence
          if (sfFenceCount > 0) {
            continue;
          }

          if (sfMode === "maia_fallback" && sfMaiaFallbackMeta) {
            const meta = sfMaiaFallbackMeta;
            if (meta.reqId !== maiaRequestId) {
              if (line.startsWith("bestmove ")) {
                sfSearching = false;
                sfMode = "idle";
                sfMaiaFallbackMeta = null;
              }
              continue;
            }
            if (line.startsWith("info ") || line.startsWith("bestmove ")) {
              sendToPanel(meta.session, { type: "LINE", requestId: meta.reqId, line });
            }
            if (line.startsWith("bestmove ")) {
              sfSearching = false;
              sfMode = "idle";
              sfMaiaFallbackMeta = null;
              maiaSession = "";
              maiaActiveFen = "";
              maiaFallbackActive = false;
            }
            continue;
          }

          if (sfMode === "mate_check" && sfMateCheckMeta) {
            const mateMatch = line.match(/\bscore\s+mate\s+(-?\d+)\b/);
            if (mateMatch) {
              const mVal = Number(mateMatch[1]);
              if (Number.isFinite(mVal)) {
                sfMateCheckMeta.mateIn = mVal;
              }
            }
            if (line.startsWith("bestmove ")) {
              sfSearching = false;
              const mm = sfMateCheckMeta;
              sfMateCheckMeta = null;
              sfMode = "idle";
              const bm = line.match(/^bestmove\s+(\S+)/)?.[1] ?? "";
              const cleanMate = mm.mateIn >= 1 && mm.mateIn <= 6 ? mm.mateIn : 0;
              sendToPanel(mm.session, {
                type: "SF_MATE_RESULT",
                requestId: mm.requestId,
                fen: mm.fen,
                move: cleanMate > 0 && bm && bm !== "(none)" ? bm : "",
                mateIn: cleanMate,
              });
            }
            continue;
          }

          if (sfMode === "threat" && sfThreatMeta) {
            if (line.startsWith("bestmove ")) {
              sfSearching = false;
              const tm = sfThreatMeta;
              sfThreatMeta = null;
              sfMode = "idle";
              const bm = line.match(/^bestmove\s+(\S+)/)?.[1] ?? "";
              sendToPanel(tm.session, {
                type: "SF_THREAT_RESULT",
                requestId: tm.requestId,
                move: bm && bm !== "(none)" ? bm : "",
              });
            }
            continue;
          }

          if (sfMode === "premove" && sfPremoveQueue) {
            if (line.startsWith("bestmove ")) {
              sfSearching = false;
              const q = sfPremoveQueue;
              const bm = line.match(/^bestmove\s+(\S+)/)?.[1] ?? "";
              if (q.currentCacheKey && bm && bm !== "(none)") {
                lruSet(q.currentCacheKey, { lines: [line], bestMove: bm, ts: Date.now() });
              }
              if (!bm || bm === "(none)") {
                sfPremoveQueue = null;
                sfMode = "idle";
                sendToPanel(q.session, { type: "SF_PREMOVE_RESULT", requestId: q.requestId, move: "" });
                continue;
              }
              if (!q.commonMove) {
                q.commonMove = bm;
              } else if (q.commonMove !== bm) {
                sfPremoveQueue = null;
                sfMode = "idle";
                sendToPanel(q.session, { type: "SF_PREMOVE_RESULT", requestId: q.requestId, move: "" });
                continue;
              }
              q.idx++;
              stepPremoveCheck();
            }
            continue;
          }

          if (!sfSession || sfMode !== "analyze") continue;

          if (sfActiveCacheKey && (line.startsWith("info ") || line.startsWith("bestmove "))) {
            sfPendingLines.push(line);
          }

          sendToPanel(sfSession, {
            type: "SF_LINE",
            requestId: sfRequestId,
            line
          });

          if (line.startsWith("bestmove ")) {
            sfSearching = false;
            sfMode = "idle";
            if (sfActiveCacheKey && !line.includes("(none)")) {
              lruSet(sfActiveCacheKey, {
                lines: sfPendingLines.slice(),
                bestMove: line,
                ts: Date.now()
              });
            }
            sfActiveCacheKey = "";
            sfPendingLines = [];
          }
        }
      });

      sfWorker.addEventListener("error", (err) => {
        const msg = err?.message || "Stockfish Worker error";
        resetSfWorker();
        const payload = { type: "SF_ERROR", message: msg };
        if (sfSession) sendToPanel(sfSession, payload);
        for (const s of sfInitWaiters) sendToPanel(s, payload);
        sfInitWaiters.clear();
        sfSession = "";
        sfActiveCacheKey = "";
        sfPendingLines = [];
      });

      sfWorker.postMessage("uci");
      return true;
    } catch (err) {
      resetSfWorker();
      sendToPanel(session, {
        type: "SF_ERROR",
        message: err instanceof Error ? err.message : String(err)
      });
      return false;
    }
  }

  chrome.runtime.onMessage.addListener((msg) => {
    if (!msg || msg.target !== TARGET_OFFSCREEN) return;
    const session = typeof msg.session === "string" ? msg.session : "";
    const cmd = msg.command;
    if (!cmd || typeof cmd !== "object") return;

    // --- Stockfish commands (isolated in offscreen worker) ---
    if (cmd.engine === "stockfish") {
      if (cmd.type === "SF_INIT") {
        const reqHash = Number(cmd.hashMb);
        if (Number.isFinite(reqHash) && reqHash > 0) {
          sfHashMb = Math.round(reqHash);
        }
        const reqThreads = Number(cmd.threads);
        if (Number.isFinite(reqThreads) && reqThreads > 0) {
          sfThreads = Math.max(1, Math.min(8, Math.round(reqThreads)));
        }
      }
      if (!ensureStockfishWorker(session, cmd.type === "SF_INIT" && cmd.restart === true)) return;

      if (cmd.type === "SF_INIT") {
        sfSession = session;
        if (sfReady) {
          if (Number.isFinite(sfHashMb) && sfHashMb > 0 && sfAppliedHashMb !== sfHashMb) {
            const targetHash = sfHashMb;
            scheduleSfTask(session, () => {
              if (sfAppliedHashMb !== targetHash) {
                sfWorker.postMessage(`setoption name Hash value ${targetHash}`);
                sfAppliedHashMb = targetHash;
              }
              sendToPanel(session, { type: "SF_LINE", line: "readyok" });
            });
          } else {
            sendToPanel(session, { type: "SF_LINE", line: "readyok" });
          }
        } else {
          sfInitWaiters.add(session);
        }
        return;
      }

      if (cmd.type === "SF_STOP") {
        sfRequestId++;
        sfActiveCacheKey = "";
        sfPendingLines = [];
        sfPremoveQueue = null;
        sfThreatMeta = null;
        sfMateCheckMeta = null;
        sfPendingTask = null;
        sfMode = "idle";
        if (sfReady && sfSearching) {
          sfFenceCount++;
          try { sfWorker.postMessage("stop"); } catch {}
          try { sfWorker.postMessage("isready"); } catch {}
        }
        return;
      }

      if (cmd.type === "SF_MATE_CHECK") {
        if (!cmd.fen || sfMode === "analyze" || sfMode === "maia_fallback") return;
        const reqId = cmd.requestId ?? (++sfRequestId);
        scheduleSfTask(session, () => {
          sfMateCheckMeta = { session, requestId: reqId, fen: cmd.fen, mateIn: 0 };
          sfMode = "mate_check";
          sfSession = session;
          sfSearching = true;
          sfWorker.postMessage("setoption name UCI_LimitStrength value false");
          sfWorker.postMessage("setoption name MultiPV value 1");
          sfWorker.postMessage(`position fen ${cmd.fen}`);
          sfWorker.postMessage(`go depth ${Math.max(8, Math.min(14, Number(cmd.depth) || 12))} movetime ${Math.max(30, Math.min(120, Number(cmd.movetime) || 55))}`);
        });
        return;
      }

      if (cmd.type === "SF_THREAT_SCAN") {
        if (!cmd.fen || sfMode === "analyze") return;
        const reqId = cmd.requestId ?? (++sfRequestId);
        scheduleSfTask(session, () => {
          sfThreatMeta = { session, requestId: reqId };
          sfMode = "threat";
          sfSession = session;
          sfSearching = true;
          sfWorker.postMessage("setoption name UCI_LimitStrength value false");
          sfWorker.postMessage("setoption name MultiPV value 1");
          sfWorker.postMessage(`position fen ${cmd.fen}`);
          sfWorker.postMessage(`go depth ${Math.max(6, Math.min(12, Number(cmd.depth) || 8))} movetime ${Math.max(40, Math.min(180, Number(cmd.movetime) || 95))}`);
        });
        return;
      }

      if (cmd.type === "SF_PREMOVE_CHECK") {
        if (sfMode === "analyze" || sfMode === "maia_fallback") return;
        const fens = Array.isArray(cmd.fens) ? cmd.fens : [];
        const maxReplies = Math.max(1, Math.min(6, Number(cmd.maxReplies) || 6));
        if (fens.length === 0 || fens.length > maxReplies) {
          sendToPanel(session, { type: "SF_PREMOVE_RESULT", requestId: cmd.requestId, move: "" });
          return;
        }
        const q = {
          session,
          requestId: cmd.requestId,
          fens,
          idx: 0,
          depth: Math.max(6, Math.min(14, Number(cmd.depth) || 10)),
          movetime: Math.max(25, Math.min(150, Number(cmd.movetime) || 65)),
          commonMove: "",
          currentCacheKey: ""
        };
        scheduleSfTask(session, () => {
          sfPremoveQueue = q;
          sfMode = "premove";
          sfSession = session;
          stepPremoveCheck();
        });
        return;
      }

      if (cmd.type === "SF_ANALYZE") {
        sfPremoveQueue = null;
        sfThreatMeta = null;
        sfMateCheckMeta = null;
        sfMaiaFallbackMeta = null;
        sfRequestId++;
        const reqId = cmd.requestId ?? sfRequestId;
        sfRequestId = reqId;
        sfSession = session;
        sfPendingLines = [];

        const fenKey = normalizeFenKey(cmd.fen);
        const cacheKey = fenKey
          ? `sf|${fenKey}|d${cmd.depth || 10}|mpv${cmd.multipv || 1}|lim${cmd.limitStrength ? cmd.elo : "max"}|sm${cmd.searchMoves ? cmd.searchMoves.join(",") : ""}|mt${cmd.movetime || 0}`
          : "";

        if (cacheKey) {
          const hit = lruGet(cacheKey);
          if (hit) {
            sfPendingTask = null;
            sfMode = "idle";
            sfActiveCacheKey = "";
            if (sfReady && sfSearching) {
              sfFenceCount++;
              try { sfWorker.postMessage("stop"); } catch {}
              try { sfWorker.postMessage("isready"); } catch {}
            }
            for (const line of hit.lines) {
              sendToPanel(session, { type: "SF_LINE", requestId: reqId, line, cached: true });
            }
            return;
          }
        }

        scheduleSfTask(session, () => {
          sfMode = "analyze";
          sfSession = session;
          sfSearching = true;
          sfActiveCacheKey = cacheKey;
          sfPendingLines = [];

          sfWorker.postMessage(`setoption name UCI_LimitStrength value ${cmd.limitStrength ? "true" : "false"}`);
          if (cmd.limitStrength && cmd.elo) {
            sfWorker.postMessage(`setoption name UCI_Elo value ${cmd.elo}`);
          }
          if (cmd.multipv) {
            sfWorker.postMessage(`setoption name MultiPV value ${cmd.multipv}`);
          }
          sfWorker.postMessage(`position fen ${cmd.fen}`);
          let goCmd = `go depth ${cmd.depth || 10}`;
          if (cmd.movetime) goCmd += ` movetime ${cmd.movetime}`;
          if (Array.isArray(cmd.searchMoves) && cmd.searchMoves.length > 0) {
            goCmd += ` searchmoves ${cmd.searchMoves.join(" ")}`;
          }
          sfWorker.postMessage(goCmd);
        });
        return;
      }

      if (cmd.type === "SF_CMD" && typeof cmd.uci === "string") {
        sfSession = session;
        const hashMatch = /^\s*setoption\s+name\s+Hash\s+value\s+(\d+)\s*$/i.exec(cmd.uci);
        if (hashMatch) {
          const nextHash = Math.round(Number(hashMatch[1]));
          if (nextHash > 0) sfHashMb = nextHash;
          scheduleSfTask(session, () => {
            if (nextHash > 0 && sfAppliedHashMb !== nextHash) {
              sfWorker.postMessage(cmd.uci);
              sfAppliedHashMb = nextHash;
            }
          });
          return;
        }
        sfWorker.postMessage(cmd.uci);
      }
      return;
    }

    // --- New game / rematch memory & queue reset ---
    if (cmd.type === "NEW_GAME") {
      lruCache.clear();
      sfPremoveQueue = null;
      sfThreatMeta = null;
      sfMateCheckMeta = null;
      sfMaiaFallbackMeta = null;
      sfPendingTask = null;
      sfActiveCacheKey = "";
      sfPendingLines = [];
      sfMode = "idle";
      sfRequestId++;
      if (sfReady && sfSearching) {
        sfFenceCount++;
        try { sfWorker?.postMessage("stop"); } catch {}
        try { sfWorker?.postMessage("isready"); } catch {}
      }
      if (maiaAbort) {
        try { maiaAbort.abort(); } catch {}
        maiaAbort = null;
      }
      maiaRequestId++;
      maiaActiveCacheKey = "";
      maiaActiveFen = "";
      maiaPendingLines = [];
      maiaFallbackActive = false;
      maiaSession = "";
      if (maiaWorker) {
        maiaWorker.postMessage({ type: "RESET_HISTORY" });
      }
      return;
    }

    // --- Maia commands ---
    if (session) maiaLastPanelSession = session;
    if (typeof cmd.mobileLite === "boolean") {
      maiaMobileLite = cmd.mobileLite;
    }
    if (cmd.type === "SET_MOBILE_LITE") {
      if (maiaWorker) {
        maiaWorker.postMessage({ type: "SET_MOBILE_LITE", mobileLite: maiaMobileLite });
      }
      return;
    }
    if (!ensureMaiaWorker(session, cmd.restart === true)) return;

    if (cmd.type === "INIT") {
      const reqElo = Number(cmd.elo);
      if (maiaReady) {
        sendToPanel(session, { type: "READY" });
        if (reqElo && maiaLoadedElo === reqElo && typeof cmd.mobileLite !== "boolean") {
          sendToPanel(session, { type: "STATUS", status: "MODEL_READY", elo: reqElo });
        } else if (reqElo) {
          maiaWorker.postMessage({ type: "PRELOAD", elo: reqElo, mobileLite: maiaMobileLite });
        } else if (typeof cmd.mobileLite === "boolean") {
          maiaWorker.postMessage({ type: "SET_MOBILE_LITE", mobileLite: maiaMobileLite });
        }
      } else {
        maiaInitWaiters.add(session);
        maiaWorker.postMessage({ type: "INIT", elo: reqElo || undefined, mobileLite: maiaMobileLite });
      }
      return;
    }

    if (cmd.type === "PRELOAD") {
      const reqElo = Number(cmd.elo);
      if (reqElo) {
        if (maiaReady && maiaLoadedElo === reqElo && typeof cmd.mobileLite !== "boolean") {
          sendToPanel(session, { type: "STATUS", status: "MODEL_READY", elo: reqElo });
        } else {
          maiaWorker.postMessage({ type: "PRELOAD", elo: reqElo, mobileLite: maiaMobileLite });
        }
      }
      return;
    }

    if (cmd.type === "STOP") {
      if (maiaSession === session || !maiaSession) {
        if (maiaAbort) {
          maiaAbort.abort();
          maiaAbort = null;
        }
        maiaRequestId++;
        maiaActiveCacheKey = "";
        maiaActiveFen = "";
        maiaPendingLines = [];
        maiaFallbackActive = false;
        maiaSession = "";
        maiaWorker.postMessage({ type: "STOP" });
      }
      return;
    }

    if (cmd.type === "ANALYZE") {
      if (maiaAbort) {
        maiaAbort.abort();
      }
      maiaAbort = new AbortController();
      const reqId = ++maiaRequestId;
      maiaSession = session;
      maiaActiveFen = typeof cmd.fen === "string" ? cmd.fen : "";
      maiaPendingLines = [];
      maiaFallbackActive = false;

      const fenKey = normalizeFenKey(cmd.fen);
      const cacheKey = fenKey
        ? `maia|${fenKey}|e${cmd.elo}|mpv${cmd.multipv || 1}`
        : "";

      if (cacheKey) {
        const hit = lruGet(cacheKey);
        if (hit) {
          maiaActiveCacheKey = "";
          maiaActiveFen = "";
          for (const line of hit.lines) {
            sendToPanel(session, { type: "LINE", requestId: reqId, line, cached: true });
          }
          maiaSession = "";
          return;
        }
      }

      maiaActiveCacheKey = cacheKey;
      maiaWorker.postMessage({
        ...cmd,
        mobileLite: maiaMobileLite,
        requestId: reqId
      });
    }
  });
})();
