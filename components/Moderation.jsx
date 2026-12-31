'use client';
import {useState} from 'react';
import {Check,Clock,Eye,EyeOff,Heart,Images,Pencil,Play,Search,Trash2,X} from 'lucide-react';

export default function Moderation({token,initialEntries}){
 const [entries,setEntries]=useState(initialEntries||[]);
 const [drafts,setDrafts]=useState({});
 const [busy,setBusy]=useState('');
 const [confirmId,setConfirmId]=useState('');
 const [notice,setNotice]=useState('');
 const [query,setQuery]=useState('');
 const endpoint='/api/organizador/'+encodeURIComponent(token);
 const draft=item=>drafts[item.id]||{name:item.name||'',message:item.message||'',table:item.table||''};
 const setDraft=(item,field,value)=>setDrafts(d=>({...d,[item.id]:{...draft(item),[field]:value}}));
 async function act(item,action){
  if(busy)return;setBusy(item.id+action);setNotice('');
  try{
   const r=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json'},
    body:JSON.stringify({action,entryId:item.id,...draft(item)})});
   const data=await r.json().catch(()=>({}));
   if(!r.ok)throw Error(data.error||'No se pudo completar la acción.');
   if(action==='delete'){
    setEntries(list=>list.filter(e=>e.id!==item.id));setConfirmId('');
    setNotice('Recuerdo eliminado de la galería.');
   }else{
    const updated={...item,...data.entry,url:item.url};
    setEntries(list=>list.map(e=>e.id===item.id?updated:e));
    setDrafts(d=>{const next={...d};delete next[item.id];return next});
    setNotice(action==='update'?'Cambios guardados.':action==='approve'?(updated.approved?'Aprobado: ya sale en el telón.':'En espera: no sale en el telón.'):(updated.hidden?'Recuerdo oculto para los invitados.':'Recuerdo visible de nuevo.'));
   }
  }catch(e){setNotice(e.message)}
  finally{setBusy('')}
 }
 const visible=entries.filter(item=>{
  const q=query.trim().toLowerCase();if(!q)return true;
  return (item.name+' '+(item.message||'')).toLowerCase().includes(q);
 });
 const hiddenCount=entries.filter(e=>e.hidden).length;
 const pendingCount=entries.filter(e=>e.approved===false).length;
 if(!entries.length)return <div className="g-empty g-mod-empty">
  <span className="g-empty-icon"><Images size={30}/></span>
  <h3>Aún no hay recuerdos</h3>
  <p>Cuando tus invitados compartan fotos y videos, podrás editarlos, ocultarlos o eliminarlos desde aquí.</p>
 </div>;
 return <div className="g-mod">
  <div className="g-mod-bar">
   <label className="g-mod-search"><Search size={17}/>
    <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por nombre o mensaje"/>
   </label>
   <span className="g-count">{entries.length} {entries.length===1?'recuerdo':'recuerdos'}{hiddenCount?' · '+hiddenCount+' oculto'+(hiddenCount===1?'':'s'):''}{pendingCount?' · '+pendingCount+' en espera del telón':''}</span>
  </div>
  {notice&&<p className="g-mod-notice" role="status">{notice}</p>}
  {!visible.length?<p className="g-mod-none">Ningún recuerdo coincide con la búsqueda.</p>:
  <div className="g-mod-grid">{visible.map(item=>{
   const d=draft(item),dirty=d.name!==(item.name||'')||d.message!==(item.message||'')||d.table!==(item.table||'');
   return <article className={'g-mod-card'+(item.hidden?' is-hidden':'')} key={item.id}>
    <div className="g-mod-thumb">
     {item.type?.startsWith('video/')
      ?<><video src={item.url} muted playsInline preload="metadata"/><span className="g-tile-play"><Play size={18}/></span></>
      :<img src={item.url} alt={'Recuerdo de '+item.name} loading="lazy"/>}
     {item.hidden&&<span className="g-mod-badge"><EyeOff size={13}/> Oculto</span>}
     {!item.hidden&&item.approved===false&&<span className="g-mod-badge g-mod-pending"><Clock size={13}/> Espera telón</span>}
     {!!item.reactions&&<span className="g-mod-hearts"><Heart size={13} fill="currentColor"/> {item.reactions}</span>}
    </div>
    <label>Nombre
     <input value={d.name} maxLength={80} onChange={e=>setDraft(item,'name',e.target.value)} placeholder="Invitado"/>
    </label>
    <label>Mesa
     <input value={d.table} maxLength={20} onChange={e=>setDraft(item,'table',e.target.value)} placeholder="Sin mesa"/>
    </label>
    <label>Mensaje
     <textarea value={d.message} maxLength={500} rows={2} onChange={e=>setDraft(item,'message',e.target.value)} placeholder="Sin mensaje"/>
    </label>
    {confirmId===item.id
     ?<div className="g-mod-confirm">
       <span>¿Eliminar para siempre?</span>
       <button type="button" className="g-mod-danger" disabled={!!busy} onClick={()=>act(item,'delete')}><Trash2 size={16}/> Sí, eliminar</button>
       <button type="button" className="g-mod-ghost" disabled={!!busy} onClick={()=>setConfirmId('')}><X size={16}/> Cancelar</button>
      </div>
     :<div className="g-mod-actions">
       <button type="button" className="g-mod-save" disabled={!!busy||!dirty} onClick={()=>act(item,'update')}>
        {dirty?<Pencil size={16}/>:<Check size={16}/>} {busy===item.id+'update'?'Guardando…':'Guardar'}</button>
       <button type="button" className="g-mod-ghost" disabled={!!busy} onClick={()=>act(item,'approve')}>
        {item.approved===false?<Check size={16}/>:<Clock size={16}/>} {item.approved===false?'Aprobar telón':'Quitar del telón'}</button>
       <button type="button" className="g-mod-ghost" disabled={!!busy} onClick={()=>act(item,'toggle-hidden')}>
        {item.hidden?<Eye size={16}/>:<EyeOff size={16}/>} {item.hidden?'Mostrar':'Ocultar'}</button>
       <button type="button" className="g-mod-ghost g-mod-del" disabled={!!busy} onClick={()=>setConfirmId(item.id)}>
        <Trash2 size={16}/> Eliminar</button>
      </div>}
   </article>;
  })}</div>}
 </div>;
}
