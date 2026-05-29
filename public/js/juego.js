/**
 * Travesía del Territorio — RPG vocacional SPOC
 */

import {
  DIMENSIONES,
  AVATARES,
  MUNICIPIOS_SUROESTE,
  TIPOS,
  PARES_MEMORIA,
  RONDAS_DESAFIO,
  VALORES_BRUJULA,
  LUGARES_TERRITORIO,
  COFRES_RUTAS,
  NARRATIVAS_INTRO,
  calcularNivel,
  recomendarRutas,
  perfilDominante,
  NIVELES,
} from "./spoc-data.js";

const STORAGE_KEY = "ser-travesia-spoc-v2";
const MAX_INSPIRACION = 5;

const state = {
  jugador: null,
  xp: 0,
  nivelPrev: 1,
  puntajes: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 },
  completadas: [],
  medallas: [],
  inspiracion: MAX_INSPIRACION,
  dimensionActual: null,
  faseMision: "dialogo",
  dialogoIdx: 0,
  minijuego: null,
  timerId: null,
};

const $ = (sel) => document.querySelector(sel);

function loadSaved() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) Object.assign(state, JSON.parse(raw));
  } catch {
    /* ignore */
  }
}

function saveState() {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function addPuntajes(tipos, mult = 1) {
  for (const [t, pts] of Object.entries(tipos)) {
    state.puntajes[t] = (state.puntajes[t] || 0) + pts * mult;
  }
}

function showScreen(name) {
  document.querySelectorAll(".game-screen").forEach((el) => {
    const active = el.dataset.screen === name;
    el.classList.toggle("is-active", active);
    el.hidden = !active;
  });
}

function toast(msg, kind = "xp") {
  const stack = $("#toast-stack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = `toast toast-${kind}`;
  el.textContent = msg;
  stack.appendChild(el);
  requestAnimationFrame(() => el.classList.add("is-visible"));
  setTimeout(() => {
    el.classList.remove("is-visible");
    setTimeout(() => el.remove(), 400);
  }, 2200);
}

function gainXp(amount, reason) {
  const prev = calcularNivel(state.xp);
  state.xp += amount;
  const now = calcularNivel(state.xp);
  saveState();
  updateHud();
  toast(`+${amount} XP · ${reason}`, "xp");
  if (now.nivel > prev.nivel) showLevelUp(now);
}

function showLevelUp(nivel) {
  const modal = $("#modal-level");
  const num = $("#level-up-num");
  const title = $("#level-up-title");
  if (num) num.textContent = String(nivel.nivel);
  if (title) title.textContent = nivel.titulo;
  if (modal) modal.hidden = false;
}

function perderInspiracion() {
  state.inspiracion = Math.max(0, state.inspiracion - 1);
  updateHud();
  toast("Perdiste 1 inspiración 💔", "warn");
  if (state.inspiracion <= 0) {
    toast("¡Recuperaste ánimo! Sigue adelante.", "ok");
    state.inspiracion = MAX_INSPIRACION;
    saveState();
    updateHud();
  }
}

function updateHud() {
  const hud = $("#game-hud");
  if (!state.jugador) {
    if (hud) hud.hidden = true;
    return;
  }
  if (hud) hud.hidden = false;

  const nivel = calcularNivel(state.xp);
  const next = NIVELES.find((n) => n.xpMin > state.xp);
  const pct = next ? ((state.xp - nivel.xpMin) / (next.xpMin - nivel.xpMin)) * 100 : 100;

  const av = AVATARES.find((a) => a.id === state.jugador.avatarId);
  $("#hud-avatar") && ($("#hud-avatar").textContent = av?.emoji || "🧭");
  $("#hud-alias") && ($("#hud-alias").textContent = state.jugador.alias);
  $("#hud-nivel") && ($("#hud-nivel").textContent = String(nivel.nivel));
  $("#hud-xp") && ($("#hud-xp").textContent = String(state.xp));
  $("#hud-xp-fill") && ($("#hud-xp-fill").style.width = `${Math.min(100, pct)}%`);
  $("#hud-medallas") && ($("#hud-medallas").textContent = String(state.medallas.length));

  const hearts = $("#hud-hearts");
  if (hearts) {
    hearts.innerHTML = Array.from(
      { length: MAX_INSPIRACION },
      (_, i) => `<span class="${i < state.inspiracion ? "heart-on" : "heart-off"}">♥</span>`
    ).join("");
  }
}

function initAvatares() {
  const grid = $("#avatar-grid");
  if (!grid) return;
  grid.innerHTML = AVATARES.map(
    (a, i) => `
    <label class="avatar-card">
      <input type="radio" name="avatar" value="${a.id}" ${i === 0 ? "checked" : ""} required />
      <span class="avatar-emoji">${a.emoji}</span>
      <span class="avatar-name">${escapeHtml(a.nombre)}</span>
      <span class="avatar-desc">${escapeHtml(a.desc)}</span>
    </label>
  `
  ).join("");
}

function initMunicipios() {
  const sel = $("#select-municipio");
  if (!sel) return;
  for (const m of MUNICIPIOS_SUROESTE) {
    const opt = document.createElement("option");
    opt.value = m;
    opt.textContent = m;
    sel.appendChild(opt);
  }
}

function renderMapa() {
  const root = $("#mapa-nodos");
  if (!root) return;

  const posiciones = ["pos-1", "pos-2", "pos-3", "pos-4", "pos-5"];

  root.innerHTML = DIMENSIONES.map((dim, i) => {
    const done = state.completadas.includes(dim.id);
    const prevDone = i === 0 || state.completadas.includes(DIMENSIONES[i - 1].id);
    const locked = !prevDone && !done;
    const cls = ["nodo", posiciones[i], done ? "is-done" : "", locked ? "is-locked" : "is-active-nodo"]
      .filter(Boolean)
      .join(" ");

    return `
      <button type="button" class="${cls}" data-dimension="${dim.id}" ${locked ? "disabled" : ""}>
        <span class="nodo-pulse"></span>
        <span class="nodo-icon">${done ? "★" : dim.icono}</span>
        <span class="nodo-name">${escapeHtml(dim.nombre)}</span>
        <span class="nodo-lugar">${escapeHtml(dim.lugar)}</span>
        <span class="nodo-xp">+${dim.xp} XP</span>
      </button>
    `;
  }).join("");

  root.querySelectorAll(".nodo:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", () => startMision(btn.dataset.dimension));
  });

  const player = $("#mapa-player");
  const idx = Math.min(state.completadas.length, DIMENSIONES.length - 1);
  if (player) player.className = `mapa-player ${posiciones[idx] || "pos-1"}`;

  const path = $("#mapa-path-progress");
  if (path) {
    const pct = state.completadas.length / DIMENSIONES.length;
    path.style.strokeDasharray = "1000";
    path.style.strokeDashoffset = String(1000 - pct * 1000);
  }

  renderMedallasTray();

  const allDone = DIMENSIONES.every((d) => state.completadas.includes(d.id));
  const btnRes = $("#btn-ver-resultado");
  const status = $("#mapa-status");
  const narr = $("#mapa-narrativa");

  if (btnRes) btnRes.disabled = !allDone;
  if (status) {
    status.textContent = allDone
      ? "¡Territorio conquistado! Reclama tu trofeo vocacional."
      : `Misiones: ${state.completadas.length}/${DIMENSIONES.length} · Sigue la ruta dorada`;
  }
  if (narr && state.jugador) {
    narr.textContent = `${state.jugador.alias}, tu aventura continúa desde ${state.jugador.municipio}.`;
  }
}

