'use client';
import {useEffect,useRef,useState} from 'react';
import {QrTableCard, StepPreview, TrustSection} from './landing-elements';
import DeliverableCarousel from './deliverable-carousel';
import ChallengeShowcase from './challenge-showcase';
import {Camera,Smartphone,Sunrise,ShieldCheck,Zap,CreditCard,Video,Download,Mail,Lock,Printer,Trophy,FileArchive,Heart,Play,Copy,Check,Sparkles} from 'lucide-react';

const IMGS=[1,2,3,4,4,3,1,4,2].map(i=>'/images/boda-'+i+'.jpg');
const u=i=>i;
const EVENTS=[['💍 Boda','El QR en cada mesa y el álbum se llena solo mientras bailan.'],['👑 XV años','Sus amigas suben cada momento y ella amanece con el álbum completo de sus XV.'],['🕊️ Bautizo','Todos los ángulos del bautizo, sin pedir fotos en el grupo familiar.'],['🎓 Graduación','La generación entera subiendo fotos a un solo álbum de graduación.'],['🎉 Otro evento','Baby shower, aniversario, cumpleaños: si hay invitados con celular, funciona.']];
const FAQ=[
['¿Mis invitados necesitan descargar una app?','No. Escanean el QR con la cámara del celular, se abre tu álbum en el navegador y suben fotos y videos. Sin registro y sin contraseñas.'],
['¿Cuántos invitados pueden subir fotos?','Ilimitados en ambos planes. 50 o 500 invitados: el álbum recibe todo.'],
['¿Cómo recibo mi álbum después de pagar?','Al confirmarse tu pago SPEI u OXXO, te llega un correo con tu panel de pareja, tu enlace de invitados y acceso para generar tu QR imprimible.'],
['¿Puedo pagar en OXXO?','Sí. Al activar eliges SPEI (transferencia con CLABE) u OXXO (referencia para pagar en tienda). Tu álbum se activa al confirmarse el pago.'],
['¿Cuánto tiempo queda guardado mi álbum?','Esencial: 3 meses después de tu evento. Pro: 6 meses después de tu evento. Antes de que se elimine te avisamos por correo con tiempo para descargar todo en ZIP y tu PDF de retrospectiva.'],
['¿Qué es el ZIP y el PDF de retrospectiva?','El ZIP trae todas tus fotos y videos en alta calidad. El PDF de retrospectiva (Pro) es un álbum de recuerdo con las mejores fotos, mensajes de invitados y los números de tu fiesta, para guardar para siempre.'],
['¿Las fotos pierden calidad como en WhatsApp?','No. Se guardan y descargan en alta calidad, tal como salieron del celular de tu invitado.'],
['¿Sirve para XV años u otros eventos?','Sí: bodas, XV años, bautizos, graduaciones, baby showers y aniversarios. El QR funciona igual.'],
['¿Qué pasa si no me gusta?','Tienes 7 días de garantía: escríbenos y te devolvemos tu dinero, sin preguntas incómodas.']];

