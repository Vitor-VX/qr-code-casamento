'use client';
import {useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Maximize2,Pause,Play,X} from 'lucide-react';

const designs=Array.from({length:13},(_,i)=>['Modelo '+String(i+1).padStart(2,'0'),'Colección Miradas']);
const src=i=>'/miradas-pdf/page-'+String(i+1).padStart(2,'0')+'.jpg';

export default function DeliverableCarousel(){
 const track=useRef(null),group=useRef(null),viewport=useRef(null),dialog=useRef(null);
 const touchStart=useRef(null);
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false);
 function move(direction){
  const el=track.current,g=group.current;if(!el||!g)return;
  const animation=el.getAnimations()[0];
  if(!animation){
   viewport.current?.scrollBy({left:direction*(g.children[0].getBoundingClientRect().width+16),behavior:'smooth'});
   return;
  }
  const duration=Number(animation.effect.getTiming().duration);
  const step=g.children[1].offsetLeft-g.children[0].offsetLeft;
  const delta=duration*step/g.getBoundingClientRect().width;
  animation.currentTime=((Number(animation.currentTime||0)+direction*delta)%duration+duration)%duration;
 }
 function open(i){setActive(i);dialog.current?.showModal();}
 function select(i){setActive((i+designs.length)%designs.length);}
 function reveal(i){
  const animation=track.current?.getAnimations()[0],g=group.current;
  if(!animation||!g)return;
  const offset=g.children[i].offsetLeft-g.children[0].offsetLeft;
  animation.currentTime=Number(animation.effect.getTiming().duration)*offset/g.getBoundingClientRect().width;
 }
 function key(e){
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}
 }
 return <section id="entregables" className="deliverables" aria-labelledby="deliverables-title">
  <div className="sec-head"><div className="kicker">Diseños para tu celebración</div>
   <h2 id="deliverables-title">Una colección para cada mesa</h2>
   <p>Explora los diseños de letreros, desafíos y papelería para inspirar las fotos de tu fiesta.</p>
  </div>
  <div className="showcase-viewport" ref={viewport} tabIndex={0} onKeyDown={key} aria-label="Carrusel de diseños"
   onTouchStart={e=>{touchStart.current=e.touches[0].clientX}}
   onTouchEnd={e=>{if(touchStart.current===null)return;const delta=touchStart.current-e.changedTouches[0].clientX;if(Math.abs(delta)>40)move(delta>0?1:-1);touchStart.current=null;}}>
   <div className={'showcase-motion'+(paused?' is-paused':'')} ref={track}>
    {[0,1].map(copy=><div className="showcase-group" ref={copy===0?group:undefined} key={copy} aria-hidden={copy===1?'true':undefined}>
     {designs.map(([title,style],i)=><button className="showcase-item" key={i} tabIndex={copy===1?-1:0} onFocus={e=>{if(copy===0&&e.currentTarget.matches(':focus-visible'))reveal(i)}} onClick={()=>open(i)} aria-label={'Ampliar '+title+', '+style}>
      <img src={src(i)} alt={copy===0?title+' · '+style:''} loading={i<4?'eager':'lazy'}/>
      <span><Maximize2 size={15}/></span>
     </button>)}
    </div>)}
   </div>
  </div>
  <div className="deliver-controls">
   <button onClick={()=>move(-1)} aria-label="Mover diseños hacia atrás"><ChevronLeft size={22}/></button>
   <button onClick={()=>setPaused(p=>!p)} aria-label={paused?'Reanudar carrusel':'Pausar carrusel'}>{paused?<Play size={17}/>:<Pause size={17}/>}</button>
   <button onClick={()=>move(1)} aria-label="Mover diseños hacia adelante"><ChevronRight size={22}/></button>
  </div>
  <p className="deliver-link"><a className="btn" href="#planes">Elegir mi álbum</a></p>
  <dialog ref={dialog} className="design-dialog" onKeyDown={e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1));}
  }} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
   <button className="dialog-close" onClick={()=>dialog.current.close()} aria-label="Cerrar"><X size={22}/></button>
   <img src={src(active)} alt={designs[active][0]+' · '+designs[active][1]}/>
   <div className="deliver-controls">
    <button onClick={()=>select(active-1)} aria-label="Anterior"><ChevronLeft size={22}/></button>
    <span>{active+1} / {designs.length}</span>
    <button onClick={()=>select(active+1)} aria-label="Siguiente"><ChevronRight size={22}/></button>
   </div>
  </dialog>
 </section>;
}
