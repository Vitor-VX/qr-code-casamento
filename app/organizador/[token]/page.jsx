import {notFound} from 'next/navigation';
import QRCode from 'qrcode';
import {Archive,BookHeart,CalendarHeart,Download,FileDown,Heart,Images,MonitorPlay,QrCode,Sparkles} from 'lucide-react';
import {getOwner,readProductAlbum} from '../../../lib/product-store';
import {appBase} from '../../../lib/fulfillment';
import CopyLink from '../../../components/CopyLink';
import Moderation from '../../../components/Moderation';
import Customize from '../../../components/Customize';
export const dynamic='force-dynamic';
export default async function Organizer({params}){
 const owner=await getOwner(params.token);if(!owner)notFound();
 const album=await readProductAlbum(owner.id,{includeHidden:true});if(!album)notFound();
 const url=appBase()+'/album/'+album.id;
 const qr=await QRCode.toDataURL(url,{width:1000,margin:3,color:{dark:'#3b252b',light:'#ffffff'}});
 const plan=album.tier==='pro'?'Pro':'Esencial';
 return <main className="g-shell g-organizer">
  <nav className="g-nav">
   <a className="g-brand" href="/"><span className="g-brand-mark"><Heart size={16}/></span>Miradas</a>
   <span className="g-live"><span className="g-pulse"/> Panel de organizador</span>
  </nav>

  <section className="g-hero g-hero-owner">
   <div className="g-hero-inner">
    <span className="g-eyebrow">✦ Tu celebración ✦</span>
    <h1>{album.names}</h1>
    <div className="g-ornament" aria-hidden="true"><span/><Heart size={15}/><span/></div>
    <p>Tu álbum está listo. Comparte el QR y mira llegar los recuerdos de tus invitados.</p>
    <div className="g-hero-meta">
     {album.date&&<span><CalendarHeart size={16}/> {album.date}</span>}
     <span><Sparkles size={16}/> Plan {plan}</span>
     <span><Images size={16}/> {album.entries.length} {album.entries.length===1?'recuerdo':'recuerdos'}</span>
    </div>
   </div>
  </section>

  <section className="g-wrap">
   <div className="g-dashboard">
    <article className="g-qr-card">
     <span className="g-card-kicker"><QrCode size={16}/> Código de invitados</span>
     <div className="g-qr-frame"><img src={qr} alt="Código QR del álbum"/></div>
     <h2>Escanea y comparte</h2>
     <p>Descarga el QR y colócalo en tus tarjetas de mesa. Tus invitados no necesitan descargar ninguna app.</p>
     <a className="g-primary g-primary-wide" href={qr} download="Miradas-QR.png"><Download size={18}/> Descargar QR</a>
     <CopyLink url={url}/>
    </article>

    <div className="g-owner-main">
     <div className="g-section-head">
      <span className="g-eyebrow">Todo en un solo lugar</span>
      <h2>Tu panel de celebración</h2>
     </div>
     <div className="g-action-grid">
      <a className="g-action-card g-action-featured" href={'/album/'+album.id}>
       <span className="g-action-icon"><Images size={24}/></span>
       <b>Ver la galería</b>
       <small>{album.entries.length} fotos y videos recibidos</small>
       <em>Abrir galería →</em>
      </a>
      <a className="g-action-card" href={'/telon/'+album.id} target="_blank" rel="noreferrer">
       <span className="g-action-icon"><MonitorPlay size={24}/></span>
       <b>Telón en vivo</b>
       <small>Proyecta los recuerdos durante la fiesta</small>
       <em>Abrir telón →</em>
      </a>
      <a className="g-action-card" href={'/api/plantillas?token='+encodeURIComponent(params.token)}>
       <span className="g-action-icon"><FileDown size={24}/></span>
       <b>Tarjetas para imprimir</b>
       <small>Descarga tus entregables en PDF</small>
       <em>Descargar PDF →</em>
      </a>
      <a className="g-action-card" href={'/api/organizador/'+encodeURIComponent(params.token)+'/download?format=zip'}>
       <span className="g-action-icon"><Archive size={24}/></span>
       <b>Descargar todo (ZIP)</b>
       <small>Fotos y videos originales con nombres, mesas y mensajes</small>
       <em>Descargar ZIP →</em>
      </a>
      <a className="g-action-card" href={'/api/organizador/'+encodeURIComponent(params.token)+'/download?format=pdf'}>
       <span className="g-action-icon"><BookHeart size={24}/></span>
       <b>Álbum retrospectiva PDF</b>
       <small>Portada, fotos, mensajes y corazones para guardar</small>
       <em>Descargar PDF →</em>
      </a>
      <div className="g-action-card g-action-note">
       <span className="g-action-icon"><Heart size={24}/></span>
       <b>Guarda este enlace</b>
       <small>Este es tu acceso privado de organizador. No lo compartas con invitados.</small>
      </div>
     </div>

     <ol className="g-steps">
      <li><span>1</span><div><b>Imprime tus tarjetas</b><p>Coloca el QR en cada mesa con el PDF de entregables.</p></div></li>
      <li><span>2</span><div><b>Tus invitados comparten</b><p>Escanean, eligen fotos o videos y los envían sin app.</p></div></li>
      <li><span>3</span><div><b>Revive la fiesta</b><p>Todo aparece en tu galería y en el telón en vivo.</p></div></li>
     </ol>
    </div>
   </div>

   <section className="g-mod-section" id="personalizar">
    <div className="g-section-head">
     <span className="g-eyebrow">Tu página, tu estilo</span>
     <h2>Personalizar</h2>
     <p className="g-mod-intro">Foto de portada, colores, nombres, fecha y mensaje de bienvenida — con vista previa de lo que ve el invitado al escanear el QR.</p>
    </div>
    <Customize token={params.token} album={album} guestUrl={'/album/'+album.id}/>
   </section>

   <section className="g-mod-section" id="moderar">
    <div className="g-section-head">
     <span className="g-eyebrow">Solo tú ves esta sección</span>
     <h2>Moderar recuerdos</h2>
     <p className="g-mod-intro">Los recuerdos nuevos esperan tu aprobación antes de salir en el telón. Edita nombre, mesa o mensaje, aprueba, oculta o elimina.</p>
    </div>
    <Moderation token={params.token} initialEntries={album.entries}/>
   </section>
  </section>
  <footer className="g-footer">Miradas · El segundo álbum de tu celebración</footer>
 </main>;
}
