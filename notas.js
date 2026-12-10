// =====================================================================
// DATOS DEL BUSCADOR DE NOTAS. Lo actualiza Claude (ver docs/REQUISITOS.md).
// Formato de las notas: docs/REQUISITOS.md, sección 7.
// =====================================================================

// Etiquetas de PokerStars, en el mismo orden que en el cliente.
// hex = color aproximado (solo para pintarlo en el buscador).
const ETIQUETAS = {
  "OVERCALL":       { hex: "#d4a017", abrev: "OC" },
  "stack caido":    { hex: "#3fae3f", abrev: "" },
  "NITT":           { hex: "#1fb5a8", abrev: "" },
  "Custom Label 4": { hex: "#5ec8f0", abrev: "" },
  "Custom Label 5": { hex: "#2f63d6", abrev: "" },
  "MANIACO":        { hex: "#d63fd0", abrev: "" },
  "REG":            { hex: "#d63a3a", abrev: "" },
  "AGRO":           { hex: "#f0832a", abrev: "" },
  "FISH":           { hex: "#f2e33a", abrev: "" }
};

// Abreviaturas usadas en las notas (se muestran en la leyenda del buscador).
const ABREVIATURAS = {
  "[P]": "Preflop",
  "[F]": "Flop",
  "[T]": "Turn",
  "[R]": "River",
  "OC": "Over call: paga de más con manos que no debería",
  "NITT-POST": "No apuesta manos claras de valor",
  "OP": "Open push: all in preflop (seguido del stack en bb)",
  "COP": "Call open push",
  "LR": "Limp raise: limpea y luego resube",
  "LC": "Limp call: limpea y paga un raise",
  "ROL": "Raise over limpers",
  "3Barrel": "Apuesta 3 calles seguidas (flop, turn y river)",
  "XR": "Check raise",
  "XP": "Check y push all in",
  "NL10 / NL25": "Stake: primer dato de cada línea",
  "[50%-75%-100%]": "Tamaño de cada apuesta, en % del bote, por calle",
  "[As, Qs, Jh, 5s, 9c]": "Board. Palos: s picas, h corazones, d diamantes, c tréboles",
  "BOR-D": "Bet out of range débil: apuesta un board que no es de su rango, 33% del bote o menos",
  "BOR-M": "Bet out of range medio: apuesta un board que no es de su rango, entre 34% y 64% del bote",
  "BOR-F": "Bet out of range fuerte: apuesta un board que no es de su rango, 65% del bote o más",
  "bb": "Big blinds que se deja el jugador en la mano"
};

// Jugadores. "etiqueta" es una clave de ETIQUETAS (o null si falta).
// "nota" es el texto que se copia a PokerStars. Cada calle va en su propia línea.
const NOTAS = [
  {
    nick: "jorgefxx",
    etiqueta: "FISH",
    nota: "3Barrel AA (all in en river), rival call x3"
  }
];
