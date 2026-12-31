import {MongoClient} from 'mongodb';

// Dados (pedidos, clientes, eventos, metadados) vivem no MongoDB.
// Arquivos (entregáveis e uploads de convidados) vivem no R2.
export const mongoConfigured=Boolean(process.env.MONGODB_URI);
let clientPromise;
export async function db(){
 if(!mongoConfigured)throw Error('MONGODB_URI não configurada.');
 clientPromise??=new MongoClient(process.env.MONGODB_URI).connect();
 const client=await clientPromise;
 return client.db(process.env.MONGODB_DB||'oferta_casamento');
}
