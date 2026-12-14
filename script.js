const ENTRIES = [
  {
    id: 1,
    header: "Día ██: Molde y sombra",
    author: "datos corruptos",
    paragraphs: [
      "Arion estabilizó sus parámetros antes de lo previsto. Es callado, observa cada rincón de la sala como si midiera distancias y apenas parpadea cuando le dan una orden.",
      "A su lado terminó de gestarse Aurea. No pasa de ser un receptáculo secundario, una copia de seguridad diseñada para imitar al molde principal en caso de fallo. Sin embargo, sus lecturas base muestran una ligera vibración térmica que no figuraba en los planos iniciales. Habrá que vigilarla de cerca."
    ]
  },
  {
    id: 2,
    header: "Día ██: Niñera otra vez",
    author: "Lea",
    paragraphs: [
      "Me acaban de encasquetar a los dos novatos. Genial. Justo lo que necesitaba.",
      "Arion casi no suelta palabra y te mira como si estuviera calculando por dónde escapar, mientras que Aurea lo sigue a todas partes como una sombra asustada. No tienen ni idea de dónde están parados ni de quién mueve los hilos allá arriba. Supongo que me toca enseñarles lo básico antes de que alguien más pierda la paciencia con ellos."
    ]
  },
  {
    id: 3,
    header: "Día ██: El margen de error",
    author: "datos corruptos",
    paragraphs: [
      "Algunos miembros cuestionan por qué se les ha concedido un período prolongado de inactividad, una especie de vacaciones lejos del frente. No comprenden la mecánica del experimento.",
      "Una herramienta sin vínculos se quiebra de forma impredecible bajo presión. Al obligarlos a convivir, bajar la guardia y desarrollar afecto real entre sí, podremos medir con exactitud su margen de error emocional. Solo cuando ese lazo esté maduro sabremos cuánto tardan en romperse."
    ]
  },
  {
    id: 4,
    header: "Día ██: ¿Descanso?",
    author: "Arion",
    paragraphs: [
      "Hoy nos dijeron que no habrá misiones ni pruebas por un largo tiempo. Podemos salir, caminar y pasar las horas sin recibir órdenes directas.",
      "No entiendo qué pretende la Organización con esto. Nadie regala libertad sin cobrarla después. Pero cuando salimos de estos pasillos blancos y vi que Aurea dejaba de temblar por primera vez, decidí seguirles el juego. Por ahora."
    ]
  },
  {
    id: 5,
    header: "Día ██: El cielo abierto",
    author: "Aurea",
    paragraphs: [
      "No sabía que el mundo fuera tan grande fuera de la base. El viento se siente frío en la cara, pero no duele.",
      "Sé perfectamente lo que soy. Escuché los murmullos en los laboratorios: soy un respaldo, una pieza de repuesto hecha por si Arion falla. Aun así, cuando camino a su lado y miramos las nubes en silencio, siento algo cálido en el pecho. ¿Tiene derecho una copia a querer quedarse aquí?"
    ]
  },
  {
    id: 6,
    header: "Día ██: Demasiado humanos",
    author: "Lea",
    paragraphs: [
      "Pasé la tarde con ellos fuera del recinto. Se rieron por una tontería con la comida y terminaron discutiendo como dos críos normales.",
      "Se suponía que debía mantener distancia y limitarme a reportar sus avances. Pero verlos así me remueve recuerdos viejos que creía enterrados. A veces se me olvida que son piezas de un proyecto. Actúan más humanos que cualquiera de los que llevamos este abrigo."
    ]
  },
  {
    id: 7,
    header: "Día ██: Variables no previstas",
    author: "datos corruptos",
    paragraphs: [
      "El receptáculo de respaldo está desviándose de su función original. Aurea no fue diseñada para generar resonancia emocional propia, pero sus niveles se disparan cada vez que Arion se aleja o muestra señales de desgaste.",
      "El líder vendado revisó los gráficos esta mañana y no ordenó detener el proceso. Al contrario. Asegura que esa contaminación interna hará que la purga final sea mucho más limpia."
    ]
  },
  {
    id: 8,
    header: "Día ██: Grietas en el cristal",
    author: "Aurea",
    paragraphs: [
      "Últimamente me cuesta respirar cuando cae la noche. Siento una presión constante justo debajo de las costillas, como si estuviera ocupando un espacio que le robé a alguien más.",
      "Arion me mira preocupado y pregunta qué me pasa, pero no puedo decírselo. Si él descubre que mi propia existencia empieza a interferir con la suya, todo este tiempo juntos habrá sido una trampa."
    ]
  },
  {
    id: 9,
    header: "Día ██: Promesas en voz baja",
    author: "Arion",
    paragraphs: [
      "Aurea intenta disimularlo, pero cada día está más pálida. Se queda mirando sus propias manos como si no las reconociera.",
      "No me importa lo que el sujeto de las vendas haya planeado para cuando termine este plazo. Tampoco me importa qué clase de molde se supone que soy. No pienso dejar que la traten como un objeto descartable."
    ]
  },
  {
    id: 10,
    header: "Día ██: La apuesta del reloj",
    author: "datos corruptos",
    paragraphs: [
      "En los pisos inferiores todos creen que este descanso es un capricho o un error de cálculo. Qué poca vista tienen.",
      "Cuando el hombre vendado te da cuerda larga y te deja disfrutar de la calma, es porque ya tiene la guillotina afilada. No engordas a dos piezas con felicidad si no planeas cobrar la apuesta justo cuando más les duela perderla."
    ]
  },
  {
    id: 11,
    header: "Día ██: No quiero saberlo",
    author: "Lea",
    paragraphs: [
      "Hoy cometí el error de husmear donde no debía. Encontré los registros sobre el corazón partido de Zao y la fecha en que piensan desmantelar a Aurea una vez que el molde principal esté listo.",
      "Quemé la copia antes de que nadie notara mi presencia. Si muevo un dedo antes de tiempo, nos aplastarán a los tres. Tengo que pensar rápido."
    ]
  },
  {
    id: 12,
    header: "Día ██: Un estorbo brillante",
    author: "Aurea",
    paragraphs: [
      "Ya lo entendí. Mientras yo siga sintiendo, mientras siga aferrándome a estos días, solo voy a arrastrar a Arion conmigo.",
      "Soy una falla en la ecuación. Una anomalía que nunca debió despertar. Si el mundo y él van a estar a salvo sin mí, entonces lo más sensato es desaparecer antes de que empiecen a cobrar el precio."
    ]
  },
  {
    id: 13,
    header: "Día ██: El peso de las vendas",
    author: "datos corruptos",
    paragraphs: [
      "La saturación emocional de Aurea ha alcanzado el umbral previsto. El aislamiento nocturno, la culpa silenciosa y el miedo a dañar a su único vínculo están haciendo todo el trabajo sin que tengamos que intervenir.",
      "El tablero está listo. Pronto la fractura ocurrirá desde adentro."
    ]
  },
  {
    id: 14,
    header: "Día ██: La piedra azul",
    author: "Aurea",
    paragraphs: [
      "Me escapé hacia las ruinas abandonadas lejos de la ciudad. El cielo está despejado, lleno de estrellas que parecen demasiado lejanas para alcanzarlas. Llevo puesto el vestido blanco.",
      "Apreté entre mis dedos una piedra cristalina azul hasta que se partió en pedazos. Susurré el nombre de Arion en la oscuridad, sabiendo que no podía oírme, como un último pedido de auxilio antes de rendirme."
    ]
  },
  {
    id: 15,
    header: "Día ██: Bajo las estrellas",
    author: "datos corruptos",
    paragraphs: [
      "Una variable externa interceptó al receptáculo fugitivo en las ruinas. Un desconocido marcado por cicatrices se cruzó en su camino mientras ella lloraba vestida de blanco.",
      "La chica le lanzó una pregunta directa: qué haría si supiera con certeza que el mundo sería un lugar mejor sin su existencia. El extraño, alguien que ya fue borrado antes y sobrevivió convertido en nada, le respondió que todos nacen con una felicidad prometida y que huiría adonde fuera aceptado antes que renunciar a vivir."
    ]
  },
  {
    id: 16,
    header: "Día ██: Rechazo",
    author: "Lea",
    paragraphs: [
      "Seguí el rastro de Aurea hasta las ruinas esperando sacarla de ahí antes de que los perros de arriba notaran su fuga. Llegué justo cuando intentaba transferirle su propia vitalidad a ese desconocido lleno de cicatrices para curarlo.",
      "Fue un desastre. El cuerpo del tipo rechazó su luz con un chispazo violento DETERMINACIÓN que le devolvió toda la energía directo al pecho y la tiró contra el suelo frío. Estaba a punto de saltar desde las sombras para recogerla, pero alguien más se me adelantó."
    ]
  },
  {
    id: 17,
    header: "Día ██: Espada de luz",
    author: "Lea",
    paragraphs: [
      "Arion irrumpió en las ruinas apenas unos segundos después. La puso a dormir para que dejara de hacerse daño y se plantó frente al desconocido.",
      "Cruzaron acero bajo las estrellas hasta que Arion invocó su espada larga de luz, pero una autoridad oscura en el brazo del extraño se la tragó entera. Me mantuve oculto sin intervenir; si los de arriba se enteran de esta interferencia, se acabó la tregua."
    ]
  }
];

