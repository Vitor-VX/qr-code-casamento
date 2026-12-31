'use client';
import {useEffect,useState} from 'react';
import {Camera,Smartphone,Sunrise,ShieldCheck,Zap,CreditCard,Video,Download,Mail,Lock,Printer,Trophy,FileArchive,Heart} from 'lucide-react';

const IMGS=['photo-1519741497674-611481863552','photo-1511285560929-80b456fea0bc','photo-1465495976277-4387d4b0b4c6','photo-1522673607200-164d1b6ce486','photo-1583939003579-730e3918a45a','photo-1520854221256-17451cc331bf','photo-1532712938310-34cb3982ef74','photo-1469371670807-013ccf25f16a','photo-1519225421980-715cb0215aed'];
const u=(i,w=600)=>`https://images.unsplash.com/${i}?w=${w}&q=75`;
const EVENTS=[['💍 Boda','El QR en cada mesa y el álbum se llena solo mientras bailan.'],['👑 XV años','Sus amigas suben cada momento y ella amanece con el álbum completo de sus XV.'],['🕊️ Bautizo','Todos los ángulos del bautizo, sin pedir fotos en el grupo familiar.'],['🎓 Graduación','La generación entera subiendo fotos a un solo álbum de graduación.'],['🎉 Otro evento','Baby shower, aniversario, cumpleaños: si hay invitados con celular, funciona.']];
const CAPS=['El QR en la mesa, listo para escanear','Cada invitado, un fotógrafo más','Amanece con la fiesta completa en tu celular'];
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
 const [count,setCount]=useState(128);
 const [ev,setEv]=useState(0);
 const [slide,setSlide]=useState(0);
 const [tier,setTier]=useState(null);
 const [method,setMethod]=useState('SPEI');
 const [email,setEmail]=useState('');
 const [paybox,setPaybox]=useState(null);
 const [busy,setBusy]=useState(false);
 const [toast,setToast]=useState('');
 const [cd,setCd]=useState('');
 useEffect(()=>{const a=setInterval(()=>setCount(c=>c+Math.floor(Math.random()*3)),2600);const b=setInterval(()=>setSlide(s=>(s+1)%3),3400);return()=>{clearInterval(a);clearInterval(b)}},[]);
 useEffect(()=>{const end=new Date('2027-01-07T23:59:59-06:00').getTime();
  const tick=()=>{const ms=end-Date.now();if(ms<=0){setCd('');return}
   const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60;
   setCd(`${d}d ${String(h).padStart(2,'0')}h ${String(m).padStart(2,'0')}m`)};
  tick();const t=setInterval(tick,30000);return()=>clearInterval(t)},[]);
 const price=tier==='pro'?499:289;
 function showToast(t){setToast(t);setTimeout(()=>setToast(''),3400)}
 async function pay(){
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){showToast('Escribe un correo válido 📧');return}
  setBusy(true);
  try{
   let sid=localStorage.getItem('miradas_sid');if(!sid){sid=Math.random().toString(36).slice(2);localStorage.setItem('miradas_sid',sid)}
   const r=await fetch('https://kendy-dossie-es.vercel.app/api/checkout',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({method,email,product:'album',tier,sid})});
   const d=await r.json();setPaybox(d);
  }catch(e){showToast('Error de conexión, intenta de nuevo')}
  setBusy(false);
 }
 return(<>
 <div className="bar">{cd?<>Asegúralo ahora y úsalo el día de tu boda · el precio sube en <b>{cd}</b></>:<>Precio de lanzamiento · <b>Esencial $289</b> · Pago único, sin mensualidad</>}</div>
 <div className="wrap">
  <header>
   <div className="logo">Miradas<span>.</span></div>
  </header>

  <div className="hero">
   <div className="kicker">1 boda · 80 invitados · 80 celulares · 80 fotógrafos</div>
   <h1>Tus invitados van a tomar <em>más de 500 fotos</em> en tu boda. ¿Cuántas van a llegar a ti?</h1>
   <p className="sub">Con Miradas, cada invitado escanea el código QR de su mesa y sus fotos y videos caen <b>directo en tu álbum</b>, en el momento. Sin app, sin registro y sin perseguir a nadie después. Lo dejas listo en 2 minutos.</p>
   <a className="btn" href="#planes">Ver planes y activar mi álbum</a>
   <div style={{marginTop:14}}><a href="/demo" style={{color:'var(--rose-d)',fontWeight:700}}>Probar la demo como invitado →</a></div>

   <div className="phone"><div className="scr">
    <video src="/videos/miradas-demo.mp4" poster="/videos/miradas-poster.jpg" controls playsInline preload="metadata" style={{width:'100%',aspectRatio:'9/16',objectFit:'cover',display:'block',background:'#241A14'}} aria-label="Cómo funciona Miradas en 39 segundos"/>
   </div></div>
   <p style={{color:'var(--muted)',fontSize:14,marginTop:10}}>▶ Mira cómo funciona en 39 segundos</p>
   <p style={{color:'var(--muted)',fontSize:11,marginTop:4}}>Música: “Autumn Day” — Kevin MacLeod (incompetech.com) · CC BY 4.0</p>

   <div className="proof">
    <span>📷 Sin app para invitados</span><span>💳 Pago único SPEI / OXXO</span><span>⚡ Activo en 2 minutos</span><span>🛡️ Garantía de 7 días</span>
   </div>

   <div className="bullets">
    <div className="b"><div className="ic"><Camera color="#B76E79"/></div><h3>El segundo álbum de tu boda</h3><p>El fotógrafo captura la ceremonia. Tus invitados capturan todo lo demás: la abuela bailando, el padrino llorando, la foto escondida que nadie te mandó.</p></div>
    <div className="b"><div className="ic"><Smartphone color="#B76E79"/></div><h3>Sin app, sin cuentas</h3><p>Escanean el QR con la cámara del celular y suben. Si tu tía sabe usar WhatsApp, sabe usar Miradas.</p></div>
    <div className="b"><div className="ic"><Sunrise color="#B76E79"/></div><h3>Amanece con todo en tu celular</h3><p>Al día siguiente abres tu álbum y ahí está la fiesta completa, contada por 80 miradas distintas.</p></div>
   </div>
  </div>

  <section style={{paddingTop:10}}>
   <div className="sec-head"><div className="kicker">No solo bodas</div><h2>¿Para qué evento lo vas a usar?</h2></div>
   <div className="events">{EVENTS.map(([t],i)=><button key={t} className={ev===i?'on':''} onClick={()=>setEv(i)}>{t}</button>)}</div>
   <p className="event-note">{EVENTS[ev][1]}</p>
  </section>

  <section>
   <div className="split">
    <img className="r" src={u(IMGS[0],900)} alt="Pareja el día de su boda"/>
    <div>
     <div className="kicker">En la fiesta</div>
     <h2>Los momentos que el fotógrafo no alcanza a ver</h2>
     <p>Tu fotógrafo es uno solo. Mientras retrata el pastel, tu abuela está bailando, tu padrino está llorando de risa y tu mejor amiga capturó el instante exacto en que se miraron.</p>
     <p>Esas fotos existen. Hoy quedan presas en celulares ajenos y se pierden entre miles de imágenes. Con el QR en la mesa, cada invitado se convierte en fotógrafo de tu historia — y todo llega a un solo álbum, esa misma noche.</p>
     <a className="btn ghost" href="/demo">Ver cómo sube un invitado</a>
    </div>
   </div>
  </section>

  <section style={{paddingTop:0}}>
   <div className="sec-head"><div className="kicker">Cómo funciona</div><h2>Listo en 2 minutos, sin complicarte</h2>
   <p>Compras, recibes tu enlace y tu QR por correo, imprimes los letreritos y los pones en las mesas. Eso es todo.</p></div>
   <div className="steps">
    <div className="step"><div className="n">1</div><h3>Activa tu álbum</h3><p>Elige tu plan, paga por SPEI u OXXO y recibe al instante tu panel, tu enlace de invitados y tu código QR.</p></div>
    <div className="step"><div className="n">2</div><h3>Pon el QR en las mesas</h3><p>Genera e imprime el letrerito desde tu panel, con sus nombres y la fecha. Un QR por mesa es suficiente.</p></div>
    <div className="step"><div className="n">3</div><h3>Recibe, descarga y guarda</h3><p>Las fotos llegan en vivo. Tu álbum queda guardado <b>3 meses después del evento (Esencial)</b> o <b>6 meses (Pro)</b>. Antes de eliminarlo te avisamos por correo para que descargues tu ZIP completo y tu PDF de retrospectiva.</p></div>
   </div>
  </section>

  <section className="dark" style={{borderRadius:34}}>
   <div className="wrap">
    <div className="sec-head"><div className="kicker" style={{color:'var(--gold)'}}>Desafíos por mesa</div>
    <h2 style={{color:'#fff'}}>Convierte cada mesa en una misión</h2>
    <p>Incluidos en el plan Pro: retos divertidos para que ningún invitado se quede sin subir fotos.</p></div>
    <div className="chal">
     <div className="c"><b>📸 La foto más emotiva</b><p>La mesa que capture el momento que haga llorar a la novia, gana.</p></div>
     <div className="c"><b>🕺 El mejor baile</b><p>Video del invitado que se robe la pista. Sin pena.</p></div>
     <div className="c"><b>👵 Tres generaciones</b><p>Abuela, mamá e hija en una sola foto. Tesoro familiar.</p></div>
     <div className="c"><b>🤫 Foto escondida</b><p>El momento que los novios no vieron… hasta abrir el álbum.</p></div>
    </div>
   </div>
  </section>

  <section>
   <div className="sec-head"><div className="kicker">Sin humo</div><h2>Pruébalo tú misma, ahora</h2>
   <p>No te pedimos que nos creas: entra a la demo, sube una foto como lo haría un invitado y mírala aparecer en el álbum de la pareja.</p></div>
   <div style={{textAlign:'center'}}>
    <a className="btn" href="/demo">Abrir demo de invitado</a>
    <a className="btn ghost" href="/panel" style={{marginLeft:8}}>Ver panel de la pareja</a>
   </div>
  </section>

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

  <section style={{paddingTop:0}}>
   <div className="value">
    <div className="kicker">Ponlo en perspectiva</div>
    <h2>Cuesta menos que un ramo de flores… y dura para siempre</h2>
    <p>El ramo se marchita en una semana. Las 500 fotos de tus invitados, con los momentos que nadie más vio, se quedan contigo toda la vida. Pago único, sin mensualidad.</p>
   </div>
  </section>

  <section id="planes" style={{paddingTop:0}}>
   <div className="sec-head"><div className="kicker">Planes</div><h2>Elige tu álbum</h2>
   <p>Ambos con QR ilimitado para mesas, subidas sin app y pago único por SPEI u OXXO.</p></div>

   <div className="slideshow">
    {IMGS.slice(1,4).map((i,idx)=><img key={i} className={slide===idx?'on':''} src={u(i,1100)} alt=""/>)}
    <div className="cap">{CAPS[slide]}</div>
   </div>

   <div className="plans">
    <div className="plan">
     <div className="plan-name script">Esencial</div>
     <div className="price">$289</div>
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
     <button className="btn ghost" onClick={()=>{setTier('esencial');setPaybox(null)}}>Quiero Esencial</button>
    </div>
    <div className="plan pro">
     <div className="tag">El favorito</div>
     <div className="plan-name script">Pro</div>
     <div className="price">$499</div>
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
     <button className="btn" onClick={()=>{setTier('pro');setPaybox(null)}}>Quiero Pro</button>
    </div>
   </div>
   <p style={{textAlign:'center',color:'var(--muted)',fontSize:14,marginTop:18}}>La diferencia es pequeña: por $210 más, tu álbum vive 6 meses y te llevas desafíos + PDF de retrospectiva.</p>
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
   <div className="guarantee">
    <div className="seal"><b>7</b><span>días</span></div>
    <div>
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
   <p>Activa el plan Pro hoy: álbum 6 meses después del evento, desafíos por mesa, ZIP completo y PDF de retrospectiva, por un solo pago de $499 MXN.</p>
   <button className="btn" onClick={()=>{setTier('pro');setPaybox(null)}}>Activar mi álbum Pro — $499</button>
   <div style={{marginTop:16}}><a href="#planes" style={{color:'#C9B8A6'}}>o ver el plan Esencial de $289</a></div>
  </div>

  <footer>Miradas<br/>Pago único SPEI / OXXO · Garantía de 7 días · Tu álbum es privado<br/><span style={{fontSize:12}}>Las imágenes de esta página son ilustrativas.</span></footer>
 </div>

 {tier&&<div className="modal open" onClick={e=>{if(e.target.className.includes('modal'))setTier(null)}}>
  <div className="sheet">
   <button className="close" onClick={()=>setTier(null)}>×</button>
   <h3>Álbum {tier==='pro'?'Pro':'Esencial'} — ${price} MXN</h3>
   <p className="muted">Pago único. Tu acceso llega por correo al confirmarse el pago.</p>
   <div className="field"><label>Tu correo (ahí llega tu álbum)</label>
    <input type="email" placeholder="tucorreo@ejemplo.com" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></div>
   <div className="field"><label>Método de pago</label>
    <div className="methods">
     <button className={method==='SPEI'?'on':''} onClick={()=>setMethod('SPEI')}>🏦 SPEI</button>
     <button className={method==='OXXO'?'on':''} onClick={()=>setMethod('OXXO')}>🏪 OXXO</button>
    </div></div>
   <button className="btn" style={{width:'100%'}} disabled={busy} onClick={pay}>{busy?'Generando tu pago…':`Generar pago de $${price} MXN`}</button>
   {paybox&&(paybox.clabe||paybox.reference?
    <div className="paybox" style={{display:'block'}}>
     {paybox.clabe?<><b>Transfiere por SPEI</b> a esta CLABE:<div className="big">{paybox.clabe}</div>Banco: <b>{paybox.bank||'—'}</b> · Monto exacto: <b>${paybox.amount} MXN</b></>
      :<><b>Paga en OXXO</b> con esta referencia:<div className="big">{paybox.reference}</div>Monto exacto: <b>${paybox.amount} MXN</b></>}
     <br/><span style={{color:'var(--muted)',fontSize:13.5}}>Al confirmarse, tu álbum llega a <b>{email}</b>. Guarda tu comprobante.</span>
    </div>
    :<div className="paybox" style={{display:'block'}}>No pudimos generar el pago en este momento. Inténtalo de nuevo en unos minutos.</div>)}
   <p style={{fontSize:12.5,color:'var(--muted)',marginTop:14,textAlign:'center'}} className="flex items-center justify-center gap-1"><ShieldCheck size={14}/> Pago procesado por XPag · Garantía de 7 días</p>
  </div>
 </div>}
 {toast&&<div className="toast show">{toast}</div>}
 </>);
}