export default function Page(){
 const videoRef=useRef(null);
 const [videoStarted,setVideoStarted]=useState(false);
 const [ev,setEv]=useState(0);
 const [tier,setTier]=useState(null);
 const [method,setMethod]=useState('SPEI');
 const [email,setEmail]=useState('');
 const [eventNames,setEventNames]=useState('');
 const [eventDate,setEventDate]=useState('');
 const [paybox,setPaybox]=useState(null);
 const [busy,setBusy]=useState(false);
 const [copied,setCopied]=useState(false);
 const [toast,setToast]=useState('');
 const [seconds,setSeconds]=useState(900);
 useEffect(()=>{if(typeof window!=='undefined'&&window.fbq)window.fbq('track','ViewContent',{content_name:'Miradas Album QR',content_type:'product'});const end=Date.now()+900000;
  const tick=()=>setSeconds(Math.max(0,Math.ceil((end-Date.now())/1000)));
  tick();const t=setInterval(tick,1000);return()=>clearInterval(t)},[]);
 const cd=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
 const price=tier==='pro'?249:149;
 function playPresentation(){
  const video=videoRef.current;if(!video)return;
  video.muted=false;
  setVideoStarted(true);
  video.play().catch(()=>setVideoStarted(false));
 }
 function chooseTier(t){if(!seconds){showToast('La oferta terminó. Recarga la página para iniciar otra visita.');return}setTier(t);setPaybox(null);setCopied(false);if(typeof window!=='undefined'&&window.fbq)window.fbq('track','InitiateCheckout',{content_name:'Miradas '+t,value:t==='pro'?249:149,currency:'MXN'})}
 function showToast(t){setToast(t);setTimeout(()=>setToast(''),3400)}
 async function pay(){
  if(!seconds){showToast('La oferta de esta visita terminó. Recarga la página.');return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){showToast('Escribe un correo válido 📧');return}
  setBusy(true);
  try{
   if(!eventNames.trim()){showToast('Escribe los nombres de la pareja.');setBusy(false);return}
   const r=await fetch('/api/checkout',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({method,email,tier,names:eventNames,date:eventDate})});
   const d=await r.json();if(!r.ok)throw Error(d.error);setCopied(false);setPaybox(d);
  }catch(e){showToast(e.message||'Error de conexión, intenta de nuevo')}
  setBusy(false);
 }
 const paymentCode=paybox?.clabe||paybox?.reference||'';
 async function copyPaymentCode(){
  try{await navigator.clipboard.writeText(paymentCode)}
  catch{const ta=document.createElement('textarea');ta.value=paymentCode;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}
  setCopied(true);showToast(paybox?.clabe?'CLABE copiada':'Referencia copiada');setTimeout(()=>setCopied(false),2600);
 }
 return(<>
 <div className="bar"><span>Reserva hoy y úsalo el día de tu evento</span><span className="bar-timer">⏳ Esta oferta vence en <b>{seconds ? cd : "Finalizada"}</b></span></div>
 <div className="wrap">
  <header>
   <div className="logo"><Camera size={20} strokeWidth={1.4}/> MIRADAS</div>
  </header>

  <div className="hero">
   <h1>El código QR que convierte a cada invitado en <em>fotógrafo de tu boda</em></h1>
   <p className="sub">Configúralo en 2 minutos, ponlo en las mesas y recibe las fotos durante la fiesta. Cada invitado las envía desde su celular, sin descargar nada.</p>
   <a className="btn" href="#planes">Quiero las fotos de mis invitados</a>

   <div className="phone"><div className="scr">
    {!videoStarted&&<button className="hero-video-poster" onClick={playPresentation} aria-label="Ver cómo funciona Miradas, 40 segundos con audio">
     <img src="/images/miradas-video-capa.jpg" alt=""/>
     <span className="hero-video-shade"/>
     <span className="hero-video-play"><Play size={28} fill="currentColor"/></span>
     <span className="hero-video-label"><strong>Mira cómo funciona</strong><small>40 segundos · Con audio</small></span>
    </button>}
    <video ref={videoRef} src="/videos/miradas-remotion-boda-1080.mp4" controls playsInline preload="none" className={videoStarted?'hero-video-active':'hero-video-hidden'} onEnded={()=>{if(videoRef.current)videoRef.current.currentTime=0;setVideoStarted(false)}} aria-label="Presentación de Miradas"/>
   </div></div>

   <div className="hero-benefits">
    <ul>
     <li>Cada mesa recibe retos de fotografía para completar</li>
     <li>Vive la fiesta desde la mirada de quienes amas</li>
     <li>Guarda las fotos junto con los mensajes de quienes estuvieron ahí</li>
    </ul>
    <p>Compra hoy y úsalo en la fecha de tu evento, sea <strong>dentro de 2 semanas o dentro de 2 años.</strong></p>
   </div>
  </div>

  <section style={{paddingTop:10}}>
   <div className="sec-head"><div className="kicker">No solo bodas</div><h2>¿Para qué evento lo vas a usar?</h2></div>
   <div className="events">{EVENTS.map(([t],i)=><button key={t} className={ev===i?'on':''} onClick={()=>setEv(i)}>{t}</button>)}</div>
   <p className="event-note">{EVENTS[ev][1]}</p>
  </section>

  <section>
   <div className="split">
    <video className="r wedding-moment-video" src="/videos/momentos-de-boda.mp4" autoPlay muted loop playsInline controls preload="metadata" aria-label="Momentos de la celebración"/>
    <div>
     <div className="kicker">En la fiesta</div>
     <h2>Los momentos que el fotógrafo no alcanza a ver</h2>
     <p>Tu fotógrafo es uno solo. Mientras retrata el pastel, tu abuela está bailando, tu padrino está llorando de risa y tu mejor amiga capturó el instante exacto en que se miraron.</p>
     <p>Esas fotos existen. Hoy quedan presas en celulares ajenos y se pierden entre miles de imágenes. Con el QR en la mesa, cada invitado se convierte en fotógrafo de tu historia — y todo llega a un solo álbum, esa misma noche.</p>
     <a className="btn ghost" href="#planes">Ver planes</a>
    </div>
   </div>
  </section>

  <section style={{paddingTop:0}}>
   <div className="sec-head"><div className="kicker">Cómo funciona</div><h2>Listo en 2 minutos, sin complicarte</h2>
   <p>Compras, recibes tu enlace y tu QR por correo, imprimes los letreritos y los pones en las mesas. Eso es todo.</p></div>
   <div className="steps">
    <div className="step"><QrTableCard/><div className="n">1</div><h3>Pon el QR en las mesas</h3><p>Activa tu álbum e imprime el letrerito desde tu panel, con sus nombres y la fecha. Un QR por mesa es suficiente.</p></div>
    <div className="step"><StepPreview video/><div className="n">2</div><h3>Los invitados envían</h3><p>Escanean el código con la cámara y eligen sus fotos y videos para compartirlos durante la fiesta.</p></div>
    <div className="step"><StepPreview gallery/><div className="n">3</div><h3>Recibe, descarga y guarda</h3><p>Las fotos llegan en vivo. Tu álbum queda guardado <b>3 meses después del evento (Esencial)</b> o <b>6 meses (Pro)</b>. Antes de eliminarlo te avisamos por correo para que descargues tu ZIP completo y tu PDF de retrospectiva.</p></div>
   </div>
  </section>

  <ChallengeShowcase/>

  <DeliverableCarousel/>
  <TrustSection/>
  <section style={{paddingTop:0}}>
   <div className="sec-head"><div className="kicker">Beneficios</div><h2>Todo lo que incluye tu álbum</h2></div>
   <div className="bens">
    {[[Smartphone,'Sin app ni registro','El invitado escanea y sube. Cero descargas, cero contraseñas.'],
      [Zap,'En vivo, esa misma noche','Cada foto aparece en tu álbum al instante, mientras la fiesta sigue.'],
      [Video,'Fotos y videos','No solo imágenes: los videos del baile, del brindis y del ramo también llegan.'],
      [Download,'Descarga ZIP en alta calidad','Todo tu álbum en un ZIP, sin compresión de WhatsApp, antes de que cierre.'],
      [Mail,'Mensajes de tus invitados','Cada subida puede llevar un mensaje para ustedes. Se lee increíble al día siguiente.'],
      [Lock,'Privado, solo para ustedes','Tu álbum no es público: solo entra quien tiene tu enlace o tu QR.']]
     .map(([Icon,t,d])=><div className="ben" key={t}><div className="ic"><Icon color="#B76E79"/></div><div><h3>{t}</h3><p>{d}</p></div></div>)}
   </div>
  </section>

  <section className="perspective-section">
   <div className="kicker">Perspectiva</div>
   <h2>¿Cuánto vale <em>revivir ese día?</em></h2>
   <p>Vas a pasar meses planeando. El vestido, la decoración, el banquete, el fotógrafo. Todo para que el día sea perfecto.</p>
   <p>Miradas reúne cada momento en un solo lugar y cuesta menos que el ramo. Dentro de 10, 20 o 30 años, todavía tendrás cada abrazo, cada lágrima y cada risa de ese día.</p>
  </section>

  <section id="planes" style={{paddingTop:0}}>
   <div className="sec-head"><div className="kicker">Planes</div><h2>Elige el plan ideal para <em>tu boda</em></h2>
   <p>Ambos con QR ilimitado para mesas, subidas sin app y pago único por SPEI u OXXO.</p></div>

   <div className="plans">
    <div className="plan">
     <div className="plan-name script">Esencial</div>
     <div className="price">$149</div>
     <div className="once">Pago único · sin mensualidad</div>
     <ul>
      <li>Álbum QR, invitados ilimitados</li>
      <li>Sin app: escanean y suben</li>
      <li>Fotos y videos en vivo</li>
      <li>Activo 3 meses tras tu evento</li>
      <li className="hl">🎁 Bonus: letreritos QR imprimibles</li>
      <li className="hl">🎁 Bonus: ZIP en alta calidad</li>
      <li>💬 Soporte por correo</li>
     </ul>
    <button className="btn ghost" onClick={()=>chooseTier('esencial')}>Quiero Esencial</button>
    </div>
    <div className="plan pro">
     <div className="tag">El favorito</div>
     <div className="plan-name script">Pro</div>
     <div className="price">$249</div>
     <div className="once">Pago único · sin mensualidad</div>
     <ul>
      <li>Todo lo del Esencial</li>
      <li>Fotos en vivo en la pantalla</li>
      <li>Activo 6 meses tras tu evento</li>
      <li className="hl">🎁 Bonus: desafíos por mesa</li>
      <li className="hl">🎁 Bonus: PDF de retrospectiva</li>
      <li className="hl">🎁 Bonus: letreritos + ZIP HD</li>
      <li>💬 Soporte prioritario</li>
     </ul>
    <button className="btn" onClick={()=>chooseTier('pro')}>Quiero Pro</button>
    </div>
   </div>
   <p style={{textAlign:'center',color:'var(--muted)',fontSize:14,marginTop:18}}>La diferencia es pequeña: por $100 más, tu álbum vive 6 meses y te llevas desafíos + PDF de retrospectiva.</p>
  </section>

  <section style={{paddingTop:0}}>
   <div className="sec-head"><div className="kicker">Bonus incluidos</div><h2>Y además te llevas esto</h2></div>
   <div className="bonus">
    <div className="bo"><div className="free">Incluido</div><h3 className="flex items-center gap-2"><Printer size={19} color="#B76E79"/> Letreritos QR para mesas</h3><p>Diseño listo para imprimir con sus nombres y fecha, generado desde tu panel.</p></div>
    <div className="bo"><div className="free">Incluido en Pro</div><h3 className="flex items-center gap-2"><Trophy size={19} color="#B76E79"/> Desafíos por mesa</h3><p>Retos que disparan la participación: la foto emotiva, el mejor baile, tres generaciones.</p></div>
    <div className="bo"><div className="free">Incluido en Pro</div><h3 className="flex items-center gap-2"><FileArchive size={19} color="#B76E79"/> ZIP + PDF de retrospectiva</h3><p>Antes de que tu álbum se elimine te avisamos y descargas todo: ZIP en alta calidad y PDF con lo mejor de la fiesta.</p></div>
   </div>
  </section>

  <section style={{paddingTop:0}}>
   <div className="guarantee guarantee-card">
    <div className="guarantee-medallion" aria-label="Garantía de 7 días"><ShieldCheck size={23} strokeWidth={1.6}/><b>7</b><span>días</span></div>
    <div>
     <div className="guarantee-kicker">Garantía Miradas</div>
     <h2 style={{fontSize:26,marginBottom:8}}>Pruébalo 7 días, sin riesgo</h2>
     <p style={{color:'var(--muted)'}}>Activa tu álbum, pruébalo con tu familia y si no te encanta, escríbenos dentro de los 7 días y te devolvemos tu dinero. Así de simple: el riesgo lo corremos nosotros, no tú.</p>
    </div>
   </div>
  </section>

  <section style={{paddingTop:0}}>
   <div className="sec-head"><div className="kicker">Preguntas frecuentes</div><h2>Lo que todas preguntan</h2></div>
   <div className="faq">{FAQ.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>

  <div className="final">
   <div className="script" style={{fontSize:40,color:'var(--gold)'}}>Tu fiesta, contada por todos</div>
   <h2>No dejes que las mejores fotos de tu boda se pierdan en celulares ajenos</h2>
   <p>Activa el plan Pro hoy: álbum 6 meses después del evento, desafíos por mesa, ZIP completo y PDF de retrospectiva, por un solo pago de $249 MXN.</p>
   <button className="btn" onClick={()=>chooseTier('pro')}>Activar mi álbum Pro — $249</button>
   <div style={{marginTop:16}}><a href="#planes" style={{color:'#C9B8A6'}}>o ver el plan Esencial de $149</a></div>
  </div>

  <footer>Miradas<br/>Pago único SPEI / OXXO · Garantía de 7 días · Tu álbum es privado<br/><span style={{fontSize:12}}>Las imágenes de esta página son ilustrativas.</span></footer>
 </div>

 {tier&&<div className="modal open" onClick={e=>{if(e.target.className.includes('modal'))setTier(null)}}>
  <div className={`sheet ${paymentCode?'sheet-success':''}`}>
   <button className="close" onClick={()=>setTier(null)} aria-label="Cerrar">×</button>
   {paymentCode?<div className="checkout-success">
    <div className="confetti" aria-hidden="true">{Array.from({length:42}).map((_,i)=><span key={i} style={{'--x':`${(i*37)%100}%`,'--y':`${(i*53)%190}px`,'--d':`${(i%9)*0.09}s`,'--r':`${(i*47)%360}deg`,'--c':['#B76E79','#C9A24B','#7A9B76','#E8B4B8','#F3D27A'][i%5]}}/>)}</div>
    <div className="success-badge"><Sparkles size={18}/> Pago generado</div>
    <h3>¡Ya casi es tuyo!</h3>
    <p className="muted success-intro">{paybox.clabe?'Transfiere el monto exacto a esta CLABE exclusiva.':'Paga el monto exacto en OXXO con esta referencia exclusiva.'}</p>
    <div className="payment-code-card">
     <span>{paybox.clabe?'Tu CLABE SPEI exclusiva':'Tu referencia OXXO exclusiva'}</span>
     <strong>{paymentCode}</strong>
     <button className={`copy-code ${copied?'copied':''}`} onClick={copyPaymentCode}>{copied?<><Check size={19}/> ¡Copiada!</>:<><Copy size={19}/> {paybox.clabe?'Copiar CLABE':'Copiar referencia'}</>}</button>
    </div>
    <div className="payment-details">
     <div><span>Plan</span><b>{tier==='pro'?'Pro':'Esencial'}</b></div>
     <div><span>Monto exacto</span><b>${paybox.amount} MXN</b></div>
     {paybox.bank&&<div><span>Banco</span><b>{paybox.bank}</b></div>}
     {paybox.beneficiary&&<div><span>Beneficiario</span><b>{paybox.beneficiary}</b></div>}
    </div>
    {paybox.barcode&&<img className="payment-barcode" src={paybox.barcode} alt="Código de barras OXXO"/>}
    <p className="success-note">Al confirmarse el pago, tu álbum llegará a <b>{email}</b>. Guarda tu comprobante.</p>
   </div>:<>
   <h3>Álbum {tier==='pro'?'Pro':'Esencial'} — ${price} MXN</h3>
   <p className="muted">Pago único. Tu acceso llega por correo al confirmarse el pago.</p>
   <div className="field"><label>Tu correo (ahí llega tu álbum)</label>
    <input type="email" placeholder="tucorreo@ejemplo.com" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></div>
   <div className="field"><label>Nombres de la pareja</label>
    <input value={eventNames} maxLength={80} placeholder="Valeria & Diego" onChange={e=>setEventNames(e.target.value)}/></div>
   <div className="field"><label>Fecha del evento (opcional)</label>
    <input type="date" value={eventDate} onChange={e=>setEventDate(e.target.value)}/></div>
   <div className="field"><label>Método de pago</label>
    <div className="methods">
     <button className={method==='SPEI'?'on':''} onClick={()=>setMethod('SPEI')}>🏦 SPEI</button>
     <button className={method==='OXXO'?'on':''} onClick={()=>setMethod('OXXO')}>🏪 OXXO</button>
    </div></div>
   <button className="btn" style={{width:'100%'}} disabled={busy} onClick={pay}>{busy?'Generando tu pago…':`Generar pago de $${price} MXN`}</button>
   {paybox&&<div className="paybox" style={{display:'block'}}>No pudimos generar el pago en este momento. Inténtalo de nuevo en unos minutos.</div>}
   </>}
   <p style={{fontSize:12.5,color:'var(--muted)',marginTop:14,textAlign:'center'}} className="flex items-center justify-center gap-1"><ShieldCheck size={14}/> Pago procesado por XPag · Garantía de 7 días</p>
  </div>
 </div>}
 {toast&&<div className="toast show">{toast}</div>}
 </>);
}
