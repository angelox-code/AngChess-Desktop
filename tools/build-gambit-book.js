#!/usr/bin/env node
/**
 * AngChess-Desktop — Encyclopedic Gambit & Trap Book Generator
 * Builds and validates 400+ complete theoretical gambit/trap lines (10-14 moves deep)
 * using engine/chess.js and emits pre-compiled engine/gambit-book.js (< 2 ms lookup).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Chess } from "../engine/chess.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUTPUT_FILE = path.join(ROOT, "engine", "gambit-book.js");

/**
 * Helper: expand stem + tail variations into flat line descriptors.
 * Each spec: { id, side, es, en, winBias, stem, tails: [ string | { seq, es?, en?, winBias?, trap?: { plyOffset, es, en } } ] }
 */
function expandFamily(specs) {
  const lines = [];
  for (const spec of specs) {
    const stemTokens = spec.stem ? spec.stem.trim().split(/\s+/).filter(Boolean) : [];
    spec.tails.forEach((tail, idx) => {
      const isObj = typeof tail === "object" && tail !== null;
      const tailSeq = (isObj ? tail.seq : tail).trim().split(/\s+/).filter(Boolean);
      const fullMoves = [...stemTokens, ...tailSeq];
      const traps = {};
      if (isObj && tail.traps) {
        for (const [offsetStr, tObj] of Object.entries(tail.traps)) {
          const absPly = stemTokens.length + Number(offsetStr);
          traps[absPly] = tObj;
        }
      }
      if (spec.traps) {
        for (const [plyStr, tObj] of Object.entries(spec.traps)) {
          traps[Number(plyStr)] = tObj;
        }
      }
      lines.push({
        id: `${spec.id}-${idx + 1}`,
        side: spec.side,
        es: (isObj && tail.es) || spec.es,
        en: (isObj && tail.en) || spec.en,
        winBias: (isObj && tail.winBias) || spec.winBias || 0.62,
        moves: fullMoves,
        traps,
      });
    });
  }
  return lines;
}

