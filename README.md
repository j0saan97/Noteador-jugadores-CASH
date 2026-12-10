# Poker Notas

Buscador local de notas de jugadores de PokerStars.

Las capturas de pantalla (tomadas en modo observador) se envían a Claude en el chat.
Claude extrae nick, etiqueta y nota, y actualiza el archivo de datos.
La app solo busca y copia: no lee imágenes ni necesita internet.

## Estructura

```
poker-notas/
├── README.md            este archivo
├── docs/
│   ├── GUIA-USO.md            cómo usar el buscador
│   ├── Stack-Tecnologico.md   tecnología y lenguajes usados
│   ├── REQUISITOS.md          qué debe hacer la app y formato de las notas
│   └── ETIQUETAS.md           colores/etiquetas de PokerStars y su significado
├── notas.html           el buscador (abrir con doble clic)
└── notas.js             los datos: etiquetas, abreviaturas y notas
```

## Estado

- [x] Prototipo mínimo funcionando (buscar + copiar)
- [ ] Requisitos definidos por el usuario
- [ ] App ajustada a los requisitos

## Flujo de trabajo

1. El usuario entra en modo observador y hace capturas.
2. Pega la captura en el chat y, si hace falta, dicta la nota.
3. Claude actualiza los datos siguiendo las reglas de `docs/REQUISITOS.md`.
4. El usuario recarga el buscador (F5), busca el nick y copia la nota a PokerStars.
