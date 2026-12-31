export const runtime='nodejs';
export async function POST(){
 return Response.json({error:'El álbum se activa al confirmar el pago.'},{status:405});
}
