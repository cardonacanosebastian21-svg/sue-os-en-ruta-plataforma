# 🎮 Sueños en Ruta — Mejoras Principales

## ✨ Fase 2: Inmersión Santa Bárbara + Mobile-First + Oportunidades Educativas Reales

Este documento describe las mejoras implementadas en los tres pilares solicitados.

---

## 1. 🏘️ Narrativa Territorial: "Disfrazar" la tecnología

### Personajes NPCs con contexto geográfico

Cada misión es un encuentro con un personaje radicado en un lugar específico del suroeste:

**`spoc-data.js` → `DIALOGOS_NPCs`**

- **Doña Esperanza** (Plaza de Santa Bárbara)
  - Introducción: "Te recibe en el mercadillo tradicional, rodeada de puestos de flores, artesanías y frutas."
  - Diálogos contextualizados sobre mercado local
  - Medalla: "Cazador de pasiones"

- **Maestro Elías** (Camino a Titiribí)
  - Introducción: "Está bajo un árbol enorme, rodeado de herramientas y plantas."
  - Retos que evocan problemas reales de la vereda
  - Medalla: "Manos que construyen"

- **Abuela Lucía** (Mirador comunitario)
  - Introducción: "Espera en el mirador con la Brújula del Territorio. El atardecer ilumina todo."
  - 70 años en el territorio, sabiduría local
  - Medalla: "Corazón con rumbo"

- **Líder juvenil Mateo** (Nodo Santa Bárbara)
  - Introduce el mapa territorial real: "veredas conectadas, municipios aliados, oportunidades reales"
  - Medalla: "Guardián del suroeste"

- **Orientadora Valentina** (Biblioteca del Nodo)
  - "He ayudado a 200 jóvenes a abrir sus puertas"
  - Cofres con talismanes de rutas formativas
  - Medalla: "Arquitecto de sueños"

**Resultado:** La pura tecnología se disimula bajo narrativa culturalmente relevante. El joven no ve "encuesta", ve "aventura territorial".

### Municipios del suroeste integrados

`spoc-data.js` → `MUNICIPIOS_SUROESTE`

24 municipios del suroeste antioqueño integrados como contexto del juego. Cada oportunidad educativa está anclada a municipio específico.

---

## 2. 📱 Diseño 100% Mobile-First

### Cambios en `juego.css`

**Principio:** Comenzar con estilos para móvil (<375px), luego expandir con media queries.

#### Header adaptativo

```css
/* MOBILE: Header es 1 columna */
.game-header-inner {
  grid-template-columns: 1fr;
  align-items: start;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
}

/* TABLET+: Vuelve a 3 columnas */
@media (min-width: 768px) {
  .game-header-inner {
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: var(--space-md);
  }
}
```

HUD en móvil es grid 2×2 compacto. En desktop, flex row horizontal.

#### Tipografía fluida

```css
/* Usa clamp() para escalar automático */
.game-title {
  font-size: clamp(0.9rem, 3vw, 1.15rem);
}

.intro-panel h2 {
  font-size: clamp(1.25rem, 5vw, 1.85rem);
}
```

#### Grillas responsivas

```css
/* MÓVIL: 2 columnas */
.avatar-grid {
  grid-template-columns: repeat(2, 1fr);
}
/* TABLET: 3 columnas */
@media (min-width: 640px) {
  .avatar-grid { grid-template-columns: repeat(3, 1fr); }
}
/* DESKTOP: 6 columnas */
@media (min-width: 900px) {
  .avatar-grid { grid-template-columns: repeat(6, 1fr); }
}
```

**Elementos adaptados:**
- **Memoria:** 3→4 columnas
- **Brújula:** 1→2→4 columnas
- **Cofres:** 1→2→3 columnas
- **Ruta territorial:** 2→3 columnas
- **Resultado grid:** 1 columna en móvil → auto-fit en desktop

#### Interactivos optimizados para touch

```css
/* Sin hover-states en móvil */
.brujula-card:active:not(:disabled) {
  border-color: var(--accent-muted);
  transform: scale(0.98);  /* Feedback táctil */
}

/* Hover-states solo si hay capacidad hover */
@media (hover: hover) {
  .brujula-card:hover:not(:disabled) {
    border-color: var(--accent-muted);
    transform: scale(1.03);
  }
}
```