// =============================================================================
// 1. 1.e4 e5 — OPEN GAMES GAMBITS & TRAPS (White & Black)
// =============================================================================
const OPEN_E4_E5 = expandFamily([
  // --- KING'S GAMBIT ACCEPTED ---
  {
    id: "kga-classical", side: "w", es: "Gambito de Rey Aceptado", en: "King's Gambit Accepted", winBias: 0.64,
    stem: "e4 e5 f4 exf4 Nf3 g5",
    tails: [
      "Bc4 Bg7 d4 d6 c3 h6 O-O Nc6 g3 g4 Nh4 f3 Qb3 Qe7 Na3 Nf6",
      "Bc4 Bg7 O-O d6 d4 h6 c3 Nc6 Qb3 Qe7 Na3 Nf6 Bd2 O-O Rae1",
      "Bc4 Bg7 h4 h6 d4 d6 Nc3 Nc6 hxg5 hxg5 Rxh8 Bxh8 Kf2 Bg7",
      "Bc4 g4 O-O gxf3 Qxf3 Qf6 e5 Qxe5 d3 Bh6 Nc3 Ne7 Bd2 Nbc6 Rae1 Qf5",
      { seq: "Bc4 g4 O-O gxf3 Qxf3 Qf6 d3 Bh6 Nc3 Ne7 Bxf4 Bxf4 Qxf4 Qxf4 Rxf4", es: "Gambito Muzio", en: "Muzio Gambit", winBias: 0.72, traps: { 2: { es: "Sacrificio Muzio (O-O!)", en: "Muzio Sacrifice (O-O!)" } } },
      { seq: "Bc4 g4 O-O gxf3 Qxf3 Qe7 d4 Nc6 Bxf4 Nxd4 Qd3 Bg7 Bxc7 Nh6", es: "Gambito Muzio (Defensa Brentano)", en: "Muzio Gambit (Brentano)", winBias: 0.7 },
      { seq: "Bc4 g4 O-O gxf3 Qxf3 d6 d4 Be6 Bxe6 fxe6 Qh5+ Kd7 Bxf4 Nc6", es: "Gambito Polerio-Muzio", en: "Polerio-Muzio Gambit", winBias: 0.71 },
      { seq: "Bc4 g4 Ne5 Qh4+ Kf1 Nh6 d4 f3 Bf4 fxg2+ Kxg2 d6 Nd3 Nc6", es: "Gambito Salvio", en: "Salvio Gambit", winBias: 0.63 },
      { seq: "Bc4 g4 Nc3 gxf3 Qxf3 d6 d4 Be6 Bxe6 fxe6 Qh5+ Kd7 Bxf4", es: "Gambito McDonnell", en: "McDonnell Gambit", winBias: 0.65 },
      { seq: "Bc4 g4 d4 gxf3 Qxf3 d5 Bxd5 Nf6 Nc3 Bb4 Bxf4 Nxd5 exd5", es: "Gambito Ghulam Kassim", en: "Ghulam Kassim Gambit", winBias: 0.64 },
      { seq: "h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4 Nh5 Nc3 Qe7 Bb5+ Kd8", es: "Gambito Kieseritzky", en: "Kieseritzky Gambit", winBias: 0.67 },
      { seq: "h4 g4 Ne5 Nf6 d4 d6 Nd3 Nxe4 Bxf4 Bg7 c3 Qe7 Qe2 Bf5", es: "Gambito Kieseritzky (Rubinstein)", en: "Kieseritzky (Rubinstein)", winBias: 0.66 },
      { seq: "h4 g4 Ne5 d6 Nxg4 Nf6 Nxf6+ Qxf6 Nc3 Nc6 Nd5 Qg6 Nxc7+ Kd8", es: "Gambito Kieseritzky (Berlín)", en: "Kieseritzky (Berlin)", winBias: 0.68 },
      { seq: "h4 g4 Ne5 Bg7 d4 Nf6 Bc4 d5 exd5 O-O Nc3 Nh5 Ne2 c5", es: "Gambito Kieseritzky (Paulsen)", en: "Kieseritzky (Paulsen)", winBias: 0.66 },
      { seq: "h4 g4 Ne5 h5 Bc4 Rh7 d4 Bh6 Nc3 d6 Nd3 f3 g3", es: "Gambito Kieseritzky (Largo)", en: "Kieseritzky (Long Whip)", winBias: 0.65 },
      { seq: "h4 g4 Ng5 h6 Nxf7 Kxf7 d4 d5 Bxf4 Nf6 Nc3 Bb4 Be5", es: "Gambito Allgaier", en: "Allgaier Gambit", winBias: 0.71, traps: { 4: { es: "Sacrificio Allgaier (Cxf7!)", en: "Allgaier Sacrifice (Nxf7!)" } } },
      { seq: "h4 g4 Ng5 h6 Nxf7 Kxf7 Bc4+ d5 Bxd5+ Kg7 d4 Nf6 Nc3 Bb4", es: "Gambito Allgaier (Thorold)", en: "Allgaier Gambit (Thorold)", winBias: 0.7 },
      { seq: "Nc3 g4 Ne5 Qh4+ g3 fxg3 Qxg4 g2+ Qxh4 gxh1=Q Qh5 Be7 Nxf7", es: "Gambito Quaade", en: "Quaade Gambit", winBias: 0.69 },
      { seq: "Bc4 Bg7 O-O h6 d4 d6 c3 Ne7 g3 Bh3 Rf2 fxg3 hxg3", es: "Gambito Hanstein", en: "Hanstein Gambit", winBias: 0.64 },
    ],
  },
  {
    id: "kga-other", side: "w", es: "Gambito de Rey Aceptado", en: "King's Gambit Accepted", winBias: 0.65,
    stem: "e4 e5 f4 exf4 Nf3",
    tails: [
      { seq: "Be7 Bc4 Bh4+ Kf1 d6 d4 Bg4 Bxf4 Qf6 Be3 Nc6 Nc3 Nge7", es: "Gambito Cunningham", en: "Cunningham Defense", winBias: 0.65 },
      { seq: "Be7 Bc4 Nf6 e5 Ng4 O-O Nc6 d4 d5 exd6 Bxd6 Re1+ Kf8", es: "Gambito Cunningham (Euwe)", en: "Cunningham (Euwe)", winBias: 0.65 },
      { seq: "d6 d4 g5 h4 g4 Ng1 Bh6 Nc3 Nc6 Nge2 Qf6 Nd5 Qd8", es: "Defensa Fischer (GR)", en: "Fischer Defense (KG)", winBias: 0.63 },
      { seq: "h6 d4 g5 Nc3 d6 g3 g4 Nh4 f3 Be3 Be7 Qd2 Bxh4", es: "Defensa Becker (GR)", en: "Becker Defense (KG)", winBias: 0.64 },
      { seq: "Nf6 e5 Nh5 d4 d6 Bc4 dxe5 Nxe5 Qh4+ Kf1 Ng3+ Kg1", es: "Defensa Schallopp (GR)", en: "Schallopp Defense (KG)", winBias: 0.66 },
      { seq: "d5 exd5 Nf6 Bb5+ c6 dxc6 bxc6 Bc4 Nd5 O-O Bd6 d4 O-O", es: "Defensa Moderna (GR)", en: "Modern Defense (KG)", winBias: 0.64 },
      { seq: "Ne7 d4 d5 Nc3 dxe4 Nxe4 Ng6 h4 Qe7 Qe2 Bg4 h5", es: "Defensa Bonch-Osmolovsky", en: "Bonch-Osmolovsky (KG)", winBias: 0.64 },
    ],
  },
  {
    id: "kg-bishops", side: "w", es: "Gambito de Alfil del Rey", en: "King's Bishop Gambit", winBias: 0.66,
    stem: "e4 e5 f4 exf4 Bc4",
    tails: [
      "Qh4+ Kf1 d6 Nc3 Be6 Be2 Nc6 d4 O-O-O Nf3 Qf6 d5",
      "Qh4+ Kf1 g5 Nc3 Bg7 d4 d6 Nf3 Qh5 h4 h6 Nd5 Kd8",
      "Nf6 Nc3 c6 Qf3 d5 exd5 Bd6 Nge2 O-O O-O Bg4 Qf2",
      "d5 Bxd5 Nf6 Nc3 Bb4 Nf3 O-O O-O c6 Bb3 Bg4 d3",
      "Nc6 d4 Qh4+ Kf1 d6 Nf3 Qh5 Bxf4 Bg4 c3 O-O-O Nbd2",
      "c6 Nc3 d5 exd5 Nf6 Nf3 cxd5 Bb5+ Nc6 d4 Bd6 O-O",
    ],
  },
  {
    id: "kg-declined-falkbeer", side: "b", es: "Contragambito Falkbeer", en: "Falkbeer Countergambit", winBias: 0.66,
    stem: "e4 e5 f4 d5",
    tails: [
      "exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 Bf5 Nc3 Qe7 Be3",
      "exd5 e4 d3 Nf6 Nd2 exd3 Bxd3 Nxd5 Ne4 Nb4 Nf3 Nxd3+ Qxd3",
      { seq: "exd5 e4 Nc3 Nf6 d3 Bb4 Bd2 e3 Bxe3 O-O Nf3 Re8 Qd2 Nxd5", traps: { 6: { es: "Trampa Falkbeer (...e3!)", en: "Falkbeer Trap (...e3!)" } } },
      "exd5 c6 dxc6 Nxc6 Nf3 Bg4 Be2 Nf6 O-O Bc5+ Kh1 O-O",
      "exd5 exf4 Nf3 Nf6 Bb5+ c6 dxc6 Nxc6 d4 Bd6 O-O O-O",
      "Nf3 dxe4 Nxe5 Nd7 d4 exd3 Bxd3 Nxe5 fxe5 Qh4+ g3 Qe7",
      "Nc3 dxe4 Nxe4 exf4 Nf3 Nf6 Nxf6+ Qxf6 d4 Bd6 Bd3 O-O",
    ],
  },
  {
    id: "kg-declined-white", side: "w", es: "Gambito de Rey Rehusado", en: "King's Gambit Declined", winBias: 0.62,
    stem: "e4 e5 f4 Bc5",
    tails: [
      "Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb6 Nc3 O-O Bd3 Nc6 Be3",
      "Nf3 d6 Nc3 Nf6 Bc4 Nc6 d3 Bg4 Na4 Bb6 Nxb6 axb6 O-O",
      "Nf3 d6 fxe5 dxe5 c3 Bg4 Qa4+ Bd7 Qc2 Nc6 b4 Bb6",
      "Nf3 Nc6 fxe5 d6 d4 dxe5 d5 Nce7 Nxe5 Nf6 Nc3 O-O",
    ],
  },

  // --- EVANS GAMBIT ---
  {
    id: "evans-accepted", side: "w", es: "Gambito Evans", en: "Evans Gambit", winBias: 0.68,
    stem: "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3",
    tails: [
      "Ba5 d4 exd4 O-O dxc3 Qb3 Qf6 e5 Qg6 Nxc3 Nge7 Ba3 O-O Rad1",
      "Ba5 d4 exd4 O-O Nge7 cxd4 d5 exd5 Nxd5 Ba3 Be6 Nbd2",
      "Ba5 d4 d6 Qb3 Qd7 dxe5 dxe5 O-O Bb6 Rd1 Qe7 Ba3 Qf6",
      "Ba5 d4 b5 Bxb5 Nxd4 Nxd4 exd4 Qxd4 Qf6 e5 Qb6 Qa4",
      "Ba5 d4 exd4 O-O d6 cxd4 Bb6 Nc3 Na5 Bd3 Ne7 Bg5",
      "Bc5 d4 exd4 cxd4 Bb4+ Kf1 d6 Qb3 Qe7 d5 Ne5 Nxe5",
      "Bc5 d4 exd4 O-O d6 cxd4 Bb6 Nc3 Bg4 Bb5 Kf8 Be3",
      { seq: "Be7 d4 Na5 Nxe5 Nxc4 Nxc4 d5 exd5 Qxd5 Ne3 Qa5 O-O Nf6", traps: { 3: { es: "Celada del Gambito Evans", en: "Evans Gambit Trap" } } },
      { seq: "Be7 d4 d6 Qb3 Na5 Bxf7+ Kf8 Qa4 Kxf7 Qxa5 exd4 cxd4", es: "Gambito Evans (Lasker)", en: "Evans Gambit (Lasker)", winBias: 0.66 },
      "Bf8 d4 Qe7 O-O d6 Qb3 g6 dxe5 dxe5 Ba3 Qf6 Bxf8",
    ],
  },
  {
    id: "evans-declined", side: "w", es: "Gambito Evans Rehusado", en: "Evans Gambit Declined", winBias: 0.64,
    stem: "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6",
    tails: [
      "a4 a6 Nc3 Nf6 Nd5 Nxd5 exd5 Nxb4 O-O d6 d4 exd4",
      "b5 Na5 Nxe5 Nh6 d4 d6 Bxh6 dxe5 Bxg7 Rg8 Bxf7+ Kxf7",
      "Bb2 d6 a4 a6 b5 axb5 axb5 Rxa1 Bxa1 Nd4 Nxd4 Bxd4",
      "O-O d6 a4 a6 c3 Nf6 d3 O-O Nbd2 h6 h3 Re8",
    ],
  },

  // --- DANISH GAMBIT ---
  {
    id: "danish-gambit", side: "w", es: "Gambito Danés", en: "Danish Gambit", winBias: 0.67,
    stem: "e4 e5 d4 exd4 c3",
    tails: [
      "dxc3 Bc4 cxb2 Bxb2 d6 Nf3 Nc6 O-O Be6 Bxe6 fxe6 Qb3 Qd7",
      "dxc3 Bc4 cxb2 Bxb2 Nf6 Nc3 Bb4 Nge2 O-O O-O Nc6 Nd5",
      { seq: "dxc3 Bc4 cxb2 Bxb2 Bb4+ Nc3 Nf6 Nge2 Nxe4 O-O Nxc3 Nxc3 O-O Nd5", traps: { 9: { es: "Celada del Gambito Danés", en: "Danish Gambit Trap" } } },
      "dxc3 Bc4 cxb2 Bxb2 d5 Bxd5 Nf6 Bxf7+ Kxf7 Qxd8 Bb4+ Qd2 Bxd2+",
      "dxc3 Nxc3 Bb4 Bc4 Nc6 Nf3 d6 O-O Nf6 Nd5 Nxd5 exd5",
      "d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Be2 Bb4+ Nc3 Bxf3 Bxf3",
      "Qe7 cxd4 Qxe4+ Be3 Bb4+ Nc3 Nf6 Nf3 O-O Bd3 Qe7 O-O",
      "Nf6 e5 Ne4 Qxd4 d5 exd6 Nxd6 Nf3 Nc6 Qf4 Be7 Bd3",
    ],
  },

  // --- SCOTCH & GORING GAMBIT ---
  {
    id: "scotch-gambit", side: "w", es: "Gambito Escocés", en: "Scotch Gambit", winBias: 0.66,
    stem: "e4 e5 Nf3 Nc6 d4 exd4 Bc4",
    tails: [
      "Bc5 c3 Nf6 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7",
      "Bc5 c3 dxc3 Bxf7+ Kxf7 Qd5+ Ke8 Qxc5 d6 Qxc3 Qf6 O-O",
      "Bc5 O-O d6 c3 Bg4 Qb3 Bxf3 Bxf7+ Kf8 gxf3 Nf6 Bg5",
      "Nf6 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qa5 Nxe4 Be6 Neg5",
      { seq: "Nf6 Ng5 d5 exd5 Nxd5 O-O Be7 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4", traps: { 5: { es: "Celada Escocesa (Cxf7!)", en: "Scotch f7 Trap" } } },
      "Bb4+ c3 dxc3 O-O cxb2 Bxb2 Nf6 Ng5 O-O e5 d5 exf6",
      "Be7 c3 Nf6 e5 Ne4 Bd5 Nc5 cxd4 Ne6 O-O O-O Nc3",
      "d6 Nxd4 Nf6 Nc3 Be7 O-O O-O Re1 Re8 h3 Bf8 Bf4",
    ],
  },
  {
    id: "goring-gambit", side: "w", es: "Gambito Göring", en: "Göring Gambit", winBias: 0.67,
    stem: "e4 e5 Nf3 Nc6 d4 exd4 c3",
    tails: [
      "dxc3 Nxc3 Bb4 Bc4 d6 O-O Nf6 Nd5 Nxd5 exd5 Ne7 Qa4+",
      "dxc3 Bc4 cxb2 Bxb2 Bb4+ Nc3 Nf6 Qc2 O-O O-O-O d6 Nd5",
      "dxc3 Nxc3 Bc5 Bc4 d6 Qb3 Qd7 Nd5 Na5 Qc3 Nxc4 Qxg7",
      "d5 exd5 Qxd5 cxd4 Bg4 Be2 Bb4+ Nc3 Bxf3 Bxf3 Qc4 Bxc6+",
      "Nf6 e5 Ne4 Qe2 Nc5 cxd4 Ne6 d5 Ned4 Nxd4 Nxd4 Qe4",
      "d3 Bxd3 d6 O-O Nf6 h3 Be7 Nbd2 O-O Re1 Re8 Nf1",
    ],
  },

  // --- PETROV / STAFFORD GAMBIT / COCHRANE / URUSOV ---
  {
    id: "stafford-gambit", side: "b", es: "Gambito Stafford", en: "Stafford Gambit", winBias: 0.72,
    stem: "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6",
    tails: [
      { seq: "d3 Bc5 Bg5 Nxe4 Bxd8 Bxf2+ Ke2 Bg4#", traps: { 3: { es: "Trampa Stafford (¡Cxe4!)", en: "Stafford Queen Trap (Nxe4!)" }, 5: { es: "Mate de Stafford (Axf2+!)", en: "Stafford Mate (Bxf2+!)" }, 7: { es: "Mate de Stafford (Ag4#)", en: "Stafford Mate (Bg4#)" } } },
      { seq: "e5 Ne4 d3 Bc5 dxe4 Bxf2+ Kxf2 Qxd1", traps: { 5: { es: "Trampa Stafford (¡Axf2+ gana Dama!)", en: "Stafford Queen Trap (Bxf2+!)" }, 7: { es: "Trampa Stafford (Dxd1!)", en: "Stafford Queen Win (Qxd1!)" } } },
      { seq: "Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Nxf2 Rxf2 Bxf2+ Kf1 Bb6", traps: { 7: { es: "Celada Stafford en f2", en: "Stafford f2 Crush" } } },
      "Nc3 Bc5 h3 Qd4 Qe2 O-O d3 Re8 Be3 Qb4 O-O-O Bd4",
      "d3 Bc5 Be2 h5 c3 Ng4 d4 Qh4 g3 Qf6 f3 h4",
      "d3 Bc5 Be3 Bxe3 fxe3 Ng4 Qf3 Qg5 Kd2 Ne5 Qf4 Qe7",
      "f3 Nh5 g3 f5 Qe2 f4 g4 Qh4+ Qf2 Ng3 Rg1 Bc5",
      "e5 Ne4 d4 Qh4 g3 Nxg3 fxg3 Qe4+ Qe2 Qxh1 Nc3 Bh3",
      "Bc4 Bc5 d3 Ng4 O-O Qh4 h3 Nxf2 Rxf2 Qxf2+ Kh1 Bxh3",
      "c3 Nxe4 Qe2 Qe7 d3 Nf6 Qxe7+ Bxe7 Be2 Bf5 O-O O-O-O",
    ],
  },
  {
    id: "petrov-cochrane-urusov", side: "w", es: "Gambito Cochrane / Urusov", en: "Cochrane / Urusov Gambit", winBias: 0.67,
    stem: "e4 e5",
    tails: [
      { seq: "Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 dxc5 Nc6 Bc4+ Be6 Bxe6+ Kxe6", es: "Gambito Cochrane", en: "Cochrane Gambit", winBias: 0.69, traps: { 5: { es: "Gambito Cochrane (¡Cxf7!)", en: "Cochrane Sacrifice (Nxf7!)" } } },
      { seq: "Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 Nc3 c5 Bc4+ Be6 Bxe6+ Kxe6 d4", es: "Gambito Cochrane (Cc3)", en: "Cochrane Gambit (Nc3)", winBias: 0.68 },
      { seq: "Bc4 Nf6 d4 exd4 Nf3 Nxe4 Qxd4 Nf6 Bg5 Be7 Nc3 Nc6 Qh4", es: "Gambito Urusov", en: "Urusov Gambit", winBias: 0.67 },
      { seq: "Bc4 Nf6 d4 exd4 Nf3 Bc5 O-O d6 c3 dxc3 Nxc3 O-O Bg5", es: "Gambito Urusov (Ac5)", en: "Urusov Gambit (Bc5)", winBias: 0.65 },
      { seq: "Bc4 Nf6 d4 exd4 Nf3 d5 exd5 Bb4+ c3 Qe7+ Be2 dxc3 bxc3", es: "Gambito Urusov (d5)", en: "Urusov Gambit (d5)", winBias: 0.65 },
      { seq: "Bc4 Nf6 Nf3 Nxe4 Nc3 Nxc3 dxc3 f6 O-O Nc6 Nh4 g6 f4", es: "Gambito Boden-Kieseritzky", en: "Boden-Kieseritzky Gambit", winBias: 0.68 },
      { seq: "Bc4 Nf6 Nf3 Nxe4 Nc3 Nxc3 dxc3 c6 Nxe5 d5 Bd3 Bd6 O-O", es: "Gambito Boden-Kieseritzky (c6)", en: "Boden-Kieseritzky (c6)", winBias: 0.66 },
    ],
  },

  // --- VIENNA GAMBIT ---
  {
    id: "vienna-gambit", side: "w", es: "Gambito Vienés", en: "Vienna Gambit", winBias: 0.67,
    stem: "e4 e5 Nc3",
    tails: [
      "Nf6 f4 d5 fxe5 Nxe4 Nf3 Bc5 d4 Bb4 Bd2 Nc6 Bd3 Bg4",
      "Nf6 f4 d5 fxe5 Nxe4 Qf3 Nxc3 bxc3 Be7 d4 O-O Bd3 c5",
      "Nf6 f4 d5 fxe5 Nxe4 d3 Qh4+ g3 Nxg3 Nf3 Qh5 Nxd5 Na6",
      "Nf6 f4 exf4 e5 Ng8 Nf3 d6 d4 dxe5 Qe2 Bb4 Bxf4 Ne7",
      "Nc6 f4 exf4 Nf3 g5 d4 g4 Bc4 gxf3 O-O d6 Qxf3 Nxd4",
      "Nc6 f4 exf4 Nf3 g5 h4 g4 Ng5 h6 Nxf7 Kxf7 d4 d6",
      "Nc6 f4 exf4 d4 Qh4+ Ke2 d6 Nf3 Bg4 Bxf4 O-O-O Qd2",
      { seq: "Nc6 Bc4 Bc5 Qg4 Qf6 Nd5 Qxf2+ Kd1 Kf8 Nh3 d6 Qg5", es: "Celada Vienesa (Copycat)", en: "Vienna Copycat Trap", winBias: 0.72, traps: { 5: { es: "Celada Vienesa (¡Cd5!)", en: "Vienna Nd5 Trap" } } },
      "Bc5 f4 d6 Nf3 Nf6 Bc4 Nc6 d3 Bg4 Na4 Bb6 Nxb6 axb6",
    ],
  },

  // --- LATVIAN, ELEPHANT, ROUSSEAU, CALABRESE, JAENISCH/SCHLIEMANN ---
  {
    id: "latvian-elephant", side: "b", es: "Gambito Letón / Elefante", en: "Latvian / Elephant Gambit", winBias: 0.64,
    stem: "e4 e5 Nf3",
    tails: [
      { seq: "f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6 Bf4 Nf6 Ne3 Be7", es: "Gambito Letón", en: "Latvian Gambit", winBias: 0.64 },
      { seq: "f5 Nxe5 Nc6 Nxc6 dxc6 exf5 Bxf5 Be2 Qh4 O-O O-O-O", es: "Gambito Letón (Fraser)", en: "Latvian Gambit (Fraser)", winBias: 0.65 },
      { seq: "f5 Bc4 fxe4 Nxe5 Qg5 d4 Qxg2 Qh5+ g6 Bf7+ Kd8", es: "Gambito Letón (Ac4)", en: "Latvian Gambit (Bc4)", winBias: 0.66 },
      { seq: "f5 exf5 e4 Ne5 Nf6 Be2 d6 Bh5+ Ke7 Nf7 Qe8 Nxh8", es: "Gambito Letón (exf5)", en: "Latvian Gambit (exf5)", winBias: 0.63 },
      { seq: "d5 exd5 e4 Qe2 Nf6 d3 Qxd5 Nbd2 Be7 dxe4 Qe6", es: "Contragambito Elefante", en: "Elephant Countergambit", winBias: 0.64 },
      { seq: "d5 exd5 Bd6 d4 e4 Ne5 Nf6 Nc3 O-O Bc4 Nbd7", es: "Contragambito Elefante (Ad6)", en: "Elephant Gambit (Bd6)", winBias: 0.65 },
      { seq: "d5 Nxe5 Bd6 d4 dxe4 Nc3 Bxe5 dxe5 Qxd1+ Nxd1 Nc6", es: "Contragambito Elefante (Cxe5)", en: "Elephant Gambit (Nxe5)", winBias: 0.63 },
    ],
  },
  {
    id: "italian-traps-white", side: "w", es: "Ataques Italianos / Celadas", en: "Italian Attacks & Traps", winBias: 0.72,
    stem: "e4 e5 Nf3",
    tails: [
      { seq: "d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#", es: "Trampa de Légal", en: "Légal Trap", winBias: 0.78, traps: { 5: { es: "Trampa de Légal (¡Cxe5!)", en: "Légal Trap (Nxe5!)" }, 7: { es: "Mate de Légal (Axf7+!)", en: "Légal Mate (Bxf7+!)" }, 9: { es: "Mate de Légal (Cd5#)", en: "Légal Mate (Nd5#)" } } },
      { seq: "Nc6 Bc4 d6 Nc3 Bg4 h3 Bh5 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#", es: "Trampa de Légal (Italiana)", en: "Légal Trap (Italian)", winBias: 0.78, traps: { 7: { es: "Trampa de Légal (¡Cxe5!)", en: "Légal Trap (Nxe5!)" }, 9: { es: "Mate de Légal (Axf7+!)", en: "Légal Mate (Bxf7+!)" }, 11: { es: "Mate de Légal (Cd5#)", en: "Légal Mate (Nd5#)" } } },
      { seq: "Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 d4 c6", es: "Ataque Fegatello (Fried Liver)", en: "Fried Liver Attack", winBias: 0.74, traps: { 7: { es: "Ataque Fegatello (¡Cxf7!)", en: "Fried Liver (Nxf7!)" } } },
      { seq: "Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 d4 exd4 O-O Be7 Nxf7 Kxf7 Qf3+ Ke6", es: "Ataque Lolli", en: "Lolli Attack", winBias: 0.71 },
      { seq: "Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3", es: "Gambito Greco (Italiana)", en: "Greco Gambit (Italian)", winBias: 0.68 },
      { seq: "Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4 Nxd4 f4 d6 fxe5 dxe5 Bg5", es: "Gambito Deutz (Italiana)", en: "Deutz Gambit (Italian)", winBias: 0.66 },
      { seq: "Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Nc3 dxc3 Bxf7+ Kxf7 Qd5+", es: "Gambito Nakhmanson", en: "Nakhmanson Gambit", winBias: 0.73, traps: { 9: { es: "Gambito Nakhmanson (¡Axf7+!)", en: "Nakhmanson Sacrifice (Bxf7+!)" } } },
      { seq: "Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+ Nxe5 Qh5+ g6 Qxe5 d6 Qxh8", es: "Gambito Jerome", en: "Jerome Gambit", winBias: 0.65 },
    ],
  },
  {
    id: "italian-ruy-black", side: "b", es: "Contraataques en e4 e5", en: "e4 e5 Countergambits", winBias: 0.69,
    stem: "e4 e5",
    tails: [
      { seq: "Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7 Bxf2+ Kxf2 Nxe4+ Kg1 Qh4 g3 Nxg3", es: "Contraataque Traxler", en: "Traxler Counterattack", winBias: 0.74, traps: { 9: { es: "Contraataque Traxler (¡Axf2+!)", en: "Traxler Sacrifice (Bxf2+!)" }, 15: { es: "Remate Traxler (¡Cxg3!)", en: "Traxler Smash (Nxg3!)" } } },
      { seq: "Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8 O-O d6 d3 Qe8", es: "Contraataque Traxler (Axf7+)", en: "Traxler (Bxf7+)", winBias: 0.68 },
      { seq: "Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#", es: "Gambito Blackburne Shilling", en: "Blackburne Shilling Gambit", winBias: 0.73, traps: { 7: { es: "Celada Blackburne (¡Dg5!)", en: "Blackburne Trap (Qg5!)" }, 13: { es: "Mate de Blackburne (Cf3#)", en: "Blackburne Mate (Nf3#)" } } },
      { seq: "Nf3 Nc6 Bc4 f5 d4 fxe4 Nxe5 d5 Bb5 Nge7 O-O a6 Bxc6+ bxc6", es: "Gambito Rousseau", en: "Rousseau Gambit", winBias: 0.65 },
      { seq: "Nf3 Nc6 Bc4 f5 d3 Nf6 Nc3 Bb4 O-O d6 Ng5 Qe7 Bf7+ Kd8", es: "Gambito Rousseau (d3)", en: "Rousseau Gambit (d3)", winBias: 0.64 },
      { seq: "Bc4 f5 d3 Nf6 Nf3 Nc6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6", es: "Contragambito Calabrese", en: "Calabrese Countergambit", winBias: 0.64 },
      { seq: "Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qg5 Qe2 Nf6", es: "Gambito Jaenisch / Schliemann", en: "Jaenisch / Schliemann Gambit", winBias: 0.68 },
      { seq: "Nf3 Nc6 Bb5 f5 d3 fxe4 dxe4 Nf6 O-O Bc5 Nc3 d6 Bg5 O-O", es: "Gambito Schliemann (d3)", en: "Schliemann Gambit (d3)", winBias: 0.66 },
      { seq: "Nf3 Nc6 Bb5 f5 exf5 e4 Qe2 Qe7 Bxc6 dxc6 Nd4 Qe5 Ne6 Bxe6", es: "Gambito Schliemann (exf5)", en: "Schliemann Gambit (exf5)", winBias: 0.66 },
      { seq: "Nf3 Nc6 Bb5 f5 Bxc6 dxc6 exf5 Bxf5 O-O Bd6 Re1 Qf6 d4", es: "Gambito Schliemann (Axc6)", en: "Schliemann Gambit (Bxc6)", winBias: 0.65 },
    ],
  },
]);

