const selectionStorageKey = 'acareia-quote-selection';
const quoteForm = document.querySelector('#quote-form');
const selectionList = document.querySelector('#selection-list');
const selectionLabel = document.querySelector('#selection-label');
const selectionError = document.querySelector('#selection-error');
const quoteProof = document.querySelector('#quote-proof');
let selectedItems = [];

try {
  const savedSelection = JSON.parse(sessionStorage.getItem(selectionStorageKey) || '[]');
  if (Array.isArray(savedSelection)) selectedItems = savedSelection.filter((item) => item && typeof item.name === 'string');
} catch {
  selectedItems = [];
}

function addText(parent, tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function resolveQuotePhoto(photo) {
  if (/^(https?:|data:)/i.test(photo)) return photo;
  return new URL(photo.replace(/^\/+/, ''), document.baseURI).href;
}

function renderSelection() {
  selectionLabel.textContent = `${selectedItems.length} ${selectedItems.length === 1 ? 'artículo' : 'artículos'}`;
  selectionList.replaceChildren();
  if (!selectedItems.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-selection quote-page__empty';
    addText(empty, 'span', '', '✳').setAttribute('aria-hidden', 'true');
    addText(empty, 'p', '', 'Tu selección está vacía.');
    const link = addText(empty, 'a', '', 'Volver al catálogo para elegir artículos ↗');
    link.href = 'index.html#vestidos';
    selectionList.append(empty);
    quoteForm.querySelector('.button--submit').disabled = true;
    return;
  }

  quoteForm.querySelector('.button--submit').disabled = false;
  selectedItems.forEach((item, index) => {
    const article = document.createElement('article');
    article.className = 'selection-item';
    if (item.color) {
      const swatch = document.createElement('span');
      swatch.className = 'selection-item__swatch';
      swatch.style.setProperty('--selection-color', item.color);
      swatch.setAttribute('aria-hidden', 'true');
      article.append(swatch);
    } else if (item.photo) {
      const image = document.createElement('img');
      image.src = resolveQuotePhoto(item.photo);
      image.alt = '';
      image.loading = 'lazy';
      article.append(image);
    } else {
      const placeholder = document.createElement('span');
      placeholder.className = 'selection-item__swatch';
      placeholder.style.setProperty('--selection-color', '#f8eff3');
      placeholder.setAttribute('aria-hidden', 'true');
      article.append(placeholder);
    }

    const content = document.createElement('div');
    addText(content, 'span', 'selection-item__kind', item.kind || 'Artículo');
    addText(content, 'h3', '', item.name);
    if (item.sku) addText(content, 'span', 'selection-item__sku', `SKU ${item.sku}`);
    article.append(content);

    const remove = document.createElement('button');
    remove.className = 'remove-item';
    remove.type = 'button';
    remove.dataset.removeQuoteItem = String(index);
    remove.setAttribute('aria-label', `Quitar ${item.name} de la cotización`);
    remove.textContent = '×';
    article.append(remove);
    selectionList.append(article);
  });
}

selectionList.addEventListener('click', (event) => {
  const remove = event.target.closest('[data-remove-quote-item]');
  if (!remove) return;
  selectedItems.splice(Number(remove.dataset.removeQuoteItem), 1);
  sessionStorage.setItem(selectionStorageKey, JSON.stringify(selectedItems));
  renderSelection();
});

renderSelection();
document.querySelector('#year').textContent = new Date().getFullYear();

function formatMeasurement(value) {
  return value ? `${value} cm` : 'No especificado';
}

function appendProofMeasurement(container, label, value) {
  const pair = document.createElement('div');
  addText(pair, 'dt', '', label);
  addText(pair, 'dd', '', value || 'No especificado');
  container.append(pair);
}

function renderProofItem(item) {
  const article = document.createElement('article');
  article.className = 'receipt-item';

  const media = document.createElement('div');
  media.className = 'receipt-item__media';
  if (item.color) media.style.setProperty('--item-color', item.color);
  if (item.photo) {
    const image = document.createElement('img');
    image.src = resolveQuotePhoto(item.photo);
    image.alt = item.name;
    image.loading = 'eager';
    media.append(image);
    if (item.color) {
      const chip = document.createElement('span');
      chip.className = 'receipt-item__color-chip';
      chip.style.setProperty('--item-color', item.color);
      media.append(chip);
    }
  } else if (item.color) {
    media.setAttribute('aria-label', `Color ${item.name}`);
  } else {
    addText(media, 'span', 'receipt-item__placeholder', 'AP');
  }

  const content = document.createElement('div');
  content.className = 'receipt-item__content';
  addText(content, 'span', 'receipt-item__kind', item.kind || 'Artículo');
  addText(content, 'h3', 'receipt-item__title', item.sku || item.name);
  if (item.sku) addText(content, 'p', 'receipt-item__name', item.name);
  const details = document.createElement('dl');
  details.className = 'receipt-item__details';
  [['Cantidad', item.quantity], ['Medida', item.measure], ['Observaciones', item.observations]].forEach(([label, value]) => {
    appendProofMeasurement(details, label, value || '—');
  });
  content.append(details);
  article.append(media, content);
  return article;
}

function renderProof(quote) {
  const { customer, dressMeasurements: measurements, notes, items } = quote;
  document.querySelector('#proof-number').textContent = quote.id;
  document.querySelector('#proof-date').textContent = new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'America/Lima'
  }).format(new Date(quote.createdAt));
  document.querySelector('#proof-first-name').textContent = customer.firstName;
  document.querySelector('#proof-last-name').textContent = customer.lastName;
  document.querySelector('#proof-phone').textContent = customer.phone;
  document.querySelector('#proof-address').textContent = customer.address;
  document.querySelector('#proof-notes').textContent = notes || 'Sin detalles adicionales.';
  document.querySelector('#proof-item-count').textContent = `${items.length} ${items.length === 1 ? 'artículo' : 'artículos'}`;

  const proofMeasurements = document.querySelector('#proof-measurements');
  proofMeasurements.replaceChildren();
  appendProofMeasurement(proofMeasurements, 'Talla', measurements.size || 'Por definir');
  appendProofMeasurement(proofMeasurements, 'Busto / pecho', formatMeasurement(measurements.bust));
  appendProofMeasurement(proofMeasurements, 'Cintura', formatMeasurement(measurements.waist));
  appendProofMeasurement(proofMeasurements, 'Cadera', formatMeasurement(measurements.hips));
  appendProofMeasurement(proofMeasurements, 'Largo de talle', formatMeasurement(measurements.bodiceLength));
  appendProofMeasurement(proofMeasurements, 'Largo de falda', formatMeasurement(measurements.skirtLength));
  appendProofMeasurement(proofMeasurements, 'Notas de ajuste', measurements.adjustmentNotes || 'Sin notas adicionales.');
  document.querySelector('#proof-items').replaceChildren(...items.map(renderProofItem));
  quoteProof.hidden = false;
}