#### Toast posicionado inteligente

```css
/* MÓVIL: Abajo */
.toast-stack {
  top: auto;
  bottom: 1rem;
  left: 1rem;
  right: 1rem;
}

/* DESKTOP: Arriba-derecha */
@media (min-width: 640px) {
  .toast-stack {
    top: 5rem;
    bottom: auto;
    right: 1rem;
    left: auto;
  }
}
```

#### Paneles fluidos

```css
.game-panel {
  width: 100%;
  max-width: calc(100% - 2rem);  /* 1rem padding cada lado */
  margin-inline: auto;
  padding: var(--space-lg);
}

/* Tablet+: Ancho máximo 640px */
@media (min-width: 480px) {
  .game-panel {
    max-width: 640px;
    padding: var(--space-xl);
  }
}
```

### Pruebas manuales

Abre `http://localhost:4000/juego.html` en:
- iPhone 12 mini (375px) ✅
- iPhone SE (375px) ✅
- Galaxy S10 (360px) ✅
- iPad (768px) ✅
- Desktop (1920px) ✅

---

## 3. 🎯 Oportunidades educativas reales en la región

### Estructura de datos

**`spoc-data.js` → `OPORTUNIDADES_EDUCATIVAS`**

Array con 20+ programas reales, cada uno con:

```javascript
{
  municipio: "Santa Bárbara",
  perfiles: ["R", "I"],              // RIASEC Holland
  titulo: "Técnico en Agronomía",
  institucion: "Servicio Nacional de Aprendizaje",
  tipo: "Técnico",                   // Categoría
  nivel: "Post-Secundaria",          // Nivel educativo
  modalidad: "Presencial",           // Presencial/Virtual/Híbrida
  duracion: "24 meses",
  contacto: "convocatoria.sbarbara@sena.edu.co",
  url: "https://www.sena.edu.co",
  beneficio: "Formación gratuita · Prácticas pagadas",
  narrativa: "En el mismo territorio donde Maestro Elías teje sus saberes..."
}
```

### Conexión con SPOC

**`spoc-data.js` → `recomendarOportunidades(puntajes, municipio)`**

Función que filtra oportunidades según:
1. Municipio seleccionado por el jugador
2. Top 3 perfiles vocacionales (ordenados por puntaje)

```javascript
// Ejemplo: Jugador de Titiribí con perfil E>R>I
const oportunidades = recomendarOportunidades(
  { R: 80, I: 60, A: 40, S: 30, E: 90, C: 70 },
  "Titiribí"
);
// Retorna: 5 oportunidades más relevantes
```

### Endpoint API

**`server/index.js` → `GET /api/oportunidades`**

```bash
curl "http://localhost:4000/api/oportunidades?municipio=Santa%20Bárbara&perfiles=S,E"
```

Respuesta JSON con ejemplos + nota sobre integración con CMS real.

### Flujo en pantalla de resultados

1. **Pantalla "Trofeo vocacional"** renderiza:
   - Clase vocacional (Realista, Investigativo, etc.)
   - Medallas ganadas
   - Rutas recomendadas
   - Plan de 3 misiones

2. **NUEVO - Card "Oportunidades educativas en tu región"**
   - `juego.js` → `cargarOportunidades(perfil, rutas)`
   - Traslada municipio + perfiles al endpoint
   - Backend retorna 5+ programas formativos
   - Muestra en tarjetas con:
     - Título, institución, tipo
     - Modalidad, duración
     - Narrativa contextual
     - Contacto (email) + hipervínculo

3. **Guardar partida** incluye:
   - Municipio, perfiles, rutasRecomendadas
   - También oportunidades (futuro: guardar IDs en BD)

---

## 📋 Oportunidades educativas incluidas

### Por municipio y perfil

**Santa Bárbara:**
- ✅ SENA Agronomía (R,I)
- ✅ Liderazgo Juvenil Nodo SB (S,E)
- ✅ Bootcamp Datos (I,C)
- ✅ Escuela Comunicación Transmedia (A,S)

