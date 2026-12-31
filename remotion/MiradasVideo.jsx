import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Composition, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender} from 'remotion';

const C = {paper:'#FBF6EF', ink:'#2B2118', rose:'#B76E79', roseD:'#96525E', gold:'#C6A15B', dark:'#241A14', muted:'#7A6A5E'};
const SERIF = 'Fraunces, Georgia, serif';
const SANS = 'Inter, Helvetica, Arial, sans-serif';
const SCRIPT = 'GreatVibes, cursive';
const U = (id) => staticFile(`img/${id}.jpg`);
const P = [
 'photo-1519741497674-611481863552','photo-1511285560929-80b456fea0bc','photo-1465495976277-4387d4b0b4c6',
 'photo-1522673607200-164d1b6ce486','photo-1583939003579-730e3918a45a','photo-1520854221256-17451cc331bf',
 'photo-1532712938310-34cb3982ef74','photo-1469371670807-013ccf25f16a','photo-1519225421980-715cb0215aed',
 'photo-1464366400600-7168b8af9bc3','photo-1478146896981-b80fe463b330','photo-1511795409834-ef04bbd61622'];

const useFonts = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const faces = [
      new FontFace('Fraunces', `url(${staticFile('fonts/Fraunces.ttf')})`),
      new FontFace('Inter', `url(${staticFile('fonts/Inter.ttf')})`),
      new FontFace('GreatVibes', `url(${staticFile('fonts/GreatVibes.woff2')})`),
    ];
    Promise.all(faces.map(f => f.load().then(l => document.fonts.add(l)))).then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);
};

