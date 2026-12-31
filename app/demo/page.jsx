'use client';
import {useState} from 'react';
import {Camera} from 'lucide-react';
const SAMPLE=[['photo-1519741497674-611481863552','Tía Carmen · ¡Hermosos!'],['photo-1511285560929-80b456fea0bc','Padrino Luis'],['photo-1465495976277-4387d4b0b4c6','Mesa 4 · El brindis'],['photo-1522673607200-164d1b6ce486','Prima Sofía'],['photo-1583939003579-730e3918a45a','Mesa 7'],['photo-1520854221256-17451cc331bf','Abuela Rosa ❤']];
export default function Demo(){
 const [name,setName]=useState('');const [msg,setMsg]=useState('');
 const [items,setItems]=useState(SAMPLE.map(([i,c])=>({src:`https://images.unsplash.com/${i}?w=500&q=70`,cap:c,video:false})));
 const [toast,setToast]=useState('');
 function onFiles(e){
  const files=[...e.target.files];if(!files.length)return;
  const who=name.trim()||'Invitado';
  files.forEach(file=>{
   const url=URL.createObjectURL(file);
   setItems(prev=>[{src:url,cap:who+(msg.trim()?' · '+msg.trim():''),video:file.type.startsWith('video')},...prev]);
   if(file.type.startsWith('image')&&file.size<900000){
    const r=new FileReader();r.onload=()=>{try{const a=JSON.parse(localStorage.getItem('miradas_uploads')||'[]');a.unshift({src:r.result,cap:who});localStorage.setItem('miradas_uploads',JSON.stringify(a.slice(0,12)))}catch(_){}};r.readAsDataURL(file);
   }
  });
  setToast('¡Gracias! Ya está en el álbum 🤍');setTimeout(()=>setToast(''),3200);e.target.value='';
 }
 return(<div className="wrap" style={{maxWidth:760}}>
  <header><div className="logo">Miradas<span>.</span><small>Álbum QR de boda</small></div><a className="btn small ghost" href="/">Quiero el mío</a></header>
  <div style={{textAlign:'center',padding:'18px 0 6px'}}>
   <div className="script" style={{fontSize:52,color:'var(--rose-d)'}}>Valeria &amp; Diego</div>
   <p style={{color:'var(--muted)'}}>¡Gracias por venir! Sube tus fotos y videos de la fiesta directo a nuestro álbum. Sin app, así de fácil. 🤍</p>
  </div>
  <div className="field" style={{marginTop:20}}><label>Tu nombre</label><input placeholder="Ej. Tía Carmen" value={name} onChange={e=>setName(e.target.value)}/></div>
  <div className="field"><label>Mensaje para los novios (opcional)</label><input placeholder="¡Que sean muy felices!" value={msg} onChange={e=>setMsg(e.target.value)}/></div>
  <label className="upload" htmlFor="fileInput">
   <Camera size={40} color="#B76E79" style={{margin:'0 auto 8px'}}/>
   <b>Toca para subir fotos o videos</b>
   <p>Puedes elegir varias de una vez · Demo: se quedan en este dispositivo</p>
  </label>
  <input id="fileInput" type="file" accept="image/*,video/*" multiple hidden onChange={onFiles}/>
  <div className="stats">
   <div className="stat"><b>{122+items.length}</b><span>Fotos</span></div>
   <div className="stat"><b>64</b><span>Invitados</span></div>
   <div className="stat"><b>37</b><span>Mensajes</span></div>
  </div>
  <h2 style={{fontSize:26,marginTop:10}}>Álbum en vivo</h2>
  <div className="gallery">{items.map((it,i)=><figure key={i}>{it.video?<video src={it.src} muted playsInline controls/>:<img src={it.src} alt=""/>}<figcaption>{it.cap}</figcaption></figure>)}</div>
  <div style={{textAlign:'center',margin:'44px 0'}}>
   <p style={{color:'var(--muted)',marginBottom:14}}>¿Te casas pronto? Ten tu propio álbum QR.</p>
   <a className="btn" href="/#planes">Ver planes desde $289 MXN</a>
  </div>
  {toast&&<div className="toast show">{toast}</div>}
 </div>);
}