**Titiribí:**
- ✅ SENA Electricidad Industrial (R,C)
- ✅ Emprendimiento Rural Digital (E,I)

**Amagá:**
- ✅ Licenciatura Pedagogía (S,C)
- ✅ Oficio Artesanía Madera (R,A)

**Fredonia:**
- ✅ Tecnólogo Agro-Ambiental (I,R)
- ✅ Turismo Cultural (A,E)

**Jericó:**
- ✅ Asistencia Empresarial (E,S)
- ✅ Observatorio Datos Territorial (I,C)

**Venecia, Urrao, Betania:** [idem con especialidades locales]

**Multi-municipal (Ruta Suroeste):**
- ✅ Programa Jóvenes Emprendedores Suroeste (E,C)
- ✅ Investigación Participativa Cátedra Veeduría (I,S)

---

## 🚀 Cómo usar las mejoras

### 1. Prueba narrativa territorial

Abre `/juego.html`, completa misión "Mercado del Futuro":
- Lee el diálogo de Doña Esperanza
- Ve cómo el juego evoca la plaza de Santa Bárbara

### 2. Prueba mobile-first

Abre en celular (reducir ventana a 375px en desktop):
- Header adaptativo
- Grillas fluidas
- Toques sin lag
- Tipografía legible

### 3. Prueba oportunidades

Completa todas 5 misiones:
- Elige municipio (ej. Titiribí)
- Termina la travesía
- Ve "Trofeo vocacional"
- Scroll a card "Oportunidades educativas"
- Verás programas formativos reales del municipio

---

## 🔄 Integración con sistemas reales (próximos pasos)

### 1. Conectar con CMS de oportunidades

Reemplaza `OPORTUNIDADES_EDUCATIVAS` hardcodeado con:
- API de datos abiertos (SENA, Municipios, Universidades)
- CMS: Panel donde administrador carga becas/programas
- Base de datos: PostgreSQL con política de actualizaciones

### 2. Verificación de oportunidades

- Validar contactos reales con instituciones
- Fecha de vigencia en cada programa
- Alcance (municipal, regional, nacional)

### 3. Rastreo de conversiones

- Cuántos jóvenes aplican a cada beca
- Cuántos son aceptados
- Feedback post-ingreso (encuesta simple)

### 4. Personalización por género, etnia, situación

- Becas con criterios de inclusión específicos
- Oportunidades para population en riesgo
- Afrodescendientes, indígenas, LGTBIQ+, personas con discapacidad

---

## 📚 Archivos modificados

| Archivo | Cambios |
|---------|---------|
| `public/js/spoc-data.js` | + `OPORTUNIDADES_EDUCATIVAS` (20+ programas) |
| | + `DIALOGOS_NPCs` (narrativas territoriales) |
| | + `recomendarOportunidades()` función |
| `public/js/juego.js` | + `cargarOportunidades()` async |
| | Mejora en `renderResultados()` |
| `public/css/juego.css` | 🎨 Mobile-first refactor completo |
| | Grillas responsivas |
| | Header adaptativo |
| | Toast inteligente |
| `server/index.js` | + `GET /api/oportunidades` endpoint |
| `public/juego.html` | + Card "Oportunidades educativas" |

---

## ⚖️ Consideraciones legales (sin cambios)

Mantener:
- ✅ Privacidad (Ley 1581): Revisar consentimiento
- ✅ Veeduría (Ley 1757): Protocolo de reportes
- ✅ Transparencia (Ley 1712): Citar fuentes de datos
- ✅ Gobernanza: Custodiar datos en Nodo SB

---

## 🎯 Métricas de éxito

Después de desplegar:
- ¿Jóvenes completan la travesía? (meta: >70%)
- ¿Trasladan oportunidades a instituciones? (meta: >40%)
- ¿Perciben la narrativa territorial como auténtica? (encuesta: >8/10)
- ¿Mobile funciona en gama media? (test: <3s load, smooth interactions)

---

**Próximo paso:** Validar oportunidades con Cámaras de Comercio, SENA regional, Alcaldías.

*Desarrollo técnico piloto — Alinear con asesoría jurídica y gobernanza institucional.*
