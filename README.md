```markdown
# ♟️ AngChess — Desktop Edition

<p align="center">
  <b>High-performance desktop chess assistant powered by Maia 3 & Stockfish WASM</b><br>
  <b>Asistente de ajedrez de alto rendimiento para escritorio impulsado por Maia 3 y Stockfish WASM</b>
</p>

<p align="center">
  <a href="#-english">🇬🇧 English</a> •
  <a href="#-español">🇪🇸 Español</a>
</p>

---

## 🇬🇧 English

**AngChess — Desktop Edition** is a lightweight, high-performance browser extension built exclusively for desktop browsers (Chrome, Edge, Brave). It combines the human-like intuition of **Maia 3 (ONNX Runtime Web)** with the tactical depth of **Stockfish WASM**, wrapped in a clean **Tactical HUD** with zero bloatware.

### ✨ Key Features

- **Hybrid Desktop Engine:** Unleashes full PC performance with Stockfish (`64 MB` Hash, multi-thread support, native `MultiPV 3`) paired with Maia 3 and a `512`-entry LRU transposition cache.
- **Encyclopedic Gambit & Trap Repertoire:** Over `650` validated opening lines, `2,078+` unique positions, and `48` tactical traps covering `1.e4 e5`, Semi-Open (`1.e4`), and Closed/Flank (`1.d4`) systems (King's Gambit, Evans, Stafford, Budapest, Albin, Englund, Smith-Morra, Milner-Barry, Benko, Blackmar-Diemer, and more).
- **Clear On-Board Visuals:**
  - **Best Move:** Translucent yellow gradient arrow.
  - **Gambit / Trap + Top Move:** Fiery red gradient arrow with a bright yellow outline (`#facc15`) and the theoretical line name labeled below.
  - **Castling:** Automatically normalized to the king's destination square with `O-O` and `O-O-O` capsules.
- **Live CAPS2 Accuracy:** Draggable floating window with real-time accuracy estimation and automatic time-control calibration (`Bullet`, `Blitz`, `Rapid`).
- **Forced Premove Engine:** Pre-calculates up to `6` critical opponent replies (`depth: 10, movetime: 65 ms`) for instant responses in time scrambles.

---

### 📦 Step-by-Step Installation