const fade = (f, a, b) => interpolate(f, [a, b], [0, 1], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
const pop = (f, fps, delay=0) => spring({frame: f - delay, fps, config:{damping:14, stiffness:120, mass:0.7}});

const Bg = ({dark}) => (
  <AbsoluteFill style={{background: dark
    ? 'radial-gradient(120% 90% at 50% 0%, #3A2A20 0%, #241A14 55%, #17100C 100%)'
    : 'radial-gradient(120% 90% at 50% 0%, #FFFDF9 0%, #FBF6EF 55%, #F3E8DA 100%)'}} />
);

const Kicker = ({children, dark, f, delay=6}) => (
  <div style={{fontFamily:SANS, fontSize:30, letterSpacing:8, textTransform:'uppercase', fontWeight:700,
    color: dark ? C.gold : C.rose, opacity: fade(f, delay, delay+16), textAlign:'center'}}>{children}</div>
);

const Title = ({children, dark, f, delay=12, size=76}) => (
  <div style={{fontFamily:SERIF, fontSize:size, lineHeight:1.12, fontWeight:600, textAlign:'center',
    color: dark ? '#FFF8EE' : C.ink, opacity: fade(f, delay, delay+18),
    transform:`translateY(${interpolate(fade(f,delay,delay+18),[0,1],[36,0])}px)`, padding:'0 70px'}}>{children}</div>
);

const Sub = ({children, dark, f, delay=26}) => (
  <div style={{fontFamily:SANS, fontSize:37, lineHeight:1.45, textAlign:'center', maxWidth:820,
    color: dark ? '#E8DCCB' : C.muted, opacity: fade(f, delay, delay+18), padding:'0 60px'}}>{children}</div>
);

const Polaroid = ({src, w=380, rot=0, x=0, y=0, f, fps, delay=0, label}) => {
  const s = pop(f, fps, delay);
  return (
    <div style={{position:'absolute', left:'50%', top:'50%', width:w, background:'#fff', padding:'18px 18px 64px',
      borderRadius:10, boxShadow:'0 34px 70px rgba(43,33,24,.30)',
      transform:`translate(-50%,-50%) translate(${x}px,${y + interpolate(s,[0,1],[120,0])}px) rotate(${rot}deg) scale(${interpolate(s,[0,1],[0.7,1])})`,
      opacity: s}}>
      <Img src={src} style={{width:'100%', height:w*0.92, objectFit:'cover', display:'block', borderRadius:4}} />
      {label && <div style={{fontFamily:SCRIPT, fontSize:44, color:C.roseD, textAlign:'center', marginTop:6}}>{label}</div>}
    </div>
  );
};

const QrMock = ({size=300}) => {
  const cells = [];
  let seed = 42;
  const rnd = () => { seed = (seed*1103515245 + 12345) % 2147483648; return seed/2147483648; };
  const n = 21, c = size/n;
  for (let y=0;y<n;y++) for (let x=0;x<n;x++) {
    const corner = (x<8&&y<8)||(x>n-9&&y<8)||(x<8&&y>n-9);
    if (!corner && rnd() > 0.52) cells.push(<rect key={x+'-'+y} x={x*c} y={y*c} width={c} height={c} fill={C.ink}/>);
  }
  const eye = (x,y) => (<g key={x+'e'+y}><rect x={x*c} y={y*c} width={7*c} height={7*c} fill={C.ink}/><rect x={(x+1)*c} y={(y+1)*c} width={5*c} height={5*c} fill="#fff"/><rect x={(x+2)*c} y={(y+2)*c} width={3*c} height={3*c} fill={C.rose}/></g>);
  return <svg width={size} height={size} style={{display:'block'}}>{cells}{eye(0,0)}{eye(n-7,0)}{eye(0,n-7)}</svg>;
};

const Plaque = ({f, fps, delay=0, scale=1, title='Valeria & Diego'}) => {
  const s = pop(f, fps, delay);
  return (
    <div style={{width:560*scale, background:'#FFFDF9', border:`3px solid ${C.gold}`, borderRadius:36*scale,
      padding:`${44*scale}px ${40*scale}px`, textAlign:'center', boxShadow:'0 40px 80px rgba(43,33,24,.28)',
      transform:`scale(${interpolate(s,[0,1],[0.8,1])})`, opacity:s}}>
      <div style={{fontFamily:SCRIPT, fontSize:64*scale, color:C.roseD, lineHeight:1}}>{title}</div>
      <div style={{fontFamily:SANS, fontSize:27*scale, letterSpacing:5, textTransform:'uppercase', color:C.muted, margin:'14px 0 26px'}}>Escanea y comparte tus fotos</div>
      <div style={{display:'flex', justifyContent:'center'}}><QrMock size={320*scale}/></div>
      <div style={{fontFamily:SERIF, fontSize:34*scale, color:C.ink, marginTop:26*scale}}>Sin app · Sin registro</div>
    </div>
  );
};

const Phone = ({f, fps, delay=0, children}) => {
  const s = pop(f, fps, delay);
  return (
    <div style={{width:520, background:'#14100D', borderRadius:76, padding:18, boxShadow:'0 44px 90px rgba(43,33,24,.38)',
      transform:`translateY(${interpolate(s,[0,1],[140,0])}px) rotate(-1.5deg)`, opacity:s}}>
      <div style={{borderRadius:60, overflow:'hidden', background:C.paper, height:1020, position:'relative'}}>{children}</div>
    </div>
  );
};

const Scene = ({dark, children}) => (
  <AbsoluteFill><Bg dark={dark}/>{children}</AbsoluteFill>
);
const Col = ({children, gap=34, top=170}) => (
  <AbsoluteFill style={{alignItems:'center', paddingTop:top, gap}}>{children}</AbsoluteFill>
);

/* 1 — pregunta + polaroids */
const S1 = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return (
  <Scene>
    <Polaroid src={U(P[1])} w={400} rot={-9} x={-300} y={430} f={f} fps={fps} delay={30}/>
    <Polaroid src={U(P[3])} w={430} rot={6} x={290} y={470} f={f} fps={fps} delay={44}/>
    <Polaroid src={U(P[0])} w={470} rot={-2} x={0} y={400} f={f} fps={fps} delay={58} label="nuestra boda"/>
    <Col top={210}>
      <Kicker f={f}>1 boda · 80 invitados · 80 celulares</Kicker>
      <Title f={f} size={84}>¿Y si cada invitado fuera <span style={{color:C.rose, fontStyle:'italic'}}>fotógrafo</span> de tu boda?</Title>
      <Sub f={f}>Van a tomar más de 500 fotos… ¿cuántas van a llegar a ti?</Sub>
    </Col>
  </Scene>);};

/* 2 — logo */
const S2 = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = pop(f, fps, 4); return (
  <Scene dark>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', gap:26}}>
      <div style={{fontFamily:SCRIPT, fontSize:230, color:'#FFF8EE', lineHeight:1, opacity:s,
        transform:`scale(${interpolate(s,[0,1],[0.82,1])})`}}>Miradas<span style={{color:C.rose}}>.</span></div>
      <div style={{fontFamily:SANS, fontSize:34, letterSpacing:12, textTransform:'uppercase', color:C.gold, opacity:fade(f,26,46)}}>Álbum QR de boda</div>
      <div style={{width:interpolate(fade(f,34,64),[0,1],[0,340]), height:3, background:C.gold, borderRadius:2}}/>
      <Sub dark f={f} delay={48}>El segundo álbum de tu boda, contado por tus invitados.</Sub>
    </AbsoluteFill>
  </Scene>);};

