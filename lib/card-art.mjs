import {oliveLeafImage} from './botanical-images.mjs';
export const themes=[
 ['Jardín de olivo','#F8F4E8','#24372B','#56734C','#B18D43','floral'],
 ['Bingo de miradas','#F8F7F1','#29352B','#819075','#A58E5B','bingo'],
 ['Ramas de marfil','#F4F0E5','#35362D','#879178','#A78E5D','garden'],
 ['Cámara botánica','#F8F6EF','#26362F','#728776','#A68F60','camera'],
 ['Jardín de olivo · Esmeralda','#F8F3E3','#173C2D','#39804E','#C38B28','floral'],
 ['Jardín de olivo · Azahar','#FFF3DF','#643D23','#65813E','#D37B22','floral'],
 ['Jardín de olivo · Mediterráneo','#F0F4EE','#193E60','#417D92','#D69C32','floral'],
 ['Jardín de olivo · Laurel','#F5EFD9','#304126','#66843B','#BE7828','floral'],
 ['Jardín de olivo · Cítrico','#FFF4CF','#473818','#527C3C','#DB831B','floral'],
 ['Jardín de olivo · Noche verde','#E7F0E5','#153C38','#267466','#B08435','floral']
];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const ideas=['Una foto de tu mesa','Un momento divertido','Un brindis especial','La pista de baile','Una sonrisa espontánea','Un detalle de la fiesta','Una selfie con amigos'];
const bingo=['Foto de mesa','Risa divertida','Un abrazo','Un brindis','Flores','Una selfie','Un baile','El pastel','Un detalle','Dos amigos','La música','Una sonrisa','','Los novios','Una copa','Un mensaje','Una pose','Un saludo','Un recuerdo','Un ramo','Un aplauso','La pista','Una mesa','Un baile en pareja','La despedida'];
// Layered botanical illustrations, drawn in the Miradas palette.
function blossom(x,y,scale,turn=0){
 let s='<g transform="translate('+x+' '+y+') rotate('+turn+') scale('+scale+')">';
 const petal='M0 1 C-5 -4 -9 -13 -5 -19 C-2 -24 3 -24 6 -18 C10 -11 5 -4 0 1Z';
 for(let i=0;i<10;i++){
  const a=i*36+(i%3-1)*4,z=.85+(i%4)*.07;
  s+='<g transform="rotate('+a+') scale('+z+')"><path d="'+petal+'" fill="#D9B768" fill-opacity=".48" stroke="#B79752" stroke-opacity=".35" stroke-width=".5"/>';
  s+='<path d="M0 -2 Q-3 -11 -2 -19 M1 -3 Q4 -11 3 -17" fill="none" stroke="#A98A4D" stroke-opacity=".3" stroke-width=".55"/></g>';
 }
 for(let i=0;i<7;i++)s+='<ellipse cx="0" cy="-6" rx="2.7" ry="6.5" transform="rotate('+(i*51+12)+')" fill="#E5C981" fill-opacity=".7"/>';
 s+='<circle r="5.7" fill="#8D7548" fill-opacity=".85"/>';
 for(let i=0;i<19;i++){const a=i*2.399,r=1.1+Math.sqrt(i)*1.03;s+='<circle cx="'+(Math.cos(a)*r).toFixed(2)+'" cy="'+(Math.sin(a)*r).toFixed(2)+'" r=".65" fill="#604F34" opacity=".6"/>'}
 return s+'</g>';
}
function wildflower(x,y,z,angle=0){
 let s='<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+z+')">';
 const p='M0 1 C-4 -3 -10 -11 -8 -18 C-7 -23 -2 -25 1 -21 C5 -26 10 -21 9 -16 C8 -9 3 -3 0 1Z';
 for(let i=0;i<5;i++){
  s+='<g transform="rotate('+(i*72+(i%2?5:-3))+') scale('+(0.88+(i%3)*.07)+')">';
  s+='<path d="'+p+'" fill="'+(i%2?'#DBB65E':'#E8CA79')+'" fill-opacity=".72" stroke="#AA8541" stroke-opacity=".48" stroke-width=".55"/>';
  s+='<path d="M0 -1 Q-4 -11 -3 -19 M1 -2 Q4 -10 5 -19 M-2 -4 Q-7 -12 -6 -16" fill="none" stroke="#AA8541" stroke-opacity=".46" stroke-width=".55"/></g>';
 }
 s+='<circle r="4.2" fill="#8D703A"/>';
 for(let i=0;i<13;i++){const a=i*2.399,r=.6+Math.sqrt(i)*.86;s+='<circle cx="'+(Math.cos(a)*r).toFixed(2)+'" cy="'+(Math.sin(a)*r).toFixed(2)+'" r=".55" fill="#675637"/>'}
 return s+'</g>';
}
function floweringStem(x,y,z,angle=0){
 let s='<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+z+')">';
 s+='<g fill="none" stroke="#617C58" stroke-width="1.25" stroke-linecap="round"><path d="M0 100 Q20 57 18 9 M8 74 Q-3 47 -12 37 M14 51 Q31 37 38 23 M6 84 Q26 68 35 65"/></g>';
 s+='<g fill="#77916A" fill-opacity=".65" stroke="#56734C" stroke-opacity=".6" stroke-width=".6">';
 for(const [a,b,r] of [[5,79,-150],[10,68,-30],[14,52,-155],[18,39,-20],[-6,51,-155],[25,38,-35],[18,73,-10]]){
  s+='<path transform="translate('+a+' '+b+') rotate('+r+')" d="M0 0 C8 -7 16 -9 24 -4 C15 2 7 5 0 0Z"/>';
 }
 s+='</g>'+wildflower(18,8,.68,14)+wildflower(-12,37,.46,-22);
 s+='<g fill="#D0A84B" fill-opacity=".75" stroke="#A68C53" stroke-width=".6"><ellipse cx="38" cy="23" rx="3.4" ry="6.4" transform="rotate(30 38 23)"/><ellipse cx="35" cy="65" rx="3" ry="5" transform="rotate(45 35 65)"/></g>';
 return s+'</g>';
}
const iconPaths=[
 '<rect x="2" y="6" width="16" height="12" rx="2"/><circle cx="10" cy="12" r="3"/><path d="M6 6l2-3h4l2 3"/>',
 '<path d="M10 2l1.6 5.4L17 9l-5.4 1.6L10 16l-1.6-5.4L3 9l5.4-1.6L10 2zM16 14l.8 2.2L19 17l-2.2.8L16 20l-.8-2.2L13 17l2.2-.8z"/>',
 '<path d="M4 3h6l-1 7a3 3 0 0 1-5 0L3 3h1zM6.5 12v5m-3 0h6M13 4h5l-1 6a3 3 0 0 1-4 1M15 12v5m-2 0h5"/>',
 '<path d="M8 15V5l9-2v10M8 8l9-2"/><ellipse cx="5.5" cy="15.5" rx="2.5" ry="2"/><ellipse cx="14.5" cy="13.5" rx="2.5" ry="2"/>',
 '<circle cx="10" cy="10" r="8"/><path d="M6 12q4 5 8 0M7 7h.1M13 7h.1"/>',
 '<path d="M10 8C4 1 1 7 7 10c-8 3-2 8 3 3 5 5 11 0 3-3 6-3 3-9-3-2zM10 13v5"/><circle cx="10" cy="10" r="2"/>',
 '<circle cx="7" cy="6" r="3"/><path d="M1 17q1-7 6-7t6 7M13 3q6 1 4 6m-2 2q4 1 4 6"/>'
];
function ideaIcon(i,x,y,ink){
 return '<g transform="translate('+(x-10)+' '+(y-10)+')" fill="none" stroke="'+ink+'" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">'+iconPaths[i%iconPaths.length]+'</g>';
}
function oliveBough(){
 let s='<path d="M0 0 Q11 -26 20 -48 Q36 -76 43 -108 M13 -32 Q2 -47 0 -59 M24 -57 Q44 -67 53 -79" fill="none" stroke="#717447" stroke-width="1.35" stroke-linecap="round"/>';
 for(const [x,y,a,z] of [[6,-14,-38,.92],[10,-25,74,1],[14,-36,-43,1.05],[19,-47,75,.98],[25,-60,-36,.92],[31,-74,67,.9],[37,-88,-28,.82],[42,-103,14,.8],[3,-47,-40,.65],[47,-72,79,.65]]){
  s+='<use xlink:href="#olive-leaf" transform="translate('+x+' '+y+') rotate('+a+') scale('+z+')"/>';
 }
 for(const [x,y,a] of [[13,-30,-25],[19,-35,18],[32,-65,-12],[38,-70,28]]){
  s+='<g transform="translate('+x+' '+y+') rotate('+a+')"><path d="M0 0 Q2 3 1 6" fill="none" stroke="#717447" stroke-width=".8"/><ellipse cx="1" cy="9" rx="3.8" ry="5.7" fill="#61713B" stroke="#424E2A" stroke-width=".65"/><ellipse cx="-.1" cy="7.5" rx="1" ry="2.5" fill="#BCC477" opacity=".8"/></g>';
 }
 return s;
}
function paintedBloom(x,y,z=1,turn=0){
 let s='<g transform="translate('+x+' '+y+') rotate('+turn+') scale('+z+')">';
 const p='M0 1 C-3 -4 -8 -11 -6 -17 C-4 -22 1 -23 4 -19 C8 -22 11 -17 8 -12 C6 -6 3 -2 0 1Z';
 for(let i=0;i<7;i++){
  s+='<g transform="rotate('+(i*51.43+(i%2?5:-3))+') scale('+(.82+(i%3)*.1)+')">';
  s+='<path d="'+p+'" fill="'+(i%2?'#E1B84E':'#F0D375')+'" fill-opacity=".72" stroke="#AD8A3D" stroke-opacity=".55" stroke-width=".6"/>';
  s+='<path d="M0 -2 Q-4 -12 -3 -17 M1 -3 Q4 -11 5 -16 M-1 -5 Q-1 -12 0 -17" stroke="#B18D40" stroke-opacity=".55" stroke-width=".5" fill="none"/></g>';
 }
 s+='<circle r="4.6" fill="#9A7130"/>';
 for(let i=0;i<14;i++){const a=i*2.4,r=.8+Math.sqrt(i)*.88;s+='<circle cx="'+(Math.cos(a)*r).toFixed(1)+'" cy="'+(Math.sin(a)*r).toFixed(1)+'" r=".65" fill="#E8C66B"/>';}
 return s+'</g>';
}
function sprig(leaf,gold,flowers){
 let s='<g fill="none" stroke="'+leaf+'" stroke-width="1.25" stroke-linecap="round" opacity=".8"><path d="M0 0 Q25 23 45 60 T71 127 M14 17 Q37 10 70 17 M30 39 Q52 29 84 40 M43 63 Q26 57 12 48 M53 86 Q73 69 92 73"/></g>';
 const leaves=[[8,9,-65,1.05],[18,21,18,.9],[25,31,-57,1.12],[33,43,16,1.05],[42,57,-58,1.08],[49,72,13,1.02],[57,89,-47,1],[64,105,12,.82],[68,119,-34,.7],[33,14,-20,.75],[51,16,22,.72],[65,17,34,.68],[51,34,-18,.82],[69,38,22,.78],[78,39,34,.65],[22,54,-85,.73],[68,75,-25,.8],[83,73,10,.7]];
 for(const [x,y,a,z] of leaves){
  s+='<g transform="translate('+x+' '+y+') rotate('+a+') scale('+z+')">';
  s+='<path d="M0 0 C8 -9 17 -11 28 -5 C19 3 9 5 0 0Z" fill="'+leaf+'" fill-opacity=".43" stroke="'+leaf+'" stroke-opacity=".62" stroke-width=".55"/>';
  s+='<path d="M1 0 Q14 -3 26 -5 M9 -2 L13 -7 M15 -3 L19 0" fill="none" stroke="'+leaf+'" stroke-opacity=".7" stroke-width=".55"/></g>';
 }
 if(flowers)s+=blossom(15,14,.68,15)+blossom(64,19,.48,32)+blossom(44,57,.4,-20);
 return s;
}
function paper(){
 let s='<g fill="#938976" opacity=".085">';
 for(let i=0;i<1050;i++){
  const x=((i*137.507+Math.sin(i*2.1)*21+420)%420).toFixed(1);
  const y=((i*83.419+Math.cos(i*1.7)*31+600)%600).toFixed(1);
  s+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%4===0?'.65':'.32')+'"/>';
 }
 return s+'</g>';
}
export function cardSvg({theme=0,names='',date='',matrix=null,sample=true,challenge=null}={}){
 const [,bg,ink,leaf,gold,kind]=themes[theme%themes.length];
 const text=(s,x,y,size=15,font='DM Sans',anchor='middle',extra='')=>'<text x="'+x+'" y="'+y+'" font-family="'+font+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="'+ink+'" '+extra+'>'+esc(s)+'</text>';
 const serif='Cormorant Garamond';
 function qr(x,y,size){
  let q='<rect x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" fill="#fff" rx="2"/>';
  if(!matrix)return q+text('Coloca tu QR',x+size/2,y+size/2,Math.min(12,size/7));
  let d='',n=matrix.size,u=size/(n+8);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(matrix.data[j*n+i])d+='M'+(i+4)+' '+(j+4)+'h1v1h-1z';
  return q+'<path d="'+d+'" transform="translate('+x+' '+y+') scale('+u+')" fill="#171a16"/>';
 }
 let s='<rect width="420" height="600" fill="'+bg+'"/>'+paper();
 const clipId='card-art-inset-'+theme;
 s+='<defs><clipPath id="'+clipId+'"><rect x="17" y="17" width="386" height="566"/></clipPath></defs>';
 let decor='';
 const branch=sprig(leaf,gold,kind==='floral'||kind==='garden');
 if(kind==='floral'||kind==='garden'){
  const variant=theme>=4?(theme-4)%3:0;
  const place=(x,y,a,z,art)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+z+')">'+art+'</g>';
  if(variant===0){
   decor+=place(22,23,-32,.57,branch)+place(398,574,166,.72,branch)+place(398,23,77,.47,branch);
   decor+=wildflower(31,207,.75,14)+blossom(372,310,.65,28)+wildflower(38,453,.66,-12);
   decor+=floweringStem(25,545,.55,-25)+floweringStem(387,118,.51,156);
   decor+=wildflower(87,70,.43,30)+wildflower(350,418,.46,-15);
   decor+=place(20,351,-35,.42,sprig(leaf,gold,false))+place(398,365,148,.4,sprig(leaf,gold,false));
  }else if(variant===1){
   decor+=place(22,22,-14,.42,branch)+place(397,568,166,.72,branch);
   decor+=floweringStem(391,154,.46,158)+floweringStem(25,551,.49,-18);
   decor+=wildflower(30,243,.65,10)+wildflower(393,367,.49,-20);
   decor+=blossom(25,418,.42,20)+blossom(386,182,.43,35);
  }else{
   decor+=place(28,29,-38,.62,branch)+place(391,575,152,.9,branch);
   decor+=place(395,27,90,.6,sprig(leaf,gold,false))+place(25,562,-24,.57,sprig(leaf,gold,false));
   decor+=floweringStem(24,319,.61,-12)+floweringStem(391,410,.63,155);
   decor+=wildflower(39,180,.75,30)+wildflower(365,258,.72,0)+blossom(48,461,.64,15);
  }
  if(theme>=4){
   const petals=[['#D6A735','#F0C859','#9E7020'],['#D7802D','#F5AC42','#A75A1D'],['#5098AB','#83BBC3','#326879'],['#C88B30','#E6AF48','#9B6420'],['#E28B1E','#F9B93C','#A85E18'],['#B19036','#D4B653','#806322']][theme-4];
   decor=decor.replaceAll('#DBB65E',petals[0]).replaceAll('#E8CA79',petals[1]).replaceAll('#AA8541',petals[2]).replaceAll('#D9B768',petals[0]).replaceAll('#E5C981',petals[1]).replaceAll('#77916A',leaf).replaceAll('#617C58',leaf).replaceAll('#56734C',leaf);
  }
 }else if(kind==='camera'){
  decor+='<g transform="translate(16 20) rotate(-40) scale(.46)">'+sprig(leaf,gold,true)+'</g><g transform="translate(403 575) rotate(174) scale(.74)">'+sprig(leaf,gold,true)+'</g>';
  decor+=floweringStem(379,115,.53,5)+wildflower(31,377,.65,15);
 }else if(kind==='bingo'){
  decor+='<g transform="translate(18 20) rotate(-12) scale(.55)" opacity=".65">'+sprig(leaf,gold,true)+'</g>';
  decor+='<g transform="translate(398 578) rotate(166) scale(.34)" opacity=".9">'+sprig(leaf,gold,true)+'</g>';
 }
 if(theme===0){
  const bough=oliveBough(),at=t=>'<g transform="'+t+'">'+bough+'</g>';
  decor=at('translate(24 108) scale(.65)')+at('translate(396 108) scale(-.65 .65)');
  decor+=at('translate(24 565) scale(.78)')+at('translate(396 565) scale(-.78 .78)');
  decor+=at('translate(53 91) scale(-.33 .33)')+at('translate(365 553) scale(.38)');
  decor+=paintedBloom(43,43,.48,-10)+paintedBloom(377,45,.39,28);
  decor+=paintedBloom(43,542,.43,10)+paintedBloom(375,542,.51,-14);
  decor+=paintedBloom(30,210,.68,14)+paintedBloom(387,307,.58,-15);
  decor+=floweringStem(22,355,.31,-20)+floweringStem(397,425,.29,160);
 }
 if(theme===0)s+='<defs><g id="olive-leaf"><image x="-15" y="-30" width="17" height="30" preserveAspectRatio="none" xlink:href="'+oliveLeafImage+'"/></g></defs>';
 s+='<g clip-path="url(#'+clipId+')">'+decor+'</g><rect x="10" y="10" width="400" height="580" fill="none" stroke="'+ink+'" stroke-width="1.25"/>';
 if(theme===0)s+='<rect x="14" y="14" width="392" height="572" fill="none" stroke="'+gold+'" stroke-width=".55"/>';
 if(kind==='floral' && theme>=4 && (theme-4)%3!==0){
  const variant=(theme-4)%3;
  const titles=['Miradas de la fiesta','Recuerdos compartidos','La boda en fotos','Momentos dorados','Miradas de celebración','Nuestro día en fotos'];
  s+=text('CELEBRACIÓN  ·  PARA COMPARTIR',210,55,10,'DM Sans','middle','letter-spacing="1.5"');
  s+=text(titles[theme-4],210,105,31,'Italiana');
  s+='<path d="M143 118 Q210 120 277 118" fill="none" stroke="'+gold+'" stroke-width="1"/>';
  s+=text('Tu mirada también forma parte de la fiesta.',210,142,14,serif);
  if(variant===1){
   s+=qr(163,154,94)+text('Escanea y comparte tus fotos',210,267,15,serif);
   s+=text('Ideas para capturar',210,298,17,serif);
   ideas.forEach((v,i)=>{
    const col=i<4?0:1,row=i<4?i:i-4,x=col?219:47,y=333+row*45;
    s+=ideaIcon(i,x,y-5,leaf)+text(v,x+15,y,11.2,'DM Sans','start');
   });
  }else{
   s+=qr(66,170,106)+text('Escanea el QR',263,206,17,serif)+text('y comparte tus fotos',263,228,15,serif);
   s+='<path d="M244 181 Q216 157 183 181 M191 172 L182 182 L195 182" fill="none" stroke="'+ink+'" stroke-width="1.1" stroke-linecap="round"/>';
   s+=text('Ideas para capturar',210,309,17,serif);
   ideas.forEach((v,i)=>{const y=338+i*28;s+=ideaIcon(i,89,y-5,leaf)+text(v,107,y,15,'DM Sans','start');});
  }
 }else if(kind==='floral'){
  s+=text('CELEBRACIÓN  ·  PARA COMPARTIR',210,55,10,'DM Sans','middle','letter-spacing="1.5"');
  s+=text('Momentos de boda',210,105,35,'Italiana');
  s+='<path d="M143 118 Q210 120 277 118" fill="none" stroke="'+ink+'" stroke-width="1"/>';
  s+=text('Tu mirada también forma parte de la fiesta.',210,143,14,serif);
  s+='<g fill="none" stroke="'+ink+'" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><path d="M128 181 Q167 153 238 188 M229 179 L239 188 L226 189"/></g>';
  s+=text('Escanea el QR',119,215,16,serif)+text('y envía tus fotos',119,235,16,serif);
  s+=qr(246,191,108);
  if(theme===0 && sample)s+=text('QR DE MUESTRA',300,310,7,'DM Sans','middle','letter-spacing=".9"');
  s+=text('Algunas ideas para capturar',210,326,16,serif);
  ideas.forEach((v,i)=>{let y=353+i*28;
   if(theme===0)s+=ideaIcon(i,90,y-5,leaf);
   else s+='<g transform="translate(90 '+(y-6)+')"><path d="M0 8 C-3 5 -11 0 -10 -5 C-9 -12 -2 -12 0 -7 C3 -13 10 -11 10 -5 C11 0 4 6 0 8Z" fill="'+ink+'"/><path d="M-5 -2 L-1 2 L6 -6" fill="none" stroke="'+bg+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></g>';
   s+=text(v,108,y,15,'DM Sans','start');
  });
 }else if(kind==='bingo'){
  s+=text('JUEGO DE BODA',210,48,10,'DM Sans','middle','letter-spacing="1.5"');
  s+=text('Bingo de miradas',210,91,34,'Italiana');
  s+=text('Fotografía momentos y completa una línea.',210,120,14,'DM Sans');
  const z=73.6,x0=26,y0=147;
  bingo.forEach((v,i)=>{
   const x=x0+i%5*z,y=y0+Math.floor(i/5)*z;
   const fills=['#E7EEDB','#F7E8BF','#DCEBE4','#F3EED9','#E7E3CB'];
   s+='<rect x="'+x+'" y="'+y+'" width="'+z+'" height="'+z+'" fill="'+(i===12?'#FFFFFF':fills[(i*3+Math.floor(i/5))%fills.length])+'" stroke="'+leaf+'" stroke-width=".65"/>';
   if(i===12)s+=qr(x+4,y+4,z-8);
   else{
    const words=v.split(' '),split=Math.ceil(words.length/2);
    const lines=v.length>9?[words.slice(0,split).join(' '),words.slice(split).join(' ')]:[v];
    lines.forEach((l,k)=>s+=text(l,x+z/2,y+z/2+4+(k-(lines.length-1)/2)*13,11,'DM Sans'));
   }
  });
  s+=text('Escanea el QR central para compartir tus fotos.',210,543,12,'DM Sans');
 }else if(kind==='garden'){
  s+=text('LETRERO DE MESA',210,54,10,'DM Sans','middle','letter-spacing="1.5"');
  s+=text('Momentos de boda',210,99,35,'Italiana');
  s+=text('Tu cámara también cuenta la historia',210,128,15,serif);
  ideas.slice(0,6).forEach((v,i)=>{const y=170+i*32;s+=ideaIcon(i,88,y-5,leaf);s+=text(v,105,y,15,'DM Sans','start')});
  s+=qr(154,365,112)+text('Escanea para enviar tus fotos',210,499,15,serif);
 }else{
  s+=text('RETO DE MESA',210,51,10,'DM Sans','middle','letter-spacing="1.5"');
  s+=text(challenge?.title||'La boda en tu cámara',210,95,32,'Italiana');
  s+=text('Elige un momento y compártelo.',210,125,15,'DM Sans');
  (challenge?.ideas||ideas).slice(0,6).forEach((v,i)=>{const y=164+i*30;s+=ideaIcon(i,83,y-5,leaf);s+=text(v,110,y,15,'DM Sans','start')});
  s+='<path d="M131 413 h42 l9 -14 h56 l9 14 h42 v111 h-158Z" fill="none" stroke="'+leaf+'" stroke-width="2" stroke-linejoin="round"/>';
  s+=qr(164,419,92);
  s+='<path d="M293 384 Q280 390 267 408 M267 398 L266 410 L278 405" fill="none" stroke="'+ink+'" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/>';
  s+=text('Escanea y envía tus fotos',210,544,13,'DM Sans');
 }
 if(kind!=='bingo'){
  if(theme===0){
   s+='<g stroke="'+gold+'" fill="none" stroke-width=".8"><path d="M145 552 H201 M219 552 H275 M205 552 L210 547 L215 552 L210 557 Z"/></g>';
   if(!names)s+=text('Una mesa · Un recuerdo',210,570,14,serif);
  }else s+='<path d="M155 552 H265" stroke="'+gold+'"/>';
  if(names)s+=text(String(names).slice(0,30),210,564,16,serif);
  if(date)s+=text(String(date).slice(0,32),210,577,10,'DM Sans');
 }else s+=text(String(names).slice(0,30)+(date?' · '+String(date).slice(0,20):''),210,566,15,serif);
 if(sample && theme!==0)s+=text('MUESTRA · QR DE DEMOSTRACIÓN',210,588,7,'DM Sans','middle','letter-spacing=".7"');
 return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="420" height="600" viewBox="0 0 420 600">'+s+'</svg>';
}
export function botanicalOrnament(leaf='#73816A',gold='#AD9259'){
 const art=(sprig(leaf,gold,true)+blossom(74,61,.55,20)).replaceAll('#D9B768',gold).replaceAll('#E5C981',gold).replaceAll('#B79752',gold);
 return '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="145" viewBox="-8 -8 120 145">'+art+'</svg>';
}
