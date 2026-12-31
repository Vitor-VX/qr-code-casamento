import PDFDocument from 'pdfkit';
import SVGtoPDF from 'svg-to-pdfkit';
import QRCode from 'qrcode';
import {cardSvg,themes} from '../lib/card-art.mjs';
import {drawAlbum} from '../lib/album-art.mjs';
import {createWriteStream,mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const args=process.argv.slice(2);
const opt=(name,fallback)=>{const i=args.indexOf(name);return i<0?fallback:args[i+1]??fallback};
const supplied=opt('--url',''),url=supplied||'https://album-qr-boda-mx.vercel.app/demo';
if(!['http:','https:'].includes(new URL(url).protocol))throw Error('Enlace inválido.');
const names=opt('--names',''),date=opt('--date',''),layout=opt('--layout','0');
if(![...themes.map((_,i)=>String(i)),'retos','album','plantillas'].includes(layout))throw Error('Modelo inválido.');
const destination=opt('--out','output/pdf/Miradas-modelo-'+layout+'.pdf');
const output=destination==='-'?null:resolve(destination);
if(output)mkdirSync(dirname(output),{recursive:true});
const matrix=layout==='plantillas'?null:QRCode.create(url,{errorCorrectionLevel:'M'}).modules;
const doc=new PDFDocument({size:'LETTER',margin:0,autoFirstPage:false,info:{Title:'Miradas | '+(themes[Number(layout)]?.[0]||layout),Author:'Miradas'}});
doc.pipe(output?createWriteStream(output):process.stdout);
const fontPath=p=>fileURLToPath(new URL('../node_modules/'+p,import.meta.url));
doc.registerFont('Cormorant',fileURLToPath(new URL('../assets/fonts/CormorantGaramond.ttf',import.meta.url)));
doc.registerFont('DM',fileURLToPath(new URL('../assets/fonts/DMSans.ttf',import.meta.url)));
doc.registerFont('Italiana',fileURLToPath(new URL('../assets/fonts/Italiana.ttf',import.meta.url)));
function text(s,x,y,w,size,font='DM',color='#29352B',align='left'){
 doc.font(font).fontSize(size).fillColor(color).text(s,x,y,{width:w,align});
}
function art(theme,x,y,w,h,extra={}){
 const svg=cardSvg({theme,names,date,matrix,sample:!supplied&&layout!=='plantillas',...extra});
 doc.save().rect(x,y,w,h).clip();
 SVGtoPDF(doc,svg,x,y,{width:w,height:h,preserveAspectRatio:'xMidYMid meet',
  fontCallback:family=>family.toLowerCase().includes('italiana')?'Italiana':family.toLowerCase().includes('cormorant')?'Cormorant':'DM'});
 doc.restore();
}
function marks(x,y,w,h){
 doc.strokeColor('#8A8A80').lineWidth(.5);
 for(const [xx,dx] of [[x,-1],[x+w,1]])for(const [yy,dy] of [[y,-1],[y+h,1]]){
  doc.moveTo(xx+dx*3,yy).lineTo(xx+dx*10,yy).stroke();
  doc.moveTo(xx,yy+dy*3).lineTo(xx,yy+dy*10).stroke();
 }
}
function sheet(theme,extra={}){
 doc.addPage();const w=500,h=w*600/420,x=(612-w)/2,y=(792-h)/2;
 art(theme,x,y,w,h,extra);marks(x,y,w,h);
}
if(layout==='plantillas'){for(const theme of [0,1,2,3])sheet(theme)}
else if(/^\d$/.test(layout))sheet(Number(layout));
else if(layout==='retos'){
 const retos=[
  ['El brindis',['Las copas juntas','Una sonrisa especial','Un momento de alegría']],
  ['La pista de baile',['Un paso divertido','Una canción favorita','Un baile entre amigos']],
  ['La mesa completa',['Una selfie de grupo','Todos sonriendo','Un saludo a la pareja']],
  ['Flores y detalles',['Las flores de tu mesa','Un detalle de la decoración','Un recuerdo de la fiesta']],
  ['Tres generaciones',['Una foto en familia','Una historia compartida','Una sonrisa con permiso']],
  ['Risas de la fiesta',['Un momento divertido','Una pose creativa','Una risa espontánea']],
  ['La felicitación',['Un mensaje para la pareja','Una foto con amigos','Un deseo para el futuro']],
  ['La despedida',['El último baile','Una foto de la pista','Un abrazo de despedida']]
 ];
 for(const [title,ideas] of retos)sheet(3,{challenge:{title,ideas}});
}else drawAlbum(doc,text,names,date);
doc.end();
