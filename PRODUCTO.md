# Galería y entrega de Miradas

## Flujo

1. La página de planes crea un pedido con importe calculado en el servidor y solicita una cobranza MXN a XPag.
2. XPag envía la confirmación a `/api/webhooks/xpag`. Solo una confirmación del importe y moneda del pedido activa el álbum.
3. Se crea un álbum único y un acceso independiente para el organizador. Resend envía el enlace del panel, el QR PNG y el PDF de 13 páginas proporcionado por Miradas.
4. El organizador descarga el QR, importa el PDF en Canva y lo coloca en el espacio indicado. Conviene escanear una impresión de prueba antes de imprimir todas las mesas.
5. Los invitados abren `/album/ID` y comparten archivos de hasta 20 MiB. En modo R2 la carga va directamente al almacenamiento.
6. `/telon/ID` muestra los recuerdos en pantalla completa con rotación automática y QR. El Worker avisa a los navegadores conectados. Si no está disponible, la galería consulta cada 20 segundos.

## Configuración

Copia `.env.example` a `.env.local` para desarrollo y configura las variables equivalentes en el servidor de producción. No publiques el archivo con valores reales.

- `APP_BASE_URL` es el origen público de la aplicación. Para cobros reales debe ser HTTPS y accesible desde XPag.
- `MONGODB_URI` guarda los datos (pedidos, clientes, eventos y metadados) en el módulo `lib/models/oferta-casamento.js`; `MONGODB_DB` opcional (defecto `oferta_casamento`).
- `R2_ACCOUNT_ID`, `R2_BUCKET`, `R2_ACCESS_KEY_ID` y `R2_SECRET_ACCESS_KEY` identifican el bucket R2. Configura CORS del bucket para los orígenes de la aplicación, método PUT y encabezado Content-Type. Las lecturas usan enlaces temporales.
- `REALTIME_URL` es el origen HTTPS del Worker. `REALTIME_PUBLISH_TOKEN` debe coincidir con el secreto `PUBLISH_TOKEN` del Worker.
- `XPAG_API_BASE` es la URL base de la API habilitada en tu cuenta XPag, sin /cashin. Configura también `XPAG_CLIENT_ID` y `XPAG_CLIENT_SECRET`. La cuenta necesita MXN y los métodos contratados.
- `RESEND_API_KEY` y `RESEND_FROM` corresponden a una cuenta Resend con un remitente de dominio verificado.

El Worker está en `cloudflare/realtime`. Desde esa carpeta, con tu cuenta Cloudflare configurada, ejecuta `npx wrangler secret put PUBLISH_TOKEN` y después `npx wrangler deploy`. Copia su URL HTTPS a `REALTIME_URL`.

## Desarrollo local

Ejecuta `npm install` y `npm run dev -- --port 3001`. El panel del organizador se abre mediante el enlace recibido por correo. La creación pública de álbumes de prueba está desactivada. El checkout requiere MongoDB, XPag, Resend y una URL pública.

Para probar el circuito externo utiliza las credenciales de pruebas del proveedor y un entorno público de pruebas. La URL del webhook debe ser accesible desde XPag. El envío de correos consume la cuenta Resend configurada.

## Alcance operativo

Datos en MongoDB; archivos (entregables y uploads) en R2. El modo local sirve para desarrollo y no es almacenamiento persistente en un despliegue serverless. La publicación del Worker y la configuración de servicios son pasos externos al código. La caducidad automática de 3/6 meses, los avisos de vencimiento, el ZIP completo y la retrospectiva del plan Pro siguen pendientes de implementación antes de ofrecer esas funciones en producción.

## Referencias

- PDF de entrega: https://pub-4444ff5d5cbd4cf78d2b06626fb0e7eb.r2.dev/miradas-entregaveis.pdf

- https://developers.cloudflare.com/r2/api/s3/presigned-urls/
- https://developers.cloudflare.com/durable-objects/best-practices/websockets/
- https://xpag.global/docs/cashin/
- https://xpag.global/docs/webhooks/
- https://resend.com/docs/api-reference/emails/send-email
