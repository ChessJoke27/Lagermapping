/** Foto im Browser verkleinern (max. 1200 px) und als JPEG liefern (data:-Adresse zum Hochladen). */
export async function fotoLesen(datei) {
  const bild = await createImageBitmap(datei);
  const faktor = Math.min(1, 1200 / Math.max(bild.width, bild.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bild.width * faktor); c.height = Math.round(bild.height * faktor);
  c.getContext('2d').drawImage(bild, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.82);
}