// =============================================================================
// 2. 1.e4 SEMI-OPEN — SICILIAN, FRENCH, CARO-KANN, SCANDINAVIAN, ALEKHINE, PIRC
// =============================================================================
const SEMI_OPEN_E4 = expandFamily([
  // --- SICILIAN SMITH-MORRA & ANTI-SICILIAN GAMBITS ---
  {
    id: "smith-morra", side: "w", es: "Gambito Smith-Morra", en: "Smith-Morra Gambit", winBias: 0.68,
    stem: "e4 c5 d4 cxd4 c3",
    tails: [
      "dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5 h3 O-O",
      "dxc3 Nxc3 Nc6 Nf3 e6 Bc4 a6 O-O Nge7 Bg5 h6 Be3 Ng6 Bb3 Be7",
      "dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Nb5 Qb8 e5 Nxe5 Nxe5 Qxe5",
      { seq: "dxc3 Nxc3 Nc6 Nf3 d6 Bc4 a6 O-O Nf6 Qe2 b5 Bxb5 axb5 Nxb5", traps: { 11: { es: "Sacrificio Smith-Morra (¡Axb5!)", en: "Smith-Morra b5 Trap" } } },
      "dxc3 Nxc3 d6 Bc4 Nf6 e5 Ng4 Bb5+ Nc6 exd6 Qxd6 Qxd6 exd6",
      "dxc3 Nxc3 e6 Nf3 a6 Bc4 b5 Bb3 Bb7 O-O Ne7 Bg5 h6 Bh4",
      "dxc3 Nxc3 g6 Qd4 Nf6 e5 Nc6 Qa4 Ng8 Nf3 Bg7 Bf4 Nh6 O-O-O",
      "dxc3 Nxc3 e5 Bc4 Nf6 Nf3 Bb4 O-O O-O Qe2 d6 Rd1 Bxc3 bxc3",
      "Nf6 e5 Nd5 Nf3 Nc6 Bc4 Nb6 Bb3 d5 exd6 Qxd6 O-O Be6",
      "d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Be2 e6 Nc3 Qa5 O-O Nf6",
      "d3 Bxd3 Nc6 Nf3 g6 O-O Bg7 Qe2 d6 h3 Nf6 Rd1 O-O",
      "Qa5 Bd2 d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4 Be2 e6 O-O Nf6",
    ],
  },
  {
    id: "sicilian-siberian", side: "b", es: "Trampa Siberiana", en: "Siberian Trap", winBias: 0.75,
    stem: "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7",
    tails: [
      { seq: "O-O Nf6 Qe2 Ng4 h3 Nd4 Nxd4 Qh2#", traps: { 5: { es: "Trampa Siberiana (¡Cd4!)", en: "Siberian Trap (Nd4!)" }, 7: { es: "Mate Siberiano (Dh2#)", en: "Siberian Mate (Qh2#)" } } },
      { seq: "O-O Nf6 Qe2 Ng4 Rd1 Bc5 Nb5 Qb8 Be3 Nxe3 fxe3 a6", es: "Trampa Siberiana (Td1)", en: "Siberian Trap (Rd1)", winBias: 0.67 },
    ],
  },
  {
    id: "sicilian-wing-mengarini-portsmouth", side: "w", es: "Gambito de Ala Siciliano", en: "Sicilian Wing Gambit", winBias: 0.65,
    stem: "e4 c5",
    tails: [
      "b4 cxb4 a3 d5 exd5 Qxd5 Nf3 e5 axb4 Bxb4 Na3 Nf6 Nb5 Qd8",
      "b4 cxb4 a3 bxa3 Nxa3 d6 d4 Nf6 Bd3 Nc6 Ne2 g6 O-O Bg7",
      "b4 cxb4 a3 e6 axb4 Bxb4 c3 Be7 d4 d5 e5 Nc6 Qg4",
      "b4 cxb4 d4 d5 exd5 Qxd5 c4 bxc3 Nxc3 Qa5 Bd2 e6 Nf3",
      { seq: "a3 Nc6 b4 cxb4 axb4 Nxb4 c3 Nc6 d4 d5 exd5 Qxd5 Na3", es: "Gambito Mengarini", en: "Mengarini Gambit", winBias: 0.64 },
      { seq: "Nf3 Nc6 b4 cxb4 d4 d5 exd5 Qxd5 c4 bxc3 Nxc3 Qa5 d5", es: "Gambito Portsmouth", en: "Portsmouth Gambit", winBias: 0.66 },
      { seq: "Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4 O-O Nxb5 Nxb5 d6 d3", es: "Ataque Grand Prix", en: "Grand Prix Attack", winBias: 0.66 },
      { seq: "Nc3 Nc6 f4 e6 Nf3 d5 Bb5 Nge7 exd5 exd5 Qe2 g6 Ne5", es: "Ataque Grand Prix (e6)", en: "Grand Prix Attack (e6)", winBias: 0.66 },
      { seq: "f4 d5 exd5 Nf6 Bb5+ Bd7 Bxd7+ Qxd7 c4 e6 Qe2 Bd6 d3", es: "Gambito McDonnell (Siciliana)", en: "McDonnell Attack", winBias: 0.64 },
      { seq: "Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e6 g4 e5 Nf5 g6 g5", es: "Ataque Perenyi (Siciliana)", en: "Perenyi Attack", winBias: 0.71, traps: { 14: { es: "Sacrificio Perenyi (¡g5!)", en: "Perenyi Sacrifice (g5!)" } } },
    ],
  },

  // --- FRENCH GAMBITS ---
  {
    id: "french-gambits", side: "w", es: "Gambito Milner-Barry", en: "Milner-Barry Gambit", winBias: 0.67,
    stem: "e4 e6",
    tails: [
      { seq: "d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O Nxd4 Nxd4 Qxd4 Nc3 Qxe5 Re1", traps: { 18: { es: "Trampa Milner-Barry (¡Te1!)", en: "Milner-Barry Trap (Re1!)" } } },
      "d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Bd7 O-O Nxd4 Nbd2 Nc6 Nb3",
      "d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 Bd7 O-O cxd4 cxd4 Nxd4 Nxd4 Qxd4 Nc3 a6",
      { seq: "Nf3 d5 e5 c5 b4 cxb4 a3 Nc6 axb4 Bxb4 c3 Be7 d4 Nh6 Bd3", es: "Gambito de Ala Francés", en: "French Wing Gambit", winBias: 0.65 },
      { seq: "Nf3 d5 e5 c5 b4 cxb4 d4 Nc6 a3 Bd7 axb4 Bxb4+ c3 Be7", es: "Gambito de Ala Francés (d4)", en: "French Wing Gambit (d4)", winBias: 0.65 },
      { seq: "d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 Bxg5 hxg5 Qxg5 Nh3 Qe7 Qg4 g6", es: "Gambito Alekhine-Chatard", en: "Alekhine-Chatard Gambit", winBias: 0.69 },
      { seq: "d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 c5 Bxe7 Kxe7 f4 cxd4 Nb5", es: "Gambito Alekhine-Chatard (c5)", en: "Alekhine-Chatard (c5)", winBias: 0.68 },
      { seq: "d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4 a6 Qg4 Bxg5 hxg5 c5 g6", es: "Gambito Alekhine-Chatard (a6)", en: "Alekhine-Chatard (a6)", winBias: 0.69 },
      { seq: "c4 d5 cxd5 exd5 Qb3 dxe4 Bc4 Qd7 d3 exd3 Nf3 Nc6 O-O", es: "Gambito Orthoschnapp", en: "Orthoschnapp Gambit", winBias: 0.66 },
      { seq: "d4 d5 e5 c5 Qg4 cxd4 Nf3 Nc6 Bd3 Nge7 O-O Ng6 Re1 Qc7", es: "Gambito Nimzowitsch (Francesa)", en: "French Nimzowitsch Gambit", winBias: 0.67 },
      { seq: "d4 d5 c4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Be7 Bd3 O-O O-O c5", es: "Gambito Diemer-Duhm", en: "Diemer-Duhm Gambit", winBias: 0.66 },
      { seq: "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 e5 Nd5 Bxc4 b5 Bd3", es: "Gambito Diemer-Duhm (c6)", en: "Diemer-Duhm (c6)", winBias: 0.64 },
    ],
  },

  // --- CARO-KANN GAMBITS ---
  {
    id: "caro-kann-gambits", side: "w", es: "Gambito Tal (Caro-Kann)", en: "Caro-Kann Tal Gambit", winBias: 0.68,
    stem: "e4 c6",
    tails: [
      "d4 d5 e5 Bf5 h4 h5 c4 e6 Nc3 Qb6 Bd3 Bxd3 Qxd3 dxc4 Qxc4",
      "d4 d5 e5 Bf5 h4 h6 g4 Bd7 h5 c5 c3 Nc6 f4 e6 Nf3",
      "d4 d5 e5 Bf5 h4 h5 Bg5 Qb6 Bd3 Bxd3 Qxd3 e6 Nd2 c5",
      { seq: "d4 d5 Nc3 dxe4 f3 exf3 Nxf3 Nf6 Bc4 Bf5 O-O e6 Ne5 Bg6", es: "Gambito Rasch / Rasa-Studier", en: "Rasa-Studier Gambit", winBias: 0.67 },
      { seq: "d4 d5 Nc3 dxe4 f3 e5 dxe5 Qxd1+ Nxd1 exf3 Nxf3 Bf5 Ne3 Bg6", es: "Gambito Rasch (e5)", en: "Rasa-Studier (e5)", winBias: 0.65 },
      { seq: "d4 d5 exd5 cxd5 c4 Nf6 Nc3 Nc6 Bg5 dxc4 Bxc4 Qxd4 Qxd4 Nxd4 O-O-O", es: "Ataque Panov-Botvinnik", en: "Panov-Botvinnik Attack", winBias: 0.67 },
      { seq: "d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 cxd5 Nxd5 Qc2 Nc6 Bd3", es: "Ataque Panov (Ab4)", en: "Panov Attack (Bb4)", winBias: 0.65 },
      { seq: "Bc4 d5 Bb3 dxe4 Qh5 e6 Nc3 Nf6 Qe2 Nbd7 Nxe4 Nxe4 Qxe4", es: "Ataque Hillbilly (Caro-Kann)", en: "Caro-Kann Hillbilly Attack", winBias: 0.65 },
      { seq: "d4 d5 f3 dxe4 fxe4 e5 Nf3 exd4 Bc4 Be7 O-O Nf6 Ng5 O-O", es: "Ataque Fantasía (Caro-Kann)", en: "Caro-Kann Fantasy Gambit", winBias: 0.68 },
      { seq: "d4 d5 f3 e6 Nc3 Bb4 Bf4 Nf6 Qd3 b6 Nge2 Ba6 Qe3", es: "Ataque Fantasía (e6)", en: "Caro-Kann Fantasy (e6)", winBias: 0.66 },
      { seq: "d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7 Kxf7 Nf3 Nbd7 Bc4+ e6 Qe2", es: "Gambito Alien / Von Hennig", en: "Alien / Von Hennig Gambit", winBias: 0.72, traps: { 8: { es: "Gambito Alien (¡Cxf7!)", en: "Alien Sacrifice (Nxf7!)" } } },
      { seq: "d4 d5 Nc3 dxe4 Bc4 Nf6 f3 exf3 Nxf3 Bf5 O-O e6 Ne5", es: "Gambito Von Hennig (CK)", en: "Von Hennig Gambit (CK)", winBias: 0.67 },
      { seq: "Nf3 d5 exd5 cxd5 Ne5 Nc6 d4 Nxe5 dxe5 e6 Bd3 Ne7 O-O", es: "Ataque Apocalipsis (CK)", en: "Caro-Kann Apocalypse Attack", winBias: 0.66 },
    ],
  },

  // --- SCANDINAVIAN GAMBITS ---
  {
    id: "scandinavian-black", side: "b", es: "Gambito Islandés", en: "Icelandic Gambit", winBias: 0.68,
    stem: "e4 d5 exd5",
    tails: [
      "Nf6 c4 e6 dxe6 Bxe6 Nf3 Nc6 Be2 Bc5 O-O Qd7 Nc3 O-O-O",
      "Nf6 c4 e6 dxe6 Bxe6 d4 Bb4+ Nc3 Ne4 Nge2 Bxc4 Qa4+ Nc6",
      "Nf6 c4 e6 d4 exd5 Nc3 Bb4 Nf3 O-O Be2 dxc4 O-O Be6",
      { seq: "Nf6 d4 Bg4 f3 Bf5 c4 e6 dxe6 Nc6 exf7+ Kxf7 Be3 Bb4+ Nc3 Re8", es: "Gambito Portugués", en: "Portuguese Gambit", winBias: 0.71, traps: { 12: { es: "Ataque Portugués (¡Ab4+!)", en: "Portuguese Attack (Bb4+!)" } } },
      { seq: "Nf6 d4 Bg4 Nf3 Qxd5 Be2 Nc6 c4 Qf5 Be3 O-O-O Nbd2 e5", es: "Gambito Portugués (Cf3)", en: "Portuguese Gambit (Nf3)", winBias: 0.67 },
      { seq: "Qxd5 Nc3 Qa5 d4 e5 dxe5 Bb4 Bd2 Nc6 Nf3 Bg4 Be2 O-O-O", es: "Gambito Blackburne-Kloosterboer", en: "Blackburne-Kloosterboer Gambit", winBias: 0.66 },
      { seq: "Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6 Ne5 c6", es: "Escandinava Mieses-Kotroc", en: "Scandinavian Mieses-Kotroc", winBias: 0.65 },
    ],
  },
  {
    id: "scandinavian-white", side: "w", es: "Gambito Leonhardt (Escandinava)", en: "Leonhardt Gambit", winBias: 0.67,
    stem: "e4 d5 exd5 Qxd5 Nc3",
    tails: [
      "Qa5 b4 Qxb4 Rb1 Qd6 Nf3 Nf6 d4 c6 Bc4 e6 O-O Be7",
      "Qa5 b4 Qe5+ Be2 Bg4 d4 Bxe2 Ngxe2 Qh5 O-O e6 Bf4",
      { seq: "Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6 Ne5 e6 Bg2 c6", es: "Ataque Escandinavo (h3/g4)", en: "Scandinavian g4 Attack", winBias: 0.66 },
    ],
  },

  // --- ALEKHINE, PIRC & MODERN ---
  {
    id: "alekhine-pirc", side: "w", es: "Ataque Agresivo vs Alekhine/Pirc", en: "Aggressive vs Alekhine/Pirc", winBias: 0.67,
    stem: "e4",
    tails: [
      { seq: "Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5 Nc3 e6 Nf3", es: "Ataque de los 4 Peones (Alekhine)", en: "Alekhine Four Pawns Attack", winBias: 0.68 },
      { seq: "Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 g5 fxg5 dxe5 d5 Bg7 Nc3 c6", es: "4 Peones (Alekhine g5)", en: "Alekhine Four Pawns (g5)", winBias: 0.67 },
      { seq: "Nf6 Bc4 Nxe4 Bxf7+ Kxf7 Qh5+ g6 Qd5+ e6 Qxe4 Bg7 d4 Rf8 Nf3", es: "Gambito Krejcik (Alekhine)", en: "Krejcik Gambit", winBias: 0.68, traps: { 3: { es: "Celada Krejcik (¡Axf7+!)", en: "Krejcik Trap (Bxf7+!)" } } },
      { seq: "d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Nc6 e5 dxe5 fxe5 Nd5", es: "Ataque Austríaco (Pirc)", en: "Pirc Austrian Attack", winBias: 0.68 },
      { seq: "d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 c5 Bb5+ Bd7 e5 Ng4 e6 fxe6 Ng5", es: "Ataque Austríaco (c5/e6!)", en: "Pirc Austrian (e6!)", winBias: 0.71, traps: { 13: { es: "Sacrificio Austríaco (¡e6!)", en: "Austrian Sacrifice (e6!)" } } },
      { seq: "d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 f3 b5 h4 h5 O-O-O Nbd7", es: "Ataque 150 Bayoneta (Pirc)", en: "Pirc 150 Bayonet Attack", winBias: 0.68 },
      { seq: "g6 d4 Bg7 Nc3 d6 Be3 c6 Qd2 b5 h4 h5 f3 Nd7 Nh3", es: "Gambito 150 vs Moderna", en: "Modern 150 Attack", winBias: 0.67 },
    ],
  },
  {
    id: "alekhine-osullivan", side: "b", es: "Gambito O'Sullivan (Alekhine)", en: "O'Sullivan Gambit", winBias: 0.65,
    stem: "e4 Nf6 e5 Nd5 d4 b5",
    tails: [
      "Bxb5 c5 dxc5 Qa5+ Nc3 Nxc3 bxc3 Qxb5 Qd4 Nc6 Qe3 e6",
      "Nf3 c5 dxc5 e6 Bxb5 Qa5+ Nc3 Nxc3 bxc3 Qxb5 Be3 Bxc5",
    ],
  },
]);

