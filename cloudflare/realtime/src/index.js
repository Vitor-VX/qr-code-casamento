export class AlbumRoom {
 constructor(ctx,env){this.ctx=ctx;this.env=env}
 async fetch(request){
  const url=new URL(request.url);
  if(url.pathname.endsWith('/publish')&&request.method==='POST'){
   if(!this.env.PUBLISH_TOKEN||request.headers.get('Authorization')!=='Bearer '+this.env.PUBLISH_TOKEN)return new Response('Unauthorized',{status:401});
   for(const socket of this.ctx.getWebSockets()){try{socket.send(JSON.stringify({type:'gallery.updated'}))}catch{}}
   return Response.json({ok:true});
  }
  if(request.headers.get('Upgrade')?.toLowerCase()==='websocket'){
   const pair=new WebSocketPair();this.ctx.acceptWebSocket(pair[1]);
   return new Response(null,{status:101,webSocket:pair[0]});
  }
  return new Response('Expected WebSocket',{status:426});
 }
 webSocketMessage(){}
}
export default {
 async fetch(request,env){
  const path=new URL(request.url).pathname;
  const match=path.match(/^\/rooms\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:\/publish)?$/);
  if(!match)return new Response('Not found',{status:404});
  return env.ALBUM_ROOMS.get(env.ALBUM_ROOMS.idFromName(match[1])).fetch(request);
 }
};