#### Option A: Download from Releases (Recommended)
1. Go to the **[Releases](https://github.com/angelox-code/AngChess-Desktop/releases)** section on the right side of this repository.
2. Download the latest **`.zip`** file under **Assets**.
3. Extract the `.zip` file into a permanent folder on your PC (make sure `manifest.json` is directly inside that folder).

#### Option B: Clone the Repository
1. Open your terminal and run:
   ```bash
   git clone [https://github.com/angelox-code/AngChess-Desktop.git](https://github.com/angelox-code/AngChess-Desktop.git)

```

#### Load the Extension in Your Browser

1. Open Chrome, Edge, or Brave and go to `chrome://extensions` (or `edge://extensions` / `brave://extensions`).
2. Enable **Developer mode** using the toggle in the top-right corner.
3. Click **Load unpacked** in the top-left corner.
4. Select the extracted `AngChess-Desktop` folder (the one containing `manifest.json`).
5. Pin **AngChess** to your extensions bar for quick access.

---

### ⚙️ Configuration & Usage Guide

1. **Open a Chess Board:** Navigate to Chess.com or Lichess and start a game or open an analysis board.
2. **Toggle the Tactical HUD:** Click the AngChess icon or press `Alt + A` at any time to show or hide the HUD and board arrows instantly without flipping the board.
3. **Choose Your Playstyle:**
* **Standard Hybrid Mode:** Uses Maia 3 + Stockfish `MultiPV 3` to display the top candidate moves with real-time evaluations.
* **Gambit Mode (ON):** Prioritizes lines from the `650`-line gambit encyclopedia from move 1, while still displaying secondary engine moves so you never run out of options if your opponent deviates.


4. **Configure CAPS2 Accuracy:**
* Drag the floating CAPS2 mini-window anywhere on your screen.
* Click the **Time Control Chip** to keep it on `Auto` or lock it manually to `Bullet`, `Blitz`, or `Rapid`.


5. **Forced Premove:** Keep it enabled during fast time controls (`Bullet` / `Blitz`) to get instant pre-calculated replies to your opponent's most critical moves.

### ⌨️ Shortcuts & Visual Legend

| Control / Visual | Meaning |
| --- | --- |
| `Alt + A` | Instantly hide or show the Tactical HUD and board arrows |
| **Yellow Gradient Arrow** | Top engine move |
| **Red Arrow + Yellow Outline** | Gambit / Trap that is also a top move (with variant label below) |
| **`O-O` / `O-O-O` Capsule** | Kingside or Queenside castling indicator |

---

## 🇪🇸 Español

**AngChess — Desktop Edition** es una extensión ligera y de alto rendimiento diseñada exclusivamente para navegadores de escritorio (Chrome, Edge, Brave). Combina la intuición humana de **Maia 3 (ONNX Runtime Web)** con la precisión táctica de **Stockfish WASM**, todo bajo una interfaz **Tactical HUD** limpia y sin bloatware.

### ✨ Características Principales

* **Motor Híbrido de Escritorio:** Aprovecha la potencia real de PC con Stockfish (`64 MB` de Hash, soporte multihilo y `MultiPV 3` nativo) junto a Maia 3 y una caché LRU de `512` entradas para transposiciones instantáneas.
* **Repertorio Enciclopédico de Gambitos y Celadas:** Más de `650` líneas validadas, `2,078+` posiciones únicas y `48` celadas tácticas en aperturas abiertas (`1.e4 e5`), semiabiertas (`1.e4`) y cerradas/flancos (`1.d4`) — incluyendo Gambito de Rey, Evans, Stafford, Budapest, Albin, Englund, Smith-Morra, Milner-Barry, Benko, Blackmar-Diemer y muchas más.
* **Indicadores Visuales Claros en Tablero:**
* **Mejor Jugada:** Flecha en degradado amarillo translúcido.
* **Gambito / Celada + Jugada Top:** Flecha en degradado rojo fuego con contorno amarillo brillante (`#facc15`) y el nombre de la variante debajo.
* **Enroques:** Normalizados automáticamente a la casilla final del rey con cápsulas `O-O` y `O-O-O`.


* **Precisión CAPS2 en Tiempo Real:** Ventana flotante arrastrable con cálculo de precisión en vivo y calibración automática por ritmo (`Bullet`, `Blitz`, `Rápidas`).
* **Motor de Premove Forzado:** Precalcula hasta `6` respuestas críticas del rival (`depth: 10, movetime: 65 ms`) para reaccionar al instante en apuros de tiempo.

---

### 📦 Tutorial de Instalación Paso a Paso

#### Opción A: Descargar desde Releases (Recomendado)

1. Entra a la sección **[Releases](https://www.google.com/url?sa=E&source=gmail&q=https://github.com/angelox-code/AngChess-Desktop/releases)** en la columna derecha de este repositorio.
2. Descarga el archivo **`.zip`** más reciente dentro de **Assets**.
3. Descomprime el `.zip` en una carpeta fija en tu PC (asegúrate de que `manifest.json` quede directamente en la raíz de esa carpeta).

#### Opción B: Clonar el Repositorio

1. Abre tu terminal y ejecuta:
```bash
git clone [https://github.com/angelox-code/AngChess-Desktop.git](https://github.com/angelox-code/AngChess-Desktop.git)

```



#### Cargar la Extensión en tu Navegador

1. Abre Chrome, Edge o Brave y entra a `chrome://extensions` (o `edge://extensions` / `brave://extensions`).
2. Activa el **Modo de desarrollador** en la esquina superior derecha.
3. Haz clic en **Cargar descomprimida** en la esquina superior izquierda.
4. Selecciona la carpeta descomprimida de `AngChess-Desktop` (la que contiene `manifest.json`).
5. Fija el ícono de **AngChess** en tu barra de extensiones para tenerlo siempre a mano.

---

### ⚙️ Guía de Configuración y Uso

1. **Abre un Tablero:** Entra a Chess.com o Lichess e inicia una partida o un tablero de análisis.
2. **Mostrar u Ocultar el Tactical HUD:** Haz clic en el ícono de AngChess o pulsa `Alt + A` en cualquier momento para ocultar o mostrar el panel y las flechas al instante sin voltear el tablero.
3. **Configura tu Estilo de Juego:**
* **Modo Híbrido Estándar:** Combina Maia 3 + Stockfish `MultiPV 3` para mostrar las mejores jugadas candidatas con evaluación en vivo.
* **Modo Gambito (ON):** Prioriza las líneas de la enciclopedia de `650` gambitos desde la jugada 1, manteniendo siempre visibles las mejores jugadas secundarias del motor por si el rival se sale del libro.


4. **Configura la Ventana CAPS2:**
* Arrastra la mini ventana flotante de CAPS2 a la esquina de la pantalla que prefieras.
* Haz clic en el **Chip de Ritmo** para dejarlo en detección automática (`Auto`) o fijarlo manualmente en `Bullet`, `Blitz` o `Rápidas`.


5. **Premove Forzado:** Déjalo activo en ritmos rápidos (`Bullet` / `Blitz`) para recibir respuestas precalculadas al instante frente a las jugadas más críticas del rival.

### ⌨️ Atajos y Leyenda Visual

| Control / Indicador | Significado |
| --- | --- |
| `Alt + A` | Ocultar o mostrar al instante el Tactical HUD y las flechas del tablero |
| **Flecha Amarilla Degradada** | Mejor jugada del motor |
| **Flecha Roja + Contorno Amarillo** | Gambito / Celada que además es jugada top (con etiqueta teórica abajo) |
| **Cápsula `O-O` / `O-O-O**` | Indicador de enroque corto o largo |

```

```