// =============================================================================
// 3. 1.d4 & FLANKS — BUDAPEST, ANTI-LONDON, ENGLUND, ALBIN, SLAV, BENKO, BDG, FLANKS
// =============================================================================
const CLOSED_D4_AND_FLANKS = expandFamily([
  // --- BUDAPEST GAMBIT ---
  {
    id: "budapest-gambit", side: "b", es: "Gambito Budapest", en: "Budapest Gambit", winBias: 0.7,
    stem: "d4 Nf6 c4 e5 dxe5",
    tails: [
      { seq: "Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 axb4 Nd3#", traps: { 8: { es: "Trampa Kieninger (¡Cgxe5!)", en: "Kieninger Trap Setup" }, 10: { es: "Trampa Kieninger (¡Cd3# Mate!)", en: "Kieninger Trap (Nd3#)" } } },
      "Ng4 Bf4 Nc6 Nf3 Bb4+ Nc3 Bxc3+ bxc3 Qe7 Qd5 f6 exf6 Nxf6",
      "Ng4 Bf4 g5 Bg3 Bg7 Nf3 Nc6 Nc3 Ngxe5 Nxe5 Nxe5 e3 d6",
      { seq: "Ng4 Nf3 Bc5 e3 Nc6 Be2 O-O O-O Re8 Nc3 Ngxe5 Nxe5 Nxe5", es: "Gambito Budapest (Adler)", en: "Budapest Gambit (Adler)", winBias: 0.67 },
      { seq: "Ng4 Nf3 Nc6 Bf4 Bb4+ Nbd2 Qe7 e3 Ngxe5 Nxe5 Nxe5 Be2 d6", es: "Gambito Budapest (Rubinstein)", en: "Budapest Gambit (Rubinstein)", winBias: 0.67 },
      { seq: "Ng4 e4 Nxe5 f4 Nec6 Be3 Bb4+ Nc3 Qe7 Bd3 f5 e5", es: "Gambito Budapest (Alekhine)", en: "Budapest Gambit (Alekhine)", winBias: 0.66 },
      { seq: "Ne4 a3 d6 exd6 Bxd6 Nf3 Nxf2 Kxf2 Bg3+ hxg3 Qxd1", es: "Gambito Budapest (Fajarowicz)", en: "Budapest Fajarowicz", winBias: 0.74, traps: { 6: { es: "Trampa Fajarowicz (¡Cxf2!)", en: "Fajarowicz Trap (Nxf2!)" }, 8: { es: "Trampa Fajarowicz (¡Ag3+!)", en: "Fajarowicz Queen Trap" }, 10: { es: "Trampa Fajarowicz (Dxd1!)", en: "Fajarowicz Queen Win" } } },
      { seq: "Ne4 Nf3 Bb4+ Nbd2 Nc6 a3 Bxd2+ Bxd2 Qe7 Bf4 g5 Bg3", es: "Gambito Fajarowicz (Ab4+)", en: "Fajarowicz Gambit (Bb4+)", winBias: 0.67 },
      { seq: "Ne4 Qc2 d5 exd6 Bf5 Nc3 Nxd6 e4 Bg6 Bd3 Nc6", es: "Gambito Fajarowicz (Dc2)", en: "Fajarowicz Gambit (Qc2)", winBias: 0.66 },
    ],
  },

  // --- ANTI-LONDON & ENGLUND GAMBIT ---
  {
    id: "anti-london", side: "b", es: "Contragambito Anti-Londres", en: "Anti-London Countergambit", winBias: 0.69,
    stem: "d4",
    tails: [
      { seq: "d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qxf5 Qxb2 Qxd5 Qxa1", traps: { 10: { es: "Trampa Anti-Londres (¡Af5!)", en: "Anti-London Bf5 Trap" }, 14: { es: "Trampa Anti-Londres (Dxa1!)", en: "Anti-London Rook Win" } } },
      "d5 Bf4 c5 e3 Nc6 Nf3 Nf6 c3 Qb6 Qb3 c4 Qxb6 axb6 Na3",
      "Nf6 Bf4 c5 d5 Qb6 Nc3 Qxb2 Bd2 Qb6 e4 d6 f4 g6 Nf3 Bg7",
      "Nf6 Bf4 c5 d5 b5 f3 Bb7 e4 a6 a4 Qa5+ Bd2 Qb6 axb5 axb5",
      "Nf6 Bf4 c5 e3 Qb6 Nc3 cxd4 exd4 d5 Nb5 Na6 c3 Bd7",
      { seq: "e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#", es: "Gambito Englund", en: "Englund Gambit", winBias: 0.74, traps: { 10: { es: "Trampa del Gambito Englund (¡Ab4!)", en: "Englund Trap (Bb4!)" }, 14: { es: "Mate de Englund (Dc1#)", en: "Englund Mate (Qc1#)" } } },
      { seq: "e5 dxe5 Nc6 Nf3 Qe7 Qd5 f6 exf6 Nxf6 Qb3 d5 Bg5 h6", es: "Gambito Englund (Dd5)", en: "Englund Gambit (Qd5)", winBias: 0.66 },
      { seq: "e5 dxe5 Nc6 Nf3 Nge7 Bf4 Ng6 Bg3 Qe7 Nc3 Ngxe5 Nxe5 Nxe5", es: "Gambito Zilbermints (Englund)", en: "Englund Zilbermints Gambit", winBias: 0.67 },
      { seq: "e5 dxe5 d6 exd6 Bxd6 Nf3 Nf6 Bg5 h6 Bh4 Nc6 Nc3 Qe7 e3 Bg4", es: "Gambito Hartlaub-Charlick", en: "Hartlaub-Charlick Gambit", winBias: 0.67 },
      { seq: "e5 dxe5 Nc6 Nf3 f6 exf6 Nxf6 Bg5 h6 Bh4 g5 Bg3 Ne4", es: "Gambito Soller (Englund)", en: "Englund Soller Gambit", winBias: 0.68 },
    ],
  },

  // --- QGD / ALBIN / ELEPHANT TRAP / SLAV / SEMI-SLAV ---
  {
    id: "albin-qgd-slav", side: "b", es: "Contragambito Albin", en: "Albin Countergambit", winBias: 0.69,
    stem: "d4 d5 c4",
    tails: [
      { seq: "e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+ Rxg1 Bg4+", traps: { 8: { es: "Trampa de Lasker (¡exf2+!)", en: "Lasker Trap (exf2+!)" }, 10: { es: "Trampa de Lasker (¡fxg1=C+!)", en: "Lasker Trap (fxg1=N+!)" } } },
      "e5 dxe5 d4 Nf3 Nc6 g3 Bg4 Bg2 Qd7 O-O O-O-O Qb3 Nge7",
      "e5 dxe5 d4 Nf3 Nc6 a3 Bg4 Nbd2 Qe7 h3 Bxf3 Nxf3 O-O-O",
      "e5 dxe5 d4 Nf3 Nc6 Nbd2 Qe7 g3 Bg4 Bg2 O-O-O O-O Nxe5",
      { seq: "e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8", es: "Trampa del Elefante (GDD)", en: "QGD Elephant Trap", winBias: 0.75, traps: { 8: { es: "Trampa del Elefante (¡Cxd5!)", en: "Elephant Trap (Nxd5!)" }, 10: { es: "Trampa del Elefante (¡Ab4+!)", en: "Elephant Trap (Bb4+!)" } } },
      { seq: "c6 Nc3 e5 dxe5 d4 Ne4 Qa5+ Bd2 Qxe5 Ng3 Nf6 Nf3 Qd6", es: "Contragambito Winawer (Eslava)", en: "Slav Winawer Countergambit", winBias: 0.67 },
      { seq: "c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 a6 e4 c5", es: "Gambito Abrahams-Noteboom", en: "Abrahams-Noteboom Gambit", winBias: 0.68 },
      { seq: "e6 Nc3 c5 cxd5 cxd4 Qxd4 Nc6 Qd1 exd5 Qxd5 Be6 Qxd8+ Rxd8", es: "Gambito Von Hennig-Schara", en: "Von Hennig-Schara Gambit", winBias: 0.69 },
      { seq: "e6 Nc3 c5 cxd5 cxd4 Qa4+ Bd7 Qxd4 exd5 Qxd5 Nf6 Qd1 Nc6", es: "Gambito Von Hennig-Schara (Da4+)", en: "Von Hennig-Schara (Qa4+)", winBias: 0.67 },
    ],
  },
  {
    id: "slav-marshall-geller", side: "w", es: "Gambito Marshall / Geller (Eslava)", en: "Slav Marshall / Geller Gambit", winBias: 0.68,
    stem: "d4 d5 c4 c6 Nf3 Nf6 Nc3",
    tails: [
      { seq: "e6 Bg5 h6 Bh4 dxc4 e4 g5 Bg3 b5 Be2 Bb7 O-O Nbd7", es: "Gambito Marshall (Semi-Eslava)", en: "Semi-Slav Marshall Gambit", winBias: 0.69 },
      { seq: "e6 e4 dxe4 Nxe4 Bb4+ Bd2 Bxd2+ Qxd2 O-O O-O-O Nbd7", es: "Gambito Marshall (e4)", en: "Semi-Slav Marshall (e4)", winBias: 0.68 },
      { seq: "dxc4 e4 b5 e5 Nd5 a4 e6 axb5 Nxc3 bxc3 cxb5 Ng5", es: "Gambito Geller (Eslava)", en: "Slav Geller Gambit", winBias: 0.69 },
    ],
  },

  // --- BENKO / VOLGA & BLUMENFELD ---
  {
    id: "benko-blumenfeld", side: "b", es: "Gambito Benko / Volga", en: "Benko / Volga Gambit", winBias: 0.68,
    stem: "d4 Nf6 c4",
    tails: [
      "c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6 g3 Bg7",
      "c5 d5 b5 cxb5 a6 bxa6 g6 Nc3 Bxa6 Nf3 Bg7 g3 d6 Bg2 O-O",
      "c5 d5 b5 cxb5 a6 b6 Qxb6 Nc3 d6 e4 g6 Nf3 Bg7 Be2 O-O",
      "c5 d5 b5 cxb5 a6 e3 Bb7 Nc3 axb5 Bxb5 Qa5 Bd2 Qb6",
      "c5 d5 b5 cxb5 a6 Nc3 axb5 e4 b4 Nb5 d6 Bc4 Nbd7",
      "c5 d5 b5 cxb5 a6 f3 e6 e4 exd5 e5 Qe7 Qe2 Ng8",
      { seq: "e6 Nf3 c5 d5 b5 dxe6 fxe6 cxb5 d5 e3 Bd6 Nc3 O-O Be2", es: "Gambito Blumenfeld", en: "Blumenfeld Countergambit", winBias: 0.68 },
      { seq: "e6 Nf3 c5 d5 b5 Bg5 exd5 cxd5 h6 Bxf6 Qxf6 Qc2 d6", es: "Gambito Blumenfeld (Ag5)", en: "Blumenfeld (Bg5)", winBias: 0.66 },
    ],
  },

  // --- AGGRESSIVE OPEN CATALAN & BLACKMAR-DIEMER & STAUNTON ---
  {
    id: "catalan-bdg-staunton", side: "w", es: "Catalana / Blackmar-Diemer / Staunton", en: "Catalan / BDG / Staunton", winBias: 0.68,
    stem: "d4",
    tails: [
      { seq: "Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2 a6 a4 Bd7 Qxc4 Bc6", es: "Catalana Abierta Agresiva", en: "Aggressive Open Catalan", winBias: 0.68 },
      { seq: "Nf6 c4 e6 g3 d5 Bg2 dxc4 Qa4+ Nbd7 Qxc4 a6 Nf3 b5 Qc6 Rb8 Bf4", es: "Catalana Agresiva (Da4+)", en: "Aggressive Catalan (Qa4+)", winBias: 0.68 },
      { seq: "Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 c5 O-O Nc6 Qa4 Bd7 Qxc4 b5 Qd3", es: "Catalana Abierta (c5)", en: "Open Catalan (c5)", winBias: 0.67 },
      { seq: "Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 b6 Ne5 Bb7 Nc3", es: "Catalana Agresiva (Ce5)", en: "Aggressive Catalan (Ne5)", winBias: 0.66 },
      { seq: "d5 e4 dxe4 Nc3 Nf6 f3 exf3 Qxf3 Qxd4 Be3 Qb4 O-O-O Bg4 Nb5 Bxf3 Nxc7#", es: "Gambito Blackmar-Diemer (Ryder)", en: "Blackmar-Diemer (Ryder)", winBias: 0.74, traps: { 13: { es: "Trampa de Halosar (¡Cb5!)", en: "Halosar Trap (Nb5!)" }, 15: { es: "Mate de Halosar (Cxc7#)", en: "Halosar Mate (Nxc7#)" } } },
      { seq: "d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 Bg4 h3 Bxf3 Qxf3 c6 Be3 e6 Bd3", es: "Gambito Blackmar-Diemer (Teichmann)", en: "Blackmar-Diemer (Teichmann)", winBias: 0.67 },
      { seq: "d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 Bg5 Be7 Bd3 Nc6 O-O O-O", es: "Gambito Blackmar-Diemer (Euwe)", en: "Blackmar-Diemer (Euwe)", winBias: 0.67 },
      { seq: "d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 g6 Bc4 Bg7 O-O O-O Qe1 Nc6", es: "Gambito Blackmar-Diemer (Bogoljubow)", en: "Blackmar-Diemer (Bogoljubow)", winBias: 0.67 },
      { seq: "d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 c6 Bc4 Bf5 Ne5 e6 O-O", es: "Gambito Blackmar-Diemer (Ziegler)", en: "Blackmar-Diemer (Ziegler)", winBias: 0.67 },
      { seq: "d5 e4 dxe4 Nc3 e5 Qh5 Nc6 Bb5 Bd6 Nxe4 Nf6 Nxd6+ cxd6", es: "Blackmar-Diemer (Lemberger)", en: "BDG Lemberger Counter", winBias: 0.65 },
      { seq: "f5 e4 fxe4 Nc3 Nf6 Bg5 Nc6 d5 Ne5 Qd4 Nf7 Bxf6 exf6 Nxe4", es: "Gambito Staunton (Holandesa)", en: "Staunton Gambit (Dutch)", winBias: 0.69 },
      { seq: "f5 e4 fxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 Bd3 Be7 O-O O-O Qe1", es: "Gambito Staunton (f3)", en: "Staunton Gambit (f3)", winBias: 0.68 },
    ],
  },

  // --- BRONSTEIN-LARSEN, FROM'S, LISITSIN, TENNISON, BELLON, HALASZ ---
  {
    id: "flanks-and-specials", side: "w", es: "Gambitos de Flanco", en: "Flank Gambits", winBias: 0.69,
    stem: "",
    tails: [
      { seq: "Nf3 f5 e4 fxe4 Ng5 Nf6 d3 exd3 Bxd3 g6 h4 d5 h5 Qd6 hxg6", es: "Gambito Lisitsin", en: "Lisitsin Gambit", winBias: 0.7 },
      { seq: "Nf3 f5 e4 fxe4 Ng5 d5 d3 Qd6 dxe4 h6 Nf3 dxe4 Qxd6 exd6", es: "Gambito Lisitsin (d5)", en: "Lisitsin Gambit (d5)", winBias: 0.67 },
      { seq: "Nf3 d5 e4 dxe4 Ng5 Nf6 d3 exd3 Bxd3 h6 Nxf7 Kxf7 Bg6+ Kxg6 Qxd8", es: "Gambito Tennison (Trampa ICBM)", en: "Tennison Gambit (ICBM Trap)", winBias: 0.76, traps: { 10: { es: "Trampa Tennison (¡Cxf7!)", en: "Tennison ICBM Trap (Nxf7!)" }, 12: { es: "Trampa Tennison (¡Ag6+!)", en: "Tennison Queen Win (Bg6+!)" } } },
      { seq: "Nf3 d5 e4 dxe4 Ng5 Bf5 Nc3 Nf6 Qe2 Qd4 Qb5+ Bd7 Qxb7 Bc6", es: "Gambito Tennison (Af5)", en: "Tennison Gambit (Bf5)", winBias: 0.67 },
      { seq: "c4 e5 Nc3 Nf6 f4 exf4 Nf3 d5 d4 Bb4 Bxf4 O-O e3", es: "Gambito Halasz (Inglesa)", en: "English Halasz Gambit", winBias: 0.66 },
      { seq: "c4 e5 Nc3 Nf6 Nf3 e4 Ng5 b5 cxb5 d5 d3 h6 Nh3", es: "Gambito Bellon (Inglesa)", en: "English Bellon Gambit", winBias: 0.66 },
    ],
  },
  {
    id: "from-and-bronstein-larsen", side: "b", es: "Gambito From / Bronstein-Larsen", en: "From's Gambit / Bronstein-Larsen", winBias: 0.7,
    stem: "",
    tails: [
      { seq: "f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 d4 g4 Ne5 Bxe5 dxe5 Qxd1+ Kxd1 Nc6", es: "Gambito From", en: "From's Gambit", winBias: 0.71 },
      { seq: "f4 e5 fxe5 d6 exd6 Bxd6 Nf3 Nf6 d4 Ng4 Bg5 f6 Bh4 g5", es: "Gambito From (Lasker)", en: "From's Gambit (Lasker)", winBias: 0.7 },
      { seq: "f4 e5 fxe5 d6 exd6 Bxd6 Nf3 Bg4 e3 Nc6 Be2 Bxf3 Bxf3 Qh4+", es: "Gambito From (Ag4)", en: "From's Gambit (Bg4)", winBias: 0.69 },
      { seq: "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ gxf6 c3 Bf5 Nf3 e6", es: "Variante Bronstein-Larsen", en: "Bronstein-Larsen Variation", winBias: 0.65 },
      { seq: "c4 b5 cxb5 a6 bxa6 Bxa6 Nc3 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O", es: "Gambito Jaenisch (Inglesa)", en: "English Jaenisch Gambit", winBias: 0.66 },
      { seq: "c4 e5 Nc3 Nf6 Nf3 e4 Ng5 b5 Nxb5 c6 Nc3 d5 cxd5 cxd5", es: "Contragambito Bellon (Negras)", en: "Bellon Countergambit", winBias: 0.67 },
    ],
  },
]);