function renderMedallasTray() {
  const tray = $("#medallas-tray");
  if (!tray) return;
  if (!state.medallas.length) {
    tray.innerHTML = `<p class="muted small">Medallas: completa misiones para coleccionar.</p>`;
    return;
  }
  tray.innerHTML = state.medallas
    .map((m) => `<span class="medalla-chip" title="${escapeHtml(m)}">🏅 ${escapeHtml(m)}</span>`)
    .join("");
}

function startMision(dimensionId) {
  clearTimer();
  state.dimensionActual = dimensionId;
  state.faseMision = "dialogo";
  state.dialogoIdx = 0;
  state.minijuego = { tipo: "init" };

  const dim = DIMENSIONES.find((d) => d.id === dimensionId);
  $("#mision-titulo") && ($("#mision-titulo").textContent = dim?.nombre || "");
  $("#mision-dimension-label") && ($("#mision-dimension-label").textContent = dim?.lugar || "");
  $("#dialogue-name") && ($("#dialogue-name").textContent = dim?.npc || "");
  $("#dialogue-lugar") && ($("#dialogue-lugar").textContent = dim?.lugar || "");
  $("#dialogue-avatar") && ($("#dialogue-avatar").textContent = "🧑‍🌾");

  showScreen("mision");
  renderDialogo();
}

