'use client';
import {useState} from 'react';
import {Check,Copy} from 'lucide-react';

export default function CopyLink({url,label='Copiar enlace de invitados'}){
 const [copied,setCopied]=useState(false);
 async function copy(){
  try{await navigator.clipboard.writeText(url);setCopied(true);setTimeout(()=>setCopied(false),2200)}catch{}
 }
 return <button type="button" className="g-copy" onClick={copy}>
  {copied?<Check size={17}/>:<Copy size={17}/>} {copied?'¡Enlace copiado!':label}
 </button>;
}
