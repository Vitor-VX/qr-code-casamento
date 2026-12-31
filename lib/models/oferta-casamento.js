import {db} from '../mongodb';

// Model da oferta casamento: coleções separadas no MongoDB.
// orders = pedidos, customers = clientes, events = álbuns/eventos,
// entries = metadados dos uploads (arquivo em si fica no R2).
const clean=doc=>{if(!doc)return null;const {_id,...rest}=doc;return rest};
async function col(name){return (await db()).collection(name)}

export async function saveOrder(order){
 const now=new Date().toISOString();
 await (await col('orders')).updateOne({id:order.id},{$set:{...order,updatedAt:now},$setOnInsert:{createdAt:now}},{upsert:true});
 await (await col('customers')).updateOne({email:order.email},{$set:{email:order.email,names:order.names,updatedAt:now},$addToSet:{orderIds:order.id},$setOnInsert:{createdAt:now}},{upsert:true});
}
export async function getOrder(id){return clean(await (await col('orders')).findOne({id}))}
export async function saveEvent(event){
 const now=new Date().toISOString();
 await (await col('events')).updateOne({id:event.id},{$set:{...event,updatedAt:now},$setOnInsert:{createdAt:now}},{upsert:true});
}
// ownerToken nunca sai daqui: é a credencial do organizador.
export async function getEvent(id){return clean(await (await col('events')).findOne({id},{projection:{ownerToken:0}}))}
export async function saveOwner(token,eventId){
 await (await col('events')).updateOne({id:eventId},{$set:{ownerToken:token,updatedAt:new Date().toISOString()}});
}
export async function getOwner(token){
 const event=clean(await (await col('events')).findOne({ownerToken:token},{projection:{id:1}}));
 return event?{id:event.id}:null;
}
export async function saveEntry(eventId,entry){
 await (await col('entries')).updateOne({id:entry.id},{$set:{...entry,eventId}},{upsert:true});
}
export async function listEntries(eventId){
 const rows=await (await col('entries')).find({eventId}).sort({created:-1}).toArray();
 return rows.map(clean);
}
// Moderação do organizador: sempre escopado por eventId (dono verificado antes).
export async function getEntry(eventId,entryId){
 return clean(await (await col('entries')).findOne({eventId,id:entryId}));
}
export async function updateEntry(eventId,entryId,fields){
 const r=await (await col('entries')).findOneAndUpdate(
  {eventId,id:entryId},{$set:{...fields,updatedAt:new Date().toISOString()}},{returnDocument:'after'});
 return clean(r);
}
export async function deleteEntry(eventId,entryId){
 const r=await (await col('entries')).findOneAndDelete({eventId,id:entryId});
 return clean(r);
}
export async function updateEvent(id,fields){
 await (await col('events')).updateOne({id},{$set:{...fields,updatedAt:new Date().toISOString()}});
}
export async function incReaction(eventId,entryId,delta){
 const r=await (await col('entries')).findOneAndUpdate(
  {eventId,id:entryId},{$inc:{reactions:delta}},{returnDocument:'after'});
 const entry=clean(r);
 if(entry&&(entry.reactions||0)<0){
  await (await col('entries')).updateOne({eventId,id:entryId},{$set:{reactions:0}});
  entry.reactions=0;
 }
 return entry;
}
