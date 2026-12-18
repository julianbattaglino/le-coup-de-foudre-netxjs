# Website documentation / Documentación del sitio

## English

### Architecture

This is a Next.js App Router application. `app/layout.jsx` loads the global CSS, shared fonts, and the Sonner toast provider. Routes are file-based under `app/`; reusable UI is in `app/components/`; server-only integrations are in `app/lib/`; and editorial data is in `data/`.

| Area | Source | How it works |
| --- | --- | --- |
| Home | `app/page.jsx`, `app/home/page.jsx` | Two home implementations are present; `/` currently uses `app/page.jsx`, while `/home` uses `app/home/page.jsx`. |
| About | `app/about-us/page.jsx` | Founder content is currently defined in the component. |
| Contact | `app/contact-us/page.jsx` | Client form posts to `/api/contact`. |
| Newsletters | `app/newsletters/page.jsx` | Server page reads sent Mailchimp campaigns through `app/lib/mailchimp.js`. |
| Press | `app/press/page.jsx`, `data/press.json` | Static JSON data, rendered with client-side filters. |
| Destinations | `app/destinations/*`, `data/destinations.json` | Static index and detail routes generated from JSON. |
| Experiences | `app/experiences/*`, `data/experiences.json` | Static collection and detail routes generated from JSON. |

`app/globals.css` is annotated by route: shared foundation, 404, newsletters, home/about, shared UI, contact, home, destinations, experiences, and press. `app/components/newsletters/Newsletters.module.css` remains local to newsletter cards and grid.

### Newsletters

There are two newsletter features:

1. **Subscribe in the footer.** `NewsletterForm` posts `{ email, website }` to `POST /api/newsletter`. The hidden `website` field is a honeypot: a non-empty value returns success without contacting Mailchimp. The API validates and normalizes the email, then creates a Mailchimp audience member with `status: "pending"`, which enables Mailchimp double opt-in. Existing members are intentionally answered with success, preventing membership disclosure.
2. **Newsletter archive.** `/newsletters` calls `getNewsletters()` on the server. It retrieves all sent campaigns in pages of 100, keeps campaigns with an archive URL, removes duplicate normalized subjects, and requests campaign content in batches of five. The first qualifying large image in the campaign HTML is preferred; the social-card image is the fallback. The page revalidates every hour and displays an empty state if the integration fails or returns no public campaigns.

Required Mailchimp environment variables:

```bash
MAILCHIMP_API_KEY=
MAILCHIMP_SERVER_PREFIX=
MAILCHIMP_AUDIENCE_ID=
```

Keep these variables server-only. Never add them to client-side code or commit them to the repository.

### Contact email with Nodemailer

`ContactForm` posts name, email, country, journey style, guest count, message, and its honeypot value to `POST /api/contact`. The API silently accepts honeypot submissions. Otherwise `sendContactEmail()` validates required fields, trims and caps text lengths, escapes HTML content, and sends both plain-text and HTML email with Nodemailer.

The message uses the contact email as `replyTo`, so replying from the mailbox goes to the enquirer. It also embeds `public/images/logo-black.png` using a CID attachment.

Required SMTP variables:

```bash
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=                 # optional; defaults to SMTP_USER
CONTACT_EMAIL=             # optional; comma-separated recipients, defaults to contact@lecoupdefoudre-paris.com
```

Port 465 automatically uses secure SMTP; other ports use the transporter default. The contact route explicitly uses the Node.js runtime because Nodemailer requires it.

### Destinations

`data/destinations.json` is the source for country, title, SEO data, hero assets, and itinerary/proposal content. The index filters destinations locally by country, travel style, and search text; its travel-style mapping currently lives in `app/destinations/destination-list.jsx`, so a new destination should also be added to `stylesByDestination`.

Detail URLs use `/destinations/[country]/[slug]`. `generateStaticParams()` derives all paths from JSON. `generateMetadata()` reads each record’s `seo` object, including title, description, canonical URL, Open Graph image, and optional `noIndex`. Most current records render the proposal format (`proposal` object with `cover`, `atAGlance`, `overview`, and ordered `days`).

### Experiences

See [the dedicated experiences documentation](docs/experiences.md). Experience data is static JSON and each unique slug generates a static detail route.

### Press

`data/press.json` contains `articles`. Each article has an `id`, publication, title, type, country, year, external URL, image, alt text, and optional `imageFit`. The press listing reads this JSON; links open safely in a new tab. The home pages also use the data for a limited press preview.

### Content and asset rules

- Use JSON for destinations, experiences, and press; ensure valid JSON before building.
- Public image paths are rooted at `public`, for example `/images/experiences/example.jpg` maps to `public/images/experiences/example.jpg`.
- Keep a unique, URL-safe `slug` for every dynamic record.
- Run `npm run build` after structural or content changes to validate generated routes.

