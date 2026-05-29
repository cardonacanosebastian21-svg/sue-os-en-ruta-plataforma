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

/**
 * Oportunidades educativas reales por municipio del suroeste antioqueño.
 * Conecta perfiles SPOC con programas formativos, becas y alianzas locales.
 */
export const OPORTUNIDADES_EDUCATIVAS = [
  // SANTA BÁRBARA
  {
    municipio: "Santa Bárbara",
    perfiles: ["R", "I"],
    titulo: "Técnico en Agronomía · SENA Santa Bárbara",
    institucion: "Servicio Nacional de Aprendizaje",
    tipo: "Técnico",
    nivel: "Post-Secundaria",
    modalidad: "Presencial",
    duracion: "24 meses",
    contacto: "convocatoria.sbarbara@sena.edu.co",
    url: "https://www.sena.edu.co",
    beneficio: "Formación gratuita · Posibles prácticas empresariales pagadas",
    narrativa: "En el mismo territorio donde Maestro Elías teje sus saberes, puedes aprender agro-tecnología desde SENA.",
  },
  {
    municipio: "Santa Bárbara",
    perfiles: ["S", "E"],
    titulo: "Formación en Liderazgo Juvenil · Nodo Santa Bárbara",
    institucion: "Corporación Nodo Santa Bárbara",
    tipo: "Curso certificado",
    nivel: "Secundaria y Post-Secundaria",
    modalidad: "Híbrida",
    duracion: "6 meses",
    contacto: "nodo.sb@corporacion.org",
    beneficio: "Gratis · Red de líderes juveniles regionales",
    narrativa: "La travesía que recorres es diseñada por mentores como Valentina. Únete a este colectivo transformador.",
  },
  {
    municipio: "Santa Bárbara",
    perfiles: ["I", "C"],
    titulo: "Bootcamp Datos y Transparencia · Taller de Datos",
    institucion: "Taller de Datos para Latinoamérica",
    tipo: "Bootcamp online",
    nivel: "Post-Secundaria",
    modalidad: "Virtual",
    duracion: "10 semanas",
    contacto: "formacion@tallerddatos.org",
    url: "https://tallereddatos.org",
    beneficio: "Beca completa para jóvenes rurales",
    narrativa: "Aprende a leer datos públicos y ser guardián de la transparencia territorial.",
  },
  {
    municipio: "Santa Bárbara",
    perfiles: ["A", "S"],
    titulo: "Escuela de Comunicación Transmedia · Nodo Cultural",
    institucion: "Nodo Santa Bárbara + Alianzas Audiovisuales",
    tipo: "Diplomado",
    nivel: "Post-Secundaria",
    modalidad: "Presencial",
    duracion: "4 meses",
    contacto: "cultura@nodo.org",
    beneficio: "Descuento 50% para estudiantes · Apoyo en equipos",
    narrativa: "Cuéntale tu historia territorial al mundo como Doña Esperanza narra el mercado del futuro.",
  },
  
  // TITIRIBÍ
  {
    municipio: "Titiribí",
    perfiles: ["R", "C"],
    titulo: "Técnico en Electricidad Industrial · SENA Titiribí",
    institucion: "Servicio Nacional de Aprendizaje",
    tipo: "Técnico",
    nivel: "Post-Secundaria",
    modalidad: "Presencial",
    duracion: "24 meses",
    contacto: "titiribi@sena.edu.co",
    beneficio: "Formación gratuita · Alta demanda en la región",
    narrativa: "El camino a Titiribí es legendario. Aprende con Maestro Elías en su verdadero espacio formativo.",
  },
  {
    municipio: "Titiribí",
    perfiles: ["E", "I"],
    titulo: "Emprendimiento Rural Digital",
    institucion: "Cámara de Comercio Titiribí + Colnodo",
    tipo: "Programa",
    nivel: "Post-Secundaria",
    modalidad: "Híbrida",
    duracion: "3 meses",
    contacto: "emprend@cctitiribi.org.co",
    beneficio: "Capital semilla hasta $5M COP",
    narrativa: "Lanza tu negocio con impacto en la vereda: conectividad + mentoría + recursos.",
  },
  
  // AMAGÁ
  {
    municipio: "Amagá",
    perfiles: ["S", "C"],
    titulo: "Licenciatura en Pedagogía · Convenio Regional",
    institucion: "Universidad de Caldas + Alianzas Territoriales",
    tipo: "Pregrado",
    nivel: "Post-Secundaria",
    modalidad: "Virtual con presenciales",
    duracion: "8 semestres",
    contacto: "regionalsuroeste@ucaldas.edu.co",
    url: "https://ucaldas.edu.co",
    beneficio: "Beca 100% + estipendio mensual",
    narrativa: "Sé maestro/a territorial como Abuela Lucía: educación de calidad, raicigal en tu región.",
  },
  {
    municipio: "Amagá",
    perfiles: ["R", "A"],
    titulo: "Oficio de Artesanía en Madera y Cerámica",
    institucion: "Colectivo Artesano Amaguá + SENA",
    tipo: "Técnico certificado",
    nivel: "Secundaria y Post-Secundaria",
    modalidad: "Presencial",
    duracion: "6 meses",
    contacto: "artesania.amaga@gmail.com",
    beneficio: "Acceso a taller compartido · Red de comercio",
    narrativa: "Hereda y evoluciona la tradición con nuevas técnicas sustentables.",
  },
  
  // FREDONIA
  {
    municipio: "Fredonia",
    perfiles: ["I", "R"],
    titulo: "Tecnólogo en Agro-Ambiental · Instituto Tecnológico del Suroeste",
    institucion: "Institución privada con modelo de becas",
    tipo: "Tecnológico",
    nivel: "Post-Secundaria",
    modalidad: "Presencial",
    duracion: "4 semestres",
    contacto: "admisiones@itso.edu.co",
    url: "https://itso.edu.co",
    beneficio: "Beca descuento 40% · Pasantías empresariales",
    narrativa: "Combina campo e innovación: el futuro verde del suroeste se construye acá.",
  },
  {
    municipio: "Fredonia",
    perfiles: ["A", "E"],
    titulo: "Proyecto Turismo Cultural · Ruta Turística del Café Suroeste",
    institucion: "Consorcio de Municipios + Operadores Turísticos",
    tipo: "Capacitación + Empleo",
    nivel: "Post-Secundaria",
    modalidad: "Híbrida",
    duracion: "2 meses + inserción laboral",
    contacto: "turismo@suroeste-cafe.org",
    beneficio: "Capacitación gratis + contrato inicial",
    narrativa: "Guía turístico/a con raíces: cuéntale a viajeros la magia de tu territorio.",
  },
  
  // JERICÓ
  {
    municipio: "Jericó",
    perfiles: ["E", "S"],
    titulo: "Programa de Asistencia Empresarial · Gremios Jericó",
    institucion: "Asociación de Productores Jericó",
    tipo: "Acompañamiento",
    nivel: "Post-Secundaria",
    modalidad: "Presencial",
    duracion: "Permanente",
    contacto: "asoc.prod.jerico@gmail.com",
    beneficio: "Mentoría · Red de proveedores · Acceso a mercados",
    narrativa: "Mateo te enseña: los negocios sostenibles nacen en comunidad.",
  },
  {
    municipio: "Jericó",
    perfiles: ["I", "C"],
    titulo: "Observatorio de Datos Territorial · Colectivo Datos Suroeste",
    institucion: "Red de Organizaciones Sociales",
    tipo: "Investigación-acción participativa",
    nivel: "Post-Secundaria",
    modalidad: "Híbrida",
    duracion: "6 meses (renovable)",
    contacto: "observatorio@datossuroeste.org",
    beneficio: "Honorarios como investigador junior + publicaciones",
    narrativa: "Tu trabajo son datos públicos: transparencia, evidencia, rendición de cuentas.",
  },

  // VENECIA
  {
    municipio: "Venecia",
    perfiles: ["R", "S"],
    titulo: "Técnico en Ganadería Sostenible · Finca Escuela Suroeste",
    institucion: "Escuela de Ganadería Territorial",
    tipo: "Técnico",
    nivel: "Post-Secundaria",
    modalidad: "Presencial con residencia",
    duracion: "18 meses",
    contacto: "fincaescuela@venecia.gov.co",
    beneficio: "Alojamiento + alimentación gratis",
    narrativa: "Aprende del Maestro Elías: cuidar la tierra es cuidar el futuro.",
  },

  // URRAO
  {
    municipio: "Urrao",
    perfiles: ["I", "A"],
    titulo: "Formación en Conservación y Museografía Digital",
    institucion: "Ministerio de Cultura + Nodos Territoriales",
    tipo: "Capacitación especializada",
    nivel: "Post-Secundaria",
    modalidad: "Virtual + visitas",
    duracion: "4 meses",
    contacto: "cultura.urrao@mincultura.gov.co",
    beneficio: "Gratis · Certificación nacional",
    narrativa: "Protege el patrimonio inmaterial y material de tu región con tecnología.",
  },

  // BETANIA
  {
    municipio: "Betania",
    perfiles: ["S", "A"],
    titulo: "Diplomado en Facilitación Artística Comunitaria",
    institucion: "Red de Artistas Suroeste",
    tipo: "Diplomado",
    nivel: "Post-Secundaria",
    modalidad: "Presencial",
    duracion: "3 meses",
    contacto: "arte.comunitario@betania.org",
    beneficio: "Gratis · Acceso a espacios de creación",
    narrativa: "Como Doña Esperanza, enseña: el arte es herramienta de transformación.",
  },

  // RUTA INTER-MUNICIPAL
  {
    municipio: "Multi-municipal (Ruta Suroeste)",
    perfiles: ["E", "C"],
    titulo: "Programa Jóvenes Emprendedores Suroeste (PJES)",
    institucion: "Corporación Regional Suroeste + Alcaldías",
    tipo: "Programa integral",
    nivel: "Post-Secundaria",
    modalidad: "Híbrida",
    duracion: "6 meses + seguimiento 1 año",
    contacto: "pjes@suroeste.gov.co",
    url: "https://pjes.suroeste.gov.co",
    beneficio: "Capital inicial + mentoría + red de empresarios",
    narrativa: "Sueños en Ruta conecta con PJES: de la travesía digital al negocio real.",
  },
  {
    municipio: "Multi-municipal (Ruta Suroeste)",
    perfiles: ["I", "S"],
    titulo: "Investigación Participativa · Cátedra Veeduría Suroeste",
    institucion: "Universidad Autónoma Latinoamericana + Nodos",
    tipo: "Pregrado + Especialización",
    nivel: "Post-Secundaria",
    modalidad: "Híbrida",
    duracion: "Módulos de 3 meses",
    contacto: "catedra.veeduria@unaula.edu.co",
    beneficio: "Gratis para líderes territoriales",
    narrativa: "Estudia tu propio territorio: ciencia participativa y gobernanza.",
  },
];

