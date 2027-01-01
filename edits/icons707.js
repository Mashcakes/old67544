// Small folded and side views, using the actual colors of the copy.
const art707={
 water:'<path fill="#9bdaee" d="M11 6h10v4l3 5v13l-2 2H10l-2-2V15l3-5z"/><path fill="#3988bc" d="M9 16h14v11l-1 2H10l-1-2z"/><path fill="#ebf9fc" d="M9 18h14v6H9zM11 11h3v5h-3z"/><path fill="#72bce9" d="M10 2h12v5H10z"/>',
 soda:'<path fill="#dd7760" d="M8 5h16v22H8z"/><path fill="#dadeda" d="M9 3h14v3H9zM9 26h14v3H9z"/><path fill="#ffe7bc" d="m8 17 16-6v5l-16 6z"/>',
 snack:'<path fill="#eaac46" d="M6 4h20l-2 12 2 12H6l2-12z"/><path fill="#cf5c41" d="m8 11 17-3-1 12-17 2zM6 3h20v3H6zM6 26h20v3H6z"/><path fill="#ffdf90" d="m12 18 5-7 4 6-6 3z"/>',
 mug:'<path fill="none" stroke="#eee2cb" stroke-width="3" d="M20 11h4c6 0 6 9 0 9h-3"/><path fill="#eee2cb" d="M4 8h19v14l-3 4H7l-3-4z"/><path fill="#b4aea8" d="M18 8h5v14l-3 4h-4z"/><ellipse fill="#854f33" cx="13.5" cy="8" rx="9.5" ry="2.5"/>',
 seed:'<path fill="#ddbf8e" d="M6 4h20v24H6z"/><path fill="#7db586" d="M6 9h20v13H6z"/><path fill="#246348" d="M16 21q-1-9-7-9 0 6 6 6-1-8 8-8 0 7-7 7z"/>',
 phone:'<path fill="#bcbfc8" d="M9 2h14l2 2v24l-2 2H9l-2-2V4z"/><path fill="#355181" d="M9 4h14v23H9z"/><path fill="#6290b1" d="M9 17 23 8v13L9 26z"/><path fill="#faad78" d="M9 22q7-7 14-6v11H9z"/><path fill="#1a273a" d="M13 3h6v2h-6z"/>',
 wallet:'<path fill="#a86b45" d="M1 8 23 4v9H1z"/><path fill="#9bb684" d="M3 9 26 6v9H3z"/><rect fill="#c68b59" x="1" y="10" width="28" height="17" rx="2.5"/><path fill="#834735" d="M1 21h28v4H1zM18 15h13v7H18z"/><circle cx="21" cy="18.5" r="1.5" fill="#eacb88"/>',
 notes:'<path fill="#69906a" d="M2 12h28v14H2z"/><path fill="#c7dd9b" d="M2 8h28v14H2z"/><path fill="#648f6e" d="M5 10h22v10H5z"/><circle cx="16" cy="15" r="4.5" fill="#dfe5b3"/><path fill="#e4bd79" d="M14 8h4v18h-4z"/>',
 key:'<path fill="#e7bb71" d="m14 15 4 4-9 10H3v-5h3v-3h3v-2z"/><rect fill="#eee9d4" x="12" y="4" width="16" height="16" rx="6" transform="rotate(40 20 12)"/><path fill="#435772" d="m11 13 8-9 10 8-8 9z"/><path fill="#c7d7d7" d="m17 12 4-4 3 3-4 4z"/>',
 id:'<rect x="2" y="6" width="28" height="21" rx="2.5" fill="#ebe6d9"/><path fill="#4988ac" d="M2 8h28v4H2zM16 15h10v2H16zM16 19h8v2h-8z"/><circle fill="#c78b65" cx="9.5" cy="17" r="3"/><path fill="#7c8fa2" d="M5 24v-3l4-2 5 2v3z"/>',
 bank:'<rect x="2" y="6" width="28" height="21" rx="2.5" fill="#629b8f"/><path fill="#387e7b" d="M7 27 30 8v19z"/><path fill="#fce0a3" d="M5 13h6v5H5zM5 21h14v1H5z"/><circle cx="25" cy="12" r="3" fill="#e7c570"/>',
 med:'<rect fill="#e1dacc" x="10" y="3" width="12" height="10" rx="2"/><rect fill="#ca5b4d" x="2" y="8" width="28" height="20" rx="3"/><path fill="#f3f5ea" d="M14 11h4v5h5v4h-5v5h-4v-5H9v-4h5z"/>',
 kit:'<path fill="#aab1b7" d="M9 4h14v9h-3V7h-8v6H9z"/><path fill="#c95d47" d="M2 10h28v17H2z"/><path fill="#ec7950" d="M2 9h28v5H2z"/><path fill="#733e37" d="M2 16h28v3H2zM2 25h28v3H2z"/><path fill="#f0cf96" d="M6 14h4v7H6zM22 14h4v7h-4z"/>',
 book:'<path fill="#27445c" d="M6 4h21v26H6z"/><path fill="#e8d4aa" d="M7 4h19v24H7z"/><path fill="#4f989e" d="M4 2h21v24H4z"/><path fill="#357079" d="M4 2h4v24H4z"/><path fill="#f1cf92" d="M10 7h12v3H10zM10 12h8v1h-8zM17 24h5v6l-3-2-2 2z"/>',
 bag:'<path fill="#bda588" d="M11 1h10v8H11z"/><path fill="#627da9" d="M7 6q9-5 18 0l3 6v15l-3 3H7l-3-3V12z"/><path fill="#334a67" d="M6 14h20v13H6z"/><path fill="#88a9b9" d="M9 18h14v9H9z"/><path fill="#ecb87d" d="M13 8h6v4h-6zM10 20h12v1H10z"/>',
 mitt699:'<path fill="#cd6542" d="m7 28-4-13q0-6 5-3l3 4-1-9q-1-6 7-6 10 0 10 10v6l-6 11z"/><path fill="#f3c882" d="M6 24h16v5H6z"/>',
 cloth699:'<path fill="#b8d4d7" d="M4 8h24v18H4z"/><path fill="#74a9b8" d="M4 21h24v6H4zM20 8h3v13h-3z"/><path fill="#d7ad75" d="M4 18h24v2H4z"/>',
 remote:'<rect fill="#7b8999" x="9" y="1" width="14" height="30" rx="3"/><path fill="#303b50" d="M10 4h12v24H10z"/><circle fill="#f37062" cx="13" cy="6" r="1.6"/><circle fill="#e6e1cd" cx="16" cy="12" r="3"/><path fill="#55bcbb" d="M12 17h8v2h-8zM12 21h8v2h-8z"/>',
 plate:'<circle cx="16" cy="16" r="14" fill="#f0e8cf"/><circle cx="16" cy="16" r="10" fill="#a5b5b8"/><circle cx="16" cy="16" r="9" fill="#ddd9c8"/>',
 meal:'<path fill="#bdd8dc" d="M2 13h28v12l-2 3H4l-2-3z"/><path fill="#eee5ca" d="M1 8h30v6H1z"/><path fill="#619d84" d="M1 11h30v3H1zM12 17h8v7h-8z"/>',
 fuel:'<path fill="#c8674a" d="M10 2h15v8l3 3v16H4V13L1 8l4-2 5 5zm3 4v4h9V6z"/><path d="m9 15 14 11m0-11L9 26" stroke="#964331" stroke-width="3"/>',
 box:'<path fill="#c49262" d="m2 9 14-6 14 6v15l-14 6-14-6z"/><path fill="#f5cc98" d="m2 9 14-6 14 6-14 6z"/><path fill="#92623e" d="m30 9-14 6v15l14-6z"/><path fill="#ebe1ba" d="m8 6 14 6v6l4-2v-6L12 4z"/>'
};
function icon707(a){
 const q=a.q,type=q?.t||a.type,slot=q?.t==='piece706'?q.k:a.slot;
 let kind=q?.t==='junk'?q.k:a.k||type;
 if(type==='piece706'||type==='gear706')kind=slot;
 else if(['bagat','pack','parcel706','packup'].includes(type))kind='bag';
 else if(type==='unit699')kind=a.icon;
 const aliases={coffee:'mug',tea:'mug',cup699:'mug',towel699:'cloth699',print706:'book',recipe699:'book',magazine:'book',pass:'bank',cash:'notes',home:'key',car:'key',license:'id',bandage:'med',pills:'med',sportFull:'water',sportBottle:'water',groceries:'box'};
 let art=art707[aliases[kind]||kind];
 if(kind==='look'||kind==='shoes'){
  const col=(a.t||piece706(q))?.colors||[],fabric=col[0]||'#547ca6',trim=col[2]||'#f1b168';
  art=kind==='shoes'?`<g transform="rotate(-15 16 16)">${[1,13].map((x,i)=>`<g transform="translate(${x} ${i?3:0})"><rect fill="#d8d5c9" x="3" y="4" width="10" height="22" rx="4"/><rect fill="${fabric}" x="4" y="5" width="8" height="19" rx="3"/><path stroke="#ffffff99" stroke-width="1.4" d="M6 13h4m-4 3h4m-4 3h4"/></g>`).join('')}</g>`:`<path stroke="#c9daeb69" fill="${fabric}" d="M1 11l7-7 4-1q4 4 8 0l4 1 7 7-5 6-3-3v15H9V14l-3 3z"/><path stroke="${trim}" stroke-width="2" fill="none" d="M11 3q4 6 10 0m-4 8h4m-11 15h12"/>`
 }
 if(!art)return ic(a.icon||'box',21);
 return `<svg class="item707" aria-hidden="true" viewBox="0 0 32 32">${art}</svg>`
}
function figure707(){
 const f=baseLayer706(p),c=f.pal,short=p.base706||[15,24,30,31,67,71,73,77].includes(f.look),dark=glassChoice(f),long=[2,4,7,11,13,16,18,19,20,23,24,26,28,31].includes(f.hair);
 return `<svg viewBox="0 0 96 200" aria-hidden="true" class="figure707"><ellipse fill="#06132266" cx="48" cy="191" rx="34" ry="5"/>
 ${f.hair>=0&&long?`<path fill="${c.hair}" d="M30 27h36l5 34H25z"/>`:''}
 ${[-1,1].map(i=>`<g ${i<0?'transform="translate(96 0) scale(-1 1)"':''}>
 <path fill="${c.skin}" d="M62 51l10 3 9 28 2 32-3 6h-7l-3-8 1-9-5-24zM51 124h17l2 55-13 2z"/>
 <path fill="${c.shirt}" d="m59 47 14 6 8 24-14 4-7-12z"/><path fill="${c.accent}" d="m66 74 13-4 1 4-13 4z"/>
 <path fill="${c.pants}" d="M47 96h21l2 ${short?40:82}H55l-7-${short?28:70}z"/>
 <path fill="#0002" d="M64 99h4l2 ${short?37:79}h-4z"/>
 <path fill="${f.shoes===bare458?c.skin:c.shoes}" d="M56 177h14l7 9v5H56z"/>
 ${f.shoes===bare458?'':'<path fill="#e8ebdcb3" d="M56 188h21v3H56z"/>'}</g>`).join('')}
 <path fill="${c.shirt}" d="M24 54 41 44h14l17 10-4 47H28z"/><path fill="#fff1" d="M24 54 41 44h13L28 87z"/>
 <path fill="${c.skin}" d="M41 34v12l7 6 7-6V34zM32 14h32v18L55 42H41L32 32z"/><path fill="#0002" d="M55 17h9v15L54 42z"/>
 ${f.hair<0?'':`<path fill="${c.hair}" d="M30 27V12l7-6h19l10 6v15l-6-9-15 3-9-4z"/>`}
 <path stroke="${dark?'#1b2235':c.hair}" stroke-width="${dark?6:2}" d="M36 26h8m8 0h8"/>
 ${dark?'<path stroke="#1b2235" stroke-width="2" d="M40 25h16"/>':''}<path fill="none" stroke="${f.beard?c.hair:'#683e35'}" stroke-width="${f.beard?4:1.3}" d="M43 35q5 2 10 0"/>
 <path fill="none" stroke="${c.accent}" stroke-width="3" d="M39 45q9 15 18 0M54 65h9M29 98h38"/>
 ${f.wrist?'<path fill="#bbc9cb" d="M70 100h13v6H70z"/>':''}${f.jewel?'<path d="M37 47q11 40 22 0" stroke="#ffdea1" stroke-width="1.7" fill="none"/>':''}</svg>`
}