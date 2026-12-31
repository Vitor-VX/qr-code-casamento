'use client';
import {useState} from 'react';
import {Check,ExternalLink,Palette,RefreshCw} from 'lucide-react';
import {THEMES} from '../lib/themes';
import CoverUpload from './CoverUpload';

export default function Customize({token,album,guestUrl}){
 const [names,setNames]=useState(album.names||'');
 const [date,setDate]=useState(album.date||'');
 const [welcome,setWelcome]=useState(album.welcome||'');
 const [theme,setTheme]=useState(album.theme||'rose');
 const [busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[previewKey,setPreviewKey]=useState(0);
 async function save(e){
  e.preventDefault();if(busy)return;setBusy(true);setNotice('');
  try{
   const r=await fetch('/api/organizador/'+encodeURIComponent(token),{method:'POST',
    headers:{'content-type':'application/json'},
    body:JSON.stringify({action:'customize',names,date,welcome,theme})});
   const data=await r.json().catch(()=>({}));
   if(!r.ok)throw Error(data.error||'No se pudo guardar.');
   setNotice('¡Guardado! Así lo verán tus invitados.');
   setPreviewKey(k=>k+1);
  }catch(err){setNotice(err.message)}finally{setBusy(false)}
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
