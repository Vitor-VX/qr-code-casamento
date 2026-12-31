'use client';
import {useEffect,useRef,useState} from 'react';
import QRCode from 'qrcode';
import {Printer,Download,FileArchive,BellRing} from 'lucide-react';
const SAMPLE=[['photo-1519741497674-611481863552','Tía Carmen'],['photo-1511285560929-80b456fea0bc','Padrino Luis'],['photo-1465495976277-4387d4b0b4c6','Mesa 4'],['photo-1522673607200-164d1b6ce486','Prima Sofía'],['photo-1583939003579-730e3918a45a','Mesa 7'],['photo-1520854221256-17451cc331bf','Abuela Rosa'],['photo-1532712938310-34cb3982ef74','Mesa 2'],['photo-1469371670807-013ccf25f16a','Amigos del trabajo']];
export default function Panel(){
 const [names,setNames]=useState('Valeria & Diego');
 const [date,setDate]=useState('14 · 02 · 2027');
 const [code,setCode]=useState('');
 const [uploads,setUploads]=useState([]);
 const canvasRef=useRef(null);
 useEffect(()=>{
  const c=new URLSearchParams(location.search).get('code')||'';setCode(c);
  try{setUploads(JSON.parse(localStorage.getItem('miradas_uploads')||'[]'))}catch(_){}
 },[]);
 useEffect(()=>{
  if(canvasRef.current)QRCode.toCanvas(canvasRef.current,location.origin+'/demo'+(code?'?code='+encodeURIComponent(code):''),{width:210,margin:1,color:{dark:'#2B2118',light:'#ffffff'}});
 },[code]);
 return(<div className="wrap" style={{maxWidth:860}}>
  <header><div className="logo">Miradas<span>.</span><small>Panel de la pareja</small></div><a className="btn small ghost" href="/demo">Vista del invitado</a></header>
  <div style={{textAlign:'center',padding:'10px 0 4px'}}>
   <div className="script" style={{fontSize:48,color:'var(--rose-d)'}}>{names}</div>
   <p style={{color:'var(--muted)'}}>{code?'¡Pago confirmado! Este es tu álbum privado. Guarda este enlace: es tu acceso.':'Panel demo — al comprar, este es tu álbum privado con tu enlace único.'}</p>
  </div>
  <div className="stats">
   <div className="stat"><b>{120+uploads.length+SAMPLE.length}</b><span>Fotos y videos</span></div>
   <div className="stat"><b>64</b><span>Invitados</span></div>
   <div className="stat"><b>37</b><span>Mensajes</span></div>
   <div className="stat"><b>6 meses</b><span>Álbum activo (Pro)</span></div>
  </div>

  <div className="guarantee" style={{marginBottom:30}}>
   <div style={{flex:1}}>
    <h2 style={{fontSize:22,marginBottom:6}} className="flex items-center gap-2"><BellRing color="#B76E79"/> Cierre de tu álbum, sin sorpresas</h2>
    <p style={{color:'var(--muted)',fontSize:14.5}}>Tu álbum vive <b>3 meses después del evento (Esencial)</b> o <b>6 meses (Pro)</b>. Te avisamos por correo 30, 7 y 1 día antes de eliminarlo para que descargues tu ZIP completo y tu PDF de retrospectiva. Nada se borra sin aviso.</p>
   </div>
   <div style={{display:'flex',flexDirection:'column',gap:10}}>
    <button className="btn small ghost" onClick={()=>alert('Demo: al comprar, aquí descargas el ZIP con todas tus fotos y videos en alta calidad.')}><span className="flex items-center gap-2"><Download size={16}/> Descargar ZIP</span></button>
    <button className="btn small" onClick={()=>alert('Demo: el PDF de retrospectiva (Pro) se genera al cerrar tu álbum con lo mejor de la fiesta.')}><span className="flex items-center gap-2"><FileArchive size={16}/> PDF retrospectiva</span></button>
   </div>
  </div>

  <h2 style={{fontSize:26}}>Tu letrerito QR para las mesas</h2>
  <p style={{color:'var(--muted)',margin:'8px 0 16px'}}>Escribe sus nombres y la fecha e imprime el letrerito. El QR lleva directo a tu álbum de invitados.</p>
  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,maxWidth:560}}>
   <div className="field"><label>Nombres</label><input value={names} onChange={e=>setNames(e.target.value)}/></div>
   <div className="field"><label>Fecha</label><input value={date} onChange={e=>setDate(e.target.value)}/></div>
  </div>
  <button className="btn small" onClick={()=>window.print()}><span className="flex items-center gap-2"><Printer size={16}/> Imprimir letrerito</span></button>

  <div className="sign">
   <div className="script">{names}</div>
   <p style={{letterSpacing:'.2em'}}>{date}</p>
   <h3>¡Ayúdanos a capturar la fiesta! 📸</h3>
   <p>Escanea el código y sube tus fotos y videos<br/>directo a nuestro álbum. Sin app.</p>
   <canvas ref={canvasRef} style={{margin:'18px auto',width:210,height:210}}/>
   <p style={{fontSize:12}}>Miradas · El segundo álbum de tu boda</p>
  </div>

  <h2 style={{fontSize:26,marginTop:36}}>Galería del álbum</h2>
  <div className="gallery">
   {uploads.map((u,i)=><figure key={'u'+i}><img src={u.src} alt=""/><figcaption>{u.cap} · recién subida</figcaption></figure>)}
   {SAMPLE.map(([i,c])=><figure key={i}><img src={`https://images.unsplash.com/${i}?w=500&q=70`} alt=""/><figcaption>{c}</figcaption></figure>)}
  </div>
  <div style={{textAlign:'center',margin:'44px 0'}}><a className="btn" href="/#planes">Activar mi álbum desde $289 MXN</a></div>
 </div>);
}