function getDialogos() {
  const dimId = state.dimensionActual;
  const lines = NARRATIVAS_INTRO[dimId] || ["Comienza la misión."];
  return lines.map((t) =>
    t
      .replace("{alias}", state.jugador?.alias || "héroe")
      .replace("{municipio}", state.jugador?.municipio || "el territorio")
  );
}

function renderDialogo() {
  const lines = getDialogos();
  const box = $("#dialogue-box");
  const text = $("#dialogue-text");
  const btn = $("#btn-dialogue-next");
  const arena = $("#game-arena");

  if (box) box.hidden = false;
  if (state.dialogoIdx < lines.length) {
    if (text) text.textContent = lines[state.dialogoIdx];
    if (btn) {
      btn.hidden = false;
      btn.textContent = state.dialogoIdx < lines.length - 1 ? "Continuar ▶" : "¡A jugar!";
    }
    if (arena) arena.innerHTML = `<p class="arena-wait muted">Escucha al NPC y pulsa continuar…</p>`;
    $("#mision-contador") && ($("#mision-contador").textContent = "Introducción");
    $("#mision-bar-fill") && ($("#mision-bar-fill").style.width = "8%");
  } else {
    if (box) box.hidden = true;
    if (btn) btn.hidden = true;
    state.faseMision = "juego";
    launchMinijuego();
  }
}

function launchMinijuego() {
  const dim = DIMENSIONES.find((d) => d.id === state.dimensionActual);
  const tipo = dim?.minijuego;
  if (tipo === "memoria") initMemoria();
  else if (tipo === "desafio") initDesafio(0);
  else if (tipo === "brujula") initBrujula();
  else if (tipo === "ruta") initRuta();
  else if (tipo === "cofre") initCofre();
}

function clearTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  const t = $("#mision-timer");
  if (t) t.hidden = true;
}

/* ——— Minijuego: Memoria ——— */
function initMemoria() {
  const pairs = [...PARES_MEMORIA, ...PARES_MEMORIA]
    .sort(() => Math.random() - 0.5)
    .map((p, i) => ({ ...p, uid: i, flipped: false, matched: false }));

  state.minijuego = { tipo: "memoria", cards: pairs, selected: null, moves: 0, matched: 0 };

  $("#mision-contador") && ($("#mision-contador").textContent = "Empareja talentos · 0/6");
  renderMemoria();
}

function renderMemoria() {
  const g = state.minijuego;
  const arena = $("#game-arena");
  if (!arena || !g) return;

  $("#mision-bar-fill") && ($("#mision-bar-fill").style.width = `${(g.matched / 6) * 100}%`);

  arena.innerHTML = `
    <p class="arena-hint">🎴 Voltea cartas y encuentra 6 pares. Cada par revela un interés vocacional.</p>
    <div class="memoria-grid">
      ${g.cards
        .map(
          (c, i) => `
        <button type="button" class="mem-card ${c.flipped || c.matched ? "is-open" : ""} ${c.matched ? "is-matched" : ""}"
          data-i="${i}" ${c.matched ? "disabled" : ""}>
          <span class="mem-back">?</span>
          <span class="mem-front"><span class="mem-emoji">${c.emoji}</span><span>${escapeHtml(c.label)}</span></span>
        </button>
      `
        )
        .join("")}
    </div>
  `;

  arena.querySelectorAll(".mem-card:not([disabled])").forEach((btn) => {
    btn.addEventListener("click", () => flipMemoria(Number(btn.dataset.i)));
  });
}