/* 3 — cualquier evento */
const S3 = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const chips = ['Boda','XV años','Bautizo','Graduación','Baby shower','Aniversario']; return (
  <Scene>
    <Col top={190}>
      <Kicker f={f}>No solo bodas</Kicker>
      <Title f={f}>Funciona en <span style={{color:C.rose, fontStyle:'italic'}}>cualquier evento</span></Title>
      <div style={{display:'flex', flexWrap:'wrap', gap:22, justifyContent:'center', maxWidth:900, marginTop:16}}>
        {chips.map((c,i)=>{ const s=pop(f,fps,30+i*9); return (
          <div key={c} style={{fontFamily:SANS, fontSize:38, fontWeight:700, color:i===0?'#fff':C.roseD,
            background:i===0?C.rose:'#fff', border:`2px solid ${C.rose}`, borderRadius:999, padding:'20px 42px',
            opacity:s, transform:`scale(${interpolate(s,[0,1],[0.6,1])})`, boxShadow:'0 16px 34px rgba(183,110,121,.22)'}}>{c}</div>);})}
      </div>
      <div style={{marginTop:44}}><Plaque f={f} fps={fps} delay={86} scale={0.82}/></div>
    </Col>
  </Scene>);};

/* 4 — antes de la fiesta */
const S4 = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return (
  <Scene>
    <Col top={180}>
      <Kicker f={f}>Antes de la fiesta</Kicker>
      <Title f={f}>Tu letrerito QR, <span style={{color:C.rose, fontStyle:'italic'}}>listo en 2 minutos</span></Title>
      <Plaque f={f} fps={fps} delay={30}/>
      <Sub f={f} delay={70}>Más de <b style={{color:C.roseD}}>+90 modelos</b> para imprimir y poner en cada mesa.</Sub>
    </Col>
  </Scene>);};

/* 5 — escanea sin app */
const S5 = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const scan = interpolate(f, [46, 110], [0, 1], {extrapolateLeft:'clamp', extrapolateRight:'clamp'}); return (
  <Scene dark>
    <Col top={170}>
      <Kicker dark f={f}>En la fiesta</Kicker>
      <Title dark f={f}>Escanean el QR. <span style={{color:C.gold, fontStyle:'italic'}}>Sin app.</span></Title>
      <Phone f={f} fps={fps} delay={26}>
        <Img src={U(P[8],700)} style={{width:'100%', height:'100%', objectFit:'cover'}}/>
        <div style={{position:'absolute', inset:44, border:`6px solid rgba(255,248,238,.92)`, borderRadius:44}}/>
        <div style={{position:'absolute', left:60, right:60, top:44+scan*880, height:6, background:C.rose, borderRadius:3, boxShadow:'0 0 34px rgba(183,110,121,.95)'}}/>
        <div style={{position:'absolute', left:0, right:0, bottom:56, textAlign:'center', fontFamily:SANS, fontWeight:700, fontSize:34, color:'#fff', textShadow:'0 3px 18px rgba(0,0,0,.6)'}}>Apunta la cámara… ¡y listo!</div>
      </Phone>
      <Sub dark f={f} delay={92}>Sin registro, sin contraseñas. Si saben usar WhatsApp, saben usar Miradas.</Sub>
    </Col>
  </Scene>);};

/* 6 — desafíos */
const S6 = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const retos = [['La foto más emotiva',P[4]],['El mejor baile',P[9]],['Tres generaciones',P[2]],['Foto escondida',P[10]]]; return (
  <Scene>
    <Col top={180}>
      <Kicker f={f}>Desafíos por mesa</Kicker>
      <Title f={f}>Cada mesa, <span style={{color:C.rose, fontStyle:'italic'}}>una misión</span></Title>
    </Col>
    {retos.map(([t,img],i)=>(
      <Polaroid key={t} src={U(img,600)} w={400} rot={i%2?5:-5}
        x={i%2?272:-272} y={i<2?60:560} f={f} fps={fps} delay={34+i*14} label={t}/>
    ))}
  </Scene>);};

