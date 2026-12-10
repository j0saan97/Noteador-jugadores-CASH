# Fases de la app

## Fase 1 — Buscador básico ✅

- [x] Buscar por nick (completo o primeras letras, sin distinguir mayúsculas)
- [x] Copiar nota (botón o Enter)
- [x] Filtro por etiqueta
- [x] Círculo del color de la etiqueta; selector de etiqueta con colores
- [x] Editar / nuevo / borrar a mano + "Descargar notas.js"
- [x] Cartas coloreadas por palo
- [x] Formato de notas y abreviaturas (REQUISITOS.md, secciones 7 y 8)
- [x] Documentación: GUIA-USO.md, Stack-Tecnologico.md

## Fase 2 — Cerrar pendientes

- [ ] Hacer merge del pull request de la rama `app-buscador-v1` a `main`
- [ ] Probar la app en el navegador: copiar, editar, borrar, exportar e importar `notas.js`
- [ ] Completar la nota de `jorgefxx`: stake, board y sizings
- [ ] Dos amarillos (OVERCALL / FISH): pasar el código de color exacto o indicarlo siempre al dictar
- [ ] `ETIQUETAS.md`: abreviatura de cada etiqueta, significado de "stack caido", ¿se usan Custom Label 4 y 5?
- [ ] Revisar en `REQUISITOS.md` los requisitos que siguen como [PROPUESTO] (R3.3, R4.2, R5.2, R5.3)

## Fase 3 — Cómo sacar la información de la mano como observador

**Problema:** en modo observador no hay replay ni historial de la mano; solo los tiene
quien está sentado.

### ⚠️ Antes de nada: normas de PokerStars

PokerStars prohíbe el *data mining*: observar mesas sin jugar para crear una base de datos
de manos. Su definición de "ventaja injusta" es reunir información de jugadores más allá de
lo que uno ha observado **en su propia partida**. Las fuentes encontradas son de 2012-2019,
así que hay que comprobarlo en la política de herramientas de terceros vigente.

- [ ] Leer la política actual de PokerStars (Third Party Tools / términos de uso) y decidir
      si observar mesas en las que no juegas para tomar notas está permitido.
      **Esta tarea bloquea el resto de la fase 3.**

### Opciones, de más fácil a más difícil

| # | Método | Esfuerzo | Notas |
|---|--------|----------|-------|
| 1 | **Chat del crupier.** En las opciones de chat de la mesa, que muestre todas las acciones del crupier. Al acabar la mano, una sola captura del chat recoge las apuestas, el board y las cartas enseñadas. | Muy bajo | **Por comprobar**: si el observador ve el chat del crupier y cuántas líneas caben. |
| 2 | **Grabación en segundo plano de Windows (Xbox Game Bar).** Graba siempre los últimos minutos; con `Win+Alt+G` (o el botón "Grabar lo que pasó") guardas el vídeo de la mano que te interesa. | Bajo | Ya viene con Windows. Se configura en *Configuración → Juegos → Capturas*. Consume algo de PC. Si no detecta la mesa como juego, usar OBS. |
| 3 | **OBS Studio con "Búfer de repetición".** Lo mismo que la opción 2, con más control: duración, solo la ventana de la mesa y atajo de teclado. | Medio | Gratis. Hay que instalarlo y configurarlo una vez. |
| 4 | **Capturas manuales en cada calle.** | Alto | Solo como último recurso. |

- [ ] Probar la opción 1 en una mesa como observador y anotar qué se ve
- [ ] Si no sirve, activar la opción 2 y probar a guardar una mano
- [ ] Decidir el método y añadirlo a GUIA-USO.md

> Ninguna de estas opciones lee la mesa automáticamente: tú haces la captura o el vídeo
> y me lo pasas. Una herramienta que lea la mesa por sí sola casi seguro está prohibida.

## Más adelante (sin decidir)

- [ ] Escribir directamente en el XML de notas de PokerStars → **aparcado** por riesgo de cuenta
- [ ] Varias notas por jugador con stake distinto: ¿ordenar por stake?
