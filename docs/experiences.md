# Experiences: content model and dynamic routes / Experiencias: modelo de contenido y rutas dinámicas

## English

### Source of truth

All experience content lives in [`data/experiences.json`](../data/experiences.json). The pages do not use a database or CMS: editing this file is the way to add, change, reorder, or remove an experience.

The file has two top-level keys:

- `intro`: copy for the collection page. Its `title`, `text`, and `regions` are displayed at `/experiences`.
- `experiences`: the ordered array of experience records.

### Record schema

Every experience record needs these fields:

```json
{
  "number": "19",
  "slug": "a-url-safe-unique-name",
  "region": "Paris",
  "title": "A reader-facing title",
  "location": "Paris · 1st arrondissement",
  "format": "Private visit",
  "host": "A specialist host",
  "image": "/images/experiences/19-example.jpg",
  "description": "The complete editorial description.",
  "included": ["First included element", "Second included element"]
}
```

`slug` must be unique and URL-safe (lowercase words joined with hyphens). It creates the public URL: `/experiences/<slug>`. `number` is display copy, so it should be manually kept in the desired sequence. `region` must exactly match one of the `intro.regions[].title` values; otherwise the experience will not be available through the corresponding collection-page filter.

Images are served from `public`, so the JSON value must begin with `/images/...`. Add the image file before referencing it. `included` is rendered as a list on the detail page; supply at least one useful item.

### Rendering and routing

- `/experiences` is rendered by `app/experiences/page.jsx` and `app/experiences/experiences-list.jsx`.
- The collection page is client interactive. Its region buttons use `intro.regions` and filter the in-memory `experiences` array; no request is made when the user switches region.
- `/experiences/[slug]` is rendered by `app/experiences/[slug]/page.jsx`.
- `generateStaticParams()` creates one static route per JSON record during the build.
- `generateMetadata()` derives the detail-page title and description from the same record.
- An unknown slug calls `notFound()` and uses the application 404 page.

The collection card and detail hero share a React View Transition named from the slug. For that reason, do not duplicate slugs.

### Safe content workflow

1. Add the image under `public/images/experiences/`.
2. Add the record to `data/experiences.json`, keeping valid JSON (commas and quotes matter).
3. Use an exact supported `region`, or add that region to `intro.regions` first.
4. Run `npm run build`; it validates the static routes and catches malformed imports or JSON.
5. Check both `/experiences` and the new `/experiences/<slug>` route locally.

### Current dynamic details

The collection page calculates the visible count from the active filter and animates cards with AOS. The detail page reads `location`, `format`, and `host` into its definition list, and maps every `included` entry to a bullet. The last call to action goes to `/contact-us`; it does not pre-fill the form with the selected experience.

## Español

### Fuente de verdad

Todo el contenido de experiencias vive en [`data/experiences.json`](../data/experiences.json). Las páginas no usan base de datos ni CMS: editar este archivo es la forma de agregar, modificar, reordenar o eliminar una experiencia.

El archivo tiene dos claves principales:

- `intro`: textos de la página de colección. Sus campos `title`, `text` y `regions` se muestran en `/experiences`.
- `experiences`: arreglo ordenado de registros de experiencias.

### Esquema de cada registro

Cada experiencia necesita los campos del ejemplo de la sección en inglés. En particular, `slug` debe ser único y apto para URL (minúsculas y palabras unidas por guiones): genera `/experiences/<slug>`. `number` es texto visible, por lo que debe mantenerse manualmente en el orden deseado. `region` debe coincidir exactamente con algún `intro.regions[].title`; si no coincide, la experiencia no podrá filtrarse desde el botón regional correspondiente.

Las imágenes se sirven desde `public`, por eso el valor debe comenzar con `/images/...`. Agregar primero el archivo de imagen. `included` se muestra como lista en el detalle; incluir al menos un ítem útil.

### Renderizado y rutas

- `/experiences` se compone en `app/experiences/page.jsx` y `app/experiences/experiences-list.jsx`.
- La página de colección es interactiva en el cliente: sus botones filtran en memoria, sin una nueva solicitud al servidor.
- `/experiences/[slug]` se compone en `app/experiences/[slug]/page.jsx`.
- `generateStaticParams()` genera una ruta estática por cada registro durante el build.
- `generateMetadata()` toma título y descripción del mismo registro.
- Un slug inexistente llama a `notFound()` y muestra la página 404.

La tarjeta y el hero del detalle comparten una transición visual basada en el slug; no duplicar slugs.

### Flujo seguro para editar contenido

1. Agregar la imagen en `public/images/experiences/`.
2. Agregar el registro en `data/experiences.json`, conservando JSON válido.
3. Usar una `region` existente o agregarla antes a `intro.regions`.
4. Ejecutar `npm run build`.
5. Revisar `/experiences` y la nueva ruta de detalle localmente.

### Detalles dinámicos actuales

La colección calcula el contador con el filtro activo y anima las tarjetas con AOS. El detalle muestra `location`, `format` y `host`, y transforma cada ítem de `included` en un punto de lista. El CTA final lleva a `/contact-us`; por ahora no completa el formulario con la experiencia elegida.
