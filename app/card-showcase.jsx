'use client';
import {useEffect,useState} from 'react';
import QRCode from 'qrcode';
import {ChevronLeft,ChevronRight,Printer} from 'lucide-react';
import {cardSvg,themes} from '../lib/card-art.mjs';

export default function CardShowcase({editor=false}){
 const [theme,setTheme]=useState(0);
 const [names,setNames]=useState('');
 const [date,setDate]=useState('');
 const [url,setUrl]=useState('');
 const [matrix,setMatrix]=useState(null);
 const [error,setError]=useState('');
 useEffect(()=>{
  if(!editor)return;
  const p=new URLSearchParams(window.location.search);
  if(p.get('url'))setUrl(p.get('url'));
  if(p.get('names'))setNames(p.get('names').slice(0,30));
  if(p.get('date'))setDate(p.get('date').slice(0,32));
 },[editor]);
 useEffect(()=>{
  const target=url.trim()||(typeof window!=='undefined'?window.location.origin+'/demo':'');
  try{
   const link=new URL(target);
   if(!['http:','https:'].includes(link.protocol))throw new Error();
   setMatrix(QRCode.create(target,{errorCorrectionLevel:'M'}).modules);
   setError('');
  }catch(_){setMatrix(null);setError('Escribe un enlace válido del álbum.')}
 },[url]);
 const svg=cardSvg({theme,names,date,matrix,sample:!url.trim()});
 const change=d=>setTheme(t=>(t+d+themes.length)%themes.length);
 return <section className={editor?'card-editor-page':'card-showcase'} aria-labelledby="cards-title">
  <div className="sec-head card-editor">
   <div className="kicker">Modelos para imprimir</div>
   <h2 id="cards-title">{editor?'Personaliza tu tarjeta':'Un letrero QR para cada mesa'}</h2>
   <p>Elige un diseño de Miradas, añade los nombres y comparte el enlace de tu álbum.</p>
  </div>
  <div className="card-showcase-body">
   <div className="card-preview-area">
    <div className="card-print" dangerouslySetInnerHTML={{__html:svg}}/>
    <div className="card-nav card-editor">
     <button type="button" onClick={()=>change(-1)} aria-label="Modelo anterior"><ChevronLeft size={20}/></button>
     <span>{themes[theme][0]} · {theme+1}/{themes.length}</span>
     <button type="button" onClick={()=>change(1)} aria-label="Modelo siguiente"><ChevronRight size={20}/></button>
    </div>
   </div>
   <div className="card-options card-editor">
    <h3>Diseños disponibles</h3>
    <div className="theme-list">{themes.map(([label],i)=>
     <button type="button" key={label} className={theme===i?'selected':''} onClick={()=>setTheme(i)} aria-pressed={theme===i}>
      <div className="theme-thumb" dangerouslySetInnerHTML={{__html:cardSvg({theme:i,names,date,matrix,sample:!url.trim()})}}/>
      <span>{label}</span>
     </button>)}</div>
    {editor?<>
     <label>Nombres<input value={names} maxLength={30} onChange={e=>setNames(e.target.value)}/></label>
     <label>Fecha<input value={date} maxLength={32} placeholder="14 de febrero de 2027" onChange={e=>setDate(e.target.value)}/></label>
     <label>Enlace del álbum<input type="url" value={url} placeholder="https://..." onChange={e=>setUrl(e.target.value)}/></label>
     <p className="card-help">{error||(!url.trim()?'El QR actual es de demostración. Pega el enlace de tu evento para personalizarlo.':'El QR se genera con el enlace que escribiste.')}</p>
     <button className="btn" disabled={!!error||!matrix} type="button" onClick={()=>window.print()}><Printer size={16}/> Imprimir o guardar en PDF</button>
    </>:<a className="btn" href="/tarjetas">Personalizar tarjeta</a>}
   </div>
  </div>
 </section>;
}
