Las imágenes de `src/baked/` están dibujadas por código propio del proyecto y guardadas ya terminadas, para que los juegos abran rápido.
El código que las dibuja está en el commit `253ff82` (`src/textures.js`, `src/look.js`, `src/real.js`, `src/truco/art.js`).
Para rehacerlas: abrir esa versión con `npm run dev`, cambiar el arte y correr `tools/hornear.js` en la consola, una vez en cada juego.

Las cartas de desarrollo y los premios (`carta-caballero`, `carta-punto`, `carta-caminos`, `carta-abundancia`, `carta-monopolio`, `premio-road`, `premio-army`) ya no salen de ahí: las dibuja `tools/cartas.js`.

Las cartas del truco (`truco-*`) tampoco salen de ahí: las dibuja `tools/cartas-truco.js`.
