'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import QRCode from 'qrcode';
import {Camera,Images,Upload,Heart,Maximize,Radio, X,ChevronLeft,ChevronRight,Monitor,Check} from 'lucide-react';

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
  <div className="g-screen-media">{current?view(current):<div className="g-empty"><Heart/><h1>Esperando recuerdos</h1></div>}</div>
  <div className="g-screen-info"><div><span className="g-eyebrow">EN VIVO · MIRADAS</span><h1>{album.names}</h1>{current&&<p>Foto de {current.name}</p>}</div>
   {qr&&<div className="g-screen-qr"><img src={qr} alt="Código QR del álbum"/><span>Escanea y comparte</span></div>}</div>
  <button className="g-full" onClick={()=>document.documentElement.requestFullscreen?.()}><Maximize size={19}/> Pantalla completa</button>
 </main>;
 return <main className="g-shell">
  <nav className="g-nav"><a href="/" className="g-brand"><Heart size={19}/> Miradas</a><span className="g-live"><Radio size={15}/> {connected?'En vivo':'Galería compartida'}</span></nav>
  <section className="g-hero"><div className="g-eyebrow">ÁLBUM DE LA CELEBRACIÓN</div><h1>{album.names}</h1>
   <p>{album.date||'Una celebración desde muchas miradas'}</p>
   <button className="g-primary" onClick={()=>{setOpen(true);setNotice('')}}><Camera size={20}/> Compartir recuerdos</button>
   <div className="g-hero-note">Sin descargar una app · Hasta 20 MB por archivo</div>
  </section>
  <section className="g-gallery"><div className="g-heading"><div><span className="g-eyebrow">RECUERDOS COMPARTIDOS</span><h2>La galería</h2></div><span className="g-count"><Images size={17}/> {entries.length}</span></div>
   {!entries.length?<div className="g-empty"><Images size={34}/><h3>La historia empieza aquí</h3><p>Las fotos y videos que compartan los invitados aparecerán en esta galería.</p><button onClick={()=>setOpen(true)}>Subir el primer recuerdo</button></div>:
    <div className="g-grid">{entries.map((item,i)=><button className="g-tile" key={item.id} onClick={()=>setSelected(i)}>
     {item.type.startsWith('video/')?<video src={media(item)} muted playsInline preload="metadata"/>:<img src={media(item)} alt={'Recuerdo de '+item.name} loading="lazy"/>}
     <span>{item.name}</span></button>)}</div>}
  </section>
  {open&&<div className="g-overlay" onClick={()=>!busy&&setOpen(false)}><section className="g-dialog" role="dialog" aria-modal="true" aria-label="Compartir recuerdos" onClick={e=>e.stopPropagation()}>
   <button className="g-close" onClick={()=>setOpen(false)} disabled={busy} aria-label="Cerrar"><X/></button>
   <span className="g-eyebrow">TU MIRADA CUENTA</span><h2>Compartir recuerdos</h2><p>Elige tus fotos o videos de la celebración.</p>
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
   <button className="g-close" onClick={()=>setSelected(null)} aria-label="Cerrar"><X/></button>
   <div onClick={e=>e.stopPropagation()}>{view(current)}<p>{current.name}{current.message?' · '+current.message:''}</p></div>
   <button onClick={e=>{e.stopPropagation();setSelected((selected-1+entries.length)%entries.length)}} aria-label="Anterior"><ChevronLeft/></button>
   <button onClick={e=>{e.stopPropagation();setSelected((selected+1)%entries.length)}} aria-label="Siguiente"><ChevronRight/></button>
  </div>}
  <footer className="g-footer">Miradas · Recuerdos de la celebración</footer>
 </main>;
}
