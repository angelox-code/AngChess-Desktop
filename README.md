# ♟️ AngChess — Desktop Edition

Asistente de ajedrez de alto rendimiento para navegadores de escritorio impulsado por un motor híbrido **Maia 3 (ONNX Runtime Web) + Stockfish WASM**, con interfaz **Tactical HUD** ligera y sin bloatware.

## ✨ Características principales

- **Motor Híbrido Inteligente:** Combina la intuición humana de **Maia 3** con la precisión táctica de **Stockfish** (`MultiPV`, `Hash` optimizado para PC y caché LRU de alta velocidad).
- **Modo Gambito & Radar de Celadas:** Repertorio enciclopédico de gambitos y trampas teóricas en aperturas abiertas, semiabiertas y cerradas (Budapest, Stafford, Albin, Englund, Evans, Smith-Morra, Gambito de Rey, Milner-Barry, Benko, Blackmar-Diemer y más).
- **Indicadores Visuales en Tablero:**
  - **Jugada Principal:** Flecha en degradado amarillo translúcido.
  - **Gambito / Celada:** Flecha en degradado rojo fuego con contorno amarillo y etiqueta con el nombre de la variante.
  - **Enroques:** Normalización automática al destino real del rey con cápsulas visuales `O-O` y `O-O-O`.
- **Precisión CAPS2 en Tiempo Real:** Ventana flotante arrastrable estilo Chess.com con calibración automática por ritmo de partida (`Bullet`, `Blitz`, `Rápidas`).
- **Premove Forzado & Atajo Rápido:** Respuesta instantánea en apuros de tiempo y control rápido de visibilidad mediante `Alt + A`.

## 🚀 Instalación local (Chrome / Edge / Brave)

1. Clona este repositorio o descárgalo como ZIP.
2. Abre `chrome://extensions` (o `edge://extensions` / `brave://extensions`) en tu navegador.
3. Activa el **Modo de desarrollador** en la esquina superior derecha.
4. Haz clic en **Cargar descomprimida** y selecciona la carpeta del proyecto.

## ⌨️ Controles rápidos

| Atajo / Acción | Función |
| :--- | :--- |
| `Alt + A` | Ocultar o mostrar al instante el panel HUD y las flechas del tablero |
| **Modo Gambito** | Prioriza líneas de gambito y celadas teóricas desde el primer movimiento |
| **Chip de Ritmo (CAPS2)** | Alterna entre detección automática (`Auto`) o calibración manual (`Bullet`, `Blitz`, `Rápidas`) |
