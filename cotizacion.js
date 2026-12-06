const quoteId = new URLSearchParams(window.location.search).get('id');
const receipt = document.querySelector('#receipt');
const receiptError = document.querySelector('#receipt-error');

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text || '—';
  return element;
}

function appendItemDetail(container, label, value) {
  const detail = document.createElement('div');
  detail.className = 'receipt-item__detail';
  detail.append(
    createTextElement('dt', '', label),
    createTextElement('dd', '', value)
  );
  container.append(detail);
}

function renderMeasurements(measurements = {}) {
  const rows = [
    ['Talla', measurements.size || 'Por definir'],
    ['Busto / pecho', measurements.bust ? `${measurements.bust} cm` : 'No especificado'],
    ['Cintura', measurements.waist ? `${measurements.waist} cm` : 'No especificado'],
    ['Cadera', measurements.hips ? `${measurements.hips} cm` : 'No especificado'],
    ['Largo de talle', measurements.bodiceLength ? `${measurements.bodiceLength} cm` : 'No especificado'],
    ['Largo de falda', measurements.skirtLength ? `${measurements.skirtLength} cm` : 'No especificado'],
    ['Notas de ajuste', measurements.adjustmentNotes || 'Sin notas adicionales.']
  ];
  const list = document.querySelector('#dress-measurements');
  list.replaceChildren(...rows.map(([label, value]) => {
    const row = document.createElement('div');
    row.append(createTextElement('dt', '', label), createTextElement('dd', '', value));
    return row;
  }));
}

function renderItem(item) {
  const article = document.createElement('article');
  article.className = 'receipt-item';

  const media = document.createElement('div');
  media.className = 'receipt-item__media';
  if (item.color) media.style.setProperty('--item-color', item.color);
  if (item.photo) {
    const image = document.createElement('img');
    image.src = resolveReceiptPhoto(item.photo);
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('error', () => image.remove(), { once: true });
    media.append(image);
    if (item.color) {
      const colorChip = document.createElement('span');
      colorChip.className = 'receipt-item__color-chip';
      colorChip.style.setProperty('--item-color', item.color);
      colorChip.setAttribute('aria-label', `Color ${item.name}`);
      media.append(colorChip);
    }
  } else if (!item.color) {
    media.append(createTextElement('span', 'receipt-item__placeholder', 'AP'));
  } else {
    media.setAttribute('aria-label', `Color ${item.name}`);
  }

  const content = document.createElement('div');
  content.className = 'receipt-item__content';
  content.append(createTextElement('span', 'receipt-item__kind', item.kind));
  content.append(createTextElement('h3', 'receipt-item__title', item.sku || item.name));
  if (item.sku) content.append(createTextElement('p', 'receipt-item__name', item.name));

  const details = document.createElement('dl');
  details.className = 'receipt-item__details';
  appendItemDetail(details, 'Cantidad', item.quantity);
  appendItemDetail(details, 'Medida', item.measure);
  appendItemDetail(details, 'Observaciones', item.observations);
  content.append(details);
  article.append(media, content);
  return article;
}

function decodeQuoteFromLink() {
  const encoded = new URLSearchParams(window.location.hash.slice(1)).get('q');
  if (!encoded || encoded.length > 250000) throw new Error('El enlace no contiene una cotización válida.');
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - encoded.length % 4) % 4);
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function resolveReceiptPhoto(photo) {
  if (typeof photo !== 'string' || !photo) return '';
  const relativePath = photo.replace(/^\/+/, '');
  if (!relativePath.startsWith('assets/') || relativePath.includes('..')) return '';
  return new URL(relativePath, document.baseURI).href;
}

function validateQuote(quote) {
  if (!quote || typeof quote !== 'object' || !/^COT-[A-F\d]{20}$/i.test(quote.id || '') || !Number.isFinite(Date.parse(quote.createdAt))) {
    throw new Error('El enlace no contiene una cotización válida.');
  }
  if (!quote.customer || typeof quote.customer !== 'object' || !Array.isArray(quote.items) || quote.items.length < 1 || quote.items.length > 80) {
    throw new Error('La cotización está incompleta o no es válida.');
  }
  return quote;
}

function loadQuote() {
  const quote = validateQuote(decodeQuoteFromLink());
  document.title = `${quote.id} · Boleta de cotización · ACAREIA PRINCESS`;
  document.querySelector('#quote-number').textContent = quote.id;
  document.querySelector('#quote-date').textContent = new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'America/Lima'
  }).format(new Date(quote.createdAt));
  document.querySelector('#customer-first-name').textContent = quote.customer.firstName || '—';
  document.querySelector('#customer-last-name').textContent = quote.customer.lastName || '—';
  document.querySelector('#customer-phone').textContent = quote.customer.phone || '—';
  document.querySelector('#customer-address').textContent = quote.customer.address || '—';
  document.querySelector('#customer-notes').textContent = quote.notes || 'Sin detalles adicionales.';
  renderMeasurements(quote.dressMeasurements || {});
  document.querySelector('#item-count').textContent = `${quote.items.length} ${quote.items.length === 1 ? 'artículo' : 'artículos'}`;

  const items = document.querySelector('#quote-items');
  items.replaceChildren(...quote.items.map(renderItem));
  document.querySelector('#receipt-downloads').hidden = false;
}

document.querySelector('#print-receipt').addEventListener('click', () => window.print());

try {
  loadQuote();
} catch (error) {
  receipt.hidden = true;
  receiptError.textContent = error.message || 'No se pudo cargar la boleta.';
  receiptError.hidden = false;
}
