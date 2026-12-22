// Saca las imágenes "horneadas" (src/baked/*.webp) de una mesa que todavía las dibuja por código.
// Esa versión es el commit indicado en tools/LEEME.md. (El brillo de la madera ya no usa imagen: ignorar brillo-g y brillo-c.) Se corre en la consola del navegador, en ventana de compu,
// con un receptor en 127.0.0.1:5199 que guarde cada POST /nombre como src/baked/nombre.webp.
(async () => {
  const { scene, set, stage } = __mesa, root = set?.root, out = [];
  const canvas = (img, W, H) => {
    const c = document.createElement('canvas'), w = W || img.width, h = H || img.height; c.width = w; c.height = h; const x = c.getContext('2d');
    if (img.data) x.putImageData(new ImageData(new Uint8ClampedArray(img.data.buffer.slice(0)), img.width, img.height), 0, 0);
    else { x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h); }
    return c;
  };
  const save = async (name, img, q = 0.86, W, H) => {
    const b = await new Promise(r => canvas(img, W, H).toBlob(r, 'image/webp', q));
    await fetch('http://127.0.0.1:5199/' + name, { method: 'POST', body: b }); out.push([name, Math.round(b.size / 1024)]);
  };
  const table = scene.children.find(o => o.scale.x === 1.9).material;
  if (set) {
    await save('madera-g', table.map.image, 0.82); await save('madera-c', table.map.image, 0.84, 1024, 1024);
    await save('brillo-g', table.specularMap.image, 0.7); await save('brillo-c', table.specularMap.image, 0.75, 1024, 1024);
    const water = root.children[0].material[0];
    await save('agua', water.map.image, 0.84); await save('agua-relieve', water.bumpMap.image, 0.9);
    for (const k of ['madera', 'arcilla', 'lana', 'trigo', 'mineral']) await save('carta-' + k, set.cards[k][0].material[0].map.image);
    await save('carta-dorso', set.cards.dev[0].material[0].map.image);
    for (const k of Object.keys(set.devs)) await save('carta-' + k, set.devs[k][0].material[0].map.image);
    for (const k of ['road', 'army']) await save('premio-' + k, set.awards[k].material[0].map.image);
    const costs = root.children.filter(o => o.userData.info?.kind === 'cost');
    for (let i = 0; i < 4; i++) await save('costos-' + i, costs[i].material[0].map.image);
  } else {
    const ids = ['e', 'b', 'o', 'c'].flatMap(s => [1, 2, 3, 4, 5, 6, 7, 10, 11, 12].map(n => n + s));
    const list = ids.map(id => [id, stage.mesh(id)]);
    scene.onBeforeRender();
    for (const [id, m] of list) await save('truco-' + id, m.material[0].map.image);
    await save('truco-dorso', list[0][1].material[1].map.image);
  }
  window.__horneado = out;
})().catch(e => (window.__horneado = 'ERR ' + e.stack));
