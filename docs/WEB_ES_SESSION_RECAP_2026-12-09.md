# Web en español (9-dic-2026)

Rama `feat/web-en-espanol`. El inglés conserva sus URLs; el español cuelga de `/es` con slugs propios.

## Qué hay
| Inglés | Español |
|---|---|
| `/` | `/es` |
| `/guides` | `/es/guias` |
| `/tutorials` | `/es/tutoriales` |
| `/stream-football-match` | `/es/retransmitir-partido-futbol` |
| `/stream-padel-match` | `/es/retransmitir-partido-padel` |
| `/stream-basketball-game` | `/es/retransmitir-partido-baloncesto` |
| `/vs-prism` | `/es/calypso-vs-prism` |
| `/vs-camerafi` | `/es/calypso-vs-camerafi` |
| `/prism-scoreboard` | `/es/marcador-en-prism` |
| `/privacy`, `/terms` | solo en inglés (los textos legales no se traducen; el pie en español los enlaza con «(en inglés)») |

## Cómo está hecho
- `src/routes.ts`: tabla única de rutas (cliente, selector de idioma, enlaces internos y prerender). Añadir un idioma o una página = una línea.
- `src/lang.tsx`: contexto con idioma y ruta; `useLang()` en cada componente. Cada componente trae su texto como `COPY = { en, es }`.
- `LanguageSwitch`: enlaces normales EN / ES en la cabecera y en el pie, a la página equivalente (o a la home del otro idioma si no existe). Sin redirección por idioma del navegador ni por geolocalización: Googlebot no manda cabeceras en español y nunca llegaría a `/es`.
- `scripts/prerender-legal.mjs`: genera las 20 páginas con `lang`, canónica propia, `hreflang` cruzados (en, es, x-default), `og:locale`, BreadcrumbList y JSON-LD en el idioma de la página. Si una ruta en español no tiene configuración, o el render no contiene un texto exclusivo en español, **el build falla**.
- `sitemap.xml` con `xhtml:link` alternates; `llms.txt` con sección en español; `vercel.json` redirige `/es/` a `/es`.
- Hero en español con la captura real de la app en español (`public/shots/app-home-es.webp`, de `docs/play-store/home-nueva/home-free-es.jpg`).

## Redacción
España, tú; términos de la app (`values-es`): «Ajustes de overlays», «Deporte», «Estilo», «Futsal», «J1/J2». Título y H1 de la home con «retransmitir partidos» (el término que subió en la medición de ASO), no con «marcador».

## Cambios en el inglés (a propósito)
Las páginas decían «solo Android» y recomendaban la competencia «si grabas con iPhone». Con la app ya en la App Store era falso (y ChatGPT llegó a decir que no estábamos en iOS). Corregido en los dos idiomas: fila «Phones» a «Android and iOS», quitados los «si grabas con iPhone», «un móvil» en vez de «un móvil Android», descripción de la home. La ficha de iOS (API de iTunes) lista Pro y Max, pero no YouTube con un toque, cámara remota, patrocinadores ni USB; por eso Precios ya no dice «app de Android» y avisa de que algunas funciones pueden diferir entre Android e iOS. **Dani: confirma qué funciones Pro/Max hay en iOS y afina esa frase.**

## Probado
Build y prerender de las 20 páginas; auditoría del HTML de `dist/` (0 enlaces ingleses en páginas en español, 0 restos de inglés, `hreflang` simétricos); navegador: `/es` sigue en español tras cargar el JS, el selector hace el viaje de ida y vuelta, guía, tutoriales con reproductor y precios en español, home en inglés sin regresiones.

## Pendiente
- **Vídeos de los tutoriales:** llevan rótulos en inglés incrustados; la página en español lo avisa. Regrabarlos o rotularlos en español.
- Las capturas de la sección «Cada pantalla» y la cámara siguen con la app en inglés.
- Verificar en producción `/es`, `/es/` y una subpágina (cleanUrls con `es.html` y la carpeta `es/` es nuevo en Vercel); pedir indexación de `/es` en Search Console y enviar el sitemap a Bing.
- La política de privacidad y los términos solo existen en inglés.
