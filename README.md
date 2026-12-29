# Zoe · Simulador de tienda

Juego web 2D, visto desde arriba, de una tienda de moda mujer (colección verano). Caminas por la sala, te acercas a los percheros, eliges talla y color, llenas la bolsa, pasas por los probadores y pagas en la caja.

**Zoe es una tienda ficticia.** Todos los productos, precios y marcas son inventados, y el pago es simulado: no se pide ni se procesa ningún dato real.

Hecho con React, Vite y TypeScript. El mapa se dibuja en Canvas 2D y las ilustraciones de las prendas son SVG generados por código. La música de ascensor la genera el navegador con Web Audio, sin archivos de audio.

## Controles

| Dispositivo | Cómo moverte |
|---|---|
| Computadora | Flechas del teclado |
| Celular o tablet | Joystick en pantalla |

Al acercarte a un perchero, a las mesas de bolsos y zapatos, a la perfumería, a un probador o a la caja, aparece su panel. El botón "Música" enciende o apaga la música.

## Desarrollo

```bash
npm install
npm run dev            # http://localhost:5173
npm run dev -- --host  # para abrirlo desde el celular en la misma red Wi-Fi
npm run build          # comprueba los tipos y genera dist/
npm run preview        # sirve el resultado de dist/
```

## Estructura

```
data/catalog.json     Catálogo ficticio: estaciones, prendas, precios, tallas y colores
src/game/             Lógica del juego en TypeScript puro (sin React)
  room.ts             Plano de la tienda: paredes, percheros, mesas, probadores, caja
  update.ts           Movimiento y colisiones
  render.ts           Dibujo en Canvas
  proximity.ts        Estación más cercana al jugador
src/components/       Interfaz en React (canvas, joystick, paneles, bolsa, caja)
src/bag/              Estado de la bolsa (reducer) y resumen de compra
src/audio/            Música generada con Web Audio
```

El catálogo vive en [data/catalog.json](data/catalog.json). Para añadir una prenda, agrega un elemento a `items` con el `rackId` de la estación donde va y una `shape` que exista en [GarmentIcon.tsx](src/components/GarmentIcon.tsx). Si quieres usar una foto en lugar de la ilustración, agrega `"image": "items/foto.jpg"` y coloca el archivo en `public/items/`. Usa solo imágenes propias o con licencia libre.

## Publicación

Cada cambio en la rama `main` se publica automáticamente en GitHub Pages con [la acción incluida](.github/workflows/deploy.yml). El sitio usa rutas relativas (`base: './'`), así que funciona bajo cualquier nombre de repositorio.
