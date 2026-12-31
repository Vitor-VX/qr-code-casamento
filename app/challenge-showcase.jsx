const photos=[
 {src:'/images/boda-1.jpg',caption:'Sonrisas espontáneas',alt:'Dos invitados sonriendo durante la celebración'},
 {src:'/images/boda-3.jpg',caption:'La fiesta desde el celular',alt:'Una invitada muestra una foto de la boda en su celular'},
 {src:'/images/boda-4.jpg',caption:'Un brindis entre amigos',alt:'Un grupo de invitados reunido en la mesa'}
];

export default function ChallengeShowcase(){
 return <section className="challenge-showcase" aria-labelledby="challenge-title">
  <div className="challenge-copy">
   <div className="kicker">Desafíos por mesa</div>
   <h2 id="challenge-title">Una tarjeta en cada mesa, <em>una fiesta llena de fotos</em></h2>
   <p>Cada mesa recibe ideas para capturar momentos especiales. Los invitados escanean el QR y sus fotos llegan al álbum de la pareja.</p>
  </div>
  <div className="challenge-collage">
   <div className="challenge-card"><img src="/miradas-pdf/page-01.jpg" alt="Tarjeta floral de la colección Miradas con espacio para el código QR" loading="lazy"/></div>
   {photos.map((p,i)=><figure className={'challenge-polaroid challenge-photo-'+i} key={p.src}>
    <img src={p.src} alt={p.alt} loading="lazy"/>
    <figcaption>{p.caption}</figcaption>
   </figure>)}
  </div>
 </section>;
}
