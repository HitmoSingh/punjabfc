# Vestuario 3D

Las camisetas de un club colgadas en un vestuario 3D: una percha por jugador, una ficha con sus estadísticas y un personalizador que lleva a la tienda del club con tu nombre y tu dorsal ya puestos.

En `/convocatoria/` se monta el vídeo vertical de la convocatoria (o del once y el banquillo): marcas los jugadores y el partido, y descargas un MP4 de 1080×1920 con las perchas llegando a la barra una a una.

Viene con un club inventado, **CD Ejemplo** (`clubs/ejemplo`), para que funcione nada más descargarlo. Para hacer el tuyo, copia esa carpeta y cambia lo que hay dentro. La guía en PDF explica cómo hacerlo paso a paso con Claude Code.

Astro, Tailwind y Three.js · Diseñado y desarrollado por [Bellostas Studio](https://bellostas.studio)

## Arrancarlo

Necesitas Node 22 o superior.

```bash
npm install
npm run dev                      # CD Ejemplo en http://localhost:4321
CLUB=miclub npm run dev          # tu club (carpeta clubs/miclub)
CLUB=miclub npm run build        # sitio estático en dist/
```

## Qué hay en la carpeta de cada club

- `club.json`: textos, colores del vestuario, serigrafía (letra, medidas, cifras), tienda (producto, tallas y propiedades del carrito), el vídeo de convocatoria y el pie.
- `theme.css`: colores de la interfaz y letra de los nombres.
- `squad.ts`: la plantilla. `stats.ts`: las estadísticas de liga, que se actualizan a mano tras cada jornada.
- `kit.json`: recorte de las texturas y posición del nombre y el dorsal de cada camiseta.
- `kits.py`: fotos y puntos clave de cada equipación, para generar las camisetas 3D (ver abajo).
- `public/`: lo que se publica: modelos 3D, texturas, cifras del dorsal, retratos y escudo.
- `og/` y `fonts/`: tarjetas de compartir y letras.

En el club de ejemplo, los retratos de `public/jugadores/` son siluetas (`<dorsal>.webp`, 440×648 con fondo transparente). Pon ahí las fotos de tus jugadores con el mismo nombre.

## La tienda

El personalizador monta un enlace al carrito de una tienda Shopify (`/cart/add`) con la talla y la serigrafía como propiedades del producto. Configúralo en `club.json` → `store`: dominio, URL del producto, la variante de cada talla y el nombre de la propiedad que espera la tienda. Si el club no vende online, quita o cambia ese bloque de `src/layouts/Vestuario.astro`.

## Camisetas 3D

Las camisetas salen de fotos de producto (pecho, espalda y un lateral):

```bash
python tools/kit/outline.py clubs/miclub/fotos/front.webp          # contorno, para marcar los puntos clave en kits.py
python tools/kit/prep.py --club miclub                             # patrón y texturas
blender -b -P tools/kit/sim.py -- --club miclub --kit campo        # simulación de la tela en la percha → .glb
python tools/kit/lettering.py --club miclub                        # cifras del dorsal y letra de los nombres
```

Necesitas Python con numpy, opencv, scipy, pillow y fonttools, y Blender 4 o superior.

Atajo: si tu camiseta tiene la misma forma que la del ejemplo (manga corta, cuello redondo), puedes quedarte con los modelos de `public/models/` y cambiar solo las texturas de `public/kit/` (`campo-front.webp`, `campo-back.webp`…, con las mismas medidas).

`tools/kit/props.py` convierte el balón ([Poly Haven](https://polyhaven.com/a/football), CC0) y las botas.

## Publicarlo

El `Dockerfile` compila un club y lo sirve con nginx en el puerto 80 (compresión, caché y página 404 en `nginx.conf`). En Dokploy, Coolify o similar: tipo de compilación **Dockerfile**, `CLUB=miclub` en *Build Args* y el dominio apuntando al puerto 80. También vale cualquier hosting estático (Netlify, Vercel, Cloudflare Pages) con `CLUB=miclub npm run build` y la carpeta `dist/`.

## Derechos

- El código y el club de ejemplo: licencia en `LICENSE`.
- Las letras Archivo y Saira son libres (SIL Open Font License, en `licencias/`).
- Escudos, equipaciones, fotos y nombres de un club real pertenecen a ese club y a sus jugadores. Úsalos solo si eres el club o tienes su permiso.
