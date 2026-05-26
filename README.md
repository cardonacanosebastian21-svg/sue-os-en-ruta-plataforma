# Sueños en Ruta — Plataforma de prueba

**Identidad:** Sueños en Ruta: El Algoritmo del Territorio · *Trazando tu futuro, blindando tu territorio.*  
**Nodo de creación:** Santa Bárbara, Antioquia (suroeste antioqueño).

Este repositorio incluye un **servidor Node.js** que:

- Sirve el **frontend** estático (`public/`): HTML, CSS y JavaScript.
- Expone una **API REST** mínima con **GET** y **POST** (datos en memoria para demostración).

## Requisitos

- [Node.js](https://nodejs.org/) **18 o superior**.

## Configuración y ejecución

En la carpeta del proyecto:

```bash
npm install
```

(No hay dependencias externas en `package.json`; `npm install` crea `node_modules` vacío o mínimo según tu entorno. El servidor usa solo módulos nativos de Node.)

```bash
npm start
```

Abre en el navegador: **http://localhost:4000**

- Puerto alternativo: `set PORT=3000` (Windows CMD) o `$env:PORT=3000` (PowerShell) antes de `npm start`.

## Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api` o `/api/` | Índice: lista de rutas disponibles y enlace a la interfaz (`/`). |
| GET | `/api/health` | Estado del servicio y metadatos del proyecto. |
| GET | `/api/misiones` | Pilares, misiones de ejemplo y lista breve de marco legal. |
| GET | `/api/perfiles` | Lista de perfiles registrados (demo). |
| POST | `/api/perfiles` | Crea un perfil. JSON: `alias`, `municipio`, `vereda` (opcional), `nivel`, `xp` (opcionales). |
| GET | `/api/reportes` | Lista de reportes (demo). |
| POST | `/api/juego/partidas` | Guarda una partida SPOC (resultado del juego). |
| GET | `/api/juego/spoc` | Metadatos del juego de orientación sociovocacional. |

**Juego:** abre **http://localhost:4000/juego.html**

Ejemplo con `curl` (PowerShell puede requerir comillas distintas):

```bash
curl -s http://localhost:4000/api/health
curl -s -X POST http://localhost:4000/api/perfiles -H "Content-Type: application/json" -d "{\"alias\":\"Explorador\",\"municipio\":\"Santa Bárbara\"}"
```

## Sugerencias estratégicas y técnicas

1. **Datos y privacidad (Ley 1581 de 2012)**  
   Definir política de tratamiento, finalidad (vocación vs. veeduría), conservación y bases jurídicas antes de recolectar datos personales o geolocalización. En producción: cifrado, roles, auditoría y acuerdos con el DPO o asesor externo.

2. **Veeduría y participación**  
   Los flujos de “reporte en red” deben alinearse con protocolos internos (verificación, cadena de custodia de evidencias, radicación ante CTP/entidades). La app puede ser **pedagógica** y **operativa**, pero la responsabilidad institucional sigue siendo la de la organización y sus estatutos.

3. **Transparencia (Ley 1712 de 2014)**  
   En módulos tipo “Ojo al presupuesto”, enlazar o consumir **datos abiertos oficiales** cuando existan, citar fuente y fecha de corte, y evitar interpretaciones no sustentadas.

4. **Stack siguiente paso**  
   - Base de datos (PostgreSQL o similar) + migraciones.  
   - Autenticación (cuentas juveniles con consentimiento parental si aplica).  
   - Almacenamiento de archivos (fotos) en bucket con URLs firmadas y políticas de retención.  
   - HTTPS obligatorio en producción; variables de entorno para secretos.

5. **Franquicia social y gobernanza**  
   Documentar quién custodia datos en el Nodo Santa Bárbara, cómo se anonimizan agregados para informes públicos y cómo se relaciona el juego con radicaciones formales (transparencia y trazabilidad).

6. **Accesibilidad y territorio**  
   Mantener interfaces livianas para conectividad variable en veredas; probar en móviles de gama media y en modo ahorro de datos.

---

*Demo técnica — no constituye asesoría legal. Alinear siempre con asesoría jurídica y estatutos de la organización.*