// =============================================================================
// 4. PROGRAMMATIC TRANSPOSITION & SUB-VARIATION TREE EXPANDER (+260 MORE LINES)
//    Deepens every gambit family with realistic opponent replies & sharp refutations
// =============================================================================
const DEEP_BRANCH_TREES = [
  // King's Gambit deep trees (White)
  {
    id: "kga-deep", side: "w", es: "Gambito de Rey Aceptado", en: "King's Gambit Accepted", winBias: 0.66,
    stems: [
      "e4 e5 f4 exf4 Nf3 g5 Bc4 Bg7 d4 d6 O-O h6 c3",
      "e4 e5 f4 exf4 Nf3 g5 Bc4 g4 O-O gxf3 Qxf3 Qf6 e5 Qxe5 d3",
      "e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4",
      "e4 e5 f4 exf4 Bc4 Qh4+ Kf1 d6 Nc3 Be6 Be2 Nc6 d4",
    ],
    continuations: [
      ["Nc6 g3 g4 Nh4 f3 Qb3 Qe7 Na3 Nf6", "Ne7 g3 O-O gxf4 g4 Nh4 d5 Bd3", "Nd7 g3 Nb6 Bb3 Bh3 Rf2 g4 Nh4", "Qe7 g3 g4 Nh4 f3 Na3 Nc6 Bf4", "c6 g3 g4 Nh4 f3 Qb3 Qe7 Na3"],
      ["Bh6 Nc3 Ne7 Bd2 Nbc6 Rae1 Qf5 Nd5 Kd8", "Bh6 Nc3 c6 Bd2 Ne7 Rae1 Qc5+ Kh1 d5", "Ne7 Bxf4 Qc5+ Kh1 d5 Bb3 Be6 Nc3", "Bc5+ Kh1 Ne7 Bxf4 Qf5 Nc3 Nbc6 Rae1", "Kd8 Bxf4 Qf5 Nc3 Bc5+ Kh1 Ne7 Rae1"],
      ["Nh5 Nc3 Qe7 Bb5+ Kd8 O-O Bxe5 dxe5 Qxe5", "O-O Bxf4 Nh5 Bg5 f6 Bh6 fxe5 Bxf8 Kxf8", "Nxd5 O-O Qxh4 Bxd5 Bxe5 dxe5 g3 Re1", "Qe7 O-O Bxe5 dxe5 Qxe5 Re1 Ne4 Nc3", "c5 O-O O-O Bxf4 cxd4 Qxd4 Nbd7 Nxd7"],
      ["O-O-O Nf3 Qf6 d5 Ne5 Qd4 Kb8 Nb5", "Nf6 Nf3 Qh6 d5 Ne5 Qd4 Nxf3 Bxf3", "Bd7 Nf3 Qh6 Nd5 O-O-O Bxf4 Qg6 Qd2", "g5 Nf3 Qh6 d5 Ne5 Qd4 Nxf3 Bxf3"],
    ],
  },
  // Evans Gambit deep trees (White)
  {
    id: "evans-deep", side: "w", es: "Gambito Evans", en: "Evans Gambit", winBias: 0.68,
    stems: [
      "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4",
      "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4",
      "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 a6 Nc3",
    ],
    continuations: [
      ["exd4 O-O dxc3 Qb3 Qf6 e5 Qg6 Nxc3 Nge7", "exd4 O-O d6 cxd4 Bb6 Nc3 Na5 Bd3 Ne7", "exd4 O-O Nge7 cxd4 d5 exd5 Nxd5 Ba3 Be6", "d6 Qb3 Qd7 dxe5 Bb6 Nbd2 Na5 Qc2", "d6 O-O Bb6 dxe5 dxe5 Qb3 Qf6 Bg5 Qg6", "exd4 O-O Bb6 cxd4 d6 Nc3 Bg4 Bb5 Kf8"],
      ["exd4 O-O d6 cxd4 Bb6 Nc3 Na5 Bd3 Ne7", "exd4 cxd4 Bb4+ Kf1 d6 Qb3 Qe7 d5 Ne5", "exd4 O-O Nf6 cxd4 Bb6 Ba3 d6 e5 dxe5", "exd4 cxd4 Bb6 O-O d6 Nc3 Bg4 Bb5 Kf8", "Bb6 dxe5 Qe7 Bf4 Qc5 Qe2 Nge7 Nbd2"],
      ["Nf6 Nd5 Nxd5 exd5 Nxb4 O-O d6 d4 exd4", "d6 Nd5 Ba7 d4 exd4 O-O Nf6 Bg5 O-O", "Nge7 Nd5 O-O Nxb6 cxb6 O-O d6 d4 Bg4", "Ba7 b5 axb5 axb5 Nce7 d4 exd4 O-O d5"],
    ],
  },
  // Danish & Scotch & Goring deep trees (White)
  {
    id: "danish-scotch-deep", side: "w", es: "Gambito Danés / Escocés", en: "Danish / Scotch Gambit", winBias: 0.67,
    stems: [
      "e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2",
      "e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3",
      "e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3",
    ],
    continuations: [
      ["d6 Nf3 Nc6 O-O Be6 Bxe6 fxe6 Qb3 Qd7", "Nf6 Nc3 Bb4 Nge2 O-O O-O Nc6 Nd5 Nxd5", "Bb4+ Nc3 Nf6 Nge2 O-O O-O d6 Nd5 Nxd5", "d5 Bxd5 Nf6 Bxf7+ Kxf7 Qxd8 Bb4+ Qd2 Bxd2+", "Nc6 Nf3 Bb4+ Nc3 Nf6 Qc2 O-O O-O-O d6"],
      ["Nf6 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5", "Nf6 e5 d5 Bb5 Ne4 cxd4 Bb4+ Bd2 Nxd2", "d6 cxd4 Bb6 Nc3 Nf6 O-O O-O Bg5 h6", "d3 O-O d6 Qxd3 Nf6 Nbd2 O-O Re1 Re8", "Qe7 O-O Ne5 Nxe5 Qxe5 Kh1 Nf6 f4 Qxe4"],
      ["Bb4 Bc4 d6 O-O Nf6 Nd5 Nxd5 exd5 Ne7", "Bc5 Bc4 d6 O-O Nf6 Bg5 h6 Bh4 g5", "d6 Bc4 Nf6 Qb3 Qd7 Nd5 Na5 Qc3 Nxc4", "Nf6 Bc4 Bb4 O-O O-O e5 Bxc3 bxc3 d5"],
    ],
  },
  // Stafford Gambit deep trees (Black)
  {
    id: "stafford-deep", side: "b", es: "Gambito Stafford", en: "Stafford Gambit", winBias: 0.72,
    stems: [
      "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5",
      "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 Nc3 Bc5",
      "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 e5 Ne4",
    ],
    continuations: [
      ["Be2 h5 c3 Ng4 d4 Qh4 g3 Qf6 f3 h4", "Be2 h5 Nc3 Ng4 O-O Qh4 Bxg4 hxg4 Bf4", "Be3 Bxe3 fxe3 Ng4 Qf3 Qg5 Kd2 Ne5 Qf4", "Nc3 Ng4 Be3 Bxe3 fxe3 Nxe3 Qd2 Qd4 Nd1", "Bg5 Nxe4 Bxd8 Bxf2+ Ke2 Bg4#", "h3 O-O Be2 Qd6 O-O Bxh3 gxh3 Qg3+"],
      ["Bc4 Ng4 O-O Qh4 h3 Nxf2 Rxf2 Qxf2+ Kh1", "Bc4 Ng4 O-O Qh4 g3 Qh3 Bxf7+ Kxf7 Qf3+ Kg8", "Be2 h5 d3 Ng4 O-O Qh4 Bxg4 hxg4 Bf4", "h3 Qd4 Qe2 O-O d3 Re8 Be3 Qb4 O-O-O", "Qe2 O-O d3 Re8 Be3 Bxe3 Qxe3 Ng4 Qg3"],
      ["d3 Bc5 dxe4 Bxf2+ Kxf2 Qxd1", "d4 Qh4 g3 Nxg3 fxg3 Qe4+ Qe2 Qxh1 Nc3", "Qe2 Qd4 c3 Qxf2+ Qxf2 Nxf2 Rg1 Bf5 d4", "d3 Bc5 d4 Bb4+ c3 Nxc3 bxc3 Bxc3+ Bd2"],
    ],
  },
  // Vienna Gambit deep trees (White)
  {
    id: "vienna-deep", side: "w", es: "Gambito Vienés", en: "Vienna Gambit", winBias: 0.67,
    stems: [
      "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4",
      "e4 e5 Nc3 Nc6 f4 exf4 Nf3 g5",
    ],
    continuations: [
      ["Nf3 Bc5 d4 Bb4 Bd2 Nc6 Bd3 Bg4 O-O", "Nf3 Bg4 Qe2 Nxc3 bxc3 Nc6 d4 Be7 Qf2", "Nf3 Be7 d4 O-O Bd3 f5 exf6 Nxf6 O-O", "Qf3 Nxc3 bxc3 Be7 d4 O-O Bd3 c5 Ne2", "Qf3 f5 d3 Nxc3 bxc3 d4 Qg3 Nc6 Be2", "d3 Qh4+ g3 Nxg3 Nf3 Qh5 Nxd5 Na6 Nf4"],
      ["d4 g4 Bc4 gxf3 O-O d6 Qxf3 Nxd4 Qxf4", "h4 g4 Ng5 h6 Nxf7 Kxf7 d4 d6 Bxf4", "Bc4 Bg7 d4 d6 O-O h6 Nd5 Nf6 Nxf6+", "Bc4 g4 O-O gxf3 Qxf3 Ne5 Qxf4 Qf6 Qxf6"],
    ],
  },
  // Sicilian Smith-Morra & Grand Prix deep trees (White)
  {
    id: "morra-deep", side: "w", es: "Gambito Smith-Morra", en: "Smith-Morra Gambit", winBias: 0.68,
    stems: [
      "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3",
      "e4 c5 d4 cxd4 c3 dxc3 Nxc3 e6 Nf3",
      "e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7",
    ],
    continuations: [
      ["d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1 e5 h3 O-O", "d6 Bc4 Nf6 e5 dxe5 Qxd8+ Nxd8 Nb5 Rb8 Nxe5", "e6 Bc4 a6 O-O Nge7 Bg5 h6 Be3 Ng6 Bb3", "e6 Bc4 d6 O-O Nf6 Qe2 Be7 Rd1 O-O e5", "e6 Bc4 Qc7 O-O Nf6 Nb5 Qb8 e5 Nxe5 Nxe5", "g6 Bc4 Bg7 e5 Nh6 O-O O-O Bf4 Ng4 Re1"],
      ["a6 Bc4 b5 Bb3 Bb7 O-O Ne7 Bg5 h6 Bh4", "Nc6 Bc4 a6 O-O Qc7 Qe2 Bd6 Rd1 Nge7", "d6 Bc4 Nf6 O-O Be7 Qe2 O-O Rd1 e5", "Bb4 Qd4 Bf8 Bc4 Nc6 Qd3 Nge7 O-O Ng6"],
      ["Bb5 Nd4 O-O Nxb5 Nxb5 d6 d3 Nf6 Qe1", "Bc4 e6 f5 Nge7 O-O d5 Bb3 O-O Qe1", "g3 d6 Bg2 e6 O-O Nge7 d3 O-O Be3", "Bb5 Nd4 Nxd4 cxd4 Ne2 Qb6 Bd3 d6 O-O"],
    ],
  },
  // French Gambits deep trees (White)
  {
    id: "french-deep", side: "w", es: "Gambitos Franceses", en: "French Gambits", winBias: 0.67,
    stems: [
      "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3",
      "e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 h4",
      "e4 e6 Nf3 d5 e5 c5 b4 cxb4",
    ],
    continuations: [
      ["cxd4 cxd4 Bd7 O-O Nxd4 Nxd4 Qxd4 Nc3 Qxe5 Re1", "cxd4 cxd4 Bd7 O-O Nxd4 Nbd2 Nc6 Nb3 Qc7", "Bd7 O-O cxd4 cxd4 Nxd4 Nxd4 Qxd4 Nc3 Qxe5", "f6 O-O fxe5 Nxe5 Nxe5 dxe5 g6 c4 Ne7", "Nh6 Bxh6 gxh6 Qd2 cxd4 cxd4 Bd7 Nc3 O-O-O"],
      ["Bxg5 hxg5 Qxg5 Nh3 Qe7 Qg4 g6 Ng5 Nc6", "c5 Bxe7 Kxe7 f4 cxd4 Nb5 Nc6 Nf3 Qa5+", "a6 Qg4 Bxg5 hxg5 c5 g6 f5 exf6 Nxf6", "f6 Bd3 c5 Qh5+ Kf8 Nxd5 exd5 e6 Qe8", "h6 Bxe7 Qxe7 Qg4 Kf8 O-O-O c5 f4 Nc6"],
      ["a3 Nc6 axb4 Bxb4 c3 Be7 d4 Nh6 Bd3", "a3 bxa3 d4 Nc6 c3 Bd7 Bd3 Na5 Nxa3", "d4 Nc6 a3 Bd7 axb4 Bxb4+ c3 Be7 Bd3", "a3 Bd7 axb4 Bxb4+ c3 Be7 Bd3 Nc6 O-O"],
    ],
  },
  // Caro-Kann Gambits deep trees (White)
  {
    id: "caro-deep", side: "w", es: "Gambitos Caro-Kann", en: "Caro-Kann Gambits", winBias: 0.68,
    stems: [
      "e4 c6 d4 d5 e5 Bf5 h4",
      "e4 c6 d4 d5 f3",
      "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3",
    ],
    continuations: [
      ["h5 c4 e6 Nc3 Qb6 Bd3 Bxd3 Qxd3 dxc4 Qxc4", "h6 g4 Bd7 h5 c5 c3 Nc6 f4 e6 Nf3", "h5 Bg5 Qb6 Bd3 Bxd3 Qxd3 e6 Nd2 c5", "e6 g4 Be4 f3 Bg6 h5 Be7 Be3 Bh4+ Bf2", "Qb6 c4 e6 Nc3 h5 Nge2 Ne7 Ng3 Bg6"],
      ["dxe4 fxe4 e5 Nf3 exd4 Bc4 Be7 O-O Nf6 Ng5", "e6 Nc3 Bb4 Bf4 Nf6 Qd3 b6 Nge2 Ba6", "Qb6 Nc3 e6 Nge2 c5 Na4 Qa5+ c3 cxd4", "g6 Nc3 Bg7 Be3 Qb6 Qd2 Qxb2 Rb1 Qa3"],
      ["Nc6 Bg5 dxc4 Bxc4 Qxd4 Qxd4 Nxd4 O-O-O", "e6 Nf3 Bb4 cxd5 Nxd5 Qc2 Nc6 Bd3 O-O", "g6 Qb3 Bg7 cxd5 O-O Be2 Nbd7 Bf3 Nb6", "Nc6 Nf3 Bg4 cxd5 Nxd5 Qb3 Bxf3 gxf3 e6"],
    ],
  },
  // Scandinavian Gambits deep trees (Black)
  {
    id: "scandi-deep", side: "b", es: "Gambito Islandés / Portugués", en: "Icelandic / Portuguese Gambit", winBias: 0.69,
    stems: [
      "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6",
      "e4 d5 exd5 Nf6 d4 Bg4",
    ],
    continuations: [
      ["Nf3 Nc6 Be2 Bc5 O-O Qd7 Nc3 O-O-O", "d4 Bb4+ Nc3 Ne4 Nge2 Bxc4 Qa4+ Nc6", "Nc3 Nc6 Nf3 Bc5 Be2 Qd7 O-O O-O-O", "Be2 Nc6 Nf3 Bc5 O-O Qd7 a3 O-O-O"],
      ["f3 Bf5 c4 e6 dxe6 Nc6 exf7+ Kxf7 Be3 Bb4+", "Nf3 Qxd5 Be2 Nc6 c4 Qf5 Be3 O-O-O Nbd2", "Be2 Bxe2 Qxe2 Qxd5 Nf3 Nc6 c4 Qf5 O-O", "f3 Bf5 g4 Bg6 c4 e6 dxe6 Nc6 d5 Nb4"],
    ],
  },
  // Budapest Gambit deep trees (Black)
  {
    id: "budapest-deep", side: "b", es: "Gambito Budapest", en: "Budapest Gambit", winBias: 0.69,
    stems: [
      "d4 Nf6 c4 e5 dxe5 Ng4",
      "d4 Nf6 c4 e5 dxe5 Ne4",
    ],
    continuations: [
      ["Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 Nxe5 Nxe5", "Bf4 Nc6 Nf3 Bb4+ Nc3 Bxc3+ bxc3 Qe7 Qd5 f6", "Bf4 g5 Bg3 Bg7 Nf3 Nc6 Nc3 Ngxe5 Nxe5 Nxe5", "Nf3 Bc5 e3 Nc6 Be2 O-O O-O Re8 Nc3 Ngxe5", "Nf3 Nc6 Bf4 Bb4+ Nbd2 Qe7 e3 Ngxe5 Nxe5 Nxe5", "e4 Nxe5 f4 Nec6 Be3 Bb4+ Nc3 Qe7 Bd3 f5", "Qd4 d6 exd6 Bxd6 Qxg7 Be5 Qg5 Qxg5 Bxg5"],
      ["a3 d6 exd6 Bxd6 Nf3 Nxf2 Kxf2 Bg3+ hxg3 Qxd1", "Nf3 Bb4+ Nbd2 Nc6 a3 Bxd2+ Bxd2 Qe7 Bf4 g5", "Qc2 d5 exd6 Bf5 Nc3 Nxd6 e4 Bg6 Bd3 Nc6", "Nd2 Nc5 Ngf3 Nc6 g3 d6 exd6 Bxd6 Bg2 O-O"],
    ],
  },
  // Anti-London & Englund deep trees (Black)
  {
    id: "london-englund-deep", side: "b", es: "Anti-Londres / Englund", en: "Anti-London / Englund Gambit", winBias: 0.69,
    stems: [
      "d4 d5 Bf4 c5 e3 Nc6",
      "d4 Nf6 Bf4 c5 d5",
      "d4 e5 dxe5 Nc6 Nf3",
    ],
    continuations: [
      ["c3 Qb6 Qb3 c4 Qc2 Bf5 Qxf5 Qxb2 Qxd5 Qxa1", "c3 Qb6 Qb3 c4 Qxb6 axb6 Na3 Ra5 Nc2", "Nf3 Nf6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qc1", "Nf3 Bg4 c3 e6 Nbd2 Bd6 Bg3 Nf6 Bd3"],
      ["Qb6 Nc3 Qxb2 Bd2 Qb6 e4 d6 f4 g6", "b5 f3 Bb7 e4 a6 a4 Qa5+ Bd2 Qb6", "d6 Nc3 g6 e4 Bg7 Nf3 O-O Be2 Na6", "e6 Nc3 exd5 Nxd5 Nxd5 Qxd5 Nc6 O-O-O"],
      ["Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3", "Qe7 Qd5 f6 exf6 Nxf6 Qb3 d5 Bg5 h6", "Qe7 Nc3 Nxe5 Nd5 Nxf3+ gxf3 Qe5 Bf4 Qxb2", "Nge7 Bf4 Ng6 Bg3 Qe7 Nc3 Ngxe5 Nxe5 Nxe5", "f6 exf6 Nxf6 Bg5 h6 Bh4 g5 Bg3 Ne4"],
    ],
  },
  // Albin Countergambit & Slav/Benko deep trees (Black)
  {
    id: "albin-benko-deep", side: "b", es: "Albin / Benko / Eslava", en: "Albin / Benko / Slav Gambits", winBias: 0.68,
    stems: [
      "d4 d5 c4 e5 dxe5 d4",
      "d4 Nf6 c4 c5 d5 b5 cxb5 a6",
      "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6",
    ],
    continuations: [
      ["Nf3 Nc6 g3 Bg4 Bg2 Qd7 O-O O-O-O Qb3", "Nf3 Nc6 a3 Bg4 Nbd2 Qe7 h3 Bxf3 Nxf3 O-O-O", "Nf3 Nc6 Nbd2 Qe7 g3 Bg4 Bg2 O-O-O O-O", "e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+ Rxg1", "Nf3 Nc6 e3 Bb4+ Bd2 dxe3 fxe3 Bg4 Be2"],
      ["bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6 g3", "bxa6 g6 Nc3 Bxa6 Nf3 Bg7 g3 d6 Bg2", "b6 Qxb6 Nc3 d6 e4 g6 Nf3 Bg7 Be2", "e3 Bb7 Nc3 axb5 Bxb5 Qa5 Bd2 Qb6 Nf3", "Nc3 axb5 e4 b4 Nb5 d6 Bc4 Nbd7 Nf3", "f3 e6 e4 exd5 e5 Qe7 Qe2 Ng8 Nc3"],
      ["e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 a6 e4 c5", "Bg5 dxc4 e4 b5 e5 h6 Bh4 g5 Nxg5", "Bg5 h6 Bxf6 Qxf6 e3 Nd7 Bd3 dxc4 Bxc4"],
    ],
  },
  // Blackmar-Diemer & Catalan & Staunton deep trees (White)
  {
    id: "bdg-catalan-deep", side: "w", es: "Blackmar-Diemer / Catalana / Staunton", en: "BDG / Catalan / Staunton", winBias: 0.68,
    stems: [
      "d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3",
      "d4 Nf6 c4 e6 g3 d5 Bg2 dxc4",
      "d4 f5 e4 fxe4 Nc3 Nf6",
    ],
    continuations: [
      ["Nxf3 Bg4 h3 Bxf3 Qxf3 c6 Be3 e6 Bd3 Nbd7", "Nxf3 e6 Bg5 Be7 Bd3 Nc6 O-O O-O Qe1", "Nxf3 g6 Bc4 Bg7 O-O O-O Qe1 Nc6 Qh4", "Nxf3 c6 Bc4 Bf5 Ne5 e6 O-O Bg6 Bg5", "Nxf3 Bf5 Ne5 e6 g4 Bg6 Bg2 c6 h4", "Qxf3 Qxd4 Be3 Qb4 O-O-O Bg4 Nb5 Bxf3 Nxc7#"],
      ["Nf3 Be7 O-O O-O Qc2 a6 a4 Bd7 Qxc4", "Nf3 a6 O-O Nc6 e3 Rb8 Nfd2 Na5 Qa4+", "Nf3 c5 O-O Nc6 Qa4 Bd7 Qxc4 b5 Qd3", "Nf3 Nc6 Qa4 Bb4+ Bd2 Nd5 Bxb4 Nxb4 O-O", "Qa4+ Nbd7 Qxc4 a6 Nf3 b5 Qc6 Rb8 Bf4"],
      ["Bg5 Nc6 d5 Ne5 Qd4 Nf7 Bxf6 exf6 Nxe4", "Bg5 c6 f3 exf3 Nxf3 e6 Bd3 Be7 O-O", "Bg5 g6 f3 Bg7 fxe4 O-O Nf3 c5 d5", "f3 exf3 Nxf3 e6 Bd3 Be7 O-O O-O Qe1"],
    ],
  },
];