/* 7 — en vivo en pantalla Pro */
const S7 = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const idx = Math.min(2, Math.floor(Math.max(0,f-30)/42)); const imgs=[P[5],P[6],P[7]]; return (
  <Scene dark>
    <Col top={180}>
      <Kicker dark f={f}>Plan Pro</Kicker>
      <Title dark f={f}>Las fotos, <span style={{color:C.gold, fontStyle:'italic'}}>en vivo</span> en la pantalla</Title>
      <div style={{width:920, background:'#0E0A08', borderRadius:36, padding:20, boxShadow:'0 44px 90px rgba(0,0,0,.5)',
        opacity:fade(f,26,48), transform:`translateY(${interpolate(fade(f,26,48),[0,1],[80,0])}px)`}}>
        <div style={{position:'relative', borderRadius:24, overflow:'hidden', height:640}}>
          {imgs.map((im,i)=><Img key={im} src={U(im,1000)} style={{position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:i===idx?1:0}}/>)}
          <div style={{position:'absolute', left:0, right:0, bottom:0, padding:'70px 44px 34px',
            background:'linear-gradient(transparent, rgba(20,12,8,.82))', display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
            <div style={{fontFamily:SCRIPT, fontSize:64, color:'#FFF8EE', lineHeight:1}}>Valeria & Diego</div>
            <div style={{fontFamily:SANS, fontSize:28, fontWeight:700, color:'#fff', background:C.rose, borderRadius:999, padding:'12px 28px'}}>● EN VIVO</div>
          </div>
        </div>
      </div>
      <Sub dark f={f} delay={80}>Slideshow en tiempo real: cada foto que suben aparece en la pantalla de la fiesta.</Sub>
    </Col>
  </Scene>);};

/* 8 — después: galería + descarga HD */
const S8 = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return (
  <Scene>
    <Col top={170}>
      <Kicker f={f}>Al día siguiente</Kicker>
      <Title f={f}>Amanece con <span style={{color:C.rose, fontStyle:'italic'}}>todo en tu celular</span></Title>
      <Phone f={f} fps={fps} delay={26}>
        <div style={{padding:'44px 34px 20px'}}>
          <div style={{fontFamily:SCRIPT, fontSize:62, color:C.roseD, lineHeight:1}}>Valeria & Diego</div>
          <div style={{fontFamily:SANS, fontSize:25, letterSpacing:4, textTransform:'uppercase', color:C.muted, marginTop:10}}>512 fotos · 38 videos</div>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8, padding:'0 22px'}}>
          {P.slice(0,9).map(im=><Img key={im} src={U(im,320)} style={{width:'100%', height:190, objectFit:'cover', borderRadius:14}}/>)}
        </div>
        <div style={{margin:'30px 34px 0', background:C.rose, color:'#fff', fontFamily:SANS, fontWeight:700, fontSize:34,
          textAlign:'center', borderRadius:999, padding:'26px 0', opacity:fade(f,86,106)}}>Descargar todo en HD</div>
      </Phone>
      <Sub f={f} delay={104}>ZIP en alta calidad + PDF de retrospectiva para guardar para siempre.</Sub>
    </Col>
  </Scene>);};

/* 9 — CTA */
const S9 = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return (
  <Scene dark>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', gap:40, padding:'0 80px'}}>
      <div style={{fontFamily:SCRIPT, fontSize:120, color:C.gold, lineHeight:1, opacity:fade(f,4,24)}}>Tu fiesta, contada por todos</div>
      <Title dark f={f} delay={16} size={82}>Elige tu plan y activa tu álbum hoy</Title>
      <div style={{display:'flex', gap:30, marginTop:10}}>
        {[['Esencial','$289',false],['Pro','$499',true]].map(([n,p,hot],i)=>{ const s=pop(f,fps,36+i*12); return (
          <div key={n} style={{width:380, textAlign:'center', borderRadius:36, padding:'44px 30px',
            background:hot?C.rose:'rgba(255,248,238,.08)', border:`2px solid ${hot?C.rose:C.gold}`,
            opacity:s, transform:`scale(${interpolate(s,[0,1],[0.75,1])})`}}>
            <div style={{fontFamily:SANS, fontSize:32, letterSpacing:6, textTransform:'uppercase', color:hot?'#FFE9EC':C.gold, fontWeight:700}}>{n}</div>
            <div style={{fontFamily:SERIF, fontSize:96, color:'#FFF8EE', fontWeight:700, lineHeight:1.15}}>{p}</div>
            <div style={{fontFamily:SANS, fontSize:29, color:hot?'#FFE9EC':'#E8DCCB'}}>Pago único · sin mensualidad</div>
          </div>);})}
      </div>
      <Sub dark f={f} delay={72}>Garantía de 7 días · Listo en 2 minutos · Sin app para tus invitados</Sub>
    </AbsoluteFill>
  </Scene>);};

export const MiradasVideo = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background:C.paper}}>
      <Sequence from={0} durationInFrames={150}><S1/></Sequence>
      <Sequence from={150} durationInFrames={90}><S2/></Sequence>
      <Sequence from={240} durationInFrames={150}><S3/></Sequence>
      <Sequence from={390} durationInFrames={150}><S4/></Sequence>
      <Sequence from={540} durationInFrames={150}><S5/></Sequence>
      <Sequence from={690} durationInFrames={150}><S6/></Sequence>
      <Sequence from={840} durationInFrames={130}><S7/></Sequence>
      <Sequence from={970} durationInFrames={110}><S8/></Sequence>
      <Sequence from={1080} durationInFrames={90}><S9/></Sequence>
    </AbsoluteFill>
  );
};

export const RemotionRoot = () => (
  <Composition id="MiradasVideo" component={MiradasVideo} durationInFrames={1170} fps={30} width={1080} height={1920}/>
);
