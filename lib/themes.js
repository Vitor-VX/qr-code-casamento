// Temas de cor da página do convidado (organizador escolhe no painel).
export const THEMES=[
 {id:'rose',label:'Rosé clásico',rose:'#9c4a5e',deep:'#7c3549',gold:'#c19a5b',ink:'#3b252b'},
 {id:'sage',label:'Verde salvia',rose:'#5f7d5a',deep:'#425c3e',gold:'#b39a5e',ink:'#26332a'},
 {id:'navy',label:'Azul marino y oro',rose:'#33506e',deep:'#223a52',gold:'#c19a5b',ink:'#1d2a3a'},
 {id:'lavender',label:'Lavanda',rose:'#7d639b',deep:'#5d4778',gold:'#c2a15c',ink:'#322740'},
 {id:'terra',label:'Terracota',rose:'#b05c38',deep:'#8a4225',gold:'#c99a4a',ink:'#3d271c'},
 {id:'noir',label:'Negro y oro',rose:'#8a6d3b',deep:'#5f4a26',gold:'#c9a45c',ink:'#211d18'},
];
export const themeById=id=>THEMES.find(t=>t.id===id)||THEMES[0];
export const themeVars=id=>{const t=themeById(id);
 return {'--g-rose':t.rose,'--g-rose-deep':t.deep,'--g-gold':t.gold,'--g-ink':t.ink}};
