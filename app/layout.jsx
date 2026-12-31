import './globals.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/italiana/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import './landing.css';
import './experience.css';
import './gallery.css';
export const metadata={title:'Miradas — El segundo álbum de tu boda | Álbum QR sin app',description:'Tus invitados escanean el QR de la mesa y sus fotos y videos caen directo en tu álbum. Sin app, sin pedir fotos después. Pago único SPEI u OXXO.'};
export default function RootLayout({children}){
 return(<html lang="es-MX"><head>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;1,500&family=Great+Vibes&family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet"/>
  {/* Pixel Meta: reemplazar PIXEL_ID cuando exista pixel propio de Miradas */}
 </head><body>{children}</body></html>);
}
