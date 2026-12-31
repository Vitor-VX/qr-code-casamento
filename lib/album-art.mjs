import SVGtoPDF from 'svg-to-pdfkit';
import {botanicalOrnament} from './card-art.mjs';

// Printable scrapbook pages. All artwork is contained by the inset frame.
export function drawAlbum(doc,text,names='',date=''){
 const ink='#203D32',leaf='#527B52',gold='#B48736',cream='#F8F1DF',light='#FFF9EB',teal='#286A64';
 const couple=String(names||'Nuestra boda').slice(0,60);
 const rule=(x,y,xx,yy,c=gold,w=.75)=>doc.moveTo(x,y).lineTo(xx,yy).strokeColor(c).lineWidth(w).stroke();
 const rect=(x,y,w,h,c)=>doc.rect(x,y,w,h).fill(c);
 const frame=(x,y,w,h,c=gold,l=.8)=>doc.rect(x,y,w,h).lineWidth(l).strokeColor(c).stroke();
 function botanical(x,y,w,h,dark=false,flip=false){
  doc.save();
  if(flip){doc.translate(x+w,y+h).rotate(180);x=0;y=0;}
  doc.rect(x,y,w,h).clip();
  SVGtoPDF(doc,botanicalOrnament(dark?'#80A474':leaf,dark?'#E2BB61':gold),x,y,{width:w,height:h});
  doc.restore();
 }
 function page(dark=false){
  doc.addPage();
  rect(32,32,548,728,dark?ink:cream);
  frame(43,43,526,706,dark?'#DBB55C':gold,1);
  frame(48,48,516,696,dark?'#66816B':'#D9C497',.55);
 }
 function label(s,y,dark=false){text(s,80,y,452,10,'DM',dark?'#E6C36C':leaf,'center');}
 function title(s,y,size=34,dark=false){text(s,68,y,476,size,'Italiana',dark?light:ink,'center');}
 function diamond(x,y,c=gold){
  doc.save().translate(x,y).rotate(45).rect(-2,-2,4,4).fill(c).restore();
 }
 function footer(n,dark=false){
  const c=dark?'#D8B45C':gold;
  rule(96,712,278,712,c);rule(334,712,516,712,c);diamond(306,712,c);
  text(String(n).padStart(2,'0'),270,720,72,9,'DM',dark?light:leaf,'center');
 }
 function camera(x,y,c=leaf){
  doc.save().translate(x,y).lineWidth(1.5).strokeColor(c);
  doc.roundedRect(-20,-11,40,27,4).stroke();
  doc.moveTo(-11,-11).lineTo(-7,-17).lineTo(7,-17).lineTo(11,-11).stroke();
  doc.circle(0,2,7).stroke();doc.circle(14,-5,1.5).fill(c);doc.restore();
 }
 function mount(x,y,w,h){
  rect(x+3,y+4,w,h,'#D7C6A1');rect(x,y,w,h,'#FFFDF4');
  frame(x+6,y+6,w-12,h-12,gold,.8);
  rect(x+13,y+13,w-26,h-26,'#EAE9D6');
  frame(x+13,y+13,w-26,h-26,'#B9BB96',.65);
  const m=x+w/2,cy=y+h/2;
  camera(m,cy-12);
  text('Coloca aquí tu fotografía',x+18,cy+15,w-36,13,'Cormorant',leaf,'center');
  for(const [a,b,dx,dy] of [[x+19,y+19,1,1],[x+w-19,y+19,-1,1],[x+19,y+h-19,1,-1],[x+w-19,y+h-19,-1,-1]]){
   rule(a,b,a+dx*14,b,leaf,1.2);rule(a,b,a,b+dy*14,leaf,1.2);
  }
 }
 // Cover
 page(true);
 botanical(57,59,115,139,true);botanical(440,557,113,137,true,true);
 label('MEMORIAS  ·  BODA',123,true);
 rule(183,153,429,153,'#C69C43');diamond(306,153,'#E0BB62');
 title('Álbum de recuerdos',232,42,true);
 text('Una colección de momentos compartidos',92,292,428,18,'Cormorant','#E9D7AB','center');
 // Arch-shaped central medallion
 doc.roundedRect(170,337,272,235,110).lineWidth(1.15).strokeColor('#C69C43').stroke();
 doc.roundedRect(179,346,254,217,103).lineWidth(.55).strokeColor('#81A078').stroke();
 camera(306,440,'#E2BB61');
 text(couple,184,482,244,Math.min(25,390/Math.max(12,couple.length)),'Cormorant',light,'center');
 if(date)text(String(date).slice(0,35),184,518,244,11,'DM','#E2BB61','center');
 footer(1,true);
 // Landscape photograph
 page();
 label('01  /  LA CELEBRACIÓN',71);title('La foto principal',92,36);
 text('Un instante para volver a vivirlo.',86,143,440,17,'Cormorant',leaf,'center');
 mount(74,185,464,309);
 text('Lugar y momento',80,520,452,19,'Cormorant',ink,'center');
 rule(111,565,501,565,'#B6A36F');rule(111,603,501,603,'#B6A36F');
 botanical(60,626,65,78);botanical(484,626,65,78,false,true);
 footer(2);
 // Two portrait photographs
 page();
 label('02  /  INSTANTES',71);title('Dos miradas',92,36);
 text('Elige dos recuerdos de la fiesta.',86,143,440,17,'Cormorant',leaf,'center');
 mount(70,194,224,322);mount(318,194,224,322);
 for(const [i,x] of [70,318].entries()){
  text('Momento '+(i+1),x,537,224,20,'Cormorant',ink,'center');
  rule(x+12,584,x+212,584,'#B6A36F');rule(x+12,616,x+212,616,'#B6A36F');
 }
 botanical(60,640,55,66);botanical(497,640,55,66,false,true);footer(3);
 // Guest notes
 page();
 label('03  /  MENSAJES',71);title('Palabras para recordar',92,33);
 text('Dedicatorias de quienes celebraron contigo.',75,143,462,17,'Cormorant',leaf,'center');
 for(let j=0;j<2;j++){
  const y=181+j*238;
  rect(74,y,464,213,light);frame(74,y,464,213,'#C8AD73');
  text('Mensaje '+(j+1),92,y+12,300,19,'Cormorant',ink);
  text('De',424,y+17,25,11,'DM',leaf);rule(449,y+28,519,y+28,'#B6A36F');
  for(let k=0;k<4;k++)rule(92,y+65+k*33,519,y+65+k*33,'#C9BB92',.55);
 }
 botanical(60,660,43,52);botanical(508,660,43,52,false,true);footer(4);
}