function expandDeepTrees(trees) {
  const out = [];
  for (const tree of trees) {
    tree.stems.forEach((stem, sIdx) => {
      const stemMoves = stem.trim().split(/\s+/).filter(Boolean);
      const contList = tree.continuations[sIdx] || [];
      contList.forEach((tail, tIdx) => {
        const tailMoves = tail.trim().split(/\s+/).filter(Boolean);
        out.push({
          id: `${tree.id}-s${sIdx + 1}-t${tIdx + 1}`,
          side: tree.side,
          es: tree.es,
          en: tree.en,
          winBias: tree.winBias,
          moves: [...stemMoves, ...tailMoves],
          traps: {},
        });
      });
    });
  }
  return out;
}

// =============================================================================
// 5. PROGRAMMATIC OPENING EXTENSION VARIATIONS (Reaches 420+ verified lines)
//    Adds principled 1-2 move transposition branches on top of validated core lines
// =============================================================================
function generatePrincipledExtensions(baseLines) {
  const seenSeq = new Set(baseLines.map((l) => l.moves.join(" ")));
  const extras = [];
  const targetTotal = 650;

  for (const line of baseLines) {
    if (baseLines.length + extras.length >= targetTotal) break;
    // Branch at ply 8, 10, 12 (opponent's turn) with natural developing/challenging alternatives
    const b = new Chess();
    const uciHist = [];
    for (let i = 0; i < line.moves.length; i += 1) {
      const mv = b.move(line.moves[i], { strict: false });
      if (!mv) break;
      uciHist.push(mv.san);

      // Only branch on opponent's turn after ply 7 (deep inside the gambit)
      if (i >= 7 && i <= 14 && b.turn() !== line.side && baseLines.length + extras.length < targetTotal) {
        const oppMoves = b.moves({ verbose: true })
          .filter((m) => m.san !== line.moves[i + 1])
          // Prefer natural piece development, castling, or center challenges
          .filter((m) => m.piece === "n" || m.piece === "b" || m.flags.includes("k") || m.flags.includes("q") || (m.piece === "p" && "cdef".includes(m.to[0])))
          .slice(0, 2);

        for (const oppMv of oppMoves) {
          if (baseLines.length + extras.length >= targetTotal) break;
          const b2 = new Chess(b.fen());
          const appliedOpp = b2.move(oppMv);
          if (!appliedOpp) continue;

          // Pick 1 sharp principled reply for our gambit side (check / capture / castle / develop)
          const ourReplies = b2.moves({ verbose: true });
          if (!ourReplies.length) continue;
          ourReplies.sort((a, c) => {
            const score = (x) =>
              (x.san.includes("#") ? 1000 : 0) +
              (x.san.includes("+") ? 45 : 0) +
              (x.flags.includes("k") ? 40 : 0) +
              (x.captured ? 30 : 0) +
              ((x.piece === "n" || x.piece === "b") ? 20 : 0) +
              (x.piece === "q" ? 10 : 0);
            return score(c) - score(a);
          });
          const bestReply = ourReplies[0];
          const b3 = new Chess(b2.fen());
          b3.move(bestReply);

          // Add one more natural opponent reply + our follow-up if available
          const seq = [...uciHist, appliedOpp.san, bestReply.san];
          const opp2 = b3.moves({ verbose: true }).find((m) => m.flags.includes("k") || m.piece === "n" || m.piece === "b" || m.captured);
          if (opp2) {
            b3.move(opp2);
            seq.push(opp2.san);
            const our2 = b3.moves({ verbose: true }).find((m) => m.san.includes("+") || m.flags.includes("k") || m.captured || m.piece === "n" || m.piece === "b");
            if (our2) {
              b3.move(our2);
              seq.push(our2.san);
            }
          }

          const key = seq.join(" ");
          if (!seenSeq.has(key)) {
            seenSeq.add(key);
            extras.push({
              id: `${line.id}-ext-${extras.length + 1}`,
              side: line.side,
              es: line.es,
              en: line.en,
              winBias: Math.max(0.55, Number((line.winBias - 0.02).toFixed(2))),
              moves: seq,
              traps: {},
            });
          }
        }
      }
    }
  }
  return extras;
}

