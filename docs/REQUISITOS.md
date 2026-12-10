# Requisitos

> Documento en construcción. Los marcados **[CONFIRMADO]** vienen del usuario;
> los marcados **[PROPUESTO]** son supuestos de Claude a validar.
> La sección "Pendiente de definir" la completa el usuario.

## 1. Objetivo

Tener un buscador de notas de jugadores para copiarlas y pegarlas en las notas de PokerStars. **[CONFIRMADO]**

## 2. Entrada de datos

- R2.1 Las capturas son de mesas en **modo observador**. **[CONFIRMADO]**
- R2.2 Las capturas se envían a Claude en este chat (Claude Code). No hay OCR ni API dentro de la app. **[CONFIRMADO]**
- R2.3 El usuario puede dictar la nota junto con la captura (ej.: "jorge, 3 calles all in con AA"). **[CONFIRMADO]**
- R2.4 Si un jugador ya existe, se **añade solo el texto nuevo** y se omite lo que ya estaba en la nota. **[CONFIRMADO]**
- R2.5 Cada jugador puede tener una etiqueta de color (ver `ETIQUETAS.md`). **[CONFIRMADO]**

## 3. Búsqueda

- R3.1 Buscar escribiendo el nick completo o sus primeras letras. **[CONFIRMADO]**
- R3.2 La búsqueda no distingue mayúsculas de minúsculas. **[PROPUESTO]**
- R3.3 Salen primero los nicks que empiezan por el texto buscado y después los que lo contienen. **[PROPUESTO]**

## 4. Copiar a PokerStars

- R4.1 Un botón copia la nota al portapapeles para pegarla en PokerStars. **[CONFIRMADO]**
- R4.2 La tecla Enter copia la nota del primer resultado. **[PROPUESTO]**

## 5. Técnica

- R5.1 La app debe ser lo más sencilla posible. **[CONFIRMADO]**
- R5.2 Un archivo HTML que se abre con doble clic, sin instalación ni servidor. **[PROPUESTO]**
- R5.3 Los datos van en un archivo local (`notas.js`) que actualiza Claude. **[PROPUESTO]**

## 6. Pendiente de definir (usuario)

- [ ] Formato y estilo de las notas: ¿texto literal del usuario, redactado por Claude o abreviaturas?
- [ ] ¿La nota copiada debe incluir la etiqueta o la fecha?
- [ ] ¿Hace falta guardar el historial con la fecha de cada observación?
- [ ] ¿Filtrar por etiqueta en el buscador?
- [ ] ¿Editar o borrar notas desde la propia app, o solo a través de Claude?
- [ ] ¿Escribir las notas directamente en el XML de notas de PokerStars (`notes.<nick>.xml`)?
- [ ] Otros requisitos del usuario:
