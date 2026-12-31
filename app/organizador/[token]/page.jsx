import {notFound} from 'next/navigation';
import QRCode from 'qrcode';
import {getOwner,readProductAlbum} from '../../../lib/product-store';
import {appBase} from '../../../lib/fulfillment';
export const dynamic='force-dynamic';
export default async function Organizer({params}){
 const owner=await getOwner(params.token);if(!owner)notFound();
 const album=await readProductAlbum(owner.id);if(!album)notFound();
 const url=appBase()+'/album/'+album.id;
 const qr=await QRCode.toDataURL(url,{width:1000,margin:4});
 return <main className="g-shell"><nav className="g-nav"><a className="g-brand" href="/">Miradas</a><span className="g-live">Panel de organizador</span></nav>
  <section className="g-hero"><span className="g-eyebrow">TU CELEBRACIÓN</span><h1>{album.names}</h1><p>Todo listo para compartir la fiesta</p></section>
  <section className="g-gallery"><div className="g-owner">
   <div><h2>Tu código QR</h2><p>Descarga el PNG y colócalo en el espacio de la plantilla al importarla en Canva.</p>
    <div className="g-owner-actions"><a className="g-primary" href={qr} download="Miradas-QR.png">Descargar QR</a>
     <a className="g-primary" href={'/api/plantillas?token='+encodeURIComponent(params.token)}>Descargar entregables PDF</a></div>
   </div><img src={qr} alt="Código QR del álbum"/>
  </div><div className="g-owner-actions"><a className="g-primary" href={'/album/'+album.id}>Abrir galería</a>
   <a className="g-primary" href={'/telon/'+album.id} target="_blank" rel="noreferrer">Abrir telón en vivo</a></div>
   <p>Fotos y videos recibidos · {album.entries.length}</p><p>Guarda este enlace de organizador para volver a tu panel.</p>
  </section></main>;
}
