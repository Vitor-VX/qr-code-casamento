'use client';
import {useState} from 'react';
import {Check,Crosshair,ExternalLink,Palette,RefreshCw} from 'lucide-react';
import {THEMES} from '../lib/themes';
import CoverUpload from './CoverUpload';

export default function Customize({token,album,guestUrl}){
 const [names,setNames]=useState(album.names||'');
 const [date,setDate]=useState(album.date||'');
 const [welcome,setWelcome]=useState(album.welcome||'');
 const [theme,setTheme]=useState(album.theme||'rose');
 const [focusX,setFocusX]=useState(album.coverFocusX??50);
 const [focusY,setFocusY]=useState(album.coverFocusY??30);
 const [busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[previewKey,setPreviewKey]=useState(0);
 async function save(e){
  e.preventDefault();if(busy)return;setBusy(true);setNotice('');
  try{
   const r=await fetch('/api/organizador/'+encodeURIComponent(token),{method:'POST',
    headers:{'content-type':'application/json'},
    body:JSON.stringify({action:'customize',names,date,welcome,theme,coverFocusX:focusX,coverFocusY:focusY})});
   const data=await r.json().catch(()=>({}));
   if(!r.ok)throw Error(data.error||'No se pudo guardar.');
   setNotice('¡Guardado! Así lo verán tus invitados.');
   setPreviewKey(k=>k+1);
  }catch(err){setNotice(err.message)}finally{setBusy(false)}
 }
 function dragFocus(e){
  const r=e.currentTarget.getBoundingClientRect();
  const move=ev=>{setFocusX(Math.round(Math.min(100,Math.max(0,(ev.clientX-r.left)/r.width*100))));
   setFocusY(Math.round(Math.min(100,Math.max(0,(ev.clientY-r.top)/r.height*100))));};
  move(e);e.currentTarget.setPointerCapture?.(e.pointerId);
  const up=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up)};
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);
 }
 return <div className="g-customize">
  <form className="g-customize-form" onSubmit={save}>
   <label>Nombres de la pareja
    <input value={names} onChange={e=>setNames(e.target.value)} maxLength={80} placeholder="Ana & Diego" required/></label>
   <label>Fecha del evento
    <input value={date} onChange={e=>setDate(e.target.value)} maxLength={40} placeholder="14.02.2027"/></label>
   <label>Mensaje de bienvenida
    <textarea value={welcome} onChange={e=>setWelcome(e.target.value)} maxLength={240} rows={3}
     placeholder="La fiesta, vista desde tus ojos. Comparte tus fotos y videos…"/></label>
   <fieldset className="g-themes">
    <legend><Palette size={15}/> Colores de la página</legend>
    <div>{THEMES.map(t=><button key={t.id} type="button" aria-pressed={theme===t.id}
      className={'g-theme'+(theme===t.id?' active':'')} onClick={()=>setTheme(t.id)}>
      <span className="g-theme-swatches">
       <i style={{background:t.rose}}/><i style={{background:t.deep}}/><i style={{background:t.gold}}/>
      </span>{t.label}{theme===t.id&&<Check size={15}/>}</button>)}</div>
   </fieldset>
   <CoverUpload token={token} coverUrl={album.coverUrl}/>
   {album.coverUrl&&<div className="g-focus">
    <b><Crosshair size={17}/> Encuadre de la portada</b>
    <small>Arrastra sobre la foto o usa los controles hasta que los rostros queden completos. Así se verá en el celular del invitado.</small>
    <div className="g-focus-frame" onPointerDown={dragFocus} role="img" aria-label="Vista previa del encuadre de la portada">
     <img src={album.coverUrl} alt="" style={{objectPosition:focusX+'% '+focusY+'%'}}/>
     <span className="g-focus-dot" style={{left:focusX+'%',top:focusY+'%'}}/>
    </div>
    <label>Horizontal<input type="range" min="0" max="100" value={focusX} onChange={e=>setFocusX(+e.target.value)}/><output>{focusX}%</output></label>
    <label>Vertical<input type="range" min="0" max="100" value={focusY} onChange={e=>setFocusY(+e.target.value)}/><output>{focusY}%</output></label>
   </div>}
   <button className="g-primary g-primary-wide" disabled={busy}>{busy?'Guardando…':'Guardar personalización'}</button>
   {notice&&<p className="g-mod-notice" role="status">{notice}</p>}
  </form>
  <div className="g-preview">
   <div className="g-preview-head">
    <b>Vista del invitado</b>
    <span>
     <button type="button" onClick={()=>setPreviewKey(k=>k+1)} aria-label="Actualizar vista"><RefreshCw size={15}/></button>
     <a href={guestUrl} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Abrir</a>
    </span>
   </div>
   <div className="g-phone">
    <iframe key={previewKey} src={guestUrl} title="Vista previa del álbum de invitados" loading="lazy"/>
   </div>
   <small>Guarda para ver los cambios en la vista previa.</small>
  </div>
 </div>;
}
