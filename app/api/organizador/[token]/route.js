import {moderateEntry,prepareCover,completeCover,customizeAlbum} from '../../../../lib/product-store';
export const runtime='nodejs';
export const dynamic='force-dynamic';
// Moderação do organizador. O ownerToken da URL é a credencial:
// token inválido ou foto de outro evento => 404 (não vaza existência).
export async function POST(request,{params}){
 try{
  const data=await request.json().catch(()=>({}));
  if(data.action==='cover-prepare'){
    const result=await prepareCover(params.token,data.type,data.size);
    return result?Response.json(result,{headers:{'Cache-Control':'no-store'}}):Response.json({error:'No encontrado.'},{status:404});
   }
   if(data.action==='cover-complete'){
    const result=await completeCover(params.token,data.filename,data.type,data.size);
    return result?Response.json(result,{headers:{'Cache-Control':'no-store'}}):Response.json({error:'No encontrado.'},{status:404});
   }
   if(data.action==='customize'){
    const result=await customizeAlbum(params.token,data);
    return result?Response.json(result,{headers:{'Cache-Control':'no-store'}}):Response.json({error:'No encontrado.'},{status:404});
   }
   if(!['update','toggle-hidden','delete','approve'].includes(data.action))
   return Response.json({error:'Solicitud inválida.'},{status:400,headers:{'Cache-Control':'no-store'}});
  const result=await moderateEntry(params.token,data.entryId,data.action,data);
  if(!result)return Response.json({error:'No encontrado.'},{status:404,headers:{'Cache-Control':'no-store'}});
  return Response.json(result,{headers:{'Cache-Control':'no-store'}});
 }catch(e){
  return Response.json({error:e.message||'No se pudo completar la acción. Intenta de nuevo.'},{status:400,headers:{'Cache-Control':'no-store'}});
 }
}
