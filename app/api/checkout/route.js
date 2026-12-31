import {randomUUID} from 'node:crypto';
import {saveOrder,mongoConfigured} from '../../../lib/product-store';
import {appBase} from '../../../lib/fulfillment';
export const runtime='nodejs';
export async function POST(request){
 try{
  const {email,tier,method,names,date}=await request.json();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email))||!['esencial','pro'].includes(tier)||!['SPEI','OXXO'].includes(method)||!String(names||'').trim())
   return Response.json({error:'Revisa los datos del pedido.'},{status:400});
  const {XPAG_API_BASE,XPAG_CLIENT_ID,XPAG_CLIENT_SECRET,RESEND_API_KEY,RESEND_FROM}=process.env;
  const missing=[!mongoConfigured&&'MONGODB_URI',!XPAG_API_BASE&&'XPAG_API_BASE',!XPAG_CLIENT_ID&&'XPAG_CLIENT_ID',!XPAG_CLIENT_SECRET&&'XPAG_CLIENT_SECRET',!RESEND_API_KEY&&'RESEND_API_KEY',!RESEND_FROM&&'RESEND_FROM'].filter(Boolean);
  if(missing.length)return Response.json({error:'Falta configurar: '+missing.join(', ')},{status:503});
  const base=appBase(),order={id:randomUUID(),ownerToken:randomUUID(),email:String(email).trim(),tier,method,names:String(names).trim().slice(0,80),date:String(date||'').slice(0,40),amount:tier==='pro'?249:149,status:'pending'};
  await saveOrder(order);
  const r=await fetch(XPAG_API_BASE.replace(/\/$/,'')+'/cashin',{method:'POST',headers:{'Content-Type':'application/json','X-Client-Id':XPAG_CLIENT_ID,'X-Client-Secret':XPAG_CLIENT_SECRET},
   body:JSON.stringify({currency:'MXN',amount:order.amount,method,external_id:order.id,description:'Álbum Miradas '+tier,webhook_url:base+'/api/webhooks/xpag',payerData:{email:order.email}})});
  const payment=await r.json();
  if(!r.ok||!payment.ok)throw Error('No se pudo crear el pago.');
  const details=payment.payee_data||{};
  return Response.json({clabe:payment.clabe||details.clabe||details.key,reference:payment.reference||details.reference,barcode:details.barcode,bank:payment.bank_name||details.bankName,beneficiary:payment.beneficiary,amount:order.amount});
 }catch(e){console.error('Checkout:',e.message);return Response.json({error:'No se pudo generar el pago.'},{status:502})}
}
