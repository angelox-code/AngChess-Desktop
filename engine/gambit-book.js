/* AngChess v3.0 — Lightweight Gambit & Trap Repertoire (< 45 KB RAM) */
(() => {
  const GAMBIT_LINES = Object.freeze([
    // =========================================================================
    // 1.e4 e5 — Open Games Gambits & Traps (White & Black)
    // =========================================================================
    {
      id: "kga-main", side: "w",
      es: "Gambito de Rey Aceptado", en: "King's Gambit Accepted",
      seq: "e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 f1c4 f8g7 d2d4 d7d6 c2c3 h7h6 e1g1 b8c6 g2g3 g5g4 f3h4 f4f3",
    },
    {
      id: "kga-kieseritzky", side: "w",
      es: "Gambito Kieseritzky", en: "Kieseritzky Gambit",
      seq: "e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 h2h4 g5g4 f3e5 g8f6 f1c4 d7d5 e4d5 f8d6 d2d4 f6h5 b1c3 d8e7",
    },
    {
      id: "kga-allgaier-trap", side: "w",
      es: "Gambito Kieseritzky (Ataque)", en: "Kieseritzky Attack",
      seq: "e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 h2h4 g5g4 f3e5 d7d6 e5g4 f8e7 d2d4 e7h4 g4f2 h4g3 b1c3 g8f6",
    },
    {
      id: "kga-muzio", side: "w",
      es: "Gambito Muzio", en: "Muzio Gambit",
      seq: "e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 f1c4 g5g4 e1g1 g4f3 d1f3 d8f6 e4e5 f6e5 d2d3 f8h6 b1c3 g8e7 c1d2 b8c6",
      traps: { 8: { es: "Sacrificio Muzio (O-O!)", en: "Muzio Sacrifice (O-O!)" } },
    },
    {
      id: "kg-bishops", side: "w",
      es: "Gambito de Alfil del Rey", en: "King's Bishop Gambit",
      seq: "e2e4 e7e5 f2f4 e5f4 f1c4 d8h4 e1f1 d7d6 b1c3 c8e6 c4e2 b8c6 d2d4 e8c8 g1f3 h4f6",
    },
    {
      id: "falkbeer-main", side: "b",
      es: "Contragambito Falkbeer", en: "Falkbeer Countergambit",
      seq: "e2e4 e7e5 f2f4 d7d5 e4d5 e5e4 d2d3 g8f6 d3e4 f6e4 g1f3 f8c5 d1e2 c8f5 b1c3 d8e7",
    },
    {
      id: "falkbeer-trap", side: "b",
      es: "Contragambito Falkbeer", en: "Falkbeer Countergambit",
      seq: "e2e4 e7e5 f2f4 d7d5 e4d5 e5e4 b1c3 g8f6 d2d3 f8b4 c1d2 e4e3 d2e3 e8g8 g1e2 f8e8",
      traps: { 11: { es: "Trampa Falkbeer (...e3!)", en: "Falkbeer Trap (...e3!)" } },
    },
    {
      id: "evans-ba5", side: "w",
      es: "Gambito Evans", en: "Evans Gambit",
      seq: "e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 b2b4 c5b4 c2c3 b4a5 d2d4 e5d4 e1g1 d4c3 d1b3 d8f6 e4e5 f6g6 b1c3 g8e7",
    },
    {
      id: "evans-waller", side: "w",
      es: "Gambito Evans (Ataque Waller)", en: "Evans Gambit (Waller)",
      seq: "e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 b2b4 c5b4 c2c3 b4c5 d2d4 e5d4 c3d4 c5b4 e1f1 d7d6 d1b3 d8e7",
    },
    {
      id: "evans-be7-trap", side: "w",
      es: "Gambito Evans", en: "Evans Gambit",
      seq: "e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 b2b4 c5b4 c2c3 b4e7 d2d4 c6a5 f3e5 a5c4 e5c4 d7d5 e4d5 d8d5",
      traps: { 12: { es: "Celada del Gambito Evans", en: "Evans Gambit Trap" } },
    },
    {
      id: "danish-main", side: "w",
      es: "Gambito Danés", en: "Danish Gambit",
      seq: "e2e4 e7e5 d2d4 e5d4 c2c3 d4c3 f1c4 c3b2 c1b2 d7d6 g1f3 b8c6 e1g1 c8e6 c4e6 f7e6 d1b3 d8d7",
    },
    {
      id: "danish-trap", side: "w",
      es: "Gambito Danés", en: "Danish Gambit",
      seq: "e2e4 e7e5 d2d4 e5d4 c2c3 d4c3 f1c4 c3b2 c1b2 f8b4 b1c3 g8f6 g1e2 f6e4 e1g1 e4c3 e2c3 e8g8",
      traps: { 14: { es: "Celada del Gambito Danés", en: "Danish Gambit Trap" } },
    },
    {
      id: "scotch-gambit", side: "w",
      es: "Gambito Escocés", en: "Scotch Gambit",
      seq: "e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f1c4 f8c5 c2c3 g8f6 c3d4 c5b4 c1d2 b4d2 b1d2 d7d5 e4d5 f6d5",
    },
    {
      id: "scotch-f7-trap", side: "w",
      es: "Gambito Escocés", en: "Scotch Gambit",
      seq: "e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f1c4 g8f6 f3g5 d7d5 e4d5 f6d5 e1g1 f8e7 g5f7 e8f7 d1f3 f7e6",
      traps: { 14: { es: "Celada Escocesa (Cxf7!)", en: "Scotch f7 Trap" } },
    },
    {
      id: "goring-gambit", side: "w",
      es: "Gambito Göring", en: "Göring Gambit",
      seq: "e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 c2c3 d4c3 b1c3 f8b4 f1c4 d7d6 e1g1 g8f6 c3d5 f6d5 e4d5 c6e7",
    },
    {
      id: "stafford-bg5-mate", side: "b",
      es: "Gambito Stafford", en: "Stafford Gambit",
      seq: "e2e4 e7e5 g1f3 g8f6 f3e5 b8c6 e5c6 d7c6 d2d3 f8c5 c1g5 f6e4 g5d8 c5f2 e1e2 c8g4",
      traps: {
        11: { es: "Trampa Stafford (¡Cxe4!)", en: "Stafford Queen Trap (Nxe4!)" },
        13: { es: "Mate de Stafford (Axf2+!)", en: "Stafford Mate (Bxf2+!)" },
        15: { es: "Mate de Stafford (Ag4#)", en: "Stafford Mate (Bg4#)" },
      },
    },
    {
      id: "stafford-e5-queen", side: "b",
      es: "Gambito Stafford", en: "Stafford Gambit",
      seq: "e2e4 e7e5 g1f3 g8f6 f3e5 b8c6 e5c6 d7c6 e4e5 f6e4 d2d3 f8c5 d3e4 c5f2 e1f2 d8d1",
      traps: {
        13: { es: "Trampa Stafford (¡Axf2+ gana Dama!)", en: "Stafford Queen Trap (Bxf2+!)" },
        15: { es: "Trampa Stafford (Dxd1!)", en: "Stafford Queen Win (Qxd1!)" },
      },
    },
    {
      id: "stafford-nc3-f2", side: "b",
      es: "Gambito Stafford", en: "Stafford Gambit",
      seq: "e2e4 e7e5 g1f3 g8f6 f3e5 b8c6 e5c6 d7c6 b1c3 f8c5 f1c4 f6g4 e1g1 d8h4 h2h3 g4f2 f1f2 c5f2",
      traps: { 15: { es: "Celada Stafford en f2", en: "Stafford f2 Crush" } },
    },
    {
      id: "stafford-be2-h5", side: "b",
      es: "Gambito Stafford", en: "Stafford Gambit",
      seq: "e2e4 e7e5 g1f3 g8f6 f3e5 b8c6 e5c6 d7c6 d2d3 f8c5 f1e2 h7h5 c2c3 f6g4 d3d4 d8h4 g2g3 h4f6",
    },
    {
      id: "vienna-gambit", side: "w",
      es: "Gambito Vienés", en: "Vienna Gambit",
      seq: "e2e4 e7e5 b1c3 g8f6 f2f4 d7d5 f4e5 f6e4 g1f3 f8c5 d2d4 c5b4 c1d2 b8c6 f1d3 c8g4",
    },
    {
      id: "vienna-accepted", side: "w",
      es: "Gambito Vienés Aceptado", en: "Vienna Gambit Accepted",
      seq: "e2e4 e7e5 b1c3 b8c6 f2f4 e5f4 g1f3 g7g5 d2d4 g5g4 f1c4 g4f3 e1g1 d7d6 d1f3 c6d4",
    },
    {
      id: "vienna-copycat-trap", side: "w",
      es: "Apertura Vienesa (Celada)", en: "Vienna Copycat Trap",
      seq: "e2e4 e7e5 b1c3 b8c6 f1c4 f8c5 d1g4 d8f6 c3d5 f6f2 e1d1 e8f8 g1h3 d7d6 g4g5",
      traps: { 8: { es: "Celada Vienesa (¡Cd5!)", en: "Vienna Nd5 Trap" } },
    },
    {
      id: "latvian-gambit", side: "b",
      es: "Gambito Letón", en: "Latvian Gambit",
      seq: "e2e4 e7e5 g1f3 f7f5 f3e5 d8f6 d2d4 d7d6 e5c4 f5e4 b1c3 f6g6 c1f4 g8f6",
    },
    {
      id: "elephant-gambit", side: "b",
      es: "Contragambito Elefante", en: "Elephant Gambit",
      seq: "e2e4 e7e5 g1f3 d7d5 e4d5 e5e4 d1e2 g8f6 d2d3 d8d5 b1d2 f8e7 d3e4 d5e6",
    },
    {
      id: "legal-philidor", side: "w",
      es: "Trampa de Légal", en: "Légal Trap",
      seq: "e2e4 e7e5 g1f3 d7d6 f1c4 c8g4 b1c3 g7g6 f3e5 g4d1 c4f7 e8e7 c3d5",
      traps: {
        8: { es: "Trampa de Légal (¡Cxe5!)", en: "Légal Trap (Nxe5!)" },
        10: { es: "Mate de Légal (Axf7+!)", en: "Légal Mate (Bxf7+!)" },
        12: { es: "Mate de Légal (Cd5#)", en: "Légal Mate (Nd5#)" },
      },
    },
    {
      id: "legal-italian", side: "w",
      es: "Trampa de Légal", en: "Légal Trap",
      seq: "e2e4 e7e5 g1f3 b8c6 f1c4 d7d6 b1c3 c8g4 h2h3 g4h5 f3e5 h5d1 c4f7 e8e7 c3d5",
      traps: {
        10: { es: "Trampa de Légal (¡Cxe5!)", en: "Légal Trap (Nxe5!)" },
        12: { es: "Mate de Légal (Axf7+!)", en: "Légal Mate (Bxf7+!)" },
        14: { es: "Mate de Légal (Cd5#)", en: "Légal Mate (Nd5#)" },
      },
    },
    {
      id: "fried-liver", side: "w",
      es: "Ataque Fegatello (Fried Liver)", en: "Fried Liver Attack",
      seq: "e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 d7d5 e4d5 f6d5 g5f7 e8f7 d1f3 f7e6 b1c3 c6b4 d2d4 c7c6",
      traps: { 10: { es: "Ataque Fegatello (¡Cxf7!)", en: "Fried Liver (Nxf7!)" } },
    },
    {
      id: "lolli-attack", side: "w",
      es: "Ataque Lolli", en: "Lolli Attack",
      seq: "e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 d7d5 e4d5 f6d5 d2d4 e5d4 e1g1 f8e7 g5f7 e8f7 d1f3 f7e6",
    },
    {
      id: "traxler", side: "b",
      es: "Contraataque Traxler", en: "Traxler Counterattack",
      seq: "e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 f8c5 g5f7 c5f2 e1f2 f6e4 f2g1 d8h4 g2g3 e4g3",
      traps: {
        9: { es: "Contraataque Traxler (¡Axf2+!)", en: "Traxler Sacrifice (Bxf2+!)" },
        15: { es: "Remate Traxler (¡Cxg3!)", en: "Traxler Smash (Nxg3!)" },
      },
    },
    {
      id: "blackburne-shilling", side: "b",
      es: "Gambito Blackburne Shilling", en: "Blackburne Shilling Gambit",
      seq: "e2e4 e7e5 g1f3 b8c6 f1c4 c6d4 f3e5 d8g5 e5f7 g5g2 h1f1 g2e4 c4e2 d4f3",
      traps: {
        7: { es: "Celada Blackburne (¡Dg5!)", en: "Blackburne Trap (Qg5!)" },
        13: { es: "Mate de Blackburne (Cf3#)", en: "Blackburne Mate (Nf3#)" },
      },
    },
    {
      id: "rousseau-gambit", side: "b",
      es: "Gambito Rousseau", en: "Rousseau Gambit",
      seq: "e2e4 e7e5 g1f3 b8c6 f1c4 f7f5 d2d4 f5e4 f3e5 d7d5 c4b5 g8e7 e1g1 a7a6",
    },

    // =========================================================================
    // 1.e4 vs Semi-Open — Sicilian, French, Caro-Kann, Scandinavian, Pirc/Alekhine
    // =========================================================================
    {
      id: "smith-morra-main", side: "w",
      es: "Gambito Smith-Morra", en: "Smith-Morra Gambit",
      seq: "e2e4 c7c5 d2d4 c5d4 c2c3 d4c3 b1c3 b8c6 g1f3 d7d6 f1c4 e7e6 e1g1 g8f6 d1e2 f8e7 f1d1 e6e5",
    },
    {
      id: "smith-morra-b5-trap", side: "w",
      es: "Gambito Smith-Morra", en: "Smith-Morra Gambit",
      seq: "e2e4 c7c5 d2d4 c5d4 c2c3 d4c3 b1c3 b8c6 g1f3 d7d6 f1c4 a7a6 e1g1 g8f6 d1e2 b7b5 c4b5 a6b5 c3b5",
      traps: { 16: { es: "Sacrificio Smith-Morra (¡Axb5!)", en: "Smith-Morra b5 Trap" } },
    },
    {
      id: "siberian-trap", side: "b",
      es: "Trampa Siberiana", en: "Siberian Trap",
      seq: "e2e4 c7c5 d2d4 c5d4 c2c3 d4c3 b1c3 b8c6 g1f3 e7e6 f1c4 d8c7 e1g1 g8f6 d1e2 f6g4 h2h3 c6d4 f3d4 c7h2",
      traps: {
        17: { es: "Trampa Siberiana (¡Cd4!)", en: "Siberian Trap (Nd4!)" },
        19: { es: "Mate Siberiano (Dh2#)", en: "Siberian Mate (Qh2#)" },
      },
    },
    {
      id: "sicilian-wing-d5", side: "w",
      es: "Gambito de Ala Siciliano", en: "Sicilian Wing Gambit",
      seq: "e2e4 c7c5 b2b4 c5b4 a2a3 d7d5 e4d5 d8d5 g1f3 e7e5 a3b4 f8b4 b1a3 g8f6 a3b5 d5d8",
    },
    {
      id: "sicilian-wing-acc", side: "w",
      es: "Gambito de Ala Siciliano", en: "Sicilian Wing Gambit",
      seq: "e2e4 c7c5 b2b4 c5b4 a2a3 b4a3 b1a3 d7d6 d2d4 g8f6 f1d3 b8c6 g1e2 g7g6 e1g1 f8g7",
    },
    {
      id: "portsmouth-gambit", side: "w",
      es: "Gambito Portsmouth", en: "Portsmouth Gambit",
      seq: "e2e4 c7c5 g1f3 b8c6 b2b4 c5b4 d2d4 d7d5 e4d5 d8d5 c2c4 b4c3 b1c3 d5a5 d4d5",
    },
    {
      id: "french-milner-barry", side: "w",
      es: "Gambito Milner-Barry", en: "Milner-Barry Gambit",
      seq: "e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6 f1d3 c5d4 c3d4 c8d7 e1g1 c6d4 f3d4 b6d4 b1c3 d4e5 f1e1",
      traps: { 20: { es: "Trampa Milner-Barry (¡Te1!)", en: "Milner-Barry Trap (Re1!)" } },
    },
    {
      id: "french-wing", side: "w",
      es: "Gambito de Ala Francés", en: "French Wing Gambit",
      seq: "e2e4 e7e6 g1f3 d7d5 e4e5 c7c5 b2b4 c5b4 a2a3 b8c6 a3b4 f8b4 c2c3 b4e7 d2d4 g8h6 f1d3",
    },
    {
      id: "alekhine-chatard", side: "w",
      es: "Gambito Alekhine-Chatard", en: "Alekhine-Chatard Gambit",
      seq: "e2e4 e7e6 d2d4 d7d5 b1c3 g8f6 c1g5 f8e7 e4e5 f6d7 h2h4 e7g5 h4g5 d8g5 g1h3 g5e7 d1g4 g7g6",
    },
    {
      id: "french-orthoschnapp", side: "w",
      es: "Gambito Orthoschnapp", en: "Orthoschnapp Gambit",
      seq: "e2e4 e7e6 c2c4 d7d5 c4d5 e6d5 d1b3 d5e4 f1c4 d8d7 d2d3 e4d3 g1e2 b8c6 e1g1",
    },
    {
      id: "caro-tal", side: "w",
      es: "Gambito Tal (Caro-Kann)", en: "Caro-Kann Tal Gambit",
      seq: "e2e4 c7c6 d2d4 d7d5 e4e5 c8f5 h2h4 h7h5 c2c4 e7e6 b1c3 d8b6 f1d3 f5d3 d1d3",
    },
    {
      id: "caro-fantasy", side: "w",
      es: "Ataque Fantasía (Caro-Kann)", en: "Caro-Kann Fantasy Gambit",
      seq: "e2e4 c7c6 d2d4 d7d5 f2f3 d5e4 f3e4 e7e5 g1f3 e5d4 f1c4 f8e7 e1g1 g8f6 f3g5 e8g8",
    },
    {
      id: "caro-alien", side: "w",
      es: "Gambito Alien (Caro-Kann)", en: "Caro-Kann Alien Gambit",
      seq: "e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 g8f6 e4g5 h7h6 g5f7 e8f7 g1f3 b8d7 f1c4 e7e6 d1e2",
      traps: { 10: { es: "Gambito Alien (¡Cxf7!)", en: "Alien Sacrifice (Nxf7!)" } },
    },
    {
      id: "caro-rasch-studier", side: "w",
      es: "Gambito Rasch / Rasa-Studier", en: "Rasa-Studier Gambit",
      seq: "e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 f2f3 e4f3 g1f3 g8f6 f1c4 c8f5 e1g1 e7e6 f3e5 f5g6",
    },
    {
      id: "caro-panov", side: "w",
      es: "Ataque Panov-Botvinnik", en: "Panov-Botvinnik Attack",
      seq: "e2e4 c7c6 d2d4 d7d5 e4d5 c6d5 c2c4 g8f6 b1c3 b8c6 c1g5 d5c4 f1c4 d8d4 d1d4 c6d4 e1c1",
    },
    {
      id: "scandi-icelandic", side: "b",
      es: "Gambito Islandés", en: "Icelandic Gambit",
      seq: "e2e4 d7d5 e4d5 g8f6 c2c4 e7e6 d5e6 c8e6 g1f3 b8c6 f1e2 f8c5 e1g1 d8d7 b1c3 e8c8",
    },
    {
      id: "scandi-portuguese", side: "b",
      es: "Gambito Portugués", en: "Portuguese Gambit",
      seq: "e2e4 d7d5 e4d5 g8f6 d2d4 c8g4 f2f3 g4f5 c2c4 e7e6 d5e6 b8c6 e6f7 e8f7 c1e3 f8b4 b1c3 h8e8",
      traps: { 15: { es: "Ataque Portugués (¡Ab4+!)", en: "Portuguese Gambit Attack" } },
    },
    {
      id: "scandi-leonhardt", side: "w",
      es: "Gambito Leonhardt", en: "Leonhardt Gambit",
      seq: "e2e4 d7d5 e4d5 d8d5 b1c3 d5a5 b2b4 a5b4 a1b1 b4d6 g1f3 g8f6 d2d4 c7c6 f1c4",
    },
    {
      id: "pirc-austrian", side: "w",
      es: "Ataque Austríaco (Pirc)", en: "Pirc Austrian Attack",
      seq: "e2e4 d7d6 d2d4 g8f6 b1c3 g7g6 f2f4 f8g7 g1f3 e8g8 f1d3 b8c6 e4e5 d6e5 f4e5 f6d5",
    },
    {
      id: "pirc-150-bayonet", side: "w",
      es: "Ataque 150 Bayoneta", en: "Pirc 150 Bayonet",
      seq: "e2e4 d7d6 d2d4 g8f6 b1c3 g7g6 c1e3 f8g7 d1d2 c7c6 f2f3 b7b5 h2h4 h7h5 e1c1",
    },
    {
      id: "alekhine-four-pawns", side: "w",
      es: "Ataque de los 4 Peones", en: "Alekhine Four Pawns",
      seq: "e2e4 g8f6 e4e5 f6d5 d2d4 d7d6 c2c4 d5b6 f2f4 d6e5 f4e5 b8c6 c1e3 c8f5 b1c3 e7e6 g1f3",
    },
    {
      id: "alekhine-krejcik", side: "w",
      es: "Gambito Krejcik", en: "Krejcik Gambit",
      seq: "e2e4 g8f6 f1c4 f6e4 c4f7 e8f7 d1h5 g7g6 h5d5 e7e6 d5e4 f8g7 d2d4 h8f8 g1f3",
      traps: { 4: { es: "Celada Krejcik (¡Axf7+!)", en: "Krejcik Trap (Bxf7+!)" } },
    },

    // =========================================================================
    // 1.d4 Closed & Indian — Budapest, Anti-London, Englund, Albin, Benko, BDG
    // =========================================================================
    {
      id: "budapest-kieninger", side: "b",
      es: "Gambito Budapest", en: "Budapest Gambit",
      seq: "d2d4 g8f6 c2c4 e7e5 d4e5 f6g4 c1f4 b8c6 g1f3 f8b4 b1d2 d8e7 a2a3 g4e5 a3b4 e5d3",
      traps: {
        13: { es: "Trampa Kieninger (¡Cgxe5!)", en: "Kieninger Trap Setup" },
        15: { es: "Trampa Kieninger (¡Cd3# Mate!)", en: "Kieninger Trap (Nd3#)" },
      },
    },
    {
      id: "budapest-adler", side: "b",
      es: "Gambito Budapest (Adler)", en: "Budapest Gambit (Adler)",
      seq: "d2d4 g8f6 c2c4 e7e5 d4e5 f6g4 g1f3 f8c5 e2e3 b8c6 f1e2 e8g8 e1g1 f8e8 b1c3 g4e5",
    },
    {
      id: "budapest-fajarowicz-trap", side: "b",
      es: "Gambito Budapest (Fajarowicz)", en: "Budapest Fajarowicz",
      seq: "d2d4 g8f6 c2c4 e7e5 d4e5 f6e4 a2a3 d7d6 e5d6 f8d6 g1f3 e4f2 e1f2 d6g3 h2g3 d8d1",
      traps: {
        11: { es: "Trampa Fajarowicz (¡Cxf2!)", en: "Fajarowicz Trap (Nxf2!)" },
        13: { es: "Trampa Fajarowicz (¡Ag3+!)", en: "Fajarowicz Queen Trap" },
        15: { es: "Trampa Fajarowicz (Dxd1!)", en: "Fajarowicz Queen Win" },
      },
    },
    {
      id: "budapest-fajarowicz-bb4", side: "b",
      es: "Gambito Budapest (Fajarowicz)", en: "Budapest Fajarowicz",
      seq: "d2d4 g8f6 c2c4 e7e5 d4e5 f6e4 g1f3 f8b4 b1d2 b8c6 a2a3 b4d2 c1d2 d8e7 d2f4 g7g5",
    },
    {
      id: "anti-london-c5", side: "b",
      es: "Contragambito Anti-Londres", en: "Anti-London Countergambit",
      seq: "d2d4 d7d5 c1f4 c7c5 e2e3 b8c6 c2c3 d8b6 d1b3 c5c4 b3c2 c8f5 c2f5 b6b2 f5d5 b2a1",
      traps: {
        11: { es: "Trampa Anti-Londres (¡Af5!)", en: "Anti-London Bf5 Trap" },
        15: { es: "Trampa Anti-Londres (Dxa1!)", en: "Anti-London Rook Win" },
      },
    },
    {
      id: "anti-london-qb6", side: "b",
      es: "Anti-Londres (Db6 Venenoso)", en: "Anti-London Poisoned b2",
      seq: "d2d4 g8f6 c1f4 c7c5 d4d5 d8b6 b1c3 b6b2 f4d2 b2b6 e2e4 d7d6 f2f4 g7g6 g1f3 f8g7",
    },
    {
      id: "englund-mate-trap", side: "b",
      es: "Gambito Englund", en: "Englund Gambit",
      seq: "d2d4 e7e5 d4e5 b8c6 g1f3 d8e7 c1f4 e7b4 f4d2 b4b2 d2c3 f8b4 d1d2 b4c3 d2c3 b2c1",
      traps: {
        11: { es: "Trampa del Gambito Englund (¡Ab4!)", en: "Englund Gambit Trap (Bb4!)" },
        15: { es: "Mate de Englund (Dc1#)", en: "Englund Mate (Qc1#)" },
      },
    },
    {
      id: "englund-charlick", side: "b",
      es: "Gambito Hartlaub-Charlick", en: "Hartlaub-Charlick Gambit",
      seq: "d2d4 e7e5 d4e5 d7d6 e5d6 f8d6 g1f3 g8f6 c1g5 h7h6 g5h4 b8c6 b1c3 d8e7 e2e3 c8g4",
    },
    {
      id: "albin-lasker-trap", side: "b",
      es: "Contragambito Albin", en: "Albin Countergambit",
      seq: "d2d4 d7d5 c2c4 e7e5 d4e5 d5d4 e2e3 f8b4 c1d2 d4e3 d2b4 e3f2 e1e2 f2g1n h1g1 c8g4",
      traps: {
        11: { es: "Trampa de Lasker (¡exf2+!)", en: "Lasker Trap (exf2+!)" },
        13: { es: "Trampa de Lasker (¡fxg1=C+!)", en: "Lasker Trap (fxg1=N+!)" },
      },
    },
    {
      id: "albin-main", side: "b",
      es: "Contragambito Albin", en: "Albin Countergambit",
      seq: "d2d4 d7d5 c2c4 e7e5 d4e5 d5d4 g1f3 b8c6 g2g3 c8g4 f1g2 d8d7 e1g1 e8c8 d1b3 g8e7",
    },
    {
      id: "qgd-elephant-trap", side: "b",
      es: "Trampa del Elefante (GDD)", en: "QGD Elephant Trap",
      seq: "d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 b8d7 c4d5 e6d5 c3d5 f6d5 g5d8 f8b4 d1d2 b4d2 e1d2 e8d8",
      traps: {
        11: { es: "Trampa del Elefante (¡Cxd5!)", en: "Elephant Trap (Nxd5!)" },
        13: { es: "Trampa del Elefante (¡Ab4+!)", en: "Elephant Trap (Bb4+!)" },
      },
    },
    {
      id: "benko-volga", side: "b",
      es: "Gambito Benko / Volga", en: "Benko / Volga Gambit",
      seq: "d2d4 g8f6 c2c4 c7c5 d4d5 b7b5 c4b5 a7a6 b5a6 c8a6 b1c3 d7d6 e2e4 a6f1 e1f1 g7g6 g2g3 f8g7",
    },
    {
      id: "blumenfeld", side: "b",
      es: "Gambito Blumenfeld", en: "Blumenfeld Countergambit",
      seq: "d2d4 g8f6 c2c4 e7e6 g1f3 c7c5 d4d5 b7b5 d5e6 f7e6 c4b5 d7d5 e2e3 f8d6 b1c3 e8g8",
    },
    {
      id: "catalan-qa4", side: "w",
      es: "Catalana Agresiva (Da4+)", en: "Aggressive Catalan (Qa4+)",
      seq: "d2d4 g8f6 c2c4 e7e6 g2g3 d7d5 f1g2 d5c4 d1a4 b8d7 a4c4 a7a6 g1f3 b7b5 c4c6 a8b8 c1f4",
    },
    {
      id: "catalan-ne5", side: "w",
      es: "Catalana Agresiva (Ce5)", en: "Aggressive Catalan (Ne5)",
      seq: "d2d4 g8f6 c2c4 e7e6 g2g3 d7d5 f1g2 f8e7 g1f3 e8g8 e1g1 c7c6 d1c2 b7b6 f3e5 c8b7 b1c3",
    },
    {
      id: "bdg-main", side: "w",
      es: "Gambito Blackmar-Diemer", en: "Blackmar-Diemer Gambit",
      seq: "d2d4 d7d5 e2e4 d5e4 b1c3 g8f6 f2f3 e4f3 g1f3 c8f5 f1c4 e7e6 e1g1 f8e7 f3e5 e8g8",
    },
    {
      id: "bdg-halosar-trap", side: "w",
      es: "Gambito Blackmar-Diemer", en: "Blackmar-Diemer Gambit",
      seq: "d2d4 d7d5 e2e4 d5e4 b1c3 g8f6 f2f3 e4f3 d1f3 d8d4 c1e3 d4b4 e1c1 c8g4 c3b5 g4f3 b5c7",
      traps: {
        14: { es: "Trampa de Halosar (¡Cb5!)", en: "Halosar Trap (Nb5!)" },
        16: { es: "Mate de Halosar (Cxc7#)", en: "Halosar Mate (Nxc7#)" },
      },
    },
  ]);

  let compiledMap = null;

  function fen3Key(fen) {
    return typeof fen === "string" ? fen.trim().split(/\s+/).slice(0, 3).join(" ") : "";
  }

  function ensureCompiled(ChessCtor) {
    if (compiledMap) return compiledMap;
    if (typeof ChessCtor !== "function") return null;

    const map = new Map();

    const registerMove = (key, uci, weight, li, tp) => {
      let arr = map.get(key);
      if (!arr) {
        arr = [];
        map.set(key, arr);
      }
      const existing = arr.find((c) => c[0] === uci);
      if (!existing) {
        arr.push([uci, weight, li, tp]);
      } else {
        if (weight > existing[1]) {
          existing[1] = weight;
          existing[2] = li;
        }
        if (tp >= 0 && existing[3] < 0) {
          existing[2] = li;
          existing[3] = tp;
        }
      }
    };

    for (let li = 0; li < GAMBIT_LINES.length; li += 1) {
      const line = GAMBIT_LINES[li];
      const b = new ChessCtor();
      const plies = line.seq.trim().split(/\s+/);
      for (let i = 0; i < plies.length; i += 1) {
        const uci = plies[i];
        if (b.turn() === line.side) {
          const key = fen3Key(b.fen());
          const hasTrap = !!line.traps?.[i];
          registerMove(key, uci, hasTrap ? 100 : i < 2 ? 88 : 94, li, hasTrap ? i : -1);
        }
        try {
          if (!b.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] })) break;
        } catch {
          break;
        }
      }
    }

    compiledMap = map;
    return compiledMap;
  }

  function materializeList(list, isEs) {
    const out = [];
    for (const raw of list) {
      const line = GAMBIT_LINES[raw[2]];
      if (!line) continue;
      const trap = raw[3] >= 0 ? line.traps?.[raw[3]] : null;
      out.push({
        uci: raw[0],
        weight: raw[1],
        name: isEs ? line.es : line.en,
        trapAlert: trap ? (isEs ? trap.es : trap.en) : "",
        isGambit: true,
      });
    }
    return out;
  }

  function lookupCandidates(ChessCtor, fen, lang = "en") {
    if (!ensureCompiled(ChessCtor) || typeof fen !== "string") return [];
    const isEs = lang === "es";
    const exact = compiledMap.get(fen3Key(fen));
    if (exact && exact.length) {
      return materializeList(exact, isEs);
    }

    // Fallback by piece placement + active turn when castling is unknown ("-") or differs
    const parts = fen.trim().split(/\s+/);
    if (parts.length >= 2) {
      const prefix = parts[0] + " " + parts[1] + " ";
      const castlingUnknown = !parts[2] || parts[2] === "-";
      for (const [k, list] of compiledMap.entries()) {
        if (!k.startsWith(prefix)) continue;
        if (castlingUnknown) {
          return materializeList(list, isEs);
        }
        try {
          const b = new ChessCtor(fen);
          const filtered = list.filter((raw) => {
            try {
              const mv = b.move({ from: raw[0].slice(0, 2), to: raw[0].slice(2, 4), promotion: raw[0][4] });
              if (mv) {
                b.undo();
                return true;
              }
            } catch {}
            return false;
          });
          if (filtered.length) return materializeList(filtered, isEs);
        } catch {
          return [];
        }
      }
    }
    return [];
  }

  function lookupTrap(ChessCtor, fen, lang = "en") {
    if (!ensureCompiled(ChessCtor) || typeof fen !== "string") return null;
    const exact = compiledMap.get(fen3Key(fen));
    if (exact && !exact.some((raw) => raw[3] >= 0)) return null;
    const valid = exact ? materializeList(exact, lang === "es") : lookupCandidates(ChessCtor, fen, lang);
    const trapHit = valid.find((c) => c.trapAlert);
    if (!trapHit) return null;
    return {
      bestMove: trapHit.uci,
      moves: [trapHit.uci, ...valid.filter((c) => c.uci !== trapHit.uci).map((c) => c.uci)],
      name: trapHit.name,
      trapAlert: trapHit.trapAlert,
      isGambit: true,
    };
  }

  function pickMove(ChessCtor, fen, arrowCount = 1, lang = "en") {
    const valid = lookupCandidates(ChessCtor, fen, lang);
    if (!valid.length) return null;

    // Always prioritize immediate winning trap refutation first
    const trapHit = valid.find((c) => c.trapAlert);
    if (trapHit) {
      const orderedTrap = [trapHit.uci, ...valid.filter((c) => c.uci !== trapHit.uci).map((c) => c.uci)].slice(0, Math.max(1, arrowCount));
      return {
        bestMove: trapHit.uci,
        moves: orderedTrap,
        name: trapHit.name,
        trapAlert: trapHit.trapAlert,
        isGambit: true,
      };
    }

    const gambits = valid.filter((c) => c.isGambit);
    const pool = gambits.length ? gambits : valid;
    const totalWeight = pool.reduce((sum, item) => sum + (item.weight || 90), 0);
    let r = Math.random() * totalWeight;
    let chosen = pool[0];
    for (const item of pool) {
      r -= item.weight || 90;
      if (r <= 0) {
        chosen = item;
        break;
      }
    }

    const ordered = [
      chosen.uci,
      ...valid.filter((c) => c.uci !== chosen.uci).sort((a, b) => b.weight - a.weight).map((c) => c.uci),
    ].slice(0, Math.max(1, arrowCount));

    return {
      bestMove: chosen.uci,
      moves: ordered,
      name: chosen.name,
      trapAlert: "",
      isGambit: !!chosen.isGambit,
    };
  }

  function hasMove(ChessCtor, fen, uci) {
    const valid = lookupCandidates(ChessCtor, fen, "en");
    return valid.some((c) => c.uci === uci);
  }

  const api = Object.freeze({
    GAMBIT_LINES,
    ensureCompiled,
    lookupCandidates,
    lookupTrap,
    pickMove,
    hasMove,
  });

  if (typeof globalThis !== "undefined") {
    globalThis.__angchessGambitBook = api;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})();