function flipMemoria(i) {
  const g = state.minijuego;
  const card = g.cards[i];
  if (card.flipped || card.matched || g.lock) return;

  card.flipped = true;
  g.moves += 1;

  if (g.selected === null) {
    g.selected = i;
    renderMemoria();
    return;
  }

  const first = g.cards[g.selected];
  g.lock = true;

  if (first.id === card.id) {
    first.matched = true;
    card.matched = true;
    g.matched += 1;
    addPuntajes(first.tipos);
    toast(`¡Par encontrado! ${first.emoji}`, "ok");
    g.selected = null;
    g.lock = false;
    $("#mision-contador") && ($("#mision-contador").textContent = `Empareja talentos · ${g.matched}/6`);
    if (g.matched >= 6) setTimeout(finishMision, 600);
    else renderMemoria();
  } else {
    renderMemoria();
    setTimeout(() => {
      first.flipped = false;
      card.flipped = false;
      g.selected = null;
      g.lock = false;
      perderInspiracion();
      renderMemoria();
    }, 700);
  }
}

/* ——— Minijuego: Desafío rápido ——— */
function initDesafio(round) {
  state.minijuego = { tipo: "desafio", round, total: RONDAS_DESAFIO.length, timeLeft: 8 };
  renderDesafio();
}

function renderDesafio() {
  const g = state.minijuego;
  const r = RONDAS_DESAFIO[g.round];
  const arena = $("#game-arena");
  if (!arena || !r) return;

  $("#mision-contador") && ($("#mision-contador").textContent = `Reto ${g.round + 1} / ${g.total}`);
  $("#mision-bar-fill") && ($("#mision-bar-fill").style.width = `${((g.round + 0.3) / g.total) * 100}%`);

  arena.innerHTML = `
    <p class="arena-challenge">${escapeHtml(r.narrativa)}</p>
    <div class="desafio-grid">
      ${r.opciones
        .map(
          (op, i) => `
        <button type="button" class="desafio-btn" data-i="${i}">
          <span class="desafio-emoji">${op.emoji}</span>
          <span>${escapeHtml(op.texto)}</span>
        </button>
      `
        )
        .join("")}
    </div>
  `;

  const timerEl = $("#mision-timer");
  const timerVal = $("#timer-val");
  if (timerEl) timerEl.hidden = false;

  clearTimer();
  g.timeLeft = 8;
  if (timerVal) timerVal.textContent = "8";

  state.timerId = setInterval(() => {
    g.timeLeft -= 1;
    if (timerVal) timerVal.textContent = String(g.timeLeft);
    if (g.timeLeft <= 0) {
      clearTimer();
      perderInspiracion();
      toast("¡Tiempo! Elige más rápido la próxima.", "warn");
      nextDesafioRound();
    }
  }, 1000);

  arena.querySelectorAll(".desafio-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearTimer();
      const op = r.opciones[Number(btn.dataset.i)];
      addPuntajes(op.tipos);
      toast(`${op.emoji} ¡Buena elección!`, "ok");
      nextDesafioRound();
    });
  });
}

function nextDesafioRound() {
  const g = state.minijuego;
  g.round += 1;
  if (g.round >= g.total) finishMision();
  else initDesafio(g.round);
}

/* ——— Minijuego: Brújula de valores ——— */
function initBrujula() {
  state.minijuego = { tipo: "brujula", orden: [], valores: [...VALORES_BRUJULA] };
  renderBrujula();
}

function renderBrujula() {
  const g = state.minijuego;
  const arena = $("#game-arena");
  if (!arena) return;

  const restantes = 4 - g.orden.length;
  $("#mision-contador") && ($("#mision-contador").textContent = `Prioriza valores · faltan ${restantes}`);
  $("#mision-bar-fill") && ($("#mision-bar-fill").style.width = `${(g.orden.length / 4) * 100}%`);

  arena.innerHTML = `
    <p class="arena-hint">🧭 Toca los valores en orden de importancia (1º = más importante).</p>
    <div class="brujula-slots">
      ${[1, 2, 3, 4]
        .map((n) => {
          const v = g.orden[n - 1];
          return `<div class="brujula-slot">${v ? `${v.emoji} ${escapeHtml(v.nombre)}` : `#${n}`}</div>`;
        })
        .join("")}
    </div>
    <div class="brujula-grid">
      ${g.valores
        .map((v) => {
          const used = g.orden.some((x) => x.id === v.id);
          return `
          <button type="button" class="brujula-card ${used ? "is-used" : ""}" data-id="${v.id}" ${used ? "disabled" : ""}>
            <span>${v.emoji}</span>
            <span>${escapeHtml(v.nombre)}</span>
          </button>`;
        })
        .join("")}
    </div>
  `;

  arena.querySelectorAll(".brujula-card:not([disabled])").forEach((btn) => {
    btn.addEventListener("click", () => {
      const v = g.valores.find((x) => x.id === btn.dataset.id);
      if (!v) return;
      g.orden.push(v);
      const peso = 5 - g.orden.length;
      addPuntajes(v.tipos, peso > 0 ? peso / 3 : 1);
      toast(`${v.emoji} Valor #${g.orden.length}`, "ok");
      if (g.orden.length >= 4) finishMision();
      else renderBrujula();
    });
  });
}

