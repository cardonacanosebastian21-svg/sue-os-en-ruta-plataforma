/**
 * API mínima Sueños en Ruta — GET para datos de ejemplo, POST para perfiles y reportes.
 * Almacenamiento en memoria (demostración). Para producción: base de datos + autenticación.
 */

import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const PORT = Number(process.env.PORT) || 4000;

/** @type {Array<Record<string, unknown>>} */
let perfiles = [];
/** @type {Array<Record<string, unknown>>} */
let reportes = [];
/** @type {Array<Record<string, unknown>>} */
let partidas = [];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

function json(res, status, body, headers = {}) {
  const data = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    ...headers,
  });
  res.end(data);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (c) => {
      raw += c;
      if (raw.length > 1_000_000) {
        reject(new Error("payload demasiado grande"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("JSON inválido"));
      }
    });
    req.on("error", reject);
  });
}

async function serveStatic(req, res) {
  let urlPath = decodeURIComponent(new URL(req.url || "/", `http://${req.headers.host}`).pathname);
  if (urlPath === "/" || urlPath === "") urlPath = "/index.html";
  const safe = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, "");
  const filePath = path.join(PUBLIC, safe);
  if (!filePath.startsWith(PUBLIC)) {
    res.writeHead(403).end();
    return;
  }
  try {
    const stat = await fs.stat(filePath);
    if (!stat.isFile()) {
      res.writeHead(404).end("No encontrado");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const type = MIME[ext] || "application/octet-stream";
    const buf = await fs.readFile(filePath);
    res.writeHead(200, { "Content-Type": type });
    res.end(buf);
  } catch {
    res.writeHead(404).end("No encontrado");
  }
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  const url = new URL(req.url || "/", `http://${req.headers.host}`);
  const pathname = url.pathname;

  try {
    // --- API ---
    if ((pathname === "/api" || pathname === "/api/") && req.method === "GET") {
      return json(res, 200, {
        mensaje: "Sueños en Ruta — API",
        interfazWeb: "/",
        endpoints: [
          { metodo: "GET", ruta: "/api/health", descripcion: "Estado del servicio" },
          { metodo: "GET", ruta: "/api/misiones", descripcion: "Pilares y misiones de ejemplo" },
          { metodo: "GET", ruta: "/api/perfiles", descripcion: "Listar perfiles (demo)" },
          { metodo: "POST", ruta: "/api/perfiles", descripcion: "Crear perfil (JSON)" },
          { metodo: "GET", ruta: "/api/reportes", descripcion: "Listar reportes (demo)" },
          { metodo: "POST", ruta: "/api/reportes", descripcion: "Crear reporte (JSON)" },
          { metodo: "GET", ruta: "/api/juego/spoc", descripcion: "Metadatos del juego SPOC" },
          { metodo: "GET", ruta: "/api/juego/partidas", descripcion: "Listar partidas SPOC" },
          { metodo: "POST", ruta: "/api/juego/partidas", descripcion: "Guardar partida SPOC (JSON)" },
        ],
        juego: "/juego.html",
      });
    }

    if (pathname === "/api/health" && req.method === "GET") {
      return json(res, 200, {
        ok: true,
        proyecto: "Sueños en Ruta: El Algoritmo del Territorio",
        nodo: "Santa Bárbara, Antioquia",
        hora: new Date().toISOString(),
      });
    }

    if (pathname === "/api/misiones" && req.method === "GET") {
      return json(res, 200, {
        pilares: [
          {
            id: "puente-vocacional",
            nombre: "El Puente Vocacional",
            descripcion: "Simuladores, herramientas digitales y orientación gamificada.",
            misiones: [
              { id: "m1", titulo: "Pista de entrenamiento técnico", xp: 50 },
              { id: "m2", titulo: "Agricultura de precisión (intro)", xp: 40 },
              { id: "m3", titulo: "Liderazgo comunitario", xp: 45 },
            ],
          },
          {
            id: "escudo-ciudadano",
            nombre: "El Escudo Ciudadano",
            descripcion: "Veeduría juvenil activa y control social didáctico.",
            misiones: [
              { id: "ojo-presupuesto", titulo: "Ojo al presupuesto", xp: 60 },
              { id: "reporte-red", titulo: "Reportes en red (geografía)", xp: 55 },
              { id: "datos-claros", titulo: "Traducción de datos de contratación", xp: 50 },
            ],
          },
        ],
        marcoLegal: [
          "Constitución Política — Art. 40 (participación)",
          "Ley 1712 de 2014 — Transparencia y derecho de acceso",
          "Ley 1757 de 2015 — Participación en salud y otras políticas",
          "Ley 1581 de 2012 — Protección de datos personales",
          "Ley 1885 de 2018 — Veedurías ciudadanas",
          "Ley 1622 de 2013 — Mecanismos de participación",
          "Ley 850 de 2003 — Participación comunitaria",
        ],
      });
    }

    if (pathname === "/api/perfiles" && req.method === "GET") {
      return json(res, 200, { total: perfiles.length, items: perfiles });
    }

    if (pathname === "/api/perfiles" && req.method === "POST") {
      const body = await parseBody(req);
      const id = `perfil-${Date.now()}`;
      const doc = {
        id,
        alias: String(body.alias || "jugador").slice(0, 80),
        municipio: String(body.municipio || "Santa Bárbara").slice(0, 80),
        vereda: body.vereda ? String(body.vereda).slice(0, 120) : null,
        nivel: Number(body.nivel) || 1,
        xp: Number(body.xp) || 0,
        creadoEn: new Date().toISOString(),
      };
      perfiles.push(doc);
      return json(res, 201, doc);
    }

    if (pathname === "/api/reportes" && req.method === "GET") {
      return json(res, 200, { total: reportes.length, items: reportes });
    }

    if (pathname === "/api/reportes" && req.method === "POST") {
      const body = await parseBody(req);
      const id = `rep-${Date.now()}`;
      const doc = {
        id,
        titulo: String(body.titulo || "Sin título").slice(0, 200),
        descripcion: String(body.descripcion || "").slice(0, 2000),
        tipo: ["obra_escolar", "conectividad", "otro"].includes(body.tipo)
          ? body.tipo
          : "otro",
        municipio: String(body.municipio || "").slice(0, 80),
        lat: body.lat != null ? Number(body.lat) : null,
        lng: body.lng != null ? Number(body.lng) : null,
        // En producción: URLs firmadas o almacenamiento seguro de imágenes
        evidenciaNota: body.evidenciaNota
          ? String(body.evidenciaNota).slice(0, 500)
          : null,
        creadoEn: new Date().toISOString(),
        aviso:
          "Los reportes reales requieren protocolo interno, verificación y radicación formal según estatutos y la ley.",
      };
      reportes.push(doc);
      return json(res, 201, doc);
    }

    if (pathname === "/api/juego/spoc" && req.method === "GET") {
      return json(res, 200, {
        titulo: "Travesía SPOC — Orientación sociovocacional",
        enfoque: "Estudios Científicos de Orientación SocioVocacional para jóvenes",
        dimensiones: [
          "Intereses vocacionales",
          "Aptitudes y habilidades",
          "Valores y proyecto de vida",
          "Contexto territorial",
          "Exploración de rutas formativas",
        ],
        urlJuego: "/juego.html",
        metodologia:
          "Autoconocimiento formativo, exploración vocacional y proyección territorial. No constituye prueba psicométrica clínica.",
      });
    }

    if (pathname === "/api/juego/partidas" && req.method === "GET") {
      return json(res, 200, { total: partidas.length, items: partidas });
    }

    if (pathname === "/api/juego/partidas" && req.method === "POST") {
      const body = await parseBody(req);
      const id = `partida-${Date.now()}`;
      const doc = {
        id,
        alias: String(body.alias || "jugador").slice(0, 80),
        municipio: String(body.municipio || "").slice(0, 80),
        edad: body.edad ? String(body.edad).slice(0, 12) : null,
        zona: ["rural", "urbano", "mixto"].includes(body.zona) ? body.zona : null,
        xp: Number(body.xp) || 0,
        nivel: Number(body.nivel) || 1,
        puntajes: body.puntajes && typeof body.puntajes === "object" ? body.puntajes : {},
        perfilDominante: body.perfilDominante || null,
        rutasRecomendadas: Array.isArray(body.rutasRecomendadas)
          ? body.rutasRecomendadas.slice(0, 6)
          : [],
        dimensionesCompletadas: Array.isArray(body.dimensionesCompletadas)
          ? body.dimensionesCompletadas.slice(0, 10)
          : [],
        creadoEn: new Date().toISOString(),
      };
      partidas.push(doc);
      return json(res, 201, doc);
    }

    if (pathname.startsWith("/api/")) {
      return json(res, 404, { error: "Ruta API no encontrada" });
    }

    return serveStatic(req, res);
  } catch (e) {
    json(res, 400, { error: String(e.message || e) });
  }
});

