// Desafios bingo das mesas (compartilhado cliente/servidor).
export const CHALLENGES=[
 {id:'mesa',label:'Foto grupal de tu mesa'},
 {id:'beso',label:'Los novios dándose un beso'},
 {id:'brindis',label:'Alguien levantando la copa'},
 {id:'baile',label:'El mejor paso en la pista'},
 {id:'ninos',label:'Niños bailando'},
 {id:'abuelos',label:'Los abuelos disfrutando'},
 {id:'selfie',label:'Una selfie divertida'},
 {id:'detalles',label:'Un detalle de la decoración'},
 {id:'emocion',label:'El momento más emocionante'},
];
export const challengeIds=new Set(CHALLENGES.map(c=>c.id));
