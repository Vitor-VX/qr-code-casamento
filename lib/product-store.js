import {S3Client,GetObjectCommand,PutObjectCommand,HeadObjectCommand,DeleteObjectCommand} from '@aws-sdk/client-s3';
import {getSignedUrl} from '@aws-sdk/s3-request-presigner';
import {randomUUID} from 'node:crypto';
import * as local from './album-store';
import {mongoConfigured} from './mongodb';
import * as model from './models/oferta-casamento';
import {challengeIds} from './challenges';
import {THEMES} from './themes';

// Separação: MongoDB = dados (pedidos/clientes/eventos/metadados).
// R2 = só arquivos (entregáveis e uploads de imagens/vídeos dos convidados).
export const MAX_BYTES=20*1024*1024;
export const remote=Boolean(process.env.R2_ACCOUNT_ID&&process.env.R2_BUCKET&&process.env.R2_ACCESS_KEY_ID&&process.env.R2_SECRET_ACCESS_KEY);
export {mongoConfigured};
const bucket=process.env.R2_BUCKET;
let client;
function s3(){
 if(!remote)throw Error('R2 não configurado (uploads de arquivos).');
 return client??=new S3Client({region:'auto',requestChecksumCalculation:'WHEN_REQUIRED',responseChecksumValidation:'WHEN_REQUIRED',endpoint:'https://'+process.env.R2_ACCOUNT_ID+'.r2.cloudflarestorage.com',credentials:{accessKeyId:process.env.R2_ACCESS_KEY_ID,secretAccessKey:process.env.R2_SECRET_ACCESS_KEY}});
}
export async function saveOrder(order){if(!local.validId(order.id))throw Error('Pedido inválido.');await model.saveOrder(order)}
export async function getOrder(id){return local.validId(id)?model.getOrder(id):null}
export async function saveOwner(token,id){if(!local.validId(token)||!local.validId(id))throw Error('Acceso inválido.');await model.saveOwner(token,id)}
export async function getOwner(token){return local.validId(token)?model.getOwner(token):null}
export async function createProductAlbum(names,date,id=randomUUID(),tier='esencial'){
 if(!local.validId(id))throw Error('Álbum inválido.');
 const album={id,names:String(names).slice(0,80),date:String(date).slice(0,40),tier};
 await model.saveEvent(album);return album;
}
export async function readProductAlbum(id,{includeHidden=false,screenOnly=false}={}){
 if(!local.validId(id)||!mongoConfigured)return null;
 const album=await model.getEvent(id);if(!album)return null;
 // Público (convidado/telão) nunca vê ocultos; organizador vê tudo p/ moderar.
 const entries=(await model.listEntries(id)).filter(e=>(includeHidden||!e.hidden)&&(!screenOnly||e.approved!==false));
 if(remote)for(const entry of entries)entry.url=await getSignedUrl(s3(),new GetObjectCommand({Bucket:bucket,Key:'events/'+id+'/media/'+entry.filename}),{expiresIn:3600});
 // Whitelist: só campos públicos do álbum (nunca ownerToken/dados internos).
 let coverUrl=null;
 if(remote&&album.coverFilename)coverUrl=await getSignedUrl(s3(),new GetObjectCommand({Bucket:bucket,Key:'events/'+id+'/cover/'+album.coverFilename}),{expiresIn:3600});
 return {id:album.id,names:album.names,date:album.date,tier:album.tier,coverUrl,coverFocusX:clampFocus(album.coverFocusX,50),coverFocusY:clampFocus(album.coverFocusY,30),theme:album.theme||'rose',welcome:album.welcome||'',entries};
}
export async function prepareUpload(id,type,size){
 if(!await readProductAlbum(id))throw Error('Álbum no encontrado.');
 const ext=local.types[type];
 if(!ext||!Number.isSafeInteger(size)||size<1||size>MAX_BYTES)throw Error('El archivo debe ser compatible y pesar máximo 20 MB.');
 if(!remote)throw Error('R2 não configurado: uploads indisponíveis.');
 const uploadId=randomUUID(),filename=uploadId+'.'+ext;
 const url=await getSignedUrl(s3(),new PutObjectCommand({Bucket:bucket,Key:'events/'+id+'/media/'+filename,ContentType:type,ContentLength:size}),{expiresIn:300});
 return {mode:'r2',uploadId,url};
}
export async function completeUpload(id,uploadId,type,size,name,message,table='',challengeId=''){
 if(!local.validId(id)||!local.validId(uploadId)||!local.types[type]||!Number.isSafeInteger(size)||size<1||size>MAX_BYTES||!await readProductAlbum(id))throw Error('Carga inválida.');
 const filename=uploadId+'.'+local.types[type],key='events/'+id+'/media/'+filename;
 const head=await s3().send(new HeadObjectCommand({Bucket:bucket,Key:key}));
 if(head.ContentLength!==size||head.ContentType!==type)throw Error('El archivo no coincide con la carga.');
 const entry={id:uploadId,filename,type,name:String(name||'Invitado').trim().slice(0,80)||'Invitado',
  message:String(message||'').trim().slice(0,500),table:String(table||'').trim().slice(0,20),
  challengeId:challengeIds.has(challengeId)?challengeId:'',reactions:0,approved:false,created:Date.now()};
 await model.saveEntry(id,entry);return entry;
}
// Moderação: só o dono (ownerToken) modera, e só entries do próprio evento.
export async function moderateEntry(token,entryId,action,data={}){
 if(!local.validId(token)||!local.validId(entryId))return null;
 const owner=await model.getOwner(token);if(!owner)return null;
 const entry=await model.getEntry(owner.id,entryId);if(!entry)return null;
 if(action==='update'){
  const name=String(data.name||'').trim().slice(0,80)||'Invitado';
  const message=String(data.message||'').trim().slice(0,500);
  const table=String(data.table??entry.table??'').trim().slice(0,20);
  return {entry:await model.updateEntry(owner.id,entryId,{name,message,table})};
 }
 if(action==='approve'){
  return {entry:await model.updateEntry(owner.id,entryId,{approved:!(entry.approved===true)})};
 }
 if(action==='toggle-hidden'){
  return {entry:await model.updateEntry(owner.id,entryId,{hidden:!entry.hidden})};
 }
 if(action==='delete'){
  // Apaga o arquivo no R2 primeiro; se falhar, mantém o registro p/ tentar de novo.
  if(remote&&entry.filename)await s3().send(new DeleteObjectCommand({Bucket:bucket,Key:'events/'+owner.id+'/media/'+entry.filename}));
  await model.deleteEntry(owner.id,entryId);
  return {deleted:entryId};
 }
 return null;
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

// Reação coração do convidado (escopado ao álbum; cliente limita 1 por foto).
export async function reactEntry(id,entryId,delta){
 if(!local.validId(id)||!local.validId(entryId)||![1,-1].includes(delta))return null;
 if(!await readProductAlbum(id))return null;
 const entry=await model.incReaction(id,entryId,delta);
 return entry?{id:entry.id,reactions:entry.reactions||0}:null;
}
// Capa do evento (foto do casal): só organizador, arquivo no R2.
export async function prepareCover(token,type,size){
 const owner=local.validId(token)?await model.getOwner(token):null;
 if(!owner)return null;
 const ext=local.types[type];
 if(!ext||type.startsWith('video/')||!Number.isSafeInteger(size)||size<1||size>MAX_BYTES)throw Error('Usa una imagen JPG, PNG o WebP de hasta 20 MB.');
 if(!remote)throw Error('R2 não configurado: uploads indisponíveis.');
 const filename='cover.'+ext;
 const url=await getSignedUrl(s3(),new PutObjectCommand({Bucket:bucket,Key:'events/'+owner.id+'/cover/'+filename,ContentType:type,ContentLength:size}),{expiresIn:300});
 return {url,filename};
}
export async function completeCover(token,filename,type,size){
 const owner=local.validId(token)?await model.getOwner(token):null;
 if(!owner)return null;
 if(!/^cover\.(jpg|png|webp)$/.test(String(filename))||local.types[type]!==filename.split('.')[1])throw Error('Portada inválida.');
 const head=await s3().send(new HeadObjectCommand({Bucket:bucket,Key:'events/'+owner.id+'/cover/'+filename}));
 if(head.ContentLength!==size||head.ContentType!==type)throw Error('El archivo no coincide con la carga.');
 await model.updateEvent(owner.id,{coverFilename:filename});
 return {ok:true};
}
// Download do organizador: buffers dos arquivos no R2 (ZIP/PDF retrospectiva).
export async function organizerAlbum(token){
 if(!local.validId(token))return null;
 const owner=await model.getOwner(token);if(!owner)return null;
 return readProductAlbum(owner.id,{includeHidden:true});
}
export async function entryBuffer(albumId,entry){
 const r=await s3().send(new GetObjectCommand({Bucket:bucket,Key:'events/'+albumId+'/media/'+entry.filename}));
 return Buffer.from(await r.Body.transformToByteArray());
}

// Personalização do organizador: nomes/data, boas-vindas e tema de cores.
const clampFocus=(v,d)=>{const n=Number(v);return Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):d};
export async function customizeAlbum(token,data={}){
 const owner=local.validId(token)?await model.getOwner(token):null;
 if(!owner)return null;
 const names=String(data.names||'').trim().slice(0,80);
 if(!names)throw Error('Escribe los nombres de la pareja.');
 const fields={names,
  date:String(data.date||'').trim().slice(0,40),
  welcome:String(data.welcome||'').trim().slice(0,240),
  theme:THEMES.some(t=>t.id===data.theme)?data.theme:'rose',
  coverFocusX:clampFocus(data.coverFocusX,50),coverFocusY:clampFocus(data.coverFocusY,30)};
 await model.updateEvent(owner.id,fields);
 return fields;
}
