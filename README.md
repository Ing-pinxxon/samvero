# ALPHA — Tienda / Catálogo

Catálogo tipo marketplace para **ALPHA** (Colombia). Los clientes navegan
productos por categoría, ven precios en COP, agregan al carrito y **finalizan el
pedido por WhatsApp**. Incluye un **panel de administración** con login para
gestionar productos y categorías.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (tema de marca ALPHA: madera, luz cálida y miel; fuentes Fraunces + Poppins — ver [Identidad de marca](#identidad-de-marca-alpha))
- **Prisma ORM + PostgreSQL** (Vercel Postgres / Neon)
- **Zustand** (carrito con persistencia en el navegador)
- **jose** (sesión de admin en cookie httpOnly) + `bcryptjs`

## Requisitos

- Node.js 18+ (probado con Node 24)
- Una base de datos **PostgreSQL** (se crea gratis en 2 clics desde Vercel, ver [DEPLOY.md](DEPLOY.md))

## Puesta en marcha

1. Instala dependencias:

   ```bash
   npm install
   ```

2. Consigue una base de datos Postgres. La forma más simple: créala desde
   **Vercel → Storage → Postgres** (ver [DEPLOY.md](DEPLOY.md) paso 3) y usa la
   misma cadena de conexión tanto en local como en producción — Neon es
   accesible por internet, así que no necesitas instalar nada en tu equipo.

3. Copia `.env.example` a `.env` y ajusta los valores:

   - `DATABASE_URL` → la cadena de conexión de tu base Postgres.
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` → número de la tienda (formato internacional, ej. `573214496014`).
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` → credenciales del panel.
   - `AUTH_SECRET` → cadena larga y aleatoria.

4. Crea las tablas y carga datos de ejemplo:

   ```bash
   npx prisma db push      # crea el esquema
   npm run db:seed         # 5 categorías + productos demo
   ```

5. Inicia el servidor:

   ```bash
   npm run dev
   ```

   - Tienda: http://localhost:3000
   - Panel admin: http://localhost:3000/admin (login con `ADMIN_EMAIL` / `ADMIN_PASSWORD`)

## Scripts útiles

| Script            | Descripción                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Servidor de desarrollo                   |
| `npm run build`   | Build de producción (`prisma generate`)  |
| `npm run db:seed` | Carga categorías y productos de ejemplo  |
| `npm run db:studio` | Explora la BD con Prisma Studio        |

## Contraseña de admin en producción

Para no guardar la contraseña en texto plano, genera un hash y ponlo en
`ADMIN_PASSWORD_HASH` (tiene prioridad sobre `ADMIN_PASSWORD`):

```bash
node scripts/hash-password.mjs "tuClaveSegura"
```

## SEO y posicionamiento

Ya viene optimizado para buscadores:

- **Metadata** por página: títulos, descripciones, `canonical`, OpenGraph y Twitter Cards.
- **`/robots.txt`** dinámico (bloquea `/admin` y `/api`).
- **`/sitemap.xml`** dinámico: incluye home, tienda, ofertas, contacto + todas las
  categorías y productos activos (se regenera cada hora).
- **Datos estructurados JSON-LD**: `Store` y `WebSite` (con caja de búsqueda) en
  todo el sitio, y `Product` (precio, disponibilidad, marca) + `BreadcrumbList`
  en las fichas de producto → habilita resultados enriquecidos en Google.
- **`manifest.webmanifest`** + favicon (`icon.png`) y `theme-color` de marca.
- Panel `/admin` marcado como `noindex`.

> **Importante para producción:** define `NEXT_PUBLIC_SITE_URL` en Vercel con la
> **URL real** del sitio. Si ya tienes dominio propio usa `https://tudominio.com`;
> si todavía no, usa la URL que te da Vercel (ej. `https://tu-proyecto.vercel.app`).
> De ahí salen los `canonical`, el sitemap y las URLs de OpenGraph. Si no la
> defines, el código usa automáticamente la URL de producción de Vercel
> (`VERCEL_PROJECT_PRODUCTION_URL`); en local usa `http://localhost:3000`.
>
> ⚠️ No dejes apuntando el SEO a un dominio que aún no exista: si el dominio no
> resuelve, Google no puede indexar el sitio.
>
> Tras desplegar, registra el sitio en [Google Search Console](https://search.google.com/search-console)
> y envía `<tu-url>/sitemap.xml`.

## Imágenes

- Los productos de ejemplo usan imágenes de Unsplash.
- En desarrollo local, las imágenes subidas desde el panel se guardan en `public/uploads/`.
- En producción (Vercel), se suben automáticamente a **Vercel Blob** en vez de
  disco (el sistema de archivos de Vercel es efímero) — ver [DEPLOY.md](DEPLOY.md).

## Identidad de marca ALPHA

Estilo **"hogar cálido"**, inspirado en una sala con pared de listones de
madera y luz LED cálida: amigable, acogedor y fácil de recordar. El logo azul
original (`public/brand/alpha-original.jpg`) cuelga en esa pared como una placa
retroiluminada.

| Elemento | Dónde vive | Uso |
| --- | --- | --- |
| **Logo (placa)** | `public/brand/alpha-placa.jpg` → `components/brand/AlphaLogo.tsx` | El logo azul original recortado como placa, con esquinas suaves y halo cálido. |
| **Íconos** | `app/icon.png`, `app/apple-icon.png`, `public/brand/icon-*.png` | Solo el triángulo, sobre azul. |
| **Imagen al compartir** | `app/opengraph-image.jpg` | WhatsApp, Facebook, Google. |
| **Madera** | `ink` (nogal `#2B1D14`, `950` `#1E140D`) + `.surface-wood` (`--deep` para barras) | Encabezado, portada, franjas, pie, carteles de ofertas. Textos oscuros. |
| **Paredes** | `paper` (`#FBF8F3`), `cream` (`#F4ECE1`) | Fondo del catálogo y de las fichas: las fotos lucen. |
| **Miel** | `brand` (`#9A5A1A` sobre claro, `100–300` sobre madera) + `.btn-primary`, `.badge-honey`, `.text-honey` | Botones de compra, insignias de descuento, palabras destacadas. |
| **Luz cálida** | `glow` (`#FFB866`) + `.led-cove`, `.led-sconce`, `.led-strip`, `WoodBackdrop` | Luz del techo, aplique de pared, tira bajo el menú. Solo detalles. |
| **Estante flotante** | `.wood-shelf` | Sello de la marca: bajo la foto de portada y bajo la placa del logo. |
| **Cerámica / oliva** | `.chip-ceramic`, `olive` (`#5B6B2F`) | Íconos de beneficios; texto "Ahorras". |
| **Azul ALPHA** | `alpha` (`#0A2C59`) | Solo en la placa del logo y la etiqueta "Nuevo". |
| **Franjas** | `.alpha-bars` (`--ink` sobre claro) | Separadores y etiquetas de sección. |

Reglas: la acción siempre es miel; la madera es la superficie; la luz es un
detalle, nunca un fondo. Títulos grandes en serif cálida (**Fraunces**, con la
palabra clave en cursiva miel); textos, precios y botones en **Poppins**;
etiquetas en mayúsculas espaciadas (`.eyebrow`).

**Temporadas** (`lib/season.ts` + `app/seasons.css` + `components/promo/SeasonHero.tsx`):
mismas fechas y ofertas de siempre, como una sala decorada: alumbrado cálido
con algunos bombillos rojos y verdes y una estrella en Navidad; bombillos
naranja y morados con luna llena en Halloween; nogal casi negro con letras de
miel en Black Friday.

## Despliegue

Guía completa paso a paso para publicar la tienda en Vercel (base de datos,
imágenes, variables de entorno, dominio): ver [DEPLOY.md](DEPLOY.md).
