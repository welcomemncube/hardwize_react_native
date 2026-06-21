function priceFrom(text = '') {
  const match = text.match(/(?:^|\s)R\s?([\d\s,.]+)(?:\s|$)/i);
  if (!match) return null;
  const raw = match[1].replace(/\s/g, '').replace(/,/g, '.').replace(/\.(?=.*\.)/g, '');
  const price = Number.parseFloat(raw);
  return Number.isFinite(price) ? price : null;
}
module.exports = { priceFrom };
