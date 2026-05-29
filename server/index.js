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

async function fetchJsonExternal(url) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) {
      return { error: `HTTP ${res.status}` };
    }
    return await res.json();
  } catch (error) {
    return { error: String(error?.message || error) };
  }
}

function normalizeMuseJobs(data) {
  const jobs = Array.isArray(data.results)
    ? data.results
    : Array.isArray(data.jobs)
    ? data.jobs
    : [];
  return jobs.slice(0, 6).map((job) => ({
    titulo: job.name || job.title || "Oferta laboral",
    empresa: job.company?.name || job.company || "Empresa no especificada",
    lugar:
      Array.isArray(job.locations) && job.locations.length
        ? job.locations.map((loc) => loc.name).filter(Boolean).join(", ")
        : job.location || "Remoto / no especificado",
    url: job.refs?.landing_page || job.refs?.landing_url || job.refs?.url || job.url || null,
    fuente: "The Muse",
  }));
}

function normalizeUniversities(data) {
  const items = Array.isArray(data) ? data : Array.isArray(data.results) ? data.results : [];
  return items.slice(0, 6).map((item) => ({
    nombre: item.name || item.university_name || "Institución educativa",
    tipo: item.alpha_two_code ? "Universidad" : "Programa educativo",
    localidad: item.country || item.state_province || "Colombia",
    url: Array.isArray(item.web_pages) ? item.web_pages[0] : item.website || null,
    fuente: "Hipolabs Universidades",
  }));
}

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

    if (pathname === "/api/ofertas" && req.method === "GET") {
      const museUrl = "https://www.themuse.com/api/public/jobs?page=1&category=education";
      const uniUrl = "https://universities.hipolabs.com/search?country=Colombia";

      const [museData, uniData] = await Promise.all([
        fetchJsonExternal(museUrl),
        fetchJsonExternal(uniUrl),
      ]);

      const ofertasLaborales = museData.error ? [] : normalizeMuseJobs(museData);
      const ofertasEducativas = uniData.error ? [] : normalizeUniversities(uniData);

      const fuentes = [
        {
          nombre: "The Muse",
          url: museUrl,
          exito: !museData.error,
          error: museData.error || null,
        },
        {
          nombre: "Hipolabs Universidades",
          url: uniUrl,
          exito: !uniData.error,
          error: uniData.error || null,
        },
      ];

      if (!ofertasLaborales.length && !ofertasEducativas.length) {
        return json(res, 200, {
          timestamp: new Date().toISOString(),
          fuentes,
          ofertasLaborales: [
            {
              titulo: "Auxiliar administrativo",
              empresa: "Nodo Santa Bárbara",
              lugar: "Santa Bárbara / Remoto",
              url: "/juego.html",
            },
            {
              titulo: "Monitor educativo comunitario",
              empresa: "Red de jóvenes",
              lugar: "Suroeste Antioqueño",
              url: "/juego.html",
            },
          ],
          ofertasEducativas: [
            {
              nombre: "Curso de liderazgo juvenil",
              tipo: "Taller acreditado",
              localidad: "Santa Bárbara",
              url: "/juego.html",
            },
            {
              nombre: "Diplomado en gestión territorial",
              tipo: "Programa virtual",
              localidad: "Antioquia",
              url: "/juego.html",
            },
          ],
        });
      }

      return json(res, 200, {
        timestamp: new Date().toISOString(),
        fuentes,
        ofertasLaborales,
        ofertasEducativas,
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

    if (pathname === "/api/oportunidades" && req.method === "GET") {
      const municipio = url.searchParams.get("municipio") || "Santa Bárbara";
      const perfiles = url.searchParams.get("perfiles"); // CSV: "R,I,A"
      const perfilesArr = perfiles ? perfiles.split(",").map((p) => p.trim()) : [];

      return json(res, 200, {
        municipio,
        perfilesRequeridos: perfilesArr,
        mensaje:
          "Oportunidades educativas reales del suroeste antioqueño, conectadas con SPOC. En producción: consumir desde CMS o base de datos de convenios.",
        ejemplos: [
          {
            municipio: "Santa Bárbara",
            perfiles: ["R", "I"],
            titulo: "Técnico en Agronomía · SENA",
            institucion: "Servicio Nacional de Aprendizaje",
            tipo: "Técnico",
            modalidad: "Presencial",
            contacto: "convocatoria.sbarbara@sena.edu.co",
            narrativa: "En el mismo territorio donde Maestro Elías teje sus saberes.",
          },
          {
            municipio: "Santa Bárbara",
            perfiles: ["S", "E"],
            titulo: "Formación en Liderazgo Juvenil · Nodo Santa Bárbara",
            institucion: "Corporación Nodo Santa Bárbara",
            tipo: "Curso certificado",
            modalidad: "Híbrida",
            contacto: "nodo.sb@corporacion.org",
            narrativa: "Únete a este colectivo transformador.",
          },
          {
            municipio: "Santa Bárbara",
            perfiles: ["I", "C"],
            titulo: "Bootcamp Datos y Transparencia",
            institucion: "Taller de Datos para Latinoamérica",
            tipo: "Bootcamp online",
            modalidad: "Virtual",
            contacto: "formacion@tallerddatos.org",
            narrativa: "Aprende a leer datos públicos y ser guardián de la transparencia.",
          },
        ],
        nota: "Estructura de ejemplo. Implementar integración con fuente de oportunidades real (CMS, API de convenios, base de datos institucional).",
      });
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
