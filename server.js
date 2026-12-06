const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { randomBytes } = require('node:crypto');

const root = path.resolve(__dirname);
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || (process.env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1');
const privateQuotesRoot = path.join(root, '.private-quotes');
const maxRequestBytes = 256 * 1024;
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
};

function sendJson(response, status, value) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify(value));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.setEncoding('utf8');
    request.on('data', (chunk) => {
      body += chunk;
      if (Buffer.byteLength(body, 'utf8') > maxRequestBytes) {
        reject(new Error('La cotización supera el tamaño permitido.'));
        request.destroy();
      }
    });
    request.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('El contenido de la cotización no es válido.'));
      }
    });
    request.on('error', reject);
  });
}

function requiredText(value, label, maxLength) {
  if (typeof value !== 'string' || !value.trim() || value.length > maxLength) {
    throw new Error(`Revisa el campo ${label}.`);
  }
  return value.trim();
}

function optionalText(value, maxLength) {
  if (value === undefined || value === null || value === '') return '';
  if (typeof value !== 'string' || value.length > maxLength) {
    throw new Error('Uno de los detalles supera el tamaño permitido.');
  }
  return value.trim();
}

function normalizeQuote(payload) {
  if (!payload || typeof payload !== 'object' || !payload.customer || !Array.isArray(payload.items)) {
    throw new Error('Faltan los datos de la cotización.');
  }
  if (payload.items.length < 1 || payload.items.length > 80) {
    throw new Error('La cotización debe incluir entre 1 y 80 artículos.');
  }

  const phone = requiredText(payload.customer.phone, 'teléfono', 30);
  if (!/^\+?[\d\s()\-]{6,30}$/.test(phone)) throw new Error('Revisa el teléfono o WhatsApp.');

  const allowedSizes = new Set(['XS', 'S', 'M', 'L', 'XL', 'A medida']);
  const submittedMeasurements = payload.dressMeasurements && typeof payload.dressMeasurements === 'object'
    ? payload.dressMeasurements
    : {};
  const dressMeasurements = {
    size: optionalText(submittedMeasurements.size, 20),
    bust: optionalText(submittedMeasurements.bust, 20),
    waist: optionalText(submittedMeasurements.waist, 20),
    hips: optionalText(submittedMeasurements.hips, 20),
    bodiceLength: optionalText(submittedMeasurements.bodiceLength, 20),
    skirtLength: optionalText(submittedMeasurements.skirtLength, 20),
    adjustmentNotes: optionalText(submittedMeasurements.adjustmentNotes, 500),
  };
  if (dressMeasurements.size && !allowedSizes.has(dressMeasurements.size)) {
    throw new Error('Selecciona una talla válida.');
  }

  const items = payload.items.map((item) => {
    if (!item || typeof item !== 'object') throw new Error('Hay un artículo no válido.');
    const photo = optionalText(item.photo, 300);
    if (photo && (!photo.startsWith('assets/') || photo.includes('..') || photo.startsWith('/'))) {
      throw new Error('Una de las fotos de la cotización no es válida.');
    }
    const color = optionalText(item.color, 7);
    if (color && !/^#[\da-f]{6}$/i.test(color)) throw new Error('Uno de los colores no es válido.');
    const sku = optionalText(item.sku, 32);
    if (sku && !/^AP-[A-Z]\d{2}-[A-Z]{2,3}$/.test(sku)) throw new Error('Uno de los códigos no es válido.');

    return {
      name: requiredText(item.name, 'nombre del artículo', 200),
      kind: requiredText(item.kind, 'tipo de artículo', 40),
      sku,
      photo,
      color,
      quantity: optionalText(item.quantity, 80),
      measure: optionalText(item.measure, 120),
      observations: optionalText(item.observations, 500),
    };
  });

  return {
    customer: {
      firstName: requiredText(payload.customer.firstName, 'nombre', 80),
      lastName: requiredText(payload.customer.lastName, 'apellido', 80),
      phone,
      address: requiredText(payload.customer.address, 'dirección', 200),
    },
    dressMeasurements,
    notes: optionalText(payload.notes, 1000),
    items,
    createdAt: new Date().toISOString(),
  };
}

async function createQuote(payload) {
  const quote = normalizeQuote(payload);
  await fs.promises.mkdir(privateQuotesRoot, { recursive: true });
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const id = `COT-${randomBytes(10).toString('hex').toUpperCase()}`;
    const filePath = path.join(privateQuotesRoot, `${id}.json`);
    try {
      await fs.promises.writeFile(filePath, JSON.stringify({ id, ...quote }, null, 2), { flag: 'wx' });
      return { id, createdAt: quote.createdAt };
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }
  throw new Error('No se pudo asignar un número de cotización. Intenta nuevamente.');
}

async function handleQuoteApi(request, response, url) {
  if (url.pathname !== '/api/quotes') return false;

  if (request.method === 'POST') {
    try {
      const payload = await readJson(request);
      const quote = await createQuote(payload);
      sendJson(response, 201, quote);
    } catch (error) {
      sendJson(response, 400, { error: error.message || 'No se pudo guardar la cotización.' });
    }
    return true;
  }

  if (request.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    if (!/^COT-[A-F\d]{20}$/.test(id)) {
      sendJson(response, 400, { error: 'El número de cotización no es válido.' });
      return true;
    }
    try {
      const filePath = path.join(privateQuotesRoot, `${id}.json`);
      const quote = JSON.parse(await fs.promises.readFile(filePath, 'utf8'));
      sendJson(response, 200, quote);
    } catch {
      sendJson(response, 404, { error: 'No encontramos esa cotización. Verifica el enlace.' });
    }
    return true;
  }

  response.writeHead(405, { Allow: 'GET, POST', 'Cache-Control': 'no-store' }).end();
  return true;
}

http.createServer(async (request, response) => {
  let url;
  try {
    url = new URL(request.url, 'http://localhost');
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }

  if (await handleQuoteApi(request, response, url)) return;

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }

  if (pathname === '/cotizacion' || pathname === '/cotizacion/') pathname = '/cotizacion.html';
  if (pathname === '/cotizar' || pathname === '/cotizar/') pathname = '/cotizar.html';
  if (pathname.startsWith('/.private-quotes/')) {
    response.writeHead(404).end('Not found');
    return;
  }

  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.resolve(root, `.${requestedPath}`);
  const relativePath = path.relative(root, filePath);
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      response.writeHead(404).end('Not found');
      return;
    }

    response.writeHead(200, {
      'Content-Type': contentTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    fs.createReadStream(filePath).pipe(response);
  });
}).listen(port, host, () => {
  console.log(`ACAREIA PRINCESS disponible en http://localhost:${port}`);
});
