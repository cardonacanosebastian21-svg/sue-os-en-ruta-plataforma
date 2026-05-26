/**
 * Contenido pedagógico SPOC — Estudios Científicos de Orientación SocioVocacional
 * Dimensiones: autoconocimiento, intereses, aptitudes, valores, contexto territorial, proyección.
 */

export const DIMENSIONES = [
  {
    id: "intereses",
    nombre: "Mercado del Futuro",
    lugar: "Plaza de Santa Bárbara",
    icono: "◆",
    npc: "Doña Esperanza",
    descripcion: "En la plaza encuentras un mercado de oficios: empareja talentos con tu mochila.",
    spoc: "Autoconocimiento · Intereses vocacionales",
    xp: 80,
    minijuego: "memoria",
    medalla: "Cazador de pasiones",
  },
  {
    id: "aptitudes",
    nombre: "Reto de la Vereda",
    lugar: "Camino a Titiribí",
    icono: "▣",
    npc: "Maestro Elías",
    descripcion: "Supera 3 desafíos rápidos demostrando tus habilidades bajo presión.",
    spoc: "Aptitudes y competencias",
    xp: 75,
    minijuego: "desafio",
    medalla: "Manos que construyen",
  },
  {
    id: "valores",
    nombre: "Brújula del Territorio",
    lugar: "Mirador comunitario",
    icono: "◎",
    npc: "Abuela Lucía",
    descripcion: "Ordena los valores que guiarán tu proyecto de vida en el suroeste.",
    spoc: "Valores y coherencia vocacional",
    xp: 85,
    minijuego: "brujula",
    medalla: "Corazón con rumbo",
  },
  {
    id: "territorio",
    nombre: "Mapa en Red",
    lugar: "Nodo Santa Bárbara",
    icono: "⬡",
    npc: "Líder juvenil Mateo",
    descripcion: "Recorre el territorio y elige dónde sembrar tu futuro.",
    spoc: "Contexto territorial · Simbiosis rural-urbana",
    xp: 70,
    minijuego: "ruta",
    medalla: "Guardián del suroeste",
  },
  {
    id: "exploracion",
    nombre: "Cofre de las Rutas",
    lugar: "Biblioteca del Nodo",
    icono: "→",
    npc: "Orientadora Valentina",
    descripcion: "Abre cofres misteriosos y descubre rutas formativas y becas.",
    spoc: "Exploración vocacional",
    xp: 90,
    minijuego: "cofre",
    medalla: "Arquitecto de sueños",
  },
];

/** @type {Record<string, string>} Holland simplificado + territorial */
export const TIPOS = {
  R: "Realista",
  I: "Investigativo",
  A: "Artístico",
  S: "Social",
  E: "Emprendedor",
  C: "Organizativo",
};

