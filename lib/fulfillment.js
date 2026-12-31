import QRCode from 'qrcode';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createProductAlbum,saveOwner,saveOrder} from './product-store';

export function appBase(){
 const value=process.env.APP_BASE_URL;if(!value)throw Error('APP_BASE_URL no configurada.');
 const url=new URL(value);if(!['http:','https:'].includes(url.protocol))throw Error('URL inválida.');
 return url.origin;
}
export async function fulfill(order){
 const base=appBase(),albumUrl=base+'/album/'+order.id,ownerUrl=base+'/organizador/'+order.ownerToken;
 if(!process.env.RESEND_API_KEY||!process.env.RESEND_FROM)throw Error('Resend no configurado.');
 // Repeated payment notifications use the same album and organizer access.
 await createProductAlbum(order.names,order.date,order.id,order.tier);
 await saveOwner(order.ownerToken,order.id);
 const qr=await QRCode.toBuffer(albumUrl,{width:1000,margin:4,errorCorrectionLevel:'M'});
 const pdf=await readFile(join(process.cwd(),'assets','kit','miradas-entregaveis.pdf'));
 const r=await fetch('https://api.resend.com/emails',{
  method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'miradas-order-'+order.id},
  body:JSON.stringify({from:process.env.RESEND_FROM,to:[order.email],subject:'Tu álbum Miradas está listo',
   html:'<h1>¡Tu álbum está listo!</h1><p>Tu código QR y las plantillas PDF están adjuntos.</p><p><a href="'+ownerUrl+'">Abrir mi panel de organizador</a></p><p>En Canva, importa el PDF y coloca el PNG del QR sobre el espacio indicado. Antes de imprimir, comprueba que el código abre tu álbum.</p><p>Enlace para invitados: <a href="'+albumUrl+'">Abrir álbum</a></p>',
   attachments:[{filename:'Miradas-QR.png',content:qr.toString('base64')},{filename:'miradas-entregaveis.pdf',content:pdf.toString('base64')}]})
 });
 if(!r.ok)throw Error('No se pudo enviar el correo con Resend.');
 const result=await r.json();
 await saveOrder({...order,status:'fulfilled',emailId:result.id,fulfilledAt:new Date().toISOString()});
}