/**
 * Narrativas contextuales expandidas para NPCs
 */
export const DIALOGOS_NPCs = {
  "Doña Esperanza": {
    introduccion: "Te recibe en el mercadillo tradicional, rodeada de puestos de flores, artesanías y frutas.",
    frases: [
      "«Mijo/a, aquí en la plaza de {municipio} se tejen sueños hace generaciones. Tu mochila está vacía, pero lista.»",
      "«Cada pareja que encuentres es un talento dormido. Empareja, juega, descubre quién eres en el juego.»",
      "«Recuerda: no te preguntamos qué quieres ser. Te mostramos quién ya eres.»",
    ],
    despedida: "Te entrega una medalla de semilla: «Cazador/a de pasiones. Sigue adelante, que la plaza está con vos.»",
  },
  "Maestro Elías": {
    introduccion: "Está bajo un árbol enorme en el camino a Titiribí, rodeado de herramientas y plantas.",
    frases: [
      "«¡Aquí vienen los retos! Tres desafíos, tres oportunidades para demostrar capacidades bajo presión.»",
      "«No confío en las respuestas bonitas. Confío en las manos, la creatividad y la valentía de enfrentar.»",
      "«El suroeste necesita gente que sepa resolver. Vamos, muestra de qué estás hecho/a.»",
    ],
    despedida: "Te abraza: «Manos que construyen, corazón que siente. Eso es lo que vimos en vos hoy.»",
  },
  "Abuela Lucía": {
    introduccion: "Espera en el mirador con la Brújula del Territorio en las manos. El atardecer ilumina todo.",
    frases: [
      "«Aquí arriba se ve todo: veredas, pueblo, senderos. Así son los valores: brújula para viajar.»",
      "«Ordena los cuatro que más resuenen contigo. No hay respuesta única: tu brújula es personal.»",
      "«Yo llevo 70 años en este territorio. Tus valores te guiarán otros 70, si los eliges bien.»",
    ],
    despedida: "Coloca la brújula en tu pecho: «Corazón con rumbo. Que los valores te sostengan.»",
  },
  "Líder juvenil Mateo": {
    introduccion: "Está en el Nodo Santa Bárbara, desplegando mapas en una pared llena de fotos de jóvenes.",
    frases: [
      "«Aquí en la red vemos el territorio completo: veredas conectadas, municipios aliados, oportunidades reales.»",
      "«Elige 3 lugares donde te imaginas sembrar tu futuro. Cada punto suma energía territorial.»",
      "«No es solo un mapa. Es la cartografía de tu proyecto: dónde aprenderás, dónde trabajarás, dónde vivirás.»",
    ],
    despedida: "Te pasa el mapa: «Guardián/a del suroeste. Ese territorio es tuyo, ahora es cuidarlo.»",
  },
  "Orientadora Valentina": {
    introduccion: "Guarda tres cofres en la biblioteca del Nodo. La luz entra por ventanas antiguas.",
    frases: [
      "«He ayudado a 200 jóvenes a abrir sus puertas. Cada cofre aquí es una ruta vocacional real, comprobada.»",
      "«No elijas por presión. Elige el que tu brújula reconozca, el que resuene con tu perfil.»",
      "«Dentro hay un talismán: una ruta formativa, becas concretas, alianzas con instituciones de verdad.»",
    ],
    despedida: "Te entrega una guía impresa: «Arquitecto/a de sueños. Tu camino comienza aquí. No es magia: es organización + acción.»",
  },
};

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

/**
 * Recomienda oportunidades educativas según perfil SPOC y municipio.
 * Filtra y ordena por relevancia.
 */
export function recomendarOportunidades(puntajes, municipio) {
  const perfilCodes = Object.entries(puntajes)
    .sort((a, b) => b[1] - a[1])
    .map(([k]) => k)
    .slice(0, 3); // Top 3 perfiles

  const candidatas = OPORTUNIDADES_EDUCATIVAS.filter((opp) => {
    // Match por municipio o multi-municipal
    const matchMunicipio =
      opp.municipio === municipio || opp.municipio.includes("Multi-municipal");
    if (!matchMunicipio) return false;

    // Match por perfil: mínimo uno de los top 3
    return opp.perfiles.some((p) => perfilCodes.includes(p));
  });

  // Ordenar por relevancia: perfiles más cercanos = score mayor
  return candidatas
    .map((opp) => {
      let score = 0;
      for (const p of opp.perfiles) {
        const idx = perfilCodes.indexOf(p);
        if (idx !== -1) score += 10 - idx * 3; // Top profile más puntos
      }
      return { ...opp, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5); // Top 5 oportunidades
}
