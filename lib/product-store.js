import {S3Client,GetObjectCommand,PutObjectCommand,HeadObjectCommand,ListObjectsV2Command} from '@aws-sdk/client-s3';
import {getSignedUrl} from '@aws-sdk/s3-request-presigner';
import {randomUUID} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import * as local from './album-store';

export const MAX_BYTES=20*1024*1024;
export const remote=Boolean(process.env.R2_ACCOUNT_ID&&process.env.R2_BUCKET&&process.env.R2_ACCESS_KEY_ID&&process.env.R2_SECRET_ACCESS_KEY);
const bucket=process.env.R2_BUCKET;
let client;
function s3(){
 if(!remote)throw Error('R2 no está configurado.');
 return client??=new S3Client({region:'auto',requestChecksumCalculation:'WHEN_REQUIRED',responseChecksumValidation:'WHEN_REQUIRED',endpoint:'https://'+process.env.R2_ACCOUNT_ID+'.r2.cloudflarestorage.com',credentials:{accessKeyId:process.env.R2_ACCESS_KEY_ID,secretAccessKey:process.env.R2_SECRET_ACCESS_KEY}});
}
async function put(key,data){
 if(remote){await s3().send(new PutObjectCommand({Bucket:bucket,Key:key,Body:JSON.stringify(data),ContentType:'application/json'}));return}
 const path=join(process.cwd(),'data','product',...key.split('/'));
 await mkdir(join(path,'..'),{recursive:true});await writeFile(path,JSON.stringify(data));
}
async function get(key){
 try{
  if(remote){const r=await s3().send(new GetObjectCommand({Bucket:bucket,Key:key}));return JSON.parse(await r.Body.transformToString())}
  return JSON.parse(await readFile(join(process.cwd(),'data','product',...key.split('/')),'utf8'));
 }catch(e){if(e.name==='NoSuchKey'||e.code==='ENOENT'||e.$metadata?.httpStatusCode===404)return null;throw e}
}
export async function saveOrder(order){if(!local.validId(order.id))throw Error('Pedido inválido.');await put('orders/'+order.id+'.json',order)}
export async function getOrder(id){return local.validId(id)?get('orders/'+id+'.json'):null}
export async function saveOwner(token,id){if(!local.validId(token)||!local.validId(id))throw Error('Acceso inválido.');await put('owners/'+token+'.json',{id})}
export async function getOwner(token){return local.validId(token)?get('owners/'+token+'.json'):null}
export async function createProductAlbum(names,date,id=randomUUID(),tier='esencial'){
 if(!local.validId(id))throw Error('Álbum inválido.');
 if(!remote){
  if(id!==undefined){const dir=join(local.root,id);await mkdir(dir,{recursive:true});const album={id,names:names.slice(0,80),date:date.slice(0,40),tier};await writeFile(join(dir,'album.json'),JSON.stringify(album));return album}
 }
 const album={id,names:names.slice(0,80),date:date.slice(0,40),tier};
 await put('events/'+id+'/album.json',album);return album;
}
export async function readProductAlbum(id){
 if(!local.validId(id))return null;
 if(!remote)return local.readAlbum(id);
 const album=await get('events/'+id+'/album.json');if(!album)return null;
 const prefix='events/'+id+'/entries/';let token,keys=[];
 do{
  const page=await s3().send(new ListObjectsV2Command({Bucket:bucket,Prefix:prefix,ContinuationToken:token}));
  keys.push(...(page.Contents||[]).map(x=>x.Key));token=page.NextContinuationToken;
 }while(token);
 const entries=(await Promise.all(keys.map(get))).filter(Boolean);
 for(const entry of entries)entry.url=await getSignedUrl(s3(),new GetObjectCommand({Bucket:bucket,Key:'events/'+id+'/media/'+entry.filename}),{expiresIn:3600});
 return {...album,entries:entries.sort((a,b)=>b.created-a.created)};
}
export async function prepareUpload(id,type,size){
 if(!await readProductAlbum(id))throw Error('Álbum no encontrado.');
 const ext=local.types[type];
 if(!ext||!Number.isSafeInteger(size)||size<1||size>MAX_BYTES)throw Error('El archivo debe ser compatible y pesar máximo 20 MB.');
 if(!remote)return {mode:'local'};
 const uploadId=randomUUID(),filename=uploadId+'.'+ext;
 const url=await getSignedUrl(s3(),new PutObjectCommand({Bucket:bucket,Key:'events/'+id+'/media/'+filename,ContentType:type,ContentLength:size}),{expiresIn:300});
 return {mode:'r2',uploadId,url};
}
export async function completeUpload(id,uploadId,type,size,name,message){
 if(!local.validId(id)||!local.validId(uploadId)||!local.types[type]||!Number.isSafeInteger(size)||size<1||size>MAX_BYTES||!await readProductAlbum(id))throw Error('Carga inválida.');
 const filename=uploadId+'.'+local.types[type],key='events/'+id+'/media/'+filename;
 const head=await s3().send(new HeadObjectCommand({Bucket:bucket,Key:key}));
 if(head.ContentLength!==size||head.ContentType!==type)throw Error('El archivo no coincide con la carga.');
 const entry={id:uploadId,filename,type,name:String(name||'Invitado').slice(0,80),message:String(message||'').slice(0,500),created:Date.now()};
 await put('events/'+id+'/entries/'+uploadId+'.json',entry);return entry;
}
export function realtimeUrl(id){
 const base=process.env.REALTIME_URL;if(!base)return null;
 return base.replace(/^http/,'ws').replace(/\/$/,'')+'/rooms/'+id;
}
export async function publish(id){
 if(!process.env.REALTIME_URL||!process.env.REALTIME_PUBLISH_TOKEN)return;
 try{
  const r=await fetch(process.env.REALTIME_URL.replace(/\/$/,'')+'/rooms/'+id+'/publish',{method:'POST',headers:{Authorization:'Bearer '+process.env.REALTIME_PUBLISH_TOKEN},cache:'no-store'});
  if(!r.ok)throw Error('Realtime publish failed');
 }catch(e){console.error('Realtime:',e.message)}
}
