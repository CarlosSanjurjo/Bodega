# La Bodega de Papá

App web para llevar el inventario de vinos y aceites de oliva repartidos en varias bodegas.

**Abrir la app:** https://carlossanjurjo.github.io/Bodega/

- Se instala en el móvil desde el navegador (Compartir › Añadir a pantalla de inicio).
- Los datos se guardan en el propio dispositivo. Desde Resumen se puede exportar a Excel y hacer copias de seguridad.
- Las noticias se actualizan solas cada día con GitHub Actions (`scripts/news.mjs`).
- Las ferias y eventos están en `index.html` (constante `EVENTS`). Si se crea un `events.json` con el mismo formato, la app lo usa en su lugar.

## Guía de vinos y aceites

`catalogo.js` contiene las denominaciones oficiales del Ministerio de Agricultura (vino y aceite), las uvas, las variedades de aceituna, regiones del mundo y una selección de vinos y aceites conocidos. La app lo usa para autocompletar las fichas, reconocer etiquetas y mostrar el apartado Guía.

## Base de datos de marcas y zonas del mundo

- `datos/marcas.json`: vinos y aceites de oliva con código de barras de [Open Food Facts](https://world.openfoodfacts.org) (licencia ODbL). Lo genera `scripts/marcas.mjs`.
- `datos/mundo.json`: zonas oficiales de otros países: las D.O.P. e I.G.P. de vino y de aceite del registro eAmbrosia de la Comisión Europea y las AVA de Estados Unidos (27 CFR parte 9, vía el proyecto AVA de UC Davis). Lo genera `scripts/mundo.mjs`.
- El flujo `.github/workflows/datos.yml` los actualiza cada lunes.
- Formatos de botella, formas y tapones están en `catalogo.js`, con su fuente.
