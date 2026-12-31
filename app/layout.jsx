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
  <script dangerouslySetInnerHTML={{__html:`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1746736240508681');fbq('track','PageView');`}}/>
  <noscript><img height="1" width="1" style={{display:'none'}} src="https://www.facebook.com/tr?id=1746736240508681&ev=PageView&noscript=1" alt=""/></noscript>
 </head><body>{children}</body></html>);
}