/* ——— Minijuego: Ruta territorial ——— */
function initRuta() {
  state.minijuego = { tipo: "ruta", elegidos: [], max: 3 };
  renderRuta();
}

function renderRuta() {
  const g = state.minijuego;
  const arena = $("#game-arena");
  if (!arena) return;

  $("#mision-contador") && ($("#mision-contador").textContent = `Elige lugares · ${g.elegidos.length}/${g.max}`);
  $("#mision-bar-fill") && ($("#mision-bar-fill").style.width = `${(g.elegidos.length / g.max) * 100}%`);

  arena.innerHTML = `
    <p class="arena-hint">🗺 Selecciona 3 lugares donde te ves en los próximos años.</p>
    <div class="ruta-grid">
      ${LUGARES_TERRITORIO.map((l) => {
        const on = g.elegidos.includes(l.id);
        return `
        <button type="button" class="ruta-card ${on ? "is-on" : ""}" data-id="${l.id}">
          <span class="ruta-emoji">${l.emoji}</span>
          <span>${escapeHtml(l.nombre)}</span>
        </button>`;
      }).join("")}
    </div>
  `;

  arena.querySelectorAll(".ruta-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const lug = LUGARES_TERRITORIO.find((x) => x.id === id);
      if (!lug) return;
      const idx = g.elegidos.indexOf(id);
      if (idx >= 0) {
        g.elegidos.splice(idx, 1);
      } else if (g.elegidos.length < g.max) {
        g.elegidos.push(id);
        addPuntajes(lug.tipos);
        toast(`${lug.emoji} ${lug.nombre}`, "ok");
      }
      if (g.elegidos.length >= g.max) finishMision();
      else renderRuta();
    });
  });
}

/* ——— Minijuego: Cofres ——— */
function initCofre() {
  state.minijuego = { tipo: "cofre", abierto: [], elegido: null, fase: "abrir" };
  renderCofre();
}

function renderCofre() {
  const g = state.minijuego;
  const arena = $("#game-arena");
  if (!arena) return;

  if (g.fase === "elegir") {
    $("#mision-contador") && ($("#mision-contador").textContent = "Elige tu talismán");
    $("#mision-bar-fill") && ($("#mision-bar-fill").style.width = "90%");
    arena.innerHTML = `
      <p class="arena-hint">✨ ¿Cuál cofre guardará tu ruta formativa?</p>
      <div class="cofre-grid">
        ${g.abierto
          .map(
            (c) => `
          <button type="button" class="cofre-card cofre-open" data-id="${c.id}">
            <span class="cofre-emoji">${c.emoji}</span>
            <strong>${escapeHtml(c.titulo)}</strong>
            <span class="cofre-loot">${escapeHtml(c.loot)}</span>
          </button>`
          )
          .join("")}
      </div>
    `;
    arena.querySelectorAll(".cofre-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = g.abierto.find((x) => x.id === btn.dataset.id);
        if (!c) return;
        addPuntajes(c.tipos, 2);
        g.elegido = c;
        toast(`Talismán: ${c.loot}`, "ok");
        finishMision();
      });
    });
    return;
  }

  $("#mision-contador") && ($("#mision-contador").textContent = `Abre cofres · ${g.abierto.length}/3`);
  $("#mision-bar-fill") && ($("#mision-bar-fill").style.width = `${(g.abierto.length / 3) * 100}%`);

  arena.innerHTML = `
    <p class="arena-hint">📦 Toca cada cofre para revelar una ruta (abre los 3).</p>
    <div class="cofre-grid">
      ${COFRES_RUTAS.map((c) => {
        const abierto = g.abierto.some((x) => x.id === c.id);
        return `
        <button type="button" class="cofre-card ${abierto ? "cofre-open" : ""}" data-id="${c.id}" ${abierto ? "disabled" : ""}>
          <span class="cofre-emoji">${abierto ? c.emoji : "📦"}</span>
          ${abierto ? `<strong>${escapeHtml(c.titulo)}</strong><span>${escapeHtml(c.loot)}</span>` : "<span>???</span>"}
        </button>`;
      }).join("")}
    </div>
  `;

  arena.querySelectorAll(".cofre-card:not([disabled])").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = COFRES_RUTAS.find((x) => x.id === btn.dataset.id);
      if (!c) return;
      g.abierto.push(c);
      toast(`Cofre abierto: ${c.titulo}`, "ok");
      if (g.abierto.length >= 3) {
        g.fase = "elegir";
        setTimeout(renderCofre, 400);
      } else renderCofre();
    });
  });
}

