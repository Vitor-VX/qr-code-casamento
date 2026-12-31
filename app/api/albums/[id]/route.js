import {addEntry} from '../../../../lib/album-store';
import {readProductAlbum,prepareUpload,completeUpload,reactEntry,realtimeUrl,publish} from '../../../../lib/product-store';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(request,{params}){
 const album=await readProductAlbum(params.id,{screenOnly:new URL(request.url).searchParams.get('screen')==='1'});
 return album?Response.json({...album,realtimeUrl:realtimeUrl(params.id)},{headers:{'Cache-Control':'no-store'}}):Response.json({error:'Álbum no encontrado.'},{status:404});
}
export async function POST(request,{params}){
 try{
  if(request.headers.get('content-type')?.includes('application/json')){
   const data=await request.json();
   if(data.action==='prepare')return Response.json(await prepareUpload(params.id,data.type,data.size));
   if(data.action==='complete'){
    const entry=await completeUpload(params.id,data.uploadId,data.type,data.size,data.name,data.message,data.table,data.challengeId);
    await publish(params.id);return Response.json(entry,{status:201});
   }
   if(data.action==='react'){
    const result=await reactEntry(params.id,data.entryId,data.delta===1?1:-1);
    return result?Response.json(result):Response.json({error:'No encontrado.'},{status:404});
   }
   return Response.json({error:'Solicitud inválida.'},{status:400});
  }
  return Response.json({error:'Usa la carga directa.'},{status:400});
  const form=await request.formData(),file=form.get('file');
  if(!file||typeof file.arrayBuffer!=='function')return Response.json({error:'Selecciona un archivo.'},{status:400});
  const entry=await addEntry(params.id,file,String(form.get('name')||''),String(form.get('message')||''));
  if(entry)await publish(params.id);
  return entry?Response.json(entry,{status:201}):Response.json({error:'Álbum no encontrado.'},{status:404});
 }catch(e){return Response.json({error:e.message||'No se pudo subir el archivo.'},{status:400})}
}