export const PREGUNTAS = {
  intereses: [
    {
      id: "i1",
      texto: "¿Qué escenario te atrae más para pasar una tarde productiva?",
      opciones: [
        { texto: "Arreglar una moto, sembrar o usar herramientas en el campo", tipos: { R: 3, C: 1 } },
        { texto: "Investigar datos, experimentos o resolver acertijos", tipos: { I: 3, C: 1 } },
        { texto: "Crear contenido, música, diseño o artesanía", tipos: { A: 3, E: 1 } },
        { texto: "Organizar un encuentro juvenil o apoyar a compañeros", tipos: { S: 3, E: 1 } },
      ],
    },
    {
      id: "i2",
      texto: "En un proyecto escolar comunitario, ¿qué rol eliges?",
      opciones: [
        { texto: "Montar la logística y llevar cuentas claras", tipos: { C: 3, E: 1 } },
        { texto: "Liderar el equipo y buscar aliados", tipos: { E: 3, S: 1 } },
        { texto: "Documentar con fotos, videos o murales", tipos: { A: 3, S: 1 } },
        { texto: "Medir resultados y proponer mejoras con evidencia", tipos: { I: 3, C: 1 } },
      ],
    },
    {
      id: "i3",
      texto: "¿Qué tipo de noticia te motiva a profundizar?",
      opciones: [
        { texto: "Innovación agrícola o técnicas de producción local", tipos: { R: 3, I: 1 } },
        { texto: "Programas de salud, educación o juventud", tipos: { S: 3, C: 1 } },
        { texto: "Emprendimientos juveniles del suroeste", tipos: { E: 3, A: 1 } },
        { texto: "Cultura, patrimonio y expresiones artísticas", tipos: { A: 3, S: 1 } },
      ],
    },
    {
      id: "i4",
      texto: "Si tuvieras acceso a un curso gratis, elegirías:",
      opciones: [
        { texto: "Robótica, programación o análisis de datos", tipos: { I: 3, C: 1 } },
        { texto: "Turismo comunitario o guianza territorial", tipos: { S: 3, E: 1 } },
        { texto: "Mecánica, electricidad o agro de precisión", tipos: { R: 3, I: 1 } },
        { texto: "Comunicación digital y narrativas transmedia", tipos: { A: 3, E: 1 } },
      ],
    },
  ],
  aptitudes: [
    {
      id: "a1",
      texto: "Tus compañeros/as suelen pedirte ayuda con:",
      opciones: [
        { texto: "Explicar temas difíciles con paciencia", tipos: { S: 3, I: 1 } },
        { texto: "Resolver problemas prácticos rápido", tipos: { R: 3, E: 1 } },
        { texto: "Organizar horarios, listas y recursos", tipos: { C: 3, E: 1 } },
        { texto: "Ideas creativas para presentaciones", tipos: { A: 3, E: 1 } },
      ],
    },
    {
      id: "a2",
      texto: "En un reto con poco tiempo, tu fortaleza es:",
      opciones: [
        { texto: "Analizar la situación antes de actuar", tipos: { I: 3, C: 1 } },
        { texto: "Motivar al grupo y repartir tareas", tipos: { E: 3, S: 1 } },
        { texto: "Ejecutar con las manos lo que haga falta", tipos: { R: 3, C: 1 } },
        { texto: "Comunicar el mensaje de forma clara y visual", tipos: { A: 3, S: 1 } },
      ],
    },
    {
      id: "a3",
      texto: "¿Qué habilidad te gustaría certificar primero?",
      opciones: [
        { texto: "Liderazgo juvenil y facilitación", tipos: { S: 2, E: 3 } },
        { texto: "Excel, contabilidad básica o gestión documental", tipos: { C: 3, E: 1 } },
        { texto: "Soldadura, instalaciones o maquinaria", tipos: { R: 3, I: 1 } },
        { texto: "Investigación social o veeduría con datos", tipos: { I: 3, S: 1 } },
      ],
    },
  ],
  valores: [
    {
      id: "v1",
      texto: "¿Qué frase conecta más con tu proyecto de vida?",
      opciones: [
        { texto: "Servir a mi territorio con conocimiento y ética", tipos: { S: 3, I: 1 } },
        { texto: "Construir algo propio que genere empleo local", tipos: { E: 3, R: 1 } },
        { texto: "Cuidar la tierra y dejar huella sostenible", tipos: { R: 3, S: 1 } },
        { texto: "Expresar la identidad de mi región al mundo", tipos: { A: 3, S: 1 } },
      ],
    },
    {
      id: "v2",
      texto: "Ante una decisión vocacional, priorizas:",
      opciones: [
        { texto: "Estabilidad y claridad en los pasos a seguir", tipos: { C: 3, I: 1 } },
        { texto: "Impacto social visible en mi comunidad", tipos: { S: 3, E: 1 } },
        { texto: "Libertad para innovar y crear", tipos: { A: 3, E: 1 } },
        { texto: "Profundizar en ciencia y soluciones técnicas", tipos: { I: 3, R: 1 } },
      ],
    },
    {
      id: "v3",
      texto: "Tu definición de éxito a los 25 años incluye:",
      opciones: [
        { texto: "Tener un oficio reconocido y bien pagado", tipos: { R: 3, C: 1 } },
        { texto: "Liderar un proyecto juvenil o cooperativo", tipos: { E: 3, S: 1 } },
        { texto: "Estudiar y aportar investigación útil al campo", tipos: { I: 3, S: 1 } },
        { texto: "Ser referente cultural o comunicador/a territorial", tipos: { A: 3, E: 1 } },
      ],
    },
  ],
  territorio: [
    {
      id: "t1",
      texto: "¿Dónde te imaginas trabajando dentro de 5 años?",
      opciones: [
        { texto: "En mi vereda o municipio, conectado/a digitalmente", tipos: { R: 2, S: 2, E: 1 } },
        { texto: "Entre Medellín y el suroeste (simbiosis rural-urbana)", tipos: { E: 2, I: 2, C: 1 } },
        { texto: "Viajando por la región con un oficio móvil", tipos: { R: 2, A: 2, E: 1 } },
        { texto: "En una institución educativa o de salud local", tipos: { S: 3, C: 1 } },
      ],
    },
    {
      id: "t2",
      texto: "¿Qué problema territorial te gustaría ayudar a resolver?",
      opciones: [
        { texto: "Conectividad y brecha digital en zonas rurales", tipos: { I: 3, E: 1 } },
        { texto: "Abandono de obras escolares o infraestructura", tipos: { S: 2, C: 2, I: 1 } },
        { texto: "Comercialización justa de productos campesinos", tipos: { E: 3, R: 1 } },
        { texto: "Preservación cultural y memoria comunitaria", tipos: { A: 3, S: 1 } },
      ],
    },
    {
      id: "t3",
      texto: "¿Cómo prefieres aprender?",
      opciones: [
        { texto: "Práctica en finca, taller o empresa local", tipos: { R: 3, E: 1 } },
        { texto: "Tecnología aplicada y simuladores en línea", tipos: { I: 3, C: 1 } },
        { texto: "Mentorías con líderes juveniles de la región", tipos: { S: 3, E: 1 } },
        { texto: "Proyectos creativos con mi colectivo", tipos: { A: 3, S: 1 } },
      ],
    },
  ],
  exploracion: [
    {
      id: "e1",
      texto: "¿Qué ruta formativa te interesa explorar primero?",
      opciones: [
        { texto: "Técnico en agro, ambiente o mecatrónica", tipos: { R: 3, I: 1 } },
        { texto: "Tecnología, software o ciencia de datos", tipos: { I: 3, C: 1 } },
        { texto: "Administración, contabilidad o gestión pública", tipos: { C: 3, E: 1 } },
        { texto: "Trabajo social, enfermería o pedagogía", tipos: { S: 3, C: 1 } },
      ],
    },
    {
      id: "e2",
      texto: "¿Qué tipo de beca o apoyo buscarías?",
      opciones: [
        { texto: "SENA técnico/tecnólogo con enfoque territorial", tipos: { R: 2, C: 2, I: 1 } },
        { texto: "Pregrado con enfoque investigativo o STEM", tipos: { I: 3, C: 1 } },
        { texto: "Capital semilla para emprendimiento juvenil", tipos: { E: 3, A: 1 } },
        { texto: "Formación en artes, comunicación o turismo", tipos: { A: 3, S: 1 } },
      ],
    },
    {
      id: "e3",
      texto: "Al terminar esta travesía, quieres tener:",
      opciones: [
        { texto: "Un plan escrito con 3 pasos concretos", tipos: { C: 3, I: 1 } },
        { texto: "Una red de contactos y aliados locales", tipos: { E: 3, S: 1 } },
        { texto: "Un portafolio de habilidades demostrables", tipos: { R: 2, A: 2, I: 1 } },
        { texto: "Claridad sobre mi vocación y valores", tipos: { S: 2, A: 2, I: 1 } },
      ],
    },
  ],
};

