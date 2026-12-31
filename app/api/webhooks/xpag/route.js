import {createHmac,timingSafeEqual} from 'node:crypto';
import {getOrder,saveOrder} from '../../../../lib/product-store';
import {fulfill} from '../../../../lib/fulfillment';
export const runtime='nodejs';
export async function POST(request){
 const secret=process.env.XPAG_CLIENT_SECRET;
 if(!secret)return new Response('Unavailable',{status:503});
 const raw=await request.text(),signature=request.headers.get('x-webhook-signature')||'';
 const expected=createHmac('sha256',secret).update(raw).digest('hex');
 const a=Buffer.from(expected),b=Buffer.from(signature);
 if(a.length!==b.length||!timingSafeEqual(a,b))return new Response('Unauthorized',{status:401});
 try{
  const event=JSON.parse(raw);
  if(event.type!=='cashin'||event.status!=='confirmed')return Response.json({ok:true});
  const order=await getOrder(event.external_id);
  if(!order||event.currency!=='MXN'||Number(event.amount)!==order.amount)return new Response('Order mismatch',{status:400});
  if(order.status==='fulfilled')return Response.json({ok:true});
  const paid={...order,status:'paid',transactionId:event.transaction_id};
  await saveOrder(paid);await fulfill(paid);
  return Response.json({ok:true});
 }catch(e){console.error('Fulfillment:',e.message);return new Response('Retry later',{status:503})}
}
