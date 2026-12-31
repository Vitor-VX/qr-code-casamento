import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {getOwner} from '../../../lib/product-store';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(request){
 const token=new URL(request.url).searchParams.get('token');
 if(!await getOwner(token))return new Response('Acceso no disponible.',{status:404});
 const pdf=await readFile(join(process.cwd(),'assets','kit','miradas-entregaveis.pdf'));
 return new Response(pdf,{headers:{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="miradas-entregaveis.pdf"','Cache-Control':'private, no-store'}});
}
