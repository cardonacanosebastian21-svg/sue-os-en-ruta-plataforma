/**
 * Cliente API — Sueños en Ruta
 * Usa rutas relativas al mismo origen (servidor sirve public/ y /api/*).
 */

const $ = (sel, root = document) => root.querySelector(sel);

async function fetchJson(url, options) {
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    const err = new Error(data.error || res.statusText || "Error de red");
    err.status = res.status;
    err.body = data;
    throw err;
  }
  return data;
}

function renderHealth(data) {
  const msg = $("#health-msg");
  const dl = $("#health-dl");
  const card = document.querySelector(".hero-card");
  if (card) {
    card.classList.add("is-online");
    card.classList.remove("is-offline");
  }
  if (!msg || !dl) return;
  msg.textContent = "Servidor en línea.";
  msg.classList.remove("muted", "err");
  dl.hidden = false;
  dl.innerHTML = `
    <dt>Proyecto</dt><dd>${escapeHtml(data.proyecto || "")}</dd>
    <dt>Nodo</dt><dd>${escapeHtml(data.nodo || "")}</dd>
    <dt>Hora ISO</dt><dd>${escapeHtml(data.hora || "")}</dd>
  `;
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderPilares(data) {
  const root = $("#pilares-cards");
  if (!root || !data.pilares) return;
  root.innerHTML = data.pilares
    .map(
      (p) => `
      <article class="card">
        <h3>${escapeHtml(p.nombre)}</h3>
        <p>${escapeHtml(p.descripcion)}</p>
        <ul>
          ${(p.misiones || [])
            .map((m) => `<li><strong>${escapeHtml(m.titulo)}</strong> · +${m.xp} XP</li>`)
            .join("")}
        </ul>
      </article>
    `
    )
    .join("");
}

function renderLegal(marcoLegal) {
  const ul = $("#legal-list");
  if (!ul || !Array.isArray(marcoLegal)) return;
  ul.innerHTML = marcoLegal.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
}

function renderOffers(data) {
  const root = $("#ofertas-cards");
  const status = $("#ofertas-status");
  if (status) {
    status.textContent = data?.timestamp
      ? `Última actualización: ${new Date(data.timestamp).toLocaleString()}`
      : "Ofertas cargadas";
  }
  if (!root) return;
  const laboral = Array.isArray(data.ofertasLaborales) ? data.ofertasLaborales : [];
  const educacional = Array.isArray(data.ofertasEducativas) ? data.ofertasEducativas : [];
  if (!laboral.length && !educacional.length) {
    root.innerHTML = `<p class="muted">No hay ofertas disponibles en este momento. Intenta actualizar.</p>`;
    return;
  }
  root.innerHTML = `
    <article class="card">
      <h3>Ofertas laborales</h3>
      ${laboral.length ? `<ul>${laboral
        .map(
          (item) => `
            <li>
              <strong>${escapeHtml(item.titulo)}</strong>
              ${item.empresa ? `· ${escapeHtml(item.empresa)}` : ""}
              <br />
              <small>${escapeHtml(item.lugar || "Remoto / no especificado")}</small>
              ${item.url ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Ver detalles</a>` : ""}
            </li>`
        )
        .join("")}</ul>` : `<p class="muted">No se encontraron vacantes.</p>`}
    </article>
    <article class="card">
      <h3>Ofertas educativas</h3>
      ${educacional.length ? `<ul>${educacional
        .map(
          (item) => `
            <li>
              <strong>${escapeHtml(item.nombre)}</strong>
              ${item.tipo ? `· ${escapeHtml(item.tipo)}` : ""}
              <br />
              <small>${escapeHtml(item.localidad || item.pais || "Colombia")}</small>
              ${item.url ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Ver detalles</a>` : ""}
            </li>`
        )
        .join("")}</ul>` : `<p class="muted">No se encontraron programas educativos.</p>`}
    </article>
    ${Array.isArray(data.fuentes)
      ? `<article class="card">
          <h3>Fuentes conectadas</h3>
          <ul>${data.fuentes
            .map(
              (fuente) => `
                <li>
                  <strong>${escapeHtml(fuente.nombre)}</strong> · ${escapeHtml(
                    fuente.exito ? "Conectado" : "No disponible"
                  )}
                  ${fuente.error ? `<div class="muted small">${escapeHtml(fuente.error)}</div>` : ""}
                </li>`
            )
            .join("")}</ul>
        </article>`
      : ""}
  `;
}

async function refreshListas() {
  const [perfiles, reportes] = await Promise.all([
    fetchJson("/api/perfiles"),
    fetchJson("/api/reportes"),
  ]);
  renderResumenPerfiles(perfiles);
  renderResumenReportes(reportes);
}

function formatExampleText(item, fallback) {
  if (!item) return fallback;
  if (item.alias) {
    return `${escapeHtml(item.alias)} · ${escapeHtml(item.municipio || "Santa Bárbara")}`;
  }
  if (item.titulo) {
    return `${escapeHtml(item.titulo)} · ${escapeHtml(item.municipio || "Sin municipio")}`;
  }
  return fallback;
}

function renderResumenPerfiles(perfiles) {
  const countEl = $("#perfil-count");
  const lastEl = $("#perfil-ultimo");
  const total = Number(perfiles?.total || (perfiles?.items?.length ?? 0));
  const ultimo = perfiles?.items?.length ? perfiles.items[perfiles.items.length - 1] : null;
  if (countEl) countEl.textContent = String(total);
  if (lastEl) lastEl.textContent = formatExampleText(ultimo, "Sin perfiles aún");
}

function renderResumenReportes(reportes) {
  const countEl = $("#reporte-count");
  const lastEl = $("#reporte-ultimo");
  const total = Number(reportes?.total || (reportes?.items?.length ?? 0));
  const ultimo = reportes?.items?.length ? reportes.items[reportes.items.length - 1] : null;
  if (countEl) countEl.textContent = String(total);
  if (lastEl) lastEl.textContent = formatExampleText(ultimo, "Sin reportes aún");
}

async function refreshOfertas() {
  const status = $("#ofertas-status");
  if (status) {
    status.textContent = "Actualizando ofertas…";
  }
  try {
    const ofertas = await fetchJson("/api/ofertas");
    renderOffers(ofertas);
  } catch (error) {
    const root = $("#ofertas-cards");
    if (root) {
      root.innerHTML = `<p class="muted">No se pudo obtener las ofertas: ${escapeHtml(error.message || "error")}</p>`;
    }
    if (status) {
      status.textContent = "Error al actualizar ofertas.";
    }
  }
}

function setFeedback(el, text, kind) {
  if (!el) return;
  el.textContent = text;
  el.classList.remove("ok", "err");
  if (kind) el.classList.add(kind);
}

async function init() {
  try {
    const health = await fetchJson("/api/health");
    renderHealth(health);
  } catch (e) {
    const msg = $("#health-msg");
    const card = document.querySelector(".hero-card");
    if (card) {
      card.classList.add("is-offline");
      card.classList.remove("is-online");
    }
    if (msg) {
      msg.textContent =
        "No se pudo conectar con la API. Ejecuta `npm start` en la raíz del proyecto y abre http://localhost:4000";
      msg.classList.add("err");
    }
  }

  try {
    const misiones = await fetchJson("/api/misiones");
    renderPilares(misiones);
    renderLegal(misiones.marcoLegal);
  } catch {
    /* ya mostrado en health */
  }

  try {
    await refreshListas();
  } catch {
    /* silencioso en demo */
  }

  try {
    await refreshOfertas();
  } catch {
    /* si falla, el botón permite reintentar */
  }

  $("#btn-refresh")?.addEventListener("click", async () => {
    try {
      await refreshListas();
    } catch (e) {
      alert(e.message);
    }
  });

  $("#btn-refresh-ofertas")?.addEventListener("click", async () => {
    await refreshOfertas();
  });

  $("#form-perfil")?.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.target);
    const body = {
      alias: fd.get("alias"),
      municipio: fd.get("municipio") || "Santa Bárbara",
      vereda: fd.get("vereda") || null,
    };
    const fb = $("#perfil-feedback");
    setFeedback(fb, "Enviando…", null);
    try {
      const created = await fetchJson("/api/perfiles", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setFeedback(fb, `Perfil creado: ${created.id}`, "ok");
      ev.target.reset();
      await refreshListas();
    } catch (e) {
      setFeedback(fb, e.message, "err");
    }
  });

  $("#form-reporte")?.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.target);
    const latRaw = fd.get("lat");
    const lngRaw = fd.get("lng");
    const body = {
      titulo: fd.get("titulo"),
      descripcion: fd.get("descripcion"),
      tipo: fd.get("tipo"),
      municipio: fd.get("municipio"),
      lat: latRaw ? Number(String(latRaw).replace(",", ".")) : null,
      lng: lngRaw ? Number(String(lngRaw).replace(",", ".")) : null,
      evidenciaNota: fd.get("evidenciaNota") || null,
    };
    const fb = $("#reporte-feedback");
    setFeedback(fb, "Enviando…", null);
    try {
      const created = await fetchJson("/api/reportes", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setFeedback(fb, `Reporte registrado: ${created.id}. ${created.aviso || ""}`, "ok");
      ev.target.reset();
      await refreshListas();
    } catch (e) {
      setFeedback(fb, e.message, "err");
    }
  });
}

init();