export const RUTAS_VOCACIONALES = [
  {
    id: "agro-tech",
    nombre: "Agro-tecnología territorial",
    tipos: ["R", "I"],
    descripcion: "Combina campo y ciencia: agricultura de precisión, sostenibilidad y innovación rural.",
    formacion: ["Técnico agropecuario SENA", "Tecnólogo en gestión ambiental", "Ingeniería agrícola"],
    becas: ["Convocatorias SENA · jóvenes rurales", "ICETEX · crédito condonable", "Alcaldías · emprendimiento verde"],
  },
  {
    id: "liderazgo-social",
    nombre: "Liderazgo social y comunitario",
    tipos: ["S", "E"],
    descripcion: "Facilitación juvenil, trabajo social, pedagogía y veeduría con impacto colectivo.",
    formacion: ["Trabajo social", "Licenciatura en ciencias sociales", "Técnico en gestión comunitaria"],
    becas: ["Programas de juventud municipales", "Becas universitarias regionales", "Organizaciones sociales aliadas"],
  },
  {
    id: "emprendimiento",
    nombre: "Emprendimiento y economía local",
    tipos: ["E", "C"],
    descripcion: "Negocios con propósito, cooperativismo y gestión para el suroeste antioqueño.",
    formacion: ["Técnico en contabilidad", "Tecnólogo en gestión empresarial", "Administración de empresas"],
    becas: ["Capital semilla · cámaras de comercio", "SENA emprendimiento", "Fondo emprendimiento Antioquia"],
  },
  {
    id: "ciencia-datos",
    nombre: "Ciencia, datos y veeduría",
    tipos: ["I", "C"],
    descripcion: "Análisis de información pública, transparencia y soluciones basadas en evidencia.",
    formacion: ["Técnico en programación", "Ingeniería de sistemas", "Estadística y ciencia de datos"],
    becas: ["Bootcamps tecnológicos", "Becas STEM", "Convocatorias de innovación social"],
  },
  {
    id: "cultura-comunicacion",
    nombre: "Cultura, comunicación y patrimonio",
    tipos: ["A", "S"],
    descripcion: "Narrativas transmedia, turismo cultural y expresión artística con raíz territorial.",
    formacion: ["Comunicación social", "Diseño gráfico", "Guianza y turismo comunitario"],
    becas: ["Fondos cultura · Antioquia", "Talleres Nodo Santa Bárbara", "Convocatorias audiovisual juvenil"],
  },
  {
    id: "oficios-tecnicos",
    nombre: "Oficios técnicos con futuro",
    tipos: ["R", "C"],
    descripcion: "Electricidad, mecánica, construcción y mantenimiento — demanda constante en la región.",
    formacion: ["SENA · electricidad industrial", "Técnico en mantenimiento", "Construcción y obras civiles"],
    becas: ["Aprendices SENA", "Contratos de aprendizaje empresas locales", "Formación dual municipios"],
  },
];

