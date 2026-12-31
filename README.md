# Miradas — Álbum QR de boda

Álbum colaborativo con código QR para bodas y eventos: los invitados escanean el QR de su mesa y sus fotos y videos caen directo en el álbum de la pareja. Sin app, sin registro.

- **Sitio:** https://album-qr-boda-mx.vercel.app/
- **Stack:** Next.js (App Router) + React + Tailwind CSS, Google Fonts (Fraunces, Great Vibes, Inter), iconos SVG Lucide.
- **Planes:** Esencial $149 MXN / Pro $249 MXN, pago único SPEI u OXXO (checkout vía backend existente).
- **Retención:** álbum activo 3 meses (Esencial) o 6 meses (Pro) después del evento; ZIP en alta calidad y PDF de retrospectiva antes de la eliminación.

## Desarrollo

```bash
npm install
npm run dev
```

Los assets binarios de `public/` (video demo, poster, imágenes, fuentes) no viven en este repositorio: el build los descarga con `scripts/fetch-video.mjs` (variable `PUBLIC_ASSETS_URL` o URL por defecto del bundle).

Música del video demo: "Autumn Day" — Kevin MacLeod (incompetech.com), CC BY 4.0.
# Producto Miradas

Consulta [PRODUCTO.md](./PRODUCTO.md) para configurar la galería, R2, WebSocket, pagos y entrega por correo.

