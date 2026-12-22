# Lic. Martina Cona — Landing Page

Sitio estático ultraliviano (HTML5, CSS, Vanilla JS) para **Lic. Martina Cona**, Psicóloga Psicoanalista en Ciudad de Mendoza (Mat. 6122).

## Estructura
- `index.html` — Semántica HTML5, SEO técnico local, Open Graph, Twitter Card y JSON-LD (`@graph`).
- `css/styles.css` — Design system monocromo cálido, tipografía fluida (`Fraunces` + `Plus Jakarta Sans`), animaciones orgánicas y soporte `safe-area` para iPhone.
- `js/main.js` — Interactividad accesible (< 60 líneas): scroll reveal, acordeón FAQ, header sticky y menú mobile (con tecla `Escape`).
- `favicon-mc.svg`, `favicon.svg`, `favicon.ico` — Set completo de favicons `LIC / MC`.
- `assets/img/` — Imágenes (`og-image.png`, `favicon-32x32.png`, `apple-touch-icon.png` y placeholders SVG).
- `vercel.json` — Encabezados de seguridad (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`).
- `robots.txt` y `sitemap.xml` — Configuración de indexación para `https://psicologamartinacona.com/`.

## Pendientes para publicar con activos reales
1. Subir `assets/img/martina-cona.webp` (`4:5`) y `assets/img/consultorio.webp` (`4:3`) y reemplazar los dos `src` señalados con comentarios en `index.html`.
2. Agregar el enlace real de Instagram y la ficha de Google Business cuando estén confirmados.
3. En Vercel (`Settings → Domains`), verificar que el dominio raíz `psicologamartinacona.com` y `www.psicologamartinacona.com` resuelvan correctamente con redirección 308 a una única versión principal.