function finishMision() {
  clearTimer();
  const dimId = state.dimensionActual;
  const dim = DIMENSIONES.find((d) => d.id === dimId);

  if (dim && !state.completadas.includes(dimId)) {
    state.completadas.push(dimId);
    if (dim.medalla && !state.medallas.includes(dim.medalla)) {
      state.medallas.push(dim.medalla);
      toast(`🏅 Medalla: ${dim.medalla}`, "ok");
    }
    gainXp(dim.xp, dim.nombre);
  }

  const arena = $("#game-arena");
  if (arena) {
    arena.innerHTML = `
      <div class="mision-victory pop-in">
        <p class="victory-icon">★</p>
        <h3>¡Misión completada!</h3>
        <p class="muted">${escapeHtml(dim?.nombre || "")} · ${escapeHtml(dim?.medalla || "")}</p>
        <button type="button" class="btn btn-primary btn-lg" id="btn-mision-listo">Volver al mapa</button>
      </div>
    `;
    $("#btn-mision-listo")?.addEventListener("click", () => {
      showScreen("mapa");
      renderMapa();
    });
  }
  $("#mision-bar-fill") && ($("#mision-bar-fill").style.width = "100%");
  saveState();
}

function generarPlan(perfil, rutas, jugador) {
  const ruta = rutas[0];
  return [
    `Misión 1: en ${jugador.municipio}, visita un punto de formación (${ruta?.formacion?.[0] || "SENA"}) y registra 3 preguntas para tu orientador/a.`,
    `Misión 2: practica 30 días una habilidad de tu perfil ${perfil.nombre} y documenta evidencias (fotos, notas, testimonios).`,
    `Misión 3: aplica a ${ruta?.becas?.[0] || "una beca local"} y arma tu plan con fechas concretas.`,
  ];
}

