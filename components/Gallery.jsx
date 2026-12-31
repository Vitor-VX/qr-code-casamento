'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import QRCode from 'qrcode';
import {Camera,Images,Upload,Heart,Maximize,Radio,X,ChevronLeft,ChevronRight,Check,ImagePlus,CalendarHeart,Sparkles,Play} from 'lucide-react';

const LIMIT=20*1024*1024;
const ACCEPT='image/jpeg,image/png,image/webp,video/mp4,video/quicktime,video/webm';
const allowed=new Set(ACCEPT.split(','));

export default function Gallery({id,screen=false}){
 const endpoint='/api/albums/'+encodeURIComponent(id);
 const [album,setAlbum]=useState(null),[error,setError]=useState(''),[connected,setConnected]=useState(false);
 const [files,setFiles]=useState([]),[name,setName]=useState(''),[message,setMessage]=useState('');
 const [busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[progress,setProgress]=useState('');
 const [open,setOpen]=useState(false),[selected,setSelected]=useState(null),[qr,setQr]=useState(''),[drag,setDrag]=useState(false);
 const input=useRef(null),alive=useRef(true);
 const load=useCallback(async()=>{
  try{
   const r=await fetch(endpoint,{cache:'no-store'}),data=await r.json();
   if(!r.ok)throw Error(data.error||'Álbum no encontrado.');
   if(alive.current){setAlbum(data);setError('')}
  }catch(e){if(alive.current)setError(e.message||'No se pudo abrir el álbum.')}
 },[endpoint]);
 useEffect(()=>{
  alive.current=true;load();
  const timer=setInterval(load,20000);
  QRCode.toDataURL(location.origin+'/album/'+id,{margin:2,width:240}).then(setQr).catch(()=>{});
  return()=>{alive.current=false;clearInterval(timer)};
 },[load,id]);
 const realtime=album?.realtimeUrl;
 useEffect(()=>{
  if(!realtime)return;
  let socket,retry,stopped=false;
  function connect(){
   if(stopped)return;
   socket=new WebSocket(realtime);
   socket.onopen=()=>{setConnected(true);load()};
   socket.onmessage=()=>load();
   socket.onclose=()=>{setConnected(false);if(!stopped)retry=setTimeout(connect,3000)};
   socket.onerror=()=>socket.close();
  }
  connect();return()=>{stopped=true;clearTimeout(retry);socket?.close()};
 },[realtime,load]);
 useEffect(()=>{
  if(!screen||!album?.entries?.length)return;
  const t=setInterval(()=>setSelected(i=>i===null?0:(i+1)%album.entries.length),6000);
  return()=>clearInterval(t);
 },[screen,album?.entries?.length]);
 useEffect(()=>{
  if(selected===null||screen)return;
  const onKey=e=>{
   if(e.key==='Escape')setSelected(null);
   const total=album?.entries?.length||0;if(!total)return;
   if(e.key==='ArrowLeft')setSelected(i=>i===null?null:(i-1+total)%total);
   if(e.key==='ArrowRight')setSelected(i=>i===null?null:(i+1)%total);
  };
  addEventListener('keydown',onKey);return()=>removeEventListener('keydown',onKey);
 },[selected,screen,album?.entries?.length]);
 function choose(list){
  const next=Array.from(list||[]);
  if(next.some(f=>!allowed.has(f.type)||!f.size||f.size>LIMIT)){setNotice('Usa JPG, PNG, WebP o video compatible de hasta 20 MB por archivo.');return}
  setFiles(next);setNotice('');
 }
 async function json(body){
  const r=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  const data=await r.json();if(!r.ok)throw Error(data.error||'No se pudo subir.');return data;
 }
 async function upload(e){
  e.preventDefault();if(!files.length||busy)return;
  setBusy(true);setNotice('');let done=0;
  try{
   for(const file of files){
    setProgress((done+1)+' de '+files.length);
    const prep=await json({action:'prepare',type:file.type,size:file.size});
    if(prep.mode==='r2'){
     const put=await fetch(prep.url,{method:'PUT',headers:{'Content-Type':file.type},body:file});
     if(!put.ok)throw Error('No se pudo transferir el archivo.');
     await json({action:'complete',uploadId:prep.uploadId,type:file.type,size:file.size,name,message});
    }else{
     const form=new FormData();form.append('file',file);form.append('name',name);form.append('message',message);
     const r=await fetch(endpoint,{method:'POST',body:form});const data=await r.json();
     if(!r.ok)throw Error(data.error||'No se pudo subir.');
    }
    done++;
   }
   setFiles([]);setMessage('');if(input.current)input.current.value='';
   setNotice('¡Listo! Tus recuerdos ya están en la galería.');await load();
  }catch(e){setFiles(files.slice(done));setNotice(e.message+' '+(done?done+' archivo(s) enviados.':''));await load()}
  finally{setBusy(false);setProgress('')}
 }
 const entries=album?.entries||[];
 const media=item=>item.url||endpoint+'/media/'+item.filename;
 const current=selected===null?null:entries[selected];
 function view(item){
 return item.type.startsWith('video/')?<video src={media(item)} controls={!screen} autoPlay={screen} muted={screen} playsInline/>:<img src={media(item)} alt={'Recuerdo de '+item.name}/>;
 }
 if(error&&!album)return <main className="g-shell"><div className="g-empty"><Heart/><h1>No encontramos este álbum</h1><p>{error}</p><button onClick={load}>Intentar de nuevo</button></div></main>;
 if(!album)return <main className="g-shell"><div className="g-empty">Cargando la celebración…</div></main>;
 if(screen)return <main className="g-screen">
  {current&&current.type.startsWith('image/')&&<div className="g-screen-backdrop" style={{backgroundImage:'url('+media(current)+')'}}/>}
  <div className="g-screen-media">{current?view(current):<div className="g-screen-empty">
    <span className="g-screen-rings"><Heart size={30}/></span>
    <span className="g-eyebrow">Miradas · En vivo</span>
    <h1>{album.names}</h1>
    <p>Escanea el código de tu mesa y comparte el primer recuerdo de la fiesta.</p>
   </div>}</div>
  <div className="g-screen-top"><span className="g-screen-brand"><Heart size={16}/> Miradas</span>
   <span className="g-screen-live"><span className="g-pulse"/> En vivo{entries.length?' · '+entries.length+' recuerdos':''}</span></div>
  <div className="g-screen-info"><div className="g-screen-caption">
    <span className="g-eyebrow">✦ Álbum de la celebración ✦</span><h1>{album.names}</h1>
    {current?<p>{current.message||('Recuerdo compartido por '+current.name)}<small>— {current.name}</small></p>:<p>Esperando los primeros recuerdos…</p>}
   </div>
   {qr&&<div className="g-screen-qr"><img src={qr} alt="Código QR del álbum"/><b>Escanea y comparte</b><span>Sin descargar una app</span></div>}</div>
  <button className="g-full" onClick={()=>document.documentElement.requestFullscreen?.()}><Maximize size={17}/> Pantalla completa</button>
 </main>;
 return <main className="g-shell">
  <nav className="g-nav">
   <a href="/" className="g-brand"><span className="g-brand-mark"><Heart size={16}/></span>Miradas</a>
   <span className="g-live"><span className="g-pulse"/> {connected?'En vivo':'Galería compartida'}</span>
  </nav>
  <section className="g-hero">
   <div className="g-hero-inner">
    <span className="g-eyebrow">✦ Álbum de la celebración ✦</span>
    <h1>{album.names}</h1>
    <div className="g-ornament" aria-hidden="true"><span/><Heart size={15}/><span/></div>
    <p>La fiesta, vista desde tus ojos. Comparte tus fotos y videos y forma parte del segundo álbum.</p>
    {album.date&&<div className="g-date-pill"><CalendarHeart size={16}/> {album.date}</div>}
    <div className="g-hero-actions">
     <button className="g-primary g-primary-big" onClick={()=>{setOpen(true);setNotice('')}}><Camera size={20}/> Enviar fotos</button>
     <a className="g-secondary" href="#galeria"><Images size={19}/> Ver la galería</a>
    </div>
    <div className="g-hero-note"><Sparkles size={14}/> Sin descargar una app · Fotos y videos · Hasta 20 MB por archivo</div>
   </div>
  </section>
  <section className="g-gallery" id="galeria">
   <div className="g-heading">
    <div><span className="g-eyebrow">Recuerdos compartidos</span><h2>La galería</h2></div>
    <span className="g-count"><Images size={16}/> {entries.length} {entries.length===1?'recuerdo':'recuerdos'}</span>
   </div>
   {!entries.length?<div className="g-empty">
     <span className="g-empty-icon"><ImagePlus size={30}/></span>
     <h3>La historia empieza aquí</h3>
     <p>Todavía no hay fotos. Sé la primera mirada de la celebración y comparte un momento inolvidable.</p>
     <button className="g-primary" onClick={()=>setOpen(true)}><Camera size={18}/> Subir el primer recuerdo</button>
    </div>:
    <div className="g-grid">{entries.map((item,i)=><button className="g-tile" key={item.id} onClick={()=>setSelected(i)}>
     {item.type.startsWith('video/')?<><video src={media(item)} muted playsInline preload="metadata"/><span className="g-tile-play"><Play size={18}/></span></>:<img src={media(item)} alt={'Recuerdo de '+item.name} loading="lazy"/>}
     <span className="g-tile-name">{item.name}</span></button>)}</div>}
  </section>
  <div className="g-sticky-bar">
   <a href="#galeria"><Images size={19}/> Galería</a>
   <button onClick={()=>{setOpen(true);setNotice('')}}><Camera size={19}/> Enviar fotos</button>
  </div>
  {open&&<div className="g-overlay" onClick={()=>!busy&&setOpen(false)}><section className="g-dialog" role="dialog" aria-modal="true" aria-label="Compartir recuerdos" onClick={e=>e.stopPropagation()}>
   <button type="button" className="g-close" onClick={()=>setOpen(false)} disabled={busy} aria-label="Cerrar"><X size={22} strokeWidth={2.6}/></button>
   <span className="g-eyebrow">✦ Tu mirada cuenta ✦</span><h2>Enviar fotos</h2><p>Elige tus mejores fotos o videos de la celebración. Aparecerán en la galería al instante.</p>
   <form onSubmit={upload}>
    <label className={'g-drop '+(drag?'drag':'')} onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);choose(e.dataTransfer.files)}}>
     <Upload size={25}/><b>Seleccionar archivos</b><small>Arrastra aquí o toca para elegir · máximo 20 MB</small>
     <input ref={input} type="file" accept={ACCEPT} multiple onChange={e=>choose(e.target.files)} disabled={busy}/>
    </label>
    {!!files.length&&<ul className="g-files">{files.map((f,i)=><li key={i}><Check size={15}/> {f.name}</li>)}</ul>}
    <label>Tu nombre <input value={name} onChange={e=>setName(e.target.value)} maxLength={80} placeholder="Invitado"/></label>
    <label>Mensaje opcional <textarea value={message} onChange={e=>setMessage(e.target.value)} maxLength={500} placeholder="Una nota para la pareja"/></label>
    <button className="g-primary" disabled={busy||!files.length}>{busy?'Enviando '+progress:'Enviar a la galería'}</button>
    {notice&&<p role="status">{notice}</p>}
   </form>
  </section></div>}
  {current&&<div className="g-overlay g-lightbox" role="dialog" aria-modal="true" aria-label="Recuerdo" onClick={()=>setSelected(null)}>
   <button type="button" className="g-close" onClick={e=>{e.stopPropagation();setSelected(null)}} aria-label="Cerrar"><X size={26} strokeWidth={2.6}/></button>
   <div onClick={e=>e.stopPropagation()}>{view(current)}<p>{current.name}{current.message?' · '+current.message:''}</p></div>
   <button type="button" className="g-nav-btn g-nav-prev" onClick={e=>{e.stopPropagation();setSelected((selected-1+entries.length)%entries.length)}} aria-label="Anterior"><ChevronLeft size={28} strokeWidth={2.6}/></button>
   <button type="button" className="g-nav-btn g-nav-next" onClick={e=>{e.stopPropagation();setSelected((selected+1)%entries.length)}} aria-label="Siguiente"><ChevronRight size={28} strokeWidth={2.6}/></button>
  </div>}
  <footer className="g-footer">Miradas · Recuerdos de la celebración</footer>
 </main>;
}
