# Vinces, Ecuador — Sitio Web Turístico («París Chiquito»)

Sitio web estático informativo y turístico dedicado al cantón **Vinces** (provincia de Los Ríos, Ecuador), maquetado con **HTML5 semántico**, **CSS3 moderno responsivo** y **JavaScript nativo** ligero.

## Estructura del proyecto

- `index.html` — **Inicio**: Presentación general, bienvenida turística, Humedal Abras de Mantequilla, legado histórico de «París Chiquito», avance gastronómico y Regata Guayaquil–Vinces.
- `lugares.html` — **Lugares de interés**: Catálogo descriptivo con filtros por categoría (`Todos`, `Naturaleza`, `Patrimonio`, `Río y deporte`) e itinerario sugerido de fin de semana.
- `gastronomia.html` — **Gastronomía**: Platos típicos de Vinces y la cuenca de Los Ríos (cazuela, ceviche de camarón, seco de gallina criolla, sancocho de bocachico, humitas, patacones, muchín de plátano vinceño y cacao fino de aroma).
- `contacto.html` — **Contacto / Reservas**: Datos referenciales de ubicación y formulario accesible con validación en el navegador y enlace `mailto:` de respaldo.
- `assets/css/styles.css` — Hoja de estilos principal (paleta editorial inspirada en río, cacao y piedra caliza, tipografías `Cormorant Garamond` y `Plus Jakarta Sans`, diseño adaptativo para móviles y escritorio).
- `assets/js/main.js` — Menú móvil accesible, transición del encabezado sobre el hero, filtrado en `lugares.html`, validación del formulario y revelado progresivo al hacer scroll.
- `assets/img/` — 14 fotografías optimizadas descargadas localmente para carga rápida y uso sin enlaces externos rotos.
- `firebase.json` — Configuración lista para Firebase Hosting con URLs limpias y cabeceras de caché.

## Despliegue en Firebase Hosting

1. Inicia sesión en Firebase (en tu terminal local):
   ```bash
   npx -y firebase-tools@latest login
   ```
   O define la variable de entorno `FIREBASE_TOKEN` en entornos sin navegador.

2. Selecciona o crea tu proyecto de Firebase:
   ```bash
   npx -y firebase-tools@latest use --add
   ```

3. Despliega el sitio:
   ```bash
   npx -y firebase-tools@latest deploy --only hosting
   ```

## Atribución de imágenes

Las fotografías provienen de **Wikimedia Commons** bajo licencias Creative Commons (CC0 / CC BY-SA) o Dominio Público:

- `abras-mantequilla.jpg` — *Abras* (Humedal Abras de Mantequilla, CC BY-SA 4.0)
- `rio-babahoyo.jpg` — *Río Babahoyo* (Cuenca fluvial de Los Ríos, Wikimedia Commons)
- `vinces-iglesia.jpg` — *Vinces-Church-vertical* (Dominio público)
- `vinces-regatas.jpg` — *Regatas vinces* (Wikimedia Commons)
- `vinces-1909.jpg` — *Casa Municipal, Vinces 1909* (Dominio público)
- `vinces-1890.jpg` — *Vista panorámica del casco central de Vinces, 1890* (Dominio público)
- `vinces-estadio.jpg` — *Estadio 14 de Junio 1* (Wikimedia Commons)
- `cacao-ecuador.jpg` — *Cocoa Pod's in Ecuador South America* (CC BY-SA 4.0)
- `cazuela-ecuatoriana.jpg` — *Cazuela ecuatoriana* (CC0)
- `ceviche-camaron.jpg` — *Ceviche de camarón ecuatoriano* (Wikimedia Commons)
- `sancocho-ecuatoriano.jpg` — *Sancocho ecuatoriano* (Wikimedia Commons)
- `humitas-choclo.jpg` — *Humitas y Pastel de Choclo* (Wikimedia Commons)
- `patacones.jpg` — *Patacones fritos* (Wikimedia Commons)
- `seco-pollo.jpg` — *Seco de Pollo* (Wikimedia Commons)

> **Nota sobre el formulario:** El formulario de contacto incluye validación completa del lado del cliente y confirmación accesible. Para recibir envíos reales en producción, conecta el evento `submit` a un servicio como Formspree, EmailJS o Cloud Functions for Firebase.
