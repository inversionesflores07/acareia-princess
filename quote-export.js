function makeDownload(filename, blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function renderQuoteCanvas(element) {
  if (typeof window.html2canvas !== 'function') {
    throw new Error('No se pudo cargar la herramienta para generar el comprobante. Recarga la página e inténtalo otra vez.');
  }
  if (document.fonts?.ready) await document.fonts.ready;
  await Promise.all([...element.querySelectorAll('img')].map((image) => {
    if (image.complete) return Promise.resolve();
    return new Promise((resolve) => {
      image.addEventListener('load', resolve, { once: true });
      image.addEventListener('error', resolve, { once: true });
    });
  }));

  const bounds = element.getBoundingClientRect();
  const pixelRatio = Math.min(2, Math.sqrt(18_000_000 / Math.max(1, bounds.width * bounds.height)));
  return window.html2canvas(element, {
    backgroundColor: '#ffffff',
    scale: Math.max(0.5, pixelRatio),
    useCORS: true,
    allowTaint: false,
    logging: false,
    scrollX: 0,
    scrollY: -window.scrollY,
    windowWidth: Math.max(document.documentElement.clientWidth, element.scrollWidth)
  });
}

function downloadPng(canvas, filename) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('No se pudo crear la imagen PNG. Intenta descargar el PDF.'));
        return;
      }
      makeDownload(filename, blob);
      resolve();
    }, 'image/png');
  });
}

function downloadPdf(canvas, filename) {
  const PdfConstructor = window.jspdf?.jsPDF;
  if (typeof PdfConstructor !== 'function') {
    throw new Error('No se pudo cargar la herramienta para generar el PDF. Recarga la página e inténtalo otra vez.');
  }
  const pdf = new PdfConstructor({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 12;
  const contentWidth = pageWidth - margin * 2;
  const contentHeight = pageHeight - margin * 2;
  const sectionHeight = Math.max(1, Math.floor((contentHeight / contentWidth) * canvas.width));
  let pageIndex = 0;

  for (let sourceY = 0; sourceY < canvas.height; sourceY += sectionHeight) {
    const sliceHeight = Math.min(sectionHeight, canvas.height - sourceY);
    const pageCanvas = document.createElement('canvas');
    pageCanvas.width = canvas.width;
    pageCanvas.height = sliceHeight;
    pageCanvas.getContext('2d').drawImage(canvas, 0, sourceY, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight);
    if (pageIndex > 0) pdf.addPage();
    const imageHeight = (sliceHeight / canvas.width) * contentWidth;
    pdf.addImage(pageCanvas.toDataURL('image/png'), 'PNG', margin, margin, contentWidth, imageHeight, undefined, 'FAST');
    pageIndex += 1;
  }

  pdf.save(filename);
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-export-format]');
  if (!button) return;
  const target = document.getElementById(button.dataset.exportTarget);
  const container = button.closest('.quote-proof') || button.closest('.receipt__downloads');
  const status = container?.querySelector('.quote-export-status');
  const originalText = button.textContent;
  const quoteNumber = document.querySelector('#proof-number, #quote-number')?.textContent || 'comprobante';
  const safeQuoteNumber = quoteNumber.replace(/[^a-z\d-]/gi, '-');
  const extension = button.dataset.exportFormat === 'png' ? 'png' : 'pdf';
  const filename = `${button.dataset.exportName || 'cotizacion'}-${safeQuoteNumber}.${extension}`;

  if (!target) {
    if (status) status.textContent = 'No encontramos el comprobante para descargar.';
    return;
  }

  button.disabled = true;
  if (status) status.textContent = 'Preparando tu archivo…';
  try {
    const canvas = await renderQuoteCanvas(target);
    if (button.dataset.exportFormat === 'png') await downloadPng(canvas, filename);
    else downloadPdf(canvas, filename);
    if (status) status.textContent = `Listo. Se descargó ${filename}.`;
  } catch (error) {
    if (status) status.textContent = error.message || 'No se pudo descargar el comprobante. Inténtalo otra vez.';
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
});
