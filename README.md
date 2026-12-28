# Lic. Martina Cona — Sitio Web

Sitio estático de producción (HTML5, Tailwind CSS compilado, Vanilla JS, cero CDNs de JS externos) para **Lic. Martina Cona**, Psicóloga Psicoanalista en Ciudad de Mendoza (Mat. 6122).

## Arquitectura SEO (22 páginas + 404)
- **Principal:** `index.html` (`/`)
- **Temáticas (11):** `psicologa-mendoza`, `psicoanalista-mendoza`, `terapia-online`, `terapia-para-adultos`, `terapia-para-adolescentes`, `ansiedad-y-duelos`, `ataques-de-panico-y-ansiedad`, `estres-laboral-burnout`, `terapia-de-pareja-vinculos`, `autoestima-y-autoconocimiento`, `crisis-vitales-cambios`, `primera-consulta-psicologica`, `obras-sociales-y-particular`.
- **Zonas cercanas del Gran Mendoza (8):** `psicologa-godoy-cruz`, `psicologa-guaymallen`, `psicologa-las-heras`, `psicologa-lujan-de-cuyo`, `psicologa-maipu`, `psicologa-sexta-seccion-mendoza`, `psicologa-quinta-seccion-mendoza`, `psicologa-chacras-de-coria`.
- **Error:** `404.html` (estilizada en la misma paleta monocroma).

## Archivos clave
- `css/tailwind.css` (compilado y minificado, cargado **antes** de `css/styles.css`).
- `css/styles.css` (design system `Newsreader` + `Inter`, hover editorial, Liquid Glass popup, `safe-area` para iPhone).
- `js/main.js` (menú mobile, popup WhatsApp solo al clic, acordeón FAQ, scrollspy preciso y tracking sin cookies).
- `vercel.json` (`cleanUrls`, redirección `308` `www` → sin `www`, `Content-Security-Policy` activa y `Cache-Control`).
- `sitemap.xml` (22 URLs canónicas), `robots.txt` y `site.webmanifest`.

## Medición sin cookies (opcional)
`js/main.js` ya envía eventos `whatsapp_click` con la ruta de la página (sin cookies ni datos de salud) si activás **Vercel Web Analytics** o **Plausible** desde tu panel.
