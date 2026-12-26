# ALMA · Kit web

Copiá la carpeta `brand` a la carpeta pública de tu sitio (`public/` en Vite o Next.js). Los SVG se pueden importar en Figma, insertar como `<img>` o pegar en línea como markup.

| Uso | Archivo |
| --- | --- |
| Gota original, sin fondo | `alma-mark.svg`, `alma-mark-512.png`, `alma-mark-1024.png` |
| Logo con nombre | `alma-logo.svg` o `alma-logo-dark.svg` para fondos oscuros; también PNG |
| Logo con «by AdaSouls» | `alma-endorsed.svg`, `alma-endorsed-dark.svg` |
| Versiones planas | `alma-mark-violet.svg`, `alma-mark-black.svg`, `alma-mark-white.svg` y `alma-logo-*` |
| Navegadores | `favicon.svg`, `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `favicon.ico` |
| iOS y otros íconos de inicio | `apple-touch-icon.png`, `alma-icon-192.png`, `alma-icon-512.png` |
| GitHub, npm o avatar | `alma-avatar-400.png` |
| WhatsApp y redes | `alma-open-graph.png` (1200 × 630, fondo Night), y `alma-open-graph.svg` como original editable |

```html
<img src="/brand/alma-logo.svg" alt="ALMA" width="170" height="64">
```

## WhatsApp

WhatsApp no usa el favicon como imagen principal del enlace. La vista previa usa `og:image`. Pegá las etiquetas de `head-example.html` dentro del `<head>` del HTML que entrega tu servidor y reemplazá `https://tu-dominio.com` por tu dominio. La página y el PNG deben estar disponibles por HTTPS, sin login. No agregues las etiquetas solo desde React después de cargar la página.

El favicon y el logo general son transparentes. El PNG para compartir tiene fondo Night (`#161322`) para que no aparezca una placa blanca si el cliente compone transparencias sobre blanco. No se puede controlar el color de la burbuja ni el recorte de WhatsApp. Si una vista previa anterior queda en caché, probá una URL de página nueva y, si cambiaste la imagen, usá un nombre de archivo nuevo.

En el sitio de las guías, configurá `VITE_SITE_URL=https://tu-dominio.com/` al compilar para que `og:image` y `og:url` salgan con URLs absolutas.
