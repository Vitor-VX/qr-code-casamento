'use client';
import {Smartphone, Download, ShieldCheck, Images} from 'lucide-react';
import testimonials from './testimonials.json';

export function QrTableCard(){
 return <div className="qr-scene">
  <img src="/images/qr-na-mesa.png" alt="Letrero floral con código QR sobre una mesa de boda" loading="lazy"/>
 </div>;
}

export function StepPreview({gallery=false,video=false}){
 if(video)return <div className="step-preview gallery-video">
  <video src="/videos/recibe-descarga-guarda.mp4" autoPlay muted loop playsInline controls preload="metadata" aria-label="Los invitados envían"/>
 </div>;
 const photos=[1,3,4,1];
 return <div className="step-preview" aria-hidden="true">
  <div className={gallery?'mini-gallery':'mini-phone'}>
   <div className="mini-title">{gallery?'Galería de la boda':'Enviar fotos'}</div>
   <div className="mini-photos">{photos.map((p,i)=><img key={i} src={`/images/boda-${p}.jpg`} alt=""/>)}</div>
   {!gallery&&<div className="mini-send">Compartir</div>}
  </div>
 </div>;
}

export function TrustSection(){
 const messages=testimonials.filter(t=>t.image);
 return <section className="trust-section" aria-labelledby="trust-title">
  <div className="sec-head"><div className="kicker">Confianza</div>
   <h2 id="trust-title">Mensajes de la comunidad</h2>
   <p>Experiencias compartidas por nuestra comunidad de Miradas.</p>
  </div>
  {messages.length>0&&
   <div className="proof-stack">
    {messages.map((t,i)=>
     <figure className="proof-snapshot" key={t.image}>
      <img src={t.image} alt={t.alt||'Mensaje de una pareja'}/>
     </figure>
    )}
   </div>
  }
  <div className="trust-points">
   {[[Smartphone,'Sin descargar apps'],[Images,'Fotos en un solo lugar'],[Download,'Descarga en alta calidad'],[ShieldCheck,'Álbum con acceso por enlace']].map(([Icon,label])=><div key={label}><Icon size={23}/><span>{label}</span></div>)}
  </div>
 </section>;
}
