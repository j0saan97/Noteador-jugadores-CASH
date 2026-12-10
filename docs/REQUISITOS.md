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

- [ ] Formato y estilo de las notas: ¿texto literal del usuario, redactado por Claude o abreviaturas? escribelo de forma breve defino abreviaturas abajo, yo te doy un mensaje y tu lo sintetizas de forma breve sin que se pierde informacion
- [ ] ¿La nota copiada debe incluir la etiqueta o la fecha? debes ponerle una etiqueta al jugador sino la tiene ya, la fecha omitela no la necesito
- [ ] ¿Hace falta guardar el historial con la fecha de cada observación? la fecha no me interesa
- [ ] ¿Filtrar por etiqueta en el buscador? añadelo si
- [ ] ¿Editar o borrar notas desde la propia app, o solo a través de Claude? desde la app tambien, puedo hacerlo manualmente, aunque el 95% de veces lo haremos x aqui
- [ ] ¿Escribir las notas directamente en el XML de notas de PokerStars (`notes.<nick>.xml`)? marcalo como pendiente, en principio no quiero hacerlo, stars se puede rallar y bloquearme la cuenta
- [ ] Otros requisitos del usuario: indicar en los tipos OC , MANIACO, AGRO, cuantas bb (big blings) se deja el jugador en la jugada en cuestion
- Mayusculas y minusculas es lo mismo. Ej op y OP significan lo mismo
## 7. Formato de las notas **[CONFIRMADO]**

- R7.1 Claude sintetiza el mensaje del usuario de forma breve, sin perder información.
- R7.2 Cuando Claude detecta una situación de la lista de abreviaturas, usa sus siglas.
- R7.3 Si la acción ocurre en una calle concreta, se marca con su sigla, corchetes incluidos:
  `[P]` preflop, `[F]` flop, `[T]` turn, `[R]` river.
- R7.4 Cada calle va en su propia línea (salto de línea entre calle y calle).
- R7.5 En OC, MANIACO y AGRO se indican las bb que se deja el jugador en la mano.
- R7.6 Sin fecha.
- R7.9 Cada observación es una línea que empieza por el **stake** (`NL10`, `NL25`…), seguido de `: `.
- R7.10 Cartas: rango en mayúscula (`A K Q J T 9 … 2`, el 10 es `T`) + palo en minúscula
  (`s` picas, `h` corazones, `d` diamantes, `c` tréboles).
  - Mano del jugador, pegada y sin corchetes: `Ah3s`.
  - Board entre corchetes y separado por comas: `[As, Qs, Jh, 5s, 9c]`.
- R7.11 Tamaños de apuesta en % del bote, uno por calle, entre corchetes: `[50%-75%-100%]`.
- R7.12 Si la acción abarca varias calles (3Barrel), va en una sola línea con los tamaños;
  si es de una calle concreta, se usa `[P]`/`[F]`/`[T]`/`[R]` con salto de línea entre calles.
- R7.13 En el buscador, las cartas se colorean por palo (picas gris, corazones rojo,
  diamantes azul, tréboles verde). El texto copiado no lleva color.

Ejemplo de línea completa:

```
NL25: 3Barrel Ah3s [50%-75%-100%] en [As, Qs, Jh, 5s, 9c]
```
- R7.7 Todo jugador lleva etiqueta; si no la tiene, Claude se la asigna (o la pregunta si hay duda).
- R7.8 En el buscador, el círculo de cada jugador sale del color de su etiqueta.

Ejemplo de calles sueltas (una línea por calle):

```
[F] bet
[T] bet
[R] all in
```

## 8. Abreviaturas poker

OC: over call, lo usamos pa definir que un rival paga de más con manos que no debería

nitt-Post: rival que no apuesta manos claras de valor

OP : open push: defini un rival que juega all in preflop ; esta abreviatura irá seguida siempre del stack en bb que pushea

COP: Call Open Push 

LR : Limp raise: situacion que jugador limpea y luego resube

LC : LIMP CALL : DEFINE CUANDO EL RIVAL LIMPEA Y PAGA UN RAISE

ROL: RAISE OVER LIMPERS, DEFINE CUANDO ALGUIEN RAISEA tras 1 o varios jugadors que limpearon

BOR: BET OUT OF RANGE: BETEA FUERA DE RANGO, EJEMPLO, ABRE EN CUTTOFF Y APUESTA BOTE EN 456. **[CONFIRMADO] En las notas NO se usa BOR suelto: siempre BOR-D, BOR-M o BOR-F.**

3Barrel: APUESTA 3 CALLES SEGUIDAS **[CONFIRMADO]**

XR: CHECK RAISE **[CONFIRMADO]**

XP: CHECK Y PUSH ALL IN **[CONFIRMADO]**

BOR-D : BET OUT OF RANGE DEBIL: DEFINE CUANDO UN JUGADOR APUESTA UN BOARD QUE NO PERTENECE A SU RANGO Y LO HACE DE FORMA DEBIL: 33% DEL BOTE O MENOS

BOR-M: BET OUT OF RANGE MEDIO: APUESTA UN BOARD QUE NO PERTENECE A SU RANGO ENTRE EL 34% Y EL 64% DEL BOTE **[CONFIRMADO]**

BOR-F: BET OUT OF RANGE FUERTE : DEFINE CUANDO UN JUGADOR APUESTA UN BOARD QUE NO PERTENECE A SU RANGO Y LO HACE DE FORMA FUERTE --> APUESTA 65% DEL BOTE O MAS