const TOTAL_ENTRIES = ENTRIES.length;
const STORAGE_KEY = "archive:selected-entry";
const LEGACY_KEYS = ["arion:last-day", "arion:muted", "arion:haunted", "archive:author-filter"];
const RICH_TOKEN_PATTERN = /\b(Lea|Arion|Aurea)\b|datos corruptos|\bDETERMINACIÓN\b|█{2,}/g;
const NAME_CLASS_MAP = {
  Lea: "name-lea",
  Arion: "name-arion",
  Aurea: "name-aurea"
};
const EXTRA_GLITCH_TOKENS = new Set(["DETERMINACIÓN"]);

const dbPathEl = document.getElementById("dbPath");
const progressFillEl = document.getElementById("progressFill");
const recordIndexEl = document.getElementById("recordIndex");
const recordFlagEl = document.getElementById("recordFlag");
const recordHeadingEl = document.getElementById("recordHeading");
const recordAuthorEl = document.getElementById("recordAuthor");
const recordBodyEl = document.getElementById("recordBody");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");
const footerCounterEl = document.getElementById("footerCounter");

let currentIndex = 0;
let glitchSeed = 0;

function cleanupLegacyStorage() {
  try {
    LEGACY_KEYS.forEach((key) => {
      window.localStorage.removeItem(key);
      window.sessionStorage.removeItem(key);
    });
  } catch {
    return;
  }
}