server.listen(PORT, () => {
  console.log(`Sueños en Ruta — http://localhost:${PORT}`);
  console.log(`API: GET/POST http://localhost:${PORT}/api/…`);
});

// Añade esto en tu archivo server/index.js dentro de tu lógica de enrutamiento
if (req.method === 'GET' && req.url.startsWith('/api/oportunidades')) {
  // Extraer el perfil de la URL (ej: /api/oportunidades?perfil=Realista)
  const url = new URL(req.url, `http://${req.headers.host}`);
  const perfil = url.searchParams.get('perfil') || 'General';

  // Mapeo de palabras clave según el perfil RIASEC del juego
  const keywords = {
      'R': 'operario, tecnico, agro, mecanica',
      'I': 'ciencias, tecnologia, software, investigacion',
      'A': 'arte, diseno, cultura, musica',
      'S': 'educacion, psicologia, social, comunidad',
      'E': 'liderazgo, ventas, emprendimiento, negocios',
      'C': 'asistente, contabilidad, administracion, datos'
  };

  const searchQuery = keywords[perfil] || 'jovenes antioquia';

  try {
      // AQUÍ CONECTAMOS CON LA WEB REAL. 
      // Usamos una API pública de ejemplo (como Adzuna, Jooble, o Datos Abiertos). 
      // Para este código usaremos una estructura simulada basada en una petición real con fetch nativo.
      
      /* EJEMPLO DE LLAMADA REAL A UNA API PÚBLICA (descomentar y ajustar con tu API KEY):
      const response = await fetch(`https://api.adzuna.com/v1/api/jobs/co/search/1?app_id=TU_ID&app_key=TU_KEY&results_per_page=3&what=${searchQuery}&where=Antioquia`);
      const data = await response.json();
      */

      // Simulamos la respuesta de la web para el perfil detectado
      const oportunidadesSimuladas = [
          {
              titulo: `Beca Formación: ${perfil === 'I' ? 'Desarrollo de Software' : 'Tecnología Aplicada'}`,
              oferente: "Ministerio TIC (Datos Abiertos)",
              enlace: "https://www.mintic.gov.co/portal/inicio/Iniciativas/",
              tipo: "Beca / Estudio"
          },
          {
              titulo: `Vacante Aprendiz SENA - Área de ${searchQuery.split(',')[0]}`,
              oferente: "Portal Público de Empleo",
              enlace: "https://agenciapublicadeempleo.sena.edu.co/",
              tipo: "Primer Empleo"
          },
          {
              titulo: "Convocatoria Jóvenes en Red Suroeste",
              oferente: "Comfama / Fundaciones Locales",
              enlace: "https://www.comfama.com/empleo/",
              tipo: "Participación Social"
          }
      ];

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(oportunidadesSimuladas));
  } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: "Error conectando con la web de oportunidades" }));
  }
  return; // Termina la ejecución de la ruta
}
