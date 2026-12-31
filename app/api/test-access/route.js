import {createHash,randomUUID,timingSafeEqual} from 'node:crypto';
import {createProductAlbum,saveOwner,saveOrder} from '../../../lib/product-store';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const HASH='97a82faf5fdabb197a0ac4b5c57d9547554421608f6b5e6078c3bdae765996a5';
export async function POST(request){
 const token=request.headers.get('x-test-token')||'';
 const digest=createHash('sha256').update(token).digest('hex');
 const a=Buffer.from(digest),b=Buffer.from(HASH);
 if(a.length!==b.length||!timingSafeEqual(a,b))return new Response('Unauthorized',{status:401});
 const order={id:randomUUID(),ownerToken:randomUUID(),email:'teste@miradas.local',tier:'pro',method:'SPEI',names:'Ana & Diego',date:'14.02.2027',amount:249,status:'fulfilled',test:true,fulfilledAt:new Date().toISOString()};
 await saveOrder(order);
 await createProductAlbum(order.names,order.date,order.id,order.tier);
 await saveOwner(order.ownerToken,order.id);
 const base=new URL(request.url).origin;
 return Response.json({panel:base+'/organizador/'+order.ownerToken,guest:base+'/album/'+order.id,screen:base+'/telon/'+order.id,deliverables:base+'/api/plantillas?token='+order.ownerToken});
}
