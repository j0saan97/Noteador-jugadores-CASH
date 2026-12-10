# Guía de uso

## Abrir el buscador

Haz doble clic en `notas.html`. Se abre en el navegador; no hace falta internet ni instalar nada.
Si Claude ha actualizado las notas, pulsa **F5** para recargar.

## Buscar y copiar una nota

1. Escribe el nick o sus primeras letras (da igual mayúsculas o minúsculas).
2. Pulsa **Copiar** en el jugador, o **Enter** para copiar la nota del primer resultado.
3. Pega la nota en PokerStars (Ctrl+V).

**Esc** borra la búsqueda.

## Filtrar por etiqueta

Debajo del buscador hay una ficha por etiqueta con el número de jugadores.
Pulsa una o varias para ver solo esos jugadores; pulsa otra vez para quitar el filtro.
"Sin etiqueta" muestra los jugadores a los que aún les falta color.

## Colores

- El círculo de cada jugador tiene el color de su etiqueta de PokerStars.
- Círculo naranja discontinuo = el jugador no tiene etiqueta.
- Las cartas de la nota se colorean por palo: picas gris, corazones rojo,
  diamantes azul, tréboles verde. Al copiar, el texto va sin colores.

## Añadir notas con Claude (lo habitual)

1. Entra en la mesa en **modo observador** y haz la captura.
2. Pégala en el chat de Claude y, si quieres, dicta la jugada
   (ej.: "jorge, 3 calles all in con AA, el otro paga todo").
3. Claude redacta la nota con las abreviaturas, la etiqueta y el formato acordados
   (ver `REQUISITOS.md`, sección 7) y actualiza `notas.js`.
4. Pulsa F5 en el buscador.

Ejemplo de nota:

```
NL25: 3Barrel Ah3s [50%-75%-100%] en [As, Qs, Jh, 5s, 9c]
```

## Editar a mano

- **+ Nuevo**: crea un jugador (usa como nick lo que tengas escrito en el buscador).
- **Editar**: cambia nick, etiqueta (pulsa la ficha del color) o nota. **Borrar** lo elimina.
- Los cambios a mano se guardan en el navegador y salen marcados como **● editado aquí**.

Para que no se pierdan y Claude los vea:

1. Pulsa **Descargar notas.js**.
2. Sustituye el `notas.js` de la carpeta del proyecto por el descargado.
3. Pulsa F5. La marca "editado aquí" desaparece sola.

> Ojo: los cambios a mano solo viven en ese navegador hasta que hagas estos pasos.
> Si borras los datos del navegador antes, se pierden.

## Abreviaturas

El enlace **Abreviaturas** (arriba a la derecha) muestra la leyenda completa.
La lista oficial está en `REQUISITOS.md`, sección 8.
