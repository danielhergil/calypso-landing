# SEO y AEO: cimientos técnicos y Home nueva (9-dic-2026)

Rama `feat/seo-aeo-home-57` (commit local, sin push ni PR a la hora de escribir esto).

## Hecho
- **Home nueva en el hero**: `public/shots/app-home.webp` es la captura real de la 57 (plan Free, 760x1624).
- **La home se prerenderiza** (`scripts/prerender-legal.mjs`). Antes solo llevaba el `<div id="root">` vacío, y un rastreador sin JavaScript (los de las IA no lo ejecutan) no veía nada. Ahora cada página lleva también sus propias etiquetas og/twitter y un BreadcrumbList.
- **FAQ** (`src/components/Faq.tsx`): 6 preguntas, texto visible y `FAQPage` JSON-LD desde la misma lista. Los precios deben ir a la par que `Pricing.tsx`.
- **JSON-LD de `index.html`**: fuera los `sameAs` de twitter.com/calypso y facebook.com/calypso (no eran nuestros) y el `SearchAction` (la web no tiene buscador). `MobileApplication` con precios en EUR (antes 0 USD), Android e iOS, y Organization con `@id`.
- **Pricing**: filas de patrocinadores (Pro 4, Max 12; verificado en `LimitesPlan.kt`).
- `public/robots.txt` con los bots de IA permitidos a propósito, `public/llms.txt`, `lastmod` de la home.

## Search Console
Propiedad de dominio `calypso-app.es` ya existente: 37 clics desde septiembre, 7 páginas indexadas y 5 sin indexar (3 redirecciones y 2 con canónica correcta, es decir, normal).

## Pendiente
- Push, PR y merge (Vercel despliega al fusionar).
- Después de desplegar: pedir indexación de la home en Search Console y comprobar con la prueba de resultados enriquecidos que FAQPage no da errores.
- Bing Webmaster Tools (alimenta a ChatGPT): no sé si está dado de alta.
- Línea base de AEO: 15-20 preguntas al mes en ChatGPT, Claude y Perplexity, anotando quién sale citado.
- Siguiente: herramienta interactiva (generador de marcador/alineación) y reescribir las guías como respuestas directas.
- Cuando salga la 57 en Play, valorar si el hero debe enseñar la Home en otros idiomas.