### Local run

```bash
npm install
npm run dev
```

For production validation:

```bash
npm run build
npm start
```

## Español

### Arquitectura

Es una aplicación Next.js con App Router. `app/layout.jsx` carga el CSS global, las fuentes compartidas y el proveedor de notificaciones Sonner. Las rutas viven en `app/`, los componentes reutilizables en `app/components/`, las integraciones solo de servidor en `app/lib/` y los datos editoriales en `data/`.

La tabla de la sección en inglés resume las fuentes principales. Hay dos homes: `/` usa hoy `app/page.jsx` y `/home` usa `app/home/page.jsx`. Esto es importante al editar contenido o estilos del inicio.

`app/globals.css` está señalado por ruta: base compartida, 404, newsletters, home/about, UI compartida, contact, home, destinations, experiences y press. `app/components/newsletters/Newsletters.module.css` sigue siendo local a las tarjetas y grilla de newsletters.

### Newsletters

Hay dos funciones:

1. **Suscripción del footer.** `NewsletterForm` envía `{ email, website }` a `POST /api/newsletter`. `website` es un honeypot oculto: si tiene contenido, se responde éxito sin llamar a Mailchimp. La API valida y normaliza el email y crea un miembro de la audiencia con `status: "pending"`, activando el doble opt-in de Mailchimp. Para no revelar si alguien ya está suscripto, un miembro existente también recibe éxito.
2. **Archivo de newsletters.** `/newsletters` llama a `getNewsletters()` en el servidor. Obtiene todas las campañas enviadas de Mailchimp, conserva las que tienen URL pública, elimina asuntos duplicados y procesa imágenes en grupos de cinco. Prioriza la primera imagen grande válida del HTML de la campaña y usa la social card como respaldo. La página se revalida cada hora y muestra estado vacío si falla la integración o no hay campañas públicas.

Variables requeridas de Mailchimp:

```bash
MAILCHIMP_API_KEY=
MAILCHIMP_SERVER_PREFIX=
MAILCHIMP_AUDIENCE_ID=
```

Estas variables deben mantenerse exclusivamente en el servidor: no incluirlas en código cliente ni subirlas al repositorio.

### Emails de contacto con Nodemailer

`ContactForm` envía nombre, email, país, tipo de viaje, cantidad de huéspedes, mensaje y honeypot a `POST /api/contact`. La API acepta silenciosamente los honeypots. Si no, `sendContactEmail()` valida los datos requeridos, limita longitudes, escapa HTML y envía un email en texto plano y HTML con Nodemailer.

El email usa el correo del visitante como `replyTo`, para que al responder desde el buzón se responda directamente a la persona. Incluye `public/images/logo-black.png` embebido por CID.

Variables SMTP requeridas:

```bash
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=                 # opcional; por defecto SMTP_USER
CONTACT_EMAIL=             # opcional; destinatarios separados por comas, por defecto contact@lecoupdefoudre-paris.com
```

Con el puerto 465 se utiliza SMTP seguro automáticamente. La ruta de contacto usa runtime Node.js porque Nodemailer lo necesita.

### Destinations

`data/destinations.json` es la fuente de país, título, SEO, imágenes de hero e itinerarios/propuestas. El índice filtra localmente por país, estilo de viaje y texto buscado. El mapeo de estilos actual está en `app/destinations/destination-list.jsx`; toda destination nueva también debe agregarse a `stylesByDestination`.

Las URLs de detalle usan `/destinations/[country]/[slug]`. `generateStaticParams()` deriva las rutas desde JSON. `generateMetadata()` usa el objeto `seo` para título, descripción, canonical, imagen Open Graph y `noIndex` opcional. La mayoría de los registros actuales muestra el formato de propuesta (`proposal` con `cover`, `atAGlance`, `overview` y `days` ordenados).

### Experiences

Ver [la documentación específica de experiencias](docs/experiences.md). Sus datos son JSON estático y cada slug único genera una ruta de detalle estática.

### Press

`data/press.json` contiene `articles`. Cada artículo tiene `id`, publicación, título, tipo, país, año, URL externa, imagen, texto alternativo y `imageFit` opcional. El listado de prensa utiliza ese JSON y sus enlaces abren de forma segura en una nueva pestaña. Las páginas home también lo usan para la vista previa de prensa.

### Reglas de contenido y assets

- Usar JSON para destinations, experiences y press; conservar JSON válido antes del build.
- Las rutas públicas de imágenes parten de `public`: `/images/experiences/example.jpg` corresponde a `public/images/experiences/example.jpg`.
- Mantener `slug` únicos y seguros para URL en todos los registros dinámicos.
- Ejecutar `npm run build` después de cambios estructurales o de contenido para validar rutas generadas.

### Ejecución local

```bash
npm install
npm run dev
```

Para validar producción:

```bash
npm run build
npm start
```
