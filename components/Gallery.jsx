'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import QRCode from 'qrcode';
import {Camera,Images,Upload,Heart,Maximize,X,ChevronLeft,ChevronRight,Check,ImagePlus,CalendarHeart,Sparkles,Play,Trophy,Timer,Filter} from 'lucide-react';
import {CHALLENGES} from '../lib/challenges';

const LIMIT=20*1024*1024;
const ACCEPT='image/jpeg,image/png,image/webp,video/mp4,video/quicktime,video/webm';
const allowed=new Set(ACCEPT.split(','));

export default function Gallery({id,screen=false}){
 const endpoint='/api/albums/'+encodeURIComponent(id)+(screen?'?screen=1':'');
 const postEndpoint='/api/albums/'+encodeURIComponent(id);
 const [album,setAlbum]=useState(null),[error,setError]=useState(''),[connected,setConnected]=useState(false);
 const [files,setFiles]=useState([]),[name,setName]=useState(''),[message,setMessage]=useState('');
 const [table,setTable]=useState(''),[challenge,setChallenge]=useState('');
 const [filterGuest,setFilterGuest]=useState(''),[filterTable,setFilterTable]=useState('');
 const [liked,setLiked]=useState(()=>{try{return new Set(JSON.parse(localStorage.getItem('miradas-liked-'+id)||'[]'))}catch{return new Set()}});
 const [stories,setStories]=useState(false),[now,setNow]=useState(Date.now());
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
  const timer=setInterval(load,20000);const tick=setInterval(()=>setNow(Date.now()),60000);
  QRCode.toDataURL(location.origin+'/album/'+id,{margin:2,width:240}).then(setQr).catch(()=>{});
  return()=>{alive.current=false;clearInterval(timer);clearInterval(tick)};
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
  if(!stories||selected===null)return;
  const t=setTimeout(()=>setSelected(i=>i===null?null:(i+1)%(album?.entries?.length||1)),5000);
  return()=>clearTimeout(t);
 },[stories,selected,album?.entries?.length]);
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
  const r=await fetch(postEndpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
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
     await json({action:'complete',uploadId:prep.uploadId,type:file.type,size:file.size,name,message,table,challengeId:challenge});
    }else{
     const form=new FormData();form.append('file',file);form.append('name',name);form.append('message',message);
     const r=await fetch(postEndpoint,{method:'POST',body:form});const data=await r.json();
     if(!r.ok)throw Error(data.error||'No se pudo subir.');
    }
    done++;
   }
   setFiles([]);setMessage('');if(input.current)input.current.value='';
   setNotice('¡Listo! Tus recuerdos ya están en la galería'+(challenge?' y marcaste tu desafío bingo':'')+'.');await load();
  }catch(e){setFiles(files.slice(done));setNotice(e.message+' '+(done?done+' archivo(s) enviados.':''));await load()}
  finally{setBusy(false);setProgress('')}
 }
 const entries=album?.entries||[];
 const guests=[...new Set(entries.map(e=>e.name).filter(Boolean))].sort();
 const tables=[...new Set(entries.map(e=>e.table).filter(Boolean))].sort();
 const visible=entries.filter(e=>(!filterGuest||e.name===filterGuest)&&(!filterTable||e.table===filterTable));
 const ranking=Object.entries(entries.reduce((acc,e)=>{if(e.table)acc[e.table]=(acc[e.table]||0)+1;return acc},{}))
  .sort((a,b)=>b[1]-a[1]).slice(0,5);
 const doneChallenges=new Set(entries.map(e=>e.challengeId).filter(Boolean));
 const eventTime=album?.date?Date.parse(album.date):NaN;
 const diff=Number.isFinite(eventTime)?eventTime-now:NaN;
 const countdown=Number.isFinite(diff)&&diff>0
  ?(Math.floor(diff/86400000)>0?Math.floor(diff/86400000)+' días':Math.floor(diff/3600000)+' h '+Math.floor(diff%3600000/60000)+' min'):null;
 async function react(item){
  const has=liked.has(item.id),delta=has?-1:1;
  const next=new Set(liked);has?next.delete(item.id):next.add(item.id);setLiked(next);
  try{localStorage.setItem('miradas-liked-'+id,JSON.stringify([...next]))}catch{}
  setAlbum(a=>a?{...a,entries:a.entries.map(e=>e.id===item.id?{...e,reactions:Math.max(0,(e.reactions||0)+delta)}:e)}:a);
  try{await json({action:'react',entryId:item.id,delta})}catch{load()}
 }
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
  <section className={'g-hero'+(album.coverUrl?' g-hero-cover':'')} style={album.coverUrl?{backgroundImage:'linear-gradient(#2a141a66,#2a141a99),url('+album.coverUrl+')'}:undefined}>
   <div className="g-hero-inner">
    <span className="g-eyebrow">✦ Álbum de la celebración ✦</span>
    <h1>{album.names}</h1>
    <div className="g-ornament" aria-hidden="true"><span/><Heart size={15}/><span/></div>
    <p>La fiesta, vista desde tus ojos. Comparte tus fotos y videos y forma parte del segundo álbum.</p>
    {album.date&&<div className="g-date-pill"><CalendarHeart size={16}/> {album.date}</div>}
    {countdown&&<div className="g-date-pill g-countdown"><Timer size={16}/> Faltan {countdown}</div>}
    <div className="g-hero-actions">
     <button className="g-primary g-primary-big" onClick={()=>{setOpen(true);setNotice('')}}><Camera size={20}/> Enviar fotos</button>
     <a className="g-secondary" href="#galeria"><Images size={19}/> Ver la galería</a>
     {!!entries.length&&<button className="g-secondary" onClick={()=>{setSelected(0);setStories(true)}}><Play size={19}/> Historias</button>}
    </div>
    <div className="g-hero-note"><Sparkles size={14}/> Sin descargar una app · Fotos y videos · Hasta 20 MB por archivo</div>
   </div>
  </section>
  <section className="g-gallery g-bingo">
   <div className="g-heading"><div><span className="g-eyebrow">Juega en tu mesa</span><h2>Bingo de fotos</h2></div>
    <span className="g-count">{doneChallenges.size}/{CHALLENGES.length} desafíos</span></div>
   <div className="g-bingo-grid">{CHALLENGES.map(c=><button key={c.id} type="button"
     className={'g-bingo-cell'+(doneChallenges.has(c.id)?' done':'')}
     onClick={()=>{setChallenge(c.id);setOpen(true);setNotice('')}}>
     <span>{doneChallenges.has(c.id)?<Check size={18}/>:<Camera size={18}/>}</span>{c.label}</button>)}</div>
   {!!ranking.length&&<div className="g-ranking"><h3><Trophy size={18}/> Ranking de mesas</h3>
    <ol>{ranking.map(([t,n],i)=><li key={t}><b>{i+1}º</b> Mesa {t}<span>{n} {n===1?'recuerdo':'recuerdos'}</span></li>)}</ol></div>}
  </section>
  <section className="g-gallery" id="galeria">
   <div className="g-heading">
    <div><span className="g-eyebrow">Recuerdos compartidos</span><h2>La galería</h2></div>
    <span className="g-count"><Images size={16}/> {visible.length} {visible.length===1?'recuerdo':'recuerdos'}</span>
   </div>
   {!!entries.length&&<div className="g-filters"><Filter size={16}/>
    <select value={filterGuest} onChange={e=>setFilterGuest(e.target.value)} aria-label="Filtrar por invitado">
     <option value="">Todos los invitados</option>{guests.map(g=><option key={g} value={g}>{g}</option>)}</select>
    <select value={filterTable} onChange={e=>setFilterTable(e.target.value)} aria-label="Filtrar por mesa">
     <option value="">Todas las mesas</option>{tables.map(t=><option key={t} value={t}>Mesa {t}</option>)}</select>
    {(filterGuest||filterTable)&&<button type="button" onClick={()=>{setFilterGuest('');setFilterTable('')}}>Limpiar</button>}
   </div>}
   {!visible.length?<div className="g-empty">
     <span className="g-empty-icon"><ImagePlus size={30}/></span>
     <h3>La historia empieza aquí</h3>
     <p>Todavía no hay fotos. Sé la primera mirada de la celebración y comparte un momento inolvidable.</p>
     <button className="g-primary" onClick={()=>setOpen(true)}><Camera size={18}/> Subir el primer recuerdo</button>
    </div>:
    <div className="g-grid">{visible.map(item=><div className="g-tile" key={item.id} role="button" tabIndex={0}
     onClick={()=>setSelected(entries.indexOf(item))} onKeyDown={e=>e.key==='Enter'&&setSelected(entries.indexOf(item))}>
     {item.type.startsWith('video/')?<><video src={media(item)} muted playsInline preload="metadata"/><span className="g-tile-play"><Play size={18}/></span></>:<img src={media(item)} alt={'Recuerdo de '+item.name} loading="lazy"/>}
     <span className="g-tile-name">{item.name}{item.table?' · Mesa '+item.table:''}</span>
     <button type="button" className={'g-tile-heart'+(liked.has(item.id)?' liked':'')} aria-label="Me encanta"
      onClick={e=>{e.stopPropagation();react(item)}}><Heart size={15} fill={liked.has(item.id)?'currentColor':'none'}/>{item.reactions||''}</button>
    </div>)}</div>}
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
    {!!files.length&&<div className="g-previews">{files.map((f,i)=><figure key={i}>
     {f.type.startsWith('video/')?<video src={URL.createObjectURL(f)} muted playsInline/>:<img src={URL.createObjectURL(f)} alt=""/>}
     <button type="button" aria-label="Quitar" onClick={()=>setFiles(files.filter((_,j)=>j!==i))}><X size={14}/></button>
     <figcaption>{f.name}</figcaption></figure>)}</div>}
    <label>Tu nombre <input value={name} onChange={e=>setName(e.target.value)} maxLength={80} placeholder="Invitado"/></label>
    <div className="g-form-row">
     <label>Tu mesa <input value={table} onChange={e=>setTable(e.target.value)} maxLength={20} placeholder="Ej.: 7"/></label>
     <label>Desafío bingo <select value={challenge} onChange={e=>setChallenge(e.target.value)}>
      <option value="">Sin desafío</option>{CHALLENGES.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></label>
    </div>
    <label>Mensaje opcional <textarea value={message} onChange={e=>setMessage(e.target.value)} maxLength={500} placeholder="Una nota para la pareja"/></label>
    <button className="g-primary" disabled={busy||!files.length}>{busy?'Enviando '+progress:'Enviar a la galería'}</button>
    {notice&&<p role="status">{notice}</p>}
   </form>
  </section></div>}
  {current&&<div className={'g-overlay g-lightbox'+(stories?' g-stories':'')} role="dialog" aria-modal="true" aria-label="Recuerdo" onClick={()=>{setSelected(null);setStories(false)}}>
   <button type="button" className="g-close" onClick={e=>{e.stopPropagation();setSelected(null);setStories(false)}} aria-label="Cerrar"><X size={26} strokeWidth={2.6}/></button>
   {stories&&<div className="g-story-bars">{entries.map((e,i)=><span key={e.id} className={i<selected?'done':i===selected?'active':''}><i/></span>)}</div>}
   <div onClick={e=>e.stopPropagation()}>{view(current)}
    <p>{current.name}{current.table?' · Mesa '+current.table:''}{current.message?' · '+current.message:''}</p>
    <button type="button" className={'g-light-heart'+(liked.has(current.id)?' liked':'')} onClick={()=>react(current)}>
     <Heart size={18} fill={liked.has(current.id)?'currentColor':'none'}/> {current.reactions||0}</button></div>
   <button type="button" className="g-nav-btn g-nav-prev" onClick={e=>{e.stopPropagation();setSelected((selected-1+entries.length)%entries.length)}} aria-label="Anterior"><ChevronLeft size={28} strokeWidth={2.6}/></button>
   <button type="button" className="g-nav-btn g-nav-next" onClick={e=>{e.stopPropagation();setSelected((selected+1)%entries.length)}} aria-label="Siguiente"><ChevronRight size={28} strokeWidth={2.6}/></button>
  </div>}
  <footer className="g-footer">Miradas · Recuerdos de la celebración</footer>
 </main>;
}