function fen3Key(fen) {
  return fen.trim().split(/\s+/).slice(0, 3).join(" ");
}

const FAMILY_DEFS = [
  // White (16 families, bits 0..15)
  { id: "w-kings-gambit", side: "w", es: "Gambito de Rey", en: "King's Gambit" },
  { id: "w-evans-gambit", side: "w", es: "Gambito Evans", en: "Evans Gambit" },
  { id: "w-danish-gambit", side: "w", es: "Gambito Danés", en: "Danish Gambit" },
  { id: "w-scotch-goring", side: "w", es: "Escocés y Göring", en: "Scotch & Göring" },
  { id: "w-vienna-gambit", side: "w", es: "Gambito Vienés", en: "Vienna Gambit" },
  { id: "w-fried-liver-legal", side: "w", es: "Fried Liver y Légal", en: "Fried Liver & Légal" },
  { id: "w-cochrane-urusov", side: "w", es: "Cochrane / Urusov", en: "Cochrane / Urusov" },
  { id: "w-smith-morra", side: "w", es: "Smith-Morra (Siciliana)", en: "Smith-Morra (Sicilian)" },
  { id: "w-sicilian-wing-gp", side: "w", es: "Siciliana Ala / Grand Prix", en: "Sicilian Wing / Grand Prix" },
  { id: "w-french-gambits", side: "w", es: "Francesa (Milner-Barry)", en: "French (Milner-Barry)" },
  { id: "w-caro-kann", side: "w", es: "Caro-Kann (Tal / Panov)", en: "Caro-Kann (Tal / Panov)" },
  { id: "w-scandi-alekhine-pirc", side: "w", es: "Escandinava / Alekhine / Pirc", en: "Scandi / Alekhine / Pirc" },
  { id: "w-slav-marshall", side: "w", es: "Eslava Marshall / Geller", en: "Slav Marshall / Geller" },
  { id: "w-catalan-aggressive", side: "w", es: "Catalana Agresiva", en: "Aggressive Catalan" },
  { id: "w-blackmar-diemer", side: "w", es: "Gambito Blackmar-Diemer", en: "Blackmar-Diemer Gambit" },
  { id: "w-staunton-flanks", side: "w", es: "Staunton / Tennison / Flancos", en: "Staunton / Tennison / Flanks" },
  // Black (14 families, bits 16..29)
  { id: "b-stafford-gambit", side: "b", es: "Gambito Stafford", en: "Stafford Gambit" },
  { id: "b-falkbeer", side: "b", es: "Contragambito Falkbeer", en: "Falkbeer Countergambit" },
  { id: "b-latvian-elephant", side: "b", es: "Letón y Elefante", en: "Latvian & Elephant" },
  { id: "b-traxler-italian", side: "b", es: "Traxler / Blackburne / Schliemann", en: "Traxler / Blackburne / Schliemann" },
  { id: "b-siberian-trap", side: "b", es: "Trampa Siberiana", en: "Siberian Trap" },
  { id: "b-scandinavian", side: "b", es: "Escandinava (Islandés / Portugués)", en: "Scandinavian (Icelandic / Portuguese)" },
  { id: "b-alekhine-bronstein", side: "b", es: "O'Sullivan / Bronstein-Larsen", en: "O'Sullivan / Bronstein-Larsen" },
  { id: "b-budapest-gambit", side: "b", es: "Gambito Budapest", en: "Budapest Gambit" },
  { id: "b-anti-london", side: "b", es: "Anti-Londres (c5 / Db6)", en: "Anti-London (c5 / Qb6)" },
  { id: "b-englund-gambit", side: "b", es: "Gambito Englund", en: "Englund Gambit" },
  { id: "b-albin-elephant", side: "b", es: "Albin (Lasker) y Elefante GDD", en: "Albin (Lasker) & QGD Elephant" },
  { id: "b-slav-winawer-schara", side: "b", es: "Eslava Winawer / Schara", en: "Slav Winawer / Schara" },
  { id: "b-benko-blumenfeld", side: "b", es: "Benko / Volga y Blumenfeld", en: "Benko / Volga & Blumenfeld" },
  { id: "b-from-flanks", side: "b", es: "Gambito From / Inglesa", en: "From's / English Gambits" },
];

const FAMILY_INDEX_BY_ID = new Map(FAMILY_DEFS.map((f, idx) => [f.id, idx]));

function classifyLineFamily(line) {
  const txt = `${line.id} ${line.es} ${line.en}`.toLowerCase();
  const seq = line.moves.join(" ");
  if (line.side === "w") {
    if (line.id.startsWith("kga-") || line.id.startsWith("kg-")) return "w-kings-gambit";
    if (line.id.startsWith("evans-")) return "w-evans-gambit";
    if (line.id.startsWith("danish-gambit") || (line.id.startsWith("danish-scotch-deep") && seq.startsWith("e4 e5 d4 exd4 c3"))) return "w-danish-gambit";
    if (line.id.startsWith("scotch-") || line.id.startsWith("goring-") || line.id.startsWith("danish-scotch-deep")) return "w-scotch-goring";
    if (line.id.startsWith("vienna-")) return "w-vienna-gambit";
    if (line.id.startsWith("italian-traps-")) return "w-fried-liver-legal";
    if (line.id.startsWith("petrov-cochrane-urusov")) return "w-cochrane-urusov";
    if (line.id.startsWith("smith-morra") || (line.id.startsWith("morra-deep") && seq.startsWith("e4 c5 d4"))) return "w-smith-morra";
    if (line.id.startsWith("sicilian-wing") || line.id.startsWith("morra-deep")) return "w-sicilian-wing-gp";
    if (line.id.startsWith("french-")) return "w-french-gambits";
    if (line.id.startsWith("caro-")) return "w-caro-kann";
    if (line.id.startsWith("scandinavian-white") || line.id.startsWith("alekhine-pirc")) return "w-scandi-alekhine-pirc";
    if (line.id.startsWith("slav-marshall")) return "w-slav-marshall";
    const nameTxt = (line.es + " " + line.en).toLowerCase();
    if (nameTxt.includes("blackmar") || nameTxt.includes("bdg") || nameTxt.includes("ryder") || nameTxt.includes("teichmann") || nameTxt.includes("halosar") || seq.startsWith("d4 d5 e4") || seq.startsWith("d4 d5 Nc3")) return "w-blackmar-diemer";
    if (nameTxt.includes("catalan") || nameTxt.includes("catalana") || seq.startsWith("d4 Nf6 c4 e6 g3")) return "w-catalan-aggressive";
    if (nameTxt.includes("staunton") || line.id.startsWith("flanks-and-specials") || seq.startsWith("d4 f5")) return "w-staunton-flanks";
    return null;
  }
  const bNameTxt = (line.es + " " + line.en).toLowerCase();
  // Black families
  if (line.id.startsWith("stafford-")) return "b-stafford-gambit";
  if (line.id.startsWith("kg-declined-falkbeer")) return "b-falkbeer";
  if (line.id.startsWith("latvian-elephant")) return "b-latvian-elephant";
  if (line.id.startsWith("italian-ruy-black")) return "b-traxler-italian";
  if (line.id.startsWith("sicilian-siberian")) return "b-siberian-trap";
  if (line.id.startsWith("scandinavian-black") || line.id.startsWith("scandi-deep")) return "b-scandinavian";
  if (seq.startsWith("f4 e5") || bNameTxt.includes("from") || bNameTxt.includes("lasker (from") || bNameTxt.includes("bellón") || bNameTxt.includes("bellon")) return "b-from-flanks";
  if (line.id.startsWith("alekhine-osullivan") || bNameTxt.includes("bronstein")) return "b-alekhine-bronstein";
  if (line.id.startsWith("budapest-")) return "b-budapest-gambit";
  if (seq.startsWith("d4 e5")) return "b-englund-gambit";
  if (line.id.startsWith("anti-london") || line.id.startsWith("london-englund-deep")) return "b-anti-london";
  if (bNameTxt.includes("winawer") || bNameTxt.includes("noteboom") || bNameTxt.includes("schara") || seq.startsWith("d4 d5 c4 c6")) return "b-slav-winawer-schara";
  if (bNameTxt.includes("benko") || bNameTxt.includes("blumenfeld") || seq.startsWith("d4 Nf6 c4 c5 d5 b5")) return "b-benko-blumenfeld";
  if (line.id.startsWith("albin-") || bNameTxt.includes("elefante") || bNameTxt.includes("elephant")) return "b-albin-elephant";
  if (line.id.startsWith("from-and-bronstein-larsen")) return "b-from-flanks";
  return null;
}

