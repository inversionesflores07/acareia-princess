# ACAREIA PRINCESS

Sitio del lookbook y cotizador de vestidos y materiales.

## Uso local

Ejecuta `node server.js` y visita `http://localhost:4173`. Las fotos están guardadas en `assets/`, junto con el logotipo y las fuentes Montesori.

El catálogo permite preparar cotizaciones sin cuentas ni inicio de sesión. Al pulsar «Mi selección» se abre la lista de artículos y «Llenar cotización» lleva al formulario independiente en `/cotizar`. El formulario solicita nombre, apellido, contacto, dirección y, opcionalmente, talla y medidas del vestido. Al enviarlo, el servidor genera un número aleatorio y guarda el resumen en `.private-quotes/`, carpeta que no se sirve como archivo público. La boleta se consulta en `/cotizacion?id=COT-...`; cualquiera que tenga el enlace puede ver los datos incluidos. El comprobante permite descargar una imagen PNG o un PDF, además de imprimirlo.

## Publicación en GitHub Pages

El sitio se sirve como archivos estáticos desde `https://inversionesflores07.github.io/acareia-princess/`. El flujo `.github/workflows/deploy.yml` publica automáticamente los cambios que se suban a `main`.

El catálogo abre `cotizar.html`; al preparar el mensaje, genera una boleta en `cotizacion.html` y crea un enlace único con los datos incluidos en el fragmento (`#q=...`). El fragmento lo procesa el navegador y no se envía en la solicitud HTTP. Cualquier persona que reciba ese enlace podrá ver los datos y artículos de la cotización, así que compártelo únicamente con quien corresponda.

Para trabajar localmente, ejecuta `node server.js` y visita `http://localhost:4173`. No hace falta instalar dependencias de Node para publicar; los recursos de exportación PNG/PDF ya están guardados localmente en `assets/vendor/`.

## Dependencias de exportación

Las exportaciones se procesan en el navegador con las versiones locales de `html2canvas` 1.4.1 y `jsPDF` 4.1.0 dentro de `assets/vendor/`. No requieren instalar paquetes con npm ni envían los datos de la cotización a esos proveedores.