function readStoredId() {
  try {
    const val = Number(window.localStorage.getItem(STORAGE_KEY));
    return Number.isInteger(val) && val >= 1 && val <= TOTAL_ENTRIES ? val - 1 : 0;
  } catch {
    return 0;
  }
}

function writeStoredId(id) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(id));
  } catch {
    return;
  }
}

function pad(num) {
  return String(num).padStart(2, "0");
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Envuelve dinámicamente cada aparición de `██`, `datos corruptos` y los nombres
 * `Lea`, `Arion` y `Aurea` con su clase visual correspondiente sin alterar el texto.
 */
function buildRichFragment(text) {
  const fragment = document.createDocumentFragment();
  if (!text) return fragment;

  let lastIndex = 0;
  RICH_TOKEN_PATTERN.lastIndex = 0;
  let match;

  while ((match = RICH_TOKEN_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }

    const tokenText = match[0];
    const span = document.createElement("span");

    if (tokenText.startsWith("█") || EXTRA_GLITCH_TOKENS.has(tokenText)) {
      span.className = "glitch-token";
      span.dataset.text = tokenText;
      glitchSeed = (glitchSeed + 1) % 19;
      span.style.setProperty("--gd", `${(-((glitchSeed * 0.37) % 3.2)).toFixed(2)}s`);
    } else if (tokenText === "datos corruptos") {
      span.className = "corrupt-text";
      span.dataset.text = tokenText;
      glitchSeed = (glitchSeed + 1) % 19;
      span.style.setProperty("--gd", `${(-((glitchSeed * 0.37) % 3.2)).toFixed(2)}s`);
    } else {
      span.className = NAME_CLASS_MAP[tokenText] || "";
    }

    span.textContent = tokenText;
    fragment.appendChild(span);

    lastIndex = match.index + tokenText.length;
  }

  if (lastIndex < text.length) {
    fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
  }

  return fragment;
}

function renderWithFormatting(element, text) {
  element.textContent = "";
  element.appendChild(buildRichFragment(text));
}

function renderCurrent() {
  const entry = ENTRIES[currentIndex];
  const numStr = pad(entry.id);
  const counterCompact = `${numStr}/${TOTAL_ENTRIES}`;
  const counterSpaced = `${numStr} / ${TOTAL_ENTRIES}`;

  dbPathEl.textContent = `db://registros/${numStr}`;
  recordIndexEl.textContent = counterCompact;
  recordFlagEl.textContent = entry.author === "datos corruptos" ? "[ORIGEN REDACTADO]" : "[RESTRINGIDO]";
  footerCounterEl.textContent = counterSpaced;
  progressFillEl.style.width = `${(entry.id / TOTAL_ENTRIES) * 100}%`;

  renderWithFormatting(recordHeadingEl, entry.header);
  renderWithFormatting(recordAuthorEl, entry.author);

  recordBodyEl.textContent = "";
  entry.paragraphs.forEach((paragraphText) => {
    const p = document.createElement("p");
    p.className = "db-paragraph";
    renderWithFormatting(p, paragraphText);
    recordBodyEl.appendChild(p);
  });

  if (!prefersReducedMotion()) {
    recordBodyEl.classList.remove("is-entering");
    void recordBodyEl.offsetWidth;
    recordBodyEl.classList.add("is-entering");
  }

  btnPrev.disabled = currentIndex <= 0;
  btnNext.disabled = currentIndex >= TOTAL_ENTRIES - 1;

  document.title = `db://registros/${numStr} — Acceso restringido`;
}

function goToIndex(nextIndex) {
  if (nextIndex < 0 || nextIndex >= TOTAL_ENTRIES || nextIndex === currentIndex) return;
  currentIndex = nextIndex;
  writeStoredId(ENTRIES[currentIndex].id);
  renderCurrent();
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

btnPrev.addEventListener("click", () => goToIndex(currentIndex - 1));
btnNext.addEventListener("click", () => goToIndex(currentIndex + 1));

window.addEventListener("keydown", (ev) => {
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
  if (ev.key === "ArrowLeft") {
    ev.preventDefault();
    goToIndex(currentIndex - 1);
  } else if (ev.key === "ArrowRight") {
    ev.preventDefault();
    goToIndex(currentIndex + 1);
  } else if (ev.key === "Home") {
    ev.preventDefault();
    goToIndex(0);
  } else if (ev.key === "End") {
    ev.preventDefault();
    goToIndex(TOTAL_ENTRIES - 1);
  }
});

cleanupLegacyStorage();
currentIndex = readStoredId();
renderCurrent();
