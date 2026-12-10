# Stack tecnológico

La app es una página web local, hecha para ser lo más sencilla posible (R5.1).

## Lenguajes

| Lenguaje   | Dónde                  | Para qué                                         |
|------------|------------------------|--------------------------------------------------|
| HTML       | `notas.html`           | Estructura de la página                          |
| CSS        | `notas.html` (`<style>`) | Aspecto: tema oscuro, colores de etiquetas y palos |
| JavaScript | `notas.html` (`<script>`) | Búsqueda, filtros, copiar, edición, exportar     |
| JavaScript | `notas.js`             | Datos: etiquetas, abreviaturas y notas           |
| Markdown   | `docs/`, `README.md`   | Documentación                                    |

JavaScript "vanilla" (sin librerías ni frameworks).

## Lo que NO usa

- Sin servidor, sin base de datos, sin internet.
- Sin instalación, sin Node.js ni npm, sin compilar.
- Sin OCR ni IA dentro de la app: las capturas las interpreta Claude en el chat.
- No toca los archivos de PokerStars (para evitar problemas con la cuenta).

## Cómo funciona

- **Datos**: `notas.js` define tres constantes (`ETIQUETAS`, `ABREVIATURAS`, `NOTAS`).
  Se carga con `<script src="notas.js">`, por eso funciona abriendo el archivo con doble clic
  (un `.json` no se podría leer desde `file://`).
  Cada jugador es `{ nick, etiqueta, nota }`.
- **Cambios a mano**: un navegador no puede escribir en archivos del disco, así que se guardan
  en el `localStorage` del navegador (clave `pokerNotas.cambios`) y se mezclan con `notas.js`
  al pintar. El botón "Descargar notas.js" genera el archivo completo para sustituir al original.
- **Copiar**: API del portapapeles (`navigator.clipboard`); si el navegador no la permite
  en `file://`, usa `document.execCommand('copy')`.
- **Colores de cartas**: una expresión regular detecta cartas (`As`, `Th`, `9c`…) en la nota
  y las envuelve en un `<span>` con el color del palo. Solo afecta a la vista.

## Herramientas

- **Navegador**: cualquiera moderno (Chrome, Edge, Firefox).
- **Git + GitHub**: control de versiones (`j0saan97/Noteador-jugadores-CASH`).
- **Claude Code**: lee las capturas, redacta las notas y actualiza `notas.js`.
