import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {root,validId,types} from '../../../../../../lib/album-store';
export const runtime='nodejs';
export async function GET(request,{params}){
 const [id,ext,...rest]=params.file.split('.');
 const type=Object.keys(types).find(t=>types[t]===ext);
 if(!validId(params.id)||!validId(id)||!type||rest.length)return new Response(null,{status:404});
 try{
  const data=await readFile(join(root,params.id,id+'.'+ext));
  return new Response(data,{headers:{'Content-Type':type,'Cache-Control':'private, max-age=300'}});
 }catch{return new Response(null,{status:404})}
}
