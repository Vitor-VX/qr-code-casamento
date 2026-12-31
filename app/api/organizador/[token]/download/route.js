import JSZip from 'jszip';
import PDFDocument from 'pdfkit';
import {organizerAlbum,entryBuffer,remote} from '../../../../../lib/product-store';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export const maxDuration=60;

// Download só do organizador (ownerToken na URL): ZIP com tudo ou
// PDF retrospectiva com fotos, nomes e mensagens.
export async function GET(request,{params}){
 const format=new URL(request.url).searchParams.get('format')||'zip';
 const album=await organizerAlbum(params.token);
 if(!album)return Response.json({error:'No encontrado.'},{status:404,headers:{'Cache-Control':'no-store'}});
 if(!remote)return Response.json({error:'Archivos no disponibles.'},{status:503});
 const entries=album.entries.filter(e=>e.filename);
 const safe=album.names.replace(/[^\p{L}\p{N} -]/gu,'').trim().replace(/\s+/g,'-')||'Miradas';
 if(format==='pdf'){
  const doc=new PDFDocument({size:'A4',margin:42,info:{Title:'Miradas · '+album.names}});
  const chunks=[];doc.on('data',c=>chunks.push(c));
  const done=new Promise(r=>doc.on('end',r));
  doc.fontSize(11).fillColor('#9c4a5e').text('MIRADAS · ÁLBUM DE LA CELEBRACIÓN',{align:'center',characterSpacing:2});
  doc.moveDown(2).fontSize(34).fillColor('#3b252b').text(album.names,{align:'center'});
  if(album.date)doc.moveDown(.4).fontSize(14).fillColor('#8a6f66').text(album.date,{align:'center'});
  doc.moveDown(1).fontSize(13).fillColor('#6f554d')
   .text(entries.length+' recuerdos compartidos por tus invitados.',{align:'center'});
  let skipped=0;
  for(const entry of entries){
   doc.addPage();
   if(entry.type==='image/jpeg'||entry.type==='image/png'){
    try{
     const buf=await entryBuffer(album.id,entry);
     doc.image(buf,42,42,{fit:[511,620],align:'center',valign:'center'});
    }catch{skipped++;doc.fontSize(13).fillColor('#8a6f66').text('(foto no disponible)',{align:'center'})}
   }else{skipped++;doc.fontSize(13).fillColor('#8a6f66').text(entry.type.startsWith('video/')?'(video — míralo en tu galería Miradas)':'(formato en el ZIP)',{align:'center'})}
   doc.y=690;
   if(entry.message)doc.fontSize(15).fillColor('#3b252b').text('“'+entry.message+'”',{align:'center'});
   doc.fontSize(12).fillColor('#9c4a5e').text('— '+entry.name+(entry.table?' · Mesa '+entry.table:'')+(entry.reactions?' · ♥ '+entry.reactions:''),{align:'center'});
  }
  if(skipped)doc.addPage().fontSize(13).fillColor('#6f554d')
   .text(skipped+' archivo(s) (videos/WebP) están en el ZIP de descarga completa.',{align:'center'});
  doc.end();await done;
  return new Response(Buffer.concat(chunks),{headers:{
   'Content-Type':'application/pdf','Cache-Control':'no-store',
   'Content-Disposition':'attachment; filename="Miradas-'+safe+'-retrospectiva.pdf"'}});
 }
 const zip=new JSZip();
 const manifest=[];
 for(const [i,entry] of entries.entries()){
  try{
   const buf=await entryBuffer(album.id,entry);
   const ext=entry.filename.split('.').pop();
   const name=String(i+1).padStart(3,'0')+'-'+entry.name.replace(/[^\p{L}\p{N} -]/gu,'').trim().replace(/\s+/g,'-')+'.'+ext;
   zip.file(name,buf);
   manifest.push({archivo:name,invitado:entry.name,mesa:entry.table||'',mensaje:entry.message||'',corazones:entry.reactions||0});
  }catch{manifest.push({archivo:entry.filename,error:'no disponible'})}
 }
 zip.file('recuerdos.json',JSON.stringify({album:album.names,fecha:album.date,recuerdos:manifest},null,2));
 const buf=await zip.generateAsync({type:'nodebuffer',compression:'STORE'});
 return new Response(buf,{headers:{
  'Content-Type':'application/zip','Cache-Control':'no-store',
  'Content-Disposition':'attachment; filename="Miradas-'+safe+'.zip"'}});
}
