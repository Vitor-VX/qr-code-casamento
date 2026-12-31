import {mkdir,readFile,readdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
export const root=join(process.cwd(),'data','albums');
export const validId=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id);
export const types={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','video/mp4':'mp4','video/quicktime':'mov','video/webm':'webm'};
export async function createAlbum(names,date){
 const id=randomUUID(),dir=join(root,id);
 await mkdir(dir,{recursive:true});
 const album={id,names:names.slice(0,80),date:date.slice(0,40)};
 await writeFile(join(dir,'album.json'),JSON.stringify(album));
 return album;
}
export async function readAlbum(id){
 if(!validId(id))return null;
 try{
  const dir=join(root,id),album=JSON.parse(await readFile(join(dir,'album.json'),'utf8'));
  const files=await readdir(dir);
  const entries=await Promise.all(files.filter(f=>f.endsWith('.entry.json')).map(f=>readFile(join(dir,f),'utf8').then(JSON.parse)));
  return {...album,entries:entries.sort((a,b)=>b.created-a.created)};
 }catch{return null}
}
export async function addEntry(id,file,name,message){
 const album=await readAlbum(id);
 if(!album)return null;
 const ext=types[file.type];
 if(!ext||file.size>20*1024*1024||file.size===0)throw Error('Archivo no admitido o mayor de 20 MB.');
 const dir=join(root,id),entryId=randomUUID(),filename=entryId+'.'+ext;
 const entry={id:entryId,filename,type:file.type,name:name.slice(0,80)||'Invitado',message:message.slice(0,500),created:Date.now()};
 await writeFile(join(dir,filename),Buffer.from(await file.arrayBuffer()));
 await writeFile(join(dir,entryId+'.entry.json'),JSON.stringify(entry));
 return entry;
}