function drawRadar(puntajes) {
  const canvas = $("#radar-chart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const maxR = Math.min(w, h) * 0.36;
  const labels = Object.keys(TIPOS);
  const maxVal = Math.max(...Object.values(puntajes), 1);

  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(94, 160, 118, 0.25)";
  for (let ring = 1; ring <= 4; ring++) {
    ctx.beginPath();
    const r = (maxR * ring) / 4;
    for (let i = 0; i <= labels.length; i++) {
      const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.beginPath();
  labels.forEach((key, i) => {
    const val = (puntajes[key] || 0) / maxVal;
    const r = maxR * val;
    const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(63, 160, 107, 0.35)";
  ctx.fill();
  ctx.strokeStyle = "#3fa06b";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function renderResultados() {
  const perfil = perfilDominante(state.puntajes);
  const rutas = recomendarRutas(state.puntajes);
  const plan = generarPlan(perfil, rutas, state.jugador);
  const nivel = calcularNivel(state.xp);

  $("#res-tipo") && ($("#res-tipo").textContent = perfil.nombre);
  $("#res-secundario") &&
    ($("#res-secundario").textContent = perfil.secundario
      ? `Aliado secundario: ${perfil.secundario.nombre}`
      : "");
  $("#res-xp") && ($("#res-xp").textContent = String(state.xp));
  $("#res-nivel") && ($("#res-nivel").textContent = String(nivel.nivel));
  $("#res-nivel-titulo") && ($("#res-nivel-titulo").textContent = nivel.titulo);

  drawRadar(state.puntajes);

  const med = $("#res-medallas");
  if (med) {
    med.innerHTML = state.medallas.length
      ? state.medallas.map((m) => `<span class="medalla-badge">🏅 ${escapeHtml(m)}</span>`).join("")
      : `<p class="muted">Sin medallas</p>`;
  }

  const rutasRoot = $("#res-rutas");
  if (rutasRoot) {
    rutasRoot.innerHTML = rutas
      .map(
        (r) => `
      <div class="ruta-item">
        <h4>⚔ ${escapeHtml(r.nombre)}</h4>
        <p>${escapeHtml(r.descripcion)}</p>
        <div class="ruta-tags">${r.formacion.map((f) => `<span class="ruta-tag">${escapeHtml(f)}</span>`).join("")}</div>
      </div>`
      )
      .join("");
  }

  $("#res-plan") && ($("#res-plan").innerHTML = plan.map((p) => `<li>${escapeHtml(p)}</li>`).join(""));

  // Cargar oportunidades educativas reales
  cargarOportunidades(perfil, rutas);

  saveState();
}

async function cargarOportunidades(perfil, rutas) {
  const oportRoot = $("#res-oportunidades");
  if (!oportRoot) return;

  const perfilesStr = Object.entries(state.puntajes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([k]) => k)
    .join(",");

  try {
    const res = await fetch(
      `/api/oportunidades?municipio=${encodeURIComponent(state.jugador.municipio)}&perfiles=${encodeURIComponent(
        perfilesStr
      )}`
    );
    const data = await res.json();

    // Combinar con datos locales de oportunidades del spoc-data.js si están disponibles
    let oportunidades = [];
    if (typeof recomendarOportunidades === "function") {
      oportunidades = recomendarOportunidades(state.puntajes, state.jugador.municipio);
    } else {
      // Fallback: usar ejemplos de la API
      oportunidades = data.ejemplos || [];
    }

    if (oportunidades.length === 0) {
      oportRoot.innerHTML =
        '<p class="muted">Explora oportunidades en tu municipio. Habla con orientadores/as en tu región.</p>';
      return;
    }

    oportRoot.innerHTML = oportunidades
      .slice(0, 5)
      .map(
        (opp) => `
      <div style="border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: var(--space-md); background: rgba(63, 160, 107, 0.06);">
        <div style="display: flex; align-items: baseline; gap: 1rem; margin-bottom: 0.5rem;">
          <h4 style="margin: 0; font-size: 0.95rem;">${escapeHtml(opp.titulo)}</h4>
          <span style="font-size: 0.7rem; color: var(--muted); text-transform: uppercase; font-weight: 600;">${escapeHtml(
            opp.tipo
          )}</span>
        </div>
        <p style="margin: 0.25rem 0 0.5rem; font-size: 0.85rem; color: var(--muted);">
          <strong>${escapeHtml(opp.institucion)}</strong> · ${escapeHtml(opp.modalidad)}
        </p>
        ${opp.narrativa ? `<p style="margin: 0.5rem 0; font-size: 0.85rem; font-style: italic; color: var(--text-secondary);">💭 "${escapeHtml(opp.narrativa)}"</p>` : ""}
        <p style="margin: 0.5rem 0 0; font-size: 0.8rem;">
          📧 <a href="mailto:${escapeHtml(opp.contacto)}" style="color: var(--green); text-decoration: none;">${escapeHtml(
            opp.contacto
          )}</a>
          ${opp.url ? ` | <a href="${escapeHtml(opp.url)}" target="_blank" style="color: var(--green); text-decoration: none;">🔗 Más info</a>` : ""}
        </p>
      </div>`
      )
      .join("");
  } catch (e) {
    oportRoot.innerHTML = `<p class="muted">Error cargando oportunidades. Intenta nuevamente o consulta en tu municipio.</p>`;
  }
}

async function guardarPartida() {
  const fb = $("#save-feedback");
  setFeedback(fb, "Guardando…", null);
  const perfil = perfilDominante(state.puntajes);
  const rutas = recomendarRutas(state.puntajes);
  try {
    const res = await fetch("/api/juego/partidas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        alias: state.jugador.alias,
        municipio: state.jugador.municipio,
        zona: state.jugador.zona,
        avatar: state.jugador.avatarId,
        xp: state.xp,
        nivel: calcularNivel(state.xp).nivel,
        puntajes: state.puntajes,
        medallas: state.medallas,
        perfilDominante: perfil,
        rutasRecomendadas: rutas.map((r) => r.id),
        dimensionesCompletadas: state.completadas,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error");
    setFeedback(fb, `¡Partida guardada! ID: ${data.id}`, "ok");
    toast("Progreso en el Nodo ✓", "ok");
  } catch (e) {
    setFeedback(fb, e.message, "err");
  }
}

function setFeedback(el, text, kind) {
  if (!el) return;
  el.textContent = text;
  el.classList.remove("ok", "err");
  if (kind) el.classList.add(kind);
}

function reiniciar() {
  sessionStorage.removeItem(STORAGE_KEY);
  location.reload();
}

function bindEvents() {
  $("#btn-start")?.addEventListener("click", () => showScreen("perfil"));
  $("#btn-level-ok")?.addEventListener("click", () => {
    $("#modal-level").hidden = true;
  });

  $("#form-jugador")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.target);
    const avatarId = fd.get("avatar");
    const av = AVATARES.find((a) => a.id === avatarId);
    state.jugador = {
      alias: String(fd.get("alias")).trim(),
      municipio: fd.get("municipio"),
      zona: fd.get("zona"),
      avatarId,
    };
    if (av?.bonus) addPuntajes(av.bonus);
    state.inspiracion = MAX_INSPIRACION;
    saveState();
    updateHud();
    toast(`¡Bienvenido/a, ${state.jugador.alias}!`, "ok");
    showScreen("mapa");
    renderMapa();
  });

  $("#btn-dialogue-next")?.addEventListener("click", () => {
    state.dialogoIdx += 1;
    renderDialogo();
  });

  $("#btn-volver-mapa")?.addEventListener("click", () => {
    clearTimer();
    showScreen("mapa");
    renderMapa();
  });

  $("#btn-ver-resultado")?.addEventListener("click", () => {
    renderResultados();
    showScreen("resultado");
  });

  $("#btn-guardar-partida")?.addEventListener("click", guardarPartida);
  $("#btn-reiniciar")?.addEventListener("click", reiniciar);
}

function resumeIfNeeded() {
  if (!state.jugador) return;
  updateHud();
  if (state.completadas.length === DIMENSIONES.length) {
    renderResultados();
    showScreen("resultado");
  } else {
    showScreen("mapa");
    renderMapa();
  }
}

initAvatares();
initMunicipios();
loadSaved();
bindEvents();
resumeIfNeeded();

// Añade esta función en juego.js

async function cargarOportunidadesReales() {
  const contenedor = document.querySelector("#res-oportunidades-web");
  if (!contenedor) return;

  contenedor.innerHTML = '<p class="muted">Conectando con la web...</p>';

  try {
    // 1. Determinar la letra dominante (R, I, A, S, E, C)
    const puntajes = state.puntajes;
    const perfilDominante = Object.keys(puntajes).reduce((a, b) => puntajes[a] > puntajes[b] ? a : b);

    // 2. Consultar al backend
    const response = await fetch(`/api/oportunidades?perfil=${perfilDominante}`);
    if (!response.ok) throw new Error("Error en la red");
    const oportunidades = await response.json();

    // 3. Renderizar las tarjetas
    contenedor.innerHTML = "";
    oportunidades.forEach(op => {
      const card = document.createElement("a");
      card.href = op.enlace;
      card.target = "_blank"; // Abrir en pestaña nueva
      card.className = "oportunidad-card-web";
      card.innerHTML = `
        <span class="badge-tipo">${op.tipo}</span>
        <h4>${op.titulo}</h4>
        <p><strong>Oferente:</strong> ${op.oferente}</p>
        <span class="btn-link">Ver oportunidad ↗</span>
      `;
      contenedor.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    contenedor.innerHTML = '<p class="feedback err">No pudimos conectar con los portales externos en este momento. Intenta de nuevo más tarde.</p>';
  }
}

// BUSCA ESTE BLOQUE en tu juego.js actual y modifícalo para que llame a la nueva función
$("#btn-ver-resultado")?.addEventListener("click", () => {
  renderResultados();
  showScreen("resultado");
  // Nueva llamada para cargar ofertas web
  cargarOportunidadesReales();
});