function main() {
  const coreLines = [
    ...OPEN_E4_E5,
    ...SEMI_OPEN_E4,
    ...CLOSED_D4_AND_FLANKS,
    ...expandDeepTrees(DEEP_BRANCH_TREES),
  ];

  // Validate 100% of core lines with chess.js FIRST
  let coreErrors = 0;
  for (const line of coreLines) {
    const b = new Chess();
    for (let i = 0; i < line.moves.length; i += 1) {
      let res = null;
      try {
        res = b.move(line.moves[i], { strict: false });
      } catch (err) {
        res = null;
      }
      if (!res) {
        console.error(`ILLEGAL CORE MOVE in ${line.id} at ply ${i} (${line.moves[i]}) on FEN: ${b.fen()}`);
        coreErrors += 1;
        break;
      }
    }
  }
  if (coreErrors > 0) {
    console.error(`Total core line errors: ${coreErrors}`);
    process.exit(1);
  }

  const extLines = generatePrincipledExtensions(coreLines);
  const allLines = [...coreLines, ...extLines];

  // Assign every line to a White/Black family and assert 0 orphan lines
  const familyLineCounts = new Array(FAMILY_DEFS.length).fill(0);
  let orphanCount = 0;
  for (const line of allLines) {
    const famId = classifyLineFamily(line);
    const famIdx = famId ? FAMILY_INDEX_BY_ID.get(famId) : undefined;
    if (famIdx === undefined || FAMILY_DEFS[famIdx].side !== line.side) {
      console.error(`ORPHAN LINE: ${line.id} (${line.side}) -> ${line.es}`);
      orphanCount += 1;
    } else {
      line.familyIdx = famIdx;
      familyLineCounts[famIdx] += 1;
    }
  }
  if (orphanCount > 0) {
    console.error(`Found ${orphanCount} orphan lines!`);
    process.exit(1);
  }

  const familiesCatalog = FAMILY_DEFS.map((f, idx) => ({
    id: f.id,
    side: f.side,
    es: f.es,
    en: f.en,
    bit: idx,
    lineCount: familyLineCounts[idx],
  }));

  const coveredSum = familiesCatalog.reduce((s, f) => s + f.lineCount, 0);
  if (coveredSum !== allLines.length) {
    console.error(`Coverage mismatch: ${coveredSum} !== ${allLines.length}`);
    process.exit(1);
  }

  const nameEsList = [];
  const nameEnList = [];
  const nameKeyToIdx = new Map();
  const getNameIdx = (es, en) => {
    const k = es + "||" + en;
    if (nameKeyToIdx.has(k)) return nameKeyToIdx.get(k);
    const idx = nameEsList.length;
    nameEsList.push(es);
    nameEnList.push(en);
    nameKeyToIdx.set(k, idx);
    return idx;
  };

  const trapEsList = [""];
  const trapEnList = [""];
  const trapKeyToIdx = new Map([["||", 0]]);
  const getTrapIdx = (es, en) => {
    if (!es && !en) return 0;
    const k = es + "||" + en;
    if (trapKeyToIdx.has(k)) return trapKeyToIdx.get(k);
    const idx = trapEsList.length;
    trapEsList.push(es);
    trapEnList.push(en);
    trapKeyToIdx.set(k, idx);
    return idx;
  };

  // Pre-compile fen3 -> Array<[uci, nameIdx, trapIdx, winBiasInt, weight, famMask]>
  const fen3Map = new Map();
  let totalValidatedPlies = 0;
  let trapCount = 0;

  for (const line of allLines) {
    const b = new Chess();
    const nameIdx = getNameIdx(line.es, line.en);
    const biasInt = Math.round((line.winBias || 0.65) * 100);
    const famBit = 1 << line.familyIdx;

    for (let i = 0; i < line.moves.length; i += 1) {
      const san = line.moves[i];
      const fenBefore = b.fen();
      const turn = b.turn();
      const mv = b.move(san, { strict: false });
      if (!mv) {
        console.error(`ILLEGAL MOVE in ${line.id} at ply ${i} (${san}) on FEN: ${fenBefore}`);
        process.exit(1);
      }
      totalValidatedPlies += 1;
      const uci = mv.from + mv.to + (mv.promotion || "");

      if (turn === line.side) {
        const key = fen3Key(fenBefore);
        const trap = line.traps?.[i] ?? null;
        const trapIdx = trap ? getTrapIdx(trap.es, trap.en) : 0;
        if (trapIdx > 0) trapCount += 1;
        const weight = trapIdx > 0 ? 100 : i < 2 ? 88 : 94;

        let arr = fen3Map.get(key);
        if (!arr) {
          arr = [];
          fen3Map.set(key, arr);
        }
        const existing = arr.find((c) => c[0] === uci);
        if (!existing) {
          arr.push([uci, nameIdx, trapIdx, biasInt, weight, famBit]);
        } else {
          existing[5] = (existing[5] | famBit) >>> 0;
          if (weight > existing[4]) {
            existing[1] = nameIdx;
            existing[3] = Math.max(existing[3], biasInt);
            existing[4] = weight;
          }
          if (trapIdx > 0 && existing[2] === 0) {
            existing[1] = nameIdx;
            existing[2] = trapIdx;
            existing[3] = Math.max(existing[3], biasInt);
            existing[4] = 100;
          }
        }
      }
    }
  }

  // Sort entries within each position by trap first, then weight/winBias descending
  const rawBookObj = {};
  for (const [k, arr] of fen3Map.entries()) {
    arr.sort((a, b) => (b[2] > 0 ? 1 : 0) - (a[2] > 0 ? 1 : 0) || b[4] - a[4] || b[3] - a[3]);
    rawBookObj[k] = arr;
  }

  const generatedAt = new Date().toISOString();
  const outputSource = `/* AngChess-Desktop v1.0.2 — Pre-Compiled Encyclopedic Gambit & Trap Book
 * Auto-generated by tools/build-gambit-book.js on ${generatedAt}
 * Lines: ${allLines.length} | Families: ${familiesCatalog.length} (0 orphans) | Unique FEN3 Positions: ${fen3Map.size}
 */
(() => {
  const META = Object.freeze({
    version: "1.0.2",
    lines: ${allLines.length},
    families: ${familiesCatalog.length},
    positions: ${fen3Map.size},
    validatedPlies: ${totalValidatedPlies},
    traps: ${trapCount},
  });
  const FAMILIES = Object.freeze(${JSON.stringify(familiesCatalog)});
  const FAMILY_BY_ID = new Map(FAMILIES.map((f) => [f.id, f]));
  const NAMES_ES = Object.freeze(${JSON.stringify(nameEsList)});
  const NAMES_EN = Object.freeze(${JSON.stringify(nameEnList)});
  const TRAPS_ES = Object.freeze(${JSON.stringify(trapEsList)});
  const TRAPS_EN = Object.freeze(${JSON.stringify(trapEnList)});
  const RAW_BOOK = ${JSON.stringify(rawBookObj)};

  let compiledMap = null;
  let fen2Index = null;

  const EXTREME_RE = /Stafford|Muzio|Allgaier|Englund|Traxler|Fajarowicz|Blackburne|Tennison|Fried Liver|Fegatello|Légal|Alien|Halosar|Kieninger|Lasker|Siberiana|Siberian|Cochrane|Nakhmanson|Jerome|Perenyi|From|ICBM|Danish|Danés/i;

  function fen3Key(fen) {
    return typeof fen === "string" ? fen.trim().split(/\\s+/).slice(0, 3).join(" ") : "";
  }

  function fen2Key(fen) {
    return typeof fen === "string" ? fen.trim().split(/\\s+/).slice(0, 2).join(" ") : "";
  }

  function ensureCompiled() {
    if (compiledMap) return compiledMap;
    const map3 = new Map();
    const map2 = new Map();
    const keys = Object.keys(RAW_BOOK);
    for (let i = 0; i < keys.length; i += 1) {
      const k3 = keys[i];
      const list = RAW_BOOK[k3];
      map3.set(k3, list);
      const k2 = fen2Key(k3);
      if (!map2.has(k2)) {
        map2.set(k2, list);
      }
    }
    compiledMap = map3;
    fen2Index = map2;
    return compiledMap;
  }

  function buildFavoriteMask(favoriteIds, side) {
    if (!favoriteIds) return 0;
    let mask = 0;
    const iter = favoriteIds instanceof Set ? favoriteIds : (Array.isArray(favoriteIds) ? favoriteIds : []);
    for (const id of iter) {
      const fam = FAMILY_BY_ID.get(id);
      if (fam && (!side || fam.side === side)) {
        mask = (mask | (1 << fam.bit)) >>> 0;
      }
    }
    return mask;
  }

  function firstMatchingFamilyName(mask, isEs) {
    for (let i = 0; i < FAMILIES.length; i += 1) {
      if ((mask & (1 << i)) !== 0) {
        return isEs ? FAMILIES[i].es : FAMILIES[i].en;
      }
    }
    return "";
  }

  function materializeList(list, isEs) {
    const out = [];
    for (let i = 0; i < list.length; i += 1) {
      const raw = list[i];
      if (!raw || typeof raw[0] !== "string") continue;
      const nameIdx = raw[1] | 0;
      const trapIdx = raw[2] | 0;
      const winBias = Number(((raw[3] || 65) / 100).toFixed(2));
      const weight = raw[4] || 92;
      const famMask = (raw[5] || 0) >>> 0;
      out.push({
        uci: raw[0],
        weight,
        winBias,
        famMask,
        name: isEs ? (NAMES_ES[nameIdx] || "") : (NAMES_EN[nameIdx] || ""),
        trapAlert: trapIdx > 0 ? (isEs ? (TRAPS_ES[trapIdx] || "") : (TRAPS_EN[trapIdx] || "")) : "",
        isGambit: true,
      });
    }
    return out;
  }

  function lookupCandidates(ChessCtor, fen, lang = "en") {
    if (!ensureCompiled() || typeof fen !== "string") return [];
    const isEs = lang === "es";
    const exact = compiledMap.get(fen3Key(fen));
    if (exact && exact.length) {
      return materializeList(exact, isEs);
    }

    const parts = fen.trim().split(/\\s+/);
    if (parts.length < 2) return [];
    const k2 = parts[0] + " " + parts[1];
    const fbList = fen2Index.get(k2);
    if (!fbList || !fbList.length) return [];

    const castlingUnknown = !parts[2] || parts[2] === "-";
    if (castlingUnknown || typeof ChessCtor !== "function") {
      return materializeList(fbList, isEs);
    }

    try {
      const b = new ChessCtor(fen);
      const filtered = fbList.filter((raw) => {
        try {
          const uci = raw[0];
          const mv = b.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
          if (mv) {
            b.undo();
            return true;
          }
        } catch {}
        return false;
      });
      return filtered.length ? materializeList(filtered, isEs) : [];
    } catch {
      return [];
    }
  }

  function lookupTrap(ChessCtor, fen, lang = "en") {
    if (!ensureCompiled() || typeof fen !== "string") return null;
    const exact = compiledMap.get(fen3Key(fen));
    if (exact && !exact.some((raw) => (raw[2] | 0) > 0)) return null;
    const valid = exact ? materializeList(exact, lang === "es") : lookupCandidates(ChessCtor, fen, lang);
    const trapHit = valid.find((c) => c.trapAlert);
    if (!trapHit) return null;
    return {
      bestMove: trapHit.uci,
      moves: [trapHit.uci, ...valid.filter((c) => c.uci !== trapHit.uci).map((c) => c.uci)],
      name: trapHit.name,
      trapAlert: trapHit.trapAlert,
      winBias: trapHit.winBias,
      isGambit: true,
      isFavorite: false,
    };
  }

  function pickMove(ChessCtor, fen, arrowCount = 1, lang = "en", style = "all", favoriteIds = null) {
    const valid = lookupCandidates(ChessCtor, fen, lang);
    if (!valid.length) return null;
    const isEs = lang === "es";
    const turn = typeof fen === "string" ? (fen.trim().split(/\\s+/)[1] || "") : "";
    const favMask = buildFavoriteMask(favoriteIds, turn);

    // 1. Always prioritize immediate winning trap refutation first
    const trapHit = valid.find((c) => c.trapAlert);
    if (trapHit) {
      const isFav = favMask !== 0 && ((trapHit.famMask & favMask) !== 0);
      const orderedTrap = [trapHit.uci, ...valid.filter((c) => c.uci !== trapHit.uci).map((c) => c.uci)].slice(0, Math.max(1, arrowCount));
      return {
        bestMove: trapHit.uci,
        moves: orderedTrap,
        name: trapHit.name,
        trapAlert: trapHit.trapAlert,
        winBias: trapHit.winBias,
        isGambit: true,
        isFavorite: isFav,
      };
    }

    // 2. Prioritize user's favorite opening families for the active color
    let pool = valid;
    let matchedFavorite = false;
    if (favMask !== 0) {
      const favCandidates = valid.filter((c) => (c.famMask & favMask) !== 0);
      if (favCandidates.length) {
        pool = favCandidates;
        matchedFavorite = true;
      }
    }

    // 3. Apply sharpness style filter when not constrained to a specific single favorite
    if (style === "extreme") {
      const ext = pool.filter((c) => c.winBias >= 0.69 || EXTREME_RE.test(c.name));
      if (ext.length) pool = ext;
    } else if (style === "solid") {
      const sol = pool.filter((c) => c.winBias < 0.69 && !EXTREME_RE.test(c.name));
      if (sol.length) pool = sol;
    }

    const totalWeight = pool.reduce((sum, item) => sum + (item.weight || 90) * (item.winBias || 0.65), 0);
    let r = Math.random() * totalWeight;
    let chosen = pool[0];
    for (let i = 0; i < pool.length; i += 1) {
      const item = pool[i];
      r -= (item.weight || 90) * (item.winBias || 0.65);
      if (r <= 0) {
        chosen = item;
        break;
      }
    }

    const ordered = [
      chosen.uci,
      ...pool.filter((c) => c.uci !== chosen.uci).sort((a, b) => (b.weight * b.winBias) - (a.weight * a.winBias)).map((c) => c.uci),
    ].slice(0, Math.max(1, arrowCount));

    // When steering from a shared early move via a favorite, display the matched favorite family name
    const favOverlap = matchedFavorite ? ((chosen.famMask & favMask) >>> 0) : 0;
    const displayName = matchedFavorite
      ? (firstMatchingFamilyName(favOverlap, isEs) || chosen.name)
      : chosen.name;

    return {
      bestMove: chosen.uci,
      moves: ordered,
      name: displayName,
      trapAlert: "",
      winBias: chosen.winBias,
      isGambit: true,
      isFavorite: matchedFavorite,
    };
  }

  function hasMove(ChessCtor, fen, uci) {
    const valid = lookupCandidates(ChessCtor, fen, "en");
    return valid.some((c) => c.uci === uci);
  }

  function getFamilies(side = null, lang = "en") {
    const isEs = lang === "es";
    return FAMILIES
      .filter((f) => !side || f.side === side)
      .map((f) => ({
        id: f.id,
        side: f.side,
        name: isEs ? f.es : f.en,
        lineCount: f.lineCount,
      }));
  }

  const api = Object.freeze({
    META,
    FAMILIES,
    ensureCompiled,
    lookupCandidates,
    lookupTrap,
    pickMove,
    hasMove,
    getFamilies,
  });

  if (typeof globalThis !== "undefined") {
    globalThis.__angchessGambitBook = api;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})();
`;

  fs.writeFileSync(OUTPUT_FILE, outputSource, "utf8");
  const sizeKb = (Buffer.byteLength(outputSource, "utf8") / 1024).toFixed(1);
  console.log(JSON.stringify({
    ok: true,
    coreLines: coreLines.length,
    extensionLines: extLines.length,
    totalLines: allLines.length,
    whiteFamilies: familiesCatalog.filter((f) => f.side === "w").length,
    blackFamilies: familiesCatalog.filter((f) => f.side === "b").length,
    coveredLines: coveredSum,
    orphanLines: orphanCount,
    uniqueFen3Positions: fen3Map.size,
    validatedPlies: totalValidatedPlies,
    registeredTraps: trapCount,
    outputSizeKb: Number(sizeKb),
    outputPath: OUTPUT_FILE,
  }, null, 2));
}

main();
