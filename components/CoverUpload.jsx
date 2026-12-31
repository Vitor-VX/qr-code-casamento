'use client';
import {useRef,useState} from 'react';
import {ImagePlus,Check} from 'lucide-react';

export default function CoverUpload({token,coverUrl}){
 const [busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[preview,setPreview]=useState(coverUrl||'');
 const input=useRef(null);
 async function json(body){
  const r=await fetch('/api/organizador/'+encodeURIComponent(token),{method:'POST',
   headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  const data=await r.json().catch(()=>({}));if(!r.ok)throw Error(data.error||'No se pudo subir.');return data;
 }
 async function choose(file){
  if(!file||busy)return;setBusy(true);setNotice('');
  try{
   const prep=await json({action:'cover-prepare',type:file.type,size:file.size});
   const put=await fetch(prep.url,{method:'PUT',headers:{'Content-Type':file.type},body:file});
   if(!put.ok)throw Error('No se pudo transferir la imagen.');
   await json({action:'cover-complete',filename:prep.filename,type:file.type,size:file.size});
   setPreview(URL.createObjectURL(file));setNotice('Portada actualizada. Ya aparece en el álbum de invitados.');
  }catch(e){setNotice(e.message)}finally{setBusy(false);if(input.current)input.current.value=''}
 }
 return <div className="g-cover-upload">
  {preview?<img src={preview} alt="Portada del evento"/>:<span className="g-cover-empty"><ImagePlus size={26}/></span>}
  <div><b>Foto de portada de la pareja</b>
   <small>Aparece en el álbum de invitados con la cuenta regresiva.</small>
   <label className="g-copy g-cover-btn">{busy?'Subiendo…':preview?'Cambiar portada':'Subir portada'}
    <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden disabled={busy}
     onChange={e=>choose(e.target.files?.[0])}/></label>
   {notice&&<p role="status"><Check size={14}/> {notice}</p>}
  </div>
 </div>;
}