export const MUNICIPIOS_SUROESTE = [
  "Santa Bárbara",
  "Titiribí",
  "Amagá",
  "Angelópolis",
  "Fredonia",
  "Venecia",
  "Urrao",
  "Betania",
  "Támesis",
  "Valparaíso",
  "Caramanta",
  "Pueblo Rico",
  "Andes",
  "Ciudad Bolívar",
  "Jardín",
  "Jericó",
  "La Pintada",
  "Montebello",
  "Heliconia",
  "Salgar",
  "Concordia",
  "Tarso",
  "Hispania",
  "Argelia",
];

export const AVATARES = [
  { id: "sembrador", emoji: "🌱", nombre: "Sembrador del campo", bonus: { R: 2 }, desc: "Raíces en la tierra y oficios prácticos." },
  { id: "observador", emoji: "🔭", nombre: "Observador del dato", bonus: { I: 2 }, desc: "Curiosidad científica y análisis." },
  { id: "creador", emoji: "🎨", nombre: "Creador territorial", bonus: { A: 2 }, desc: "Arte, cultura y narrativas." },
  { id: "tejedor", emoji: "🤝", nombre: "Tejedor comunitario", bonus: { S: 2 }, desc: "Liderazgo social y cuidado colectivo." },
  { id: "emprendedor", emoji: "⚡", nombre: "Impulsor de rutas", bonus: { E: 2 }, desc: "Negocios con propósito local." },
  { id: "archivista", emoji: "📋", nombre: "Archivista del territorio", bonus: { C: 2 }, desc: "Organización, datos y veeduría." },
];

/** Pares para minijuego de memoria (intereses) */
export const PARES_MEMORIA = [
  { id: "m1", emoji: "🌾", label: "Agro", tipos: { R: 3 } },
  { id: "m2", emoji: "💻", label: "Código", tipos: { I: 3 } },
  { id: "m3", emoji: "🎭", label: "Arte", tipos: { A: 3 } },
  { id: "m4", emoji: "🏥", label: "Cuidado", tipos: { S: 3 } },
  { id: "m5", emoji: "🚀", label: "Emprende", tipos: { E: 3 } },
  { id: "m6", emoji: "📊", label: "Gestión", tipos: { C: 3 } },
];

/** Rondas del desafío rápido (aptitudes) */
export const RONDAS_DESAFIO = [
  {
    narrativa: "¡La canoa se desborda! ¿Qué haces primero?",
    opciones: [
      { emoji: "🔧", texto: "Reparar con tus manos", tipos: { R: 4 } },
      { emoji: "📢", texto: "Coordinar al grupo", tipos: { E: 3, S: 1 } },
      { emoji: "🧮", texto: "Calcular capacidad y peso", tipos: { I: 3, C: 1 } },
    ],
  },
  {
    narrativa: "El festival juvenil necesita ayuda urgente:",
    opciones: [
      { emoji: "🎤", texto: "Animar y comunicar", tipos: { A: 3, S: 1 } },
      { emoji: "📋", texto: "Organizar cronograma", tipos: { C: 4 } },
      { emoji: "🔬", texto: "Medir impacto del evento", tipos: { I: 3, C: 1 } },
    ],
  },
  {
    narrativa: "Un líder mayor te pide apoyo en la vereda:",
    opciones: [
      { emoji: "🤝", texto: "Escuchar y acompañar", tipos: { S: 4 } },
      { emoji: "🛠️", texto: "Instalar la solución técnica", tipos: { R: 4 } },
      { emoji: "💡", texto: "Proponer un emprendimiento", tipos: { E: 4 } },
    ],
  },
];