function encodeQuoteForLink(quote) {
  const bytes = new TextEncoder().encode(JSON.stringify(quote));
  let binary = '';
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function createQuoteId() {
  const bytes = window.crypto.getRandomValues(new Uint8Array(10));
  return `COT-${Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const error = document.querySelector('#form-error');
  const submitButton = quoteForm.querySelector('.button--submit');
  error.hidden = true;
  selectionError.hidden = true;
  if (!quoteForm.reportValidity()) return;
  if (!selectedItems.length) {
    selectionError.textContent = 'Añade al menos un artículo desde el catálogo antes de solicitar tu cotización.';
    selectionError.hidden = false;
    return;
  }

  const formData = new FormData(quoteForm);
  const whatsappWindow = window.open('about:blank', '_blank');
  submitButton.disabled = true;
  let quoteSubmitted = false;
  try {
    const notes = String(formData.get('notes') || '').trim();
    const customer = {
      firstName: String(formData.get('firstName') || '').trim(),
      lastName: String(formData.get('lastName') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      address: String(formData.get('address') || '').trim()
    };
    const dressMeasurements = {
      size: String(formData.get('dressSize') || '').trim(),
      bust: String(formData.get('bust') || '').trim(),
      waist: String(formData.get('waist') || '').trim(),
      hips: String(formData.get('hips') || '').trim(),
      bodiceLength: String(formData.get('bodiceLength') || '').trim(),
      skirtLength: String(formData.get('skirtLength') || '').trim(),
      adjustmentNotes: String(formData.get('adjustmentNotes') || '').trim()
    };
    const items = selectedItems.map((item) => {
      const isDress = item.kind === 'Vestido';
      const isFabric = item.kind === 'Tela';
      return {
        name: item.name,
        kind: item.kind || 'Artículo',
        sku: item.sku || '',
        photo: item.photo || '',
        color: item.color || '',
        quantity: isDress ? '1 vestido' : 'Por confirmar',
        measure: isDress ? 'Talla y medidas por confirmar' : isFabric ? 'Metraje por confirmar' : 'No especificada',
        observations: item.zone ? `Ubicación: ${item.zone}` : isFabric ? 'Color elegido; metraje pendiente de definir.' : 'Ver notas generales del cliente.'
      };
    });
    const quote = {
      id: createQuoteId(),
      createdAt: new Date().toISOString(),
      customer,
      dressMeasurements,
      notes,
      items
    };
    const receiptUrl = new URL('cotizacion.html', window.location.href);
    receiptUrl.hash = `q=${encodeQuoteForLink(quote)}`;

    quoteSubmitted = true;
    renderProof(quote);
    quoteProof.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const measurementLines = [
      `Talla: ${dressMeasurements.size || 'Por definir'}`,
      `Busto / pecho: ${formatMeasurement(dressMeasurements.bust)}`,
      `Cintura: ${formatMeasurement(dressMeasurements.waist)}`,
      `Cadera: ${formatMeasurement(dressMeasurements.hips)}`,
      `Largo de talle: ${formatMeasurement(dressMeasurements.bodiceLength)}`,
      `Largo de falda: ${formatMeasurement(dressMeasurements.skirtLength)}`,
      `Notas de ajuste: ${dressMeasurements.adjustmentNotes || 'Sin notas adicionales.'}`
    ];
    const lines = [
      '*Solicitud de cotización — ACAREIA PRINCESS*',
      '',
      `*Cotización:* ${quote.id}`,
      `*Boleta:* ${receiptUrl.href}`,
      '',
      '*Datos del cliente*',
      `Nombre: ${customer.firstName}`,
      `Apellido: ${customer.lastName}`,
      `Teléfono / WhatsApp: ${customer.phone}`,
      `Dirección: ${customer.address}`,
      '',
      '*Tallas y medidas del vestido*',
      ...measurementLines,
      '',
      '*Mi selección*',
      ...items.flatMap((item) => [
        `• ${item.sku || item.name} — ${item.kind}${item.sku ? ` (${item.name})` : ''}`,
        `  Cantidad: ${item.quantity} · Medida: ${item.measure}`,
        `  Observaciones: ${item.observations}`
      ]),
      '',
      '*Detalles o personalización*',
      notes || 'Sin detalles adicionales.'
    ];
    const whatsappUrl = `https://wa.me/51908732878?text=${encodeURIComponent(lines.join('\n'))}`;
    const whatsappLink = document.querySelector('#proof-whatsapp-link');
    whatsappLink.href = whatsappUrl;
    whatsappLink.hidden = false;
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      whatsappWindow.location.href = whatsappUrl;
    }
  } catch (submitError) {
    if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
    error.textContent = submitError.message || 'No se pudo preparar la cotización. Intenta nuevamente.';
    error.hidden = false;
  } finally {
    submitButton.disabled = quoteSubmitted || selectedItems.length === 0;
  }
});