/** Valores para brújula — el jugador elige orden 1º a 4º */
export const VALORES_BRUJULA = [
  { id: "v1", emoji: "🌍", nombre: "Servicio al territorio", tipos: { S: 3, R: 1 } },
  { id: "v2", emoji: "⚖️", nombre: "Justicia y transparencia", tipos: { I: 2, C: 2 } },
  { id: "v3", emoji: "🌟", nombre: "Creatividad y expresión", tipos: { A: 3 } },
  { id: "v4", emoji: "📈", nombre: "Autonomía económica", tipos: { E: 3, C: 1 } },
];

/** Lugares del mapa territorial */
export const LUGARES_TERRITORIO = [
  { id: "vereda", emoji: "🏡", nombre: "Vereda / rural", tipos: { R: 3, S: 1 } },
  { id: "cabecera", emoji: "🏘️", nombre: "Cabecera municipal", tipos: { C: 2, E: 2 } },
  { id: "sena", emoji: "🏫", nombre: "Centro SENA", tipos: { R: 2, I: 2 } },
  { id: "nodo", emoji: "◇", nombre: "Nodo Santa Bárbara", tipos: { S: 2, A: 2 } },
  { id: "medellin", emoji: "🌉", nombre: "Puente con Medellín", tipos: { E: 2, I: 2 } },
  { id: "campo", emoji: "☕", nombre: "Finca productiva", tipos: { R: 3, E: 1 } },
];

/** Cofres de exploración vocacional */
export const COFRES_RUTAS = [
  { id: "c1", emoji: "🌿", titulo: "Ruta verde", tipos: { R: 4, I: 1 }, loot: "Semilla agro-tech" },
  { id: "c2", emoji: "💼", titulo: "Ruta emprendedora", tipos: { E: 4, C: 1 }, loot: "Plan de negocio" },
  { id: "c3", emoji: "📡", titulo: "Ruta digital", tipos: { I: 4, C: 1 }, loot: "Kit de datos abiertos" },
];

export const NARRATIVAS_INTRO = {
  intereses: [
    "Llegas a la plaza de {municipio}. El mercado del futuro está lleno de puestos simbólicos: cada par que encuentres revela un interés vocacional.",
    "Doña Esperanza te entrega una mochila vacía: «Empareja los talentos, {alias}. Tu futuro no es encuesta: es aventura.»",
  ],
  aptitudes: [
    "En el camino a Titiribí, Maestro Elías aparece con tres retos cronometrados.",
    "«Demuestra con acciones, no con palabras», dice mientras activa el reloj del desafío.",
  ],
  aptitudes_extra: [],
  valores: [
    "En el mirador, Abuela Lucía enciende la Brújula del Territorio.",
    "Debes ordenar cuatro valores tocándolos en el orden que más te represente (1º al 4º).",
  ],
  territorio: [
    "Mateo despliega el mapa en red del suroeste. Elige 3 lugares donde te imaginas construyendo tu ruta.",
    "Cada punto suma energía territorial a tu perfil vocacional.",
  ],
  exploracion: [
    "Valentina guarda tres cofres en la biblioteca del Nodo. Solo uno será tu talismán formativo.",
    "Abre los cofres y elige la ruta que más resuene contigo.",
  ],
};

export const NIVELES = [
  { nivel: 1, xpMin: 0, titulo: "Explorador/a del territorio" },
  { nivel: 2, xpMin: 120, titulo: "Aprendiz vocacional" },
  { nivel: 3, xpMin: 250, titulo: "Constructor/a de ruta" },
  { nivel: 4, xpMin: 400, titulo: "Guardián/a del futuro" },
];

export function calcularNivel(xp) {
  let actual = NIVELES[0];
  for (const n of NIVELES) {
    if (xp >= n.xpMin) actual = n;
  }
  return actual;
}

export function recomendarRutas(puntajes) {
  const ordenados = Object.entries(puntajes)
    .sort((a, b) => b[1] - a[1])
    .map(([k]) => k);
  const top = ordenados.slice(0, 2);

  return RUTAS_VOCACIONALES.map((ruta) => {
    let score = 0;
    for (const t of ruta.tipos) {
      const idx = ordenados.indexOf(t);
      score += idx === -1 ? 0 : 6 - idx;
    }
    if (top.some((t) => ruta.tipos.includes(t))) score += 4;
    return { ...ruta, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export function perfilDominante(puntajes) {
  const sorted = Object.entries(puntajes).sort((a, b) => b[1] - a[1]);
  const [codigo, pts] = sorted[0] || ["S", 0];
  return {
    codigo,
    nombre: TIPOS[codigo] || codigo,
    puntaje: pts,
    secundario: sorted[1] ? { codigo: sorted[1][0], nombre: TIPOS[sorted[1][0]], puntaje: sorted[1][1] } : null,
  };
}
