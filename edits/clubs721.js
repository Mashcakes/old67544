// Original Palmera franchises. Each crest is rendered at the broadcast
// resolution. Profiles are keyed by team name, not a changing home side.
const clubs721={
 Firebirds:['Palmera','#bd3820','#ffcb5f','M4 3l17 7 6 5-8 1 7 3-11 10 2-8L3 11l12 3z'],
 Sharks:['South Beach','#057592','#85f6ee','M1 22Q14 19 21 4L23 17 32 13 26 22 10 26l4-5z'],
 Railers:['River City','#3a4c69','#fff08f','M8 3h20l-3 11-5 4 4 11h-8l-4-11-3 11H2zm6 6-1 5h5l3-5z'],
 Palms:['Sun Coast','#008055','#ffe2a5','M11 30l4-14-10 5 5-8-9-1Q5 6 13 8L9 2q8-1 10 7 6-6 12 0l-9 3q7 1 9 10l-12-6-3 14z'],
 Sentinels:['Palmera','#a02e2a','#ffdcb5','M2 5l14-3 14 3-4 7-7 1v14l-3 3-3-3V13l-7-1zm12 3 2 2 2-2-2-3z'],
 Stallions:['Prairie','#294cb0','#fff4a4','M3 28l8-12-7 1L12 6l6-3 3 4 8 7-1 7-8-3-3 4 2 6zm15-16 4-1-3-2z'],
 Ravens:['Harbor City','#64429e','#ebd8ff','M1 5l16 5 7-1 6 5-6 1-12 14 2-8-9-4 8-1z'],
 Tritons:['Gulfside','#008682','#e0fc9a','M2 3l8 6-2 1 6 6V6l-2 1 4-7 4 7-2-1v10l6-6-2-1 8-6-2 12-2-2-8 9v8h-4v-8l-8-9-2 2z'],
 Pelicans:['Palmera','#c43951','#ffe6a9','M4 5l9 8 2-9 6 3 10 10-12-3 4 5 7 1-12 5L7 21zm13 4 3 1-2-3z'],
 Stars:['Lone Star','#2f4999','#ffebb2','M16 1l4 10h11l-9 7 4 11-10-6-10 6 4-11-9-7h11z'],
 Foxes:['Bay State','#1d7478','#ffe19c','M2 3l11 7h6L30 3l-4 17-10 9L6 20zm5 11 6 6-1-5zm18 0-5 1-1 5z'],
 Bison:['Frontier','#622953','#ffd67c','M1 16l4-7 8-5 10 2 8 10-3 5-5-2-1 9h-6l-2-7-4-3-3 7H3z'],
 'Bay FC':['Palmera','#0d8067','#e6ef8c','M3 7l13-4 13 4v11L16 30 3 18zm5 3v6l8 7 8-7v-6l-8 4z'],
 Mariners:['Northwest','#224c85','#c2f4fc','M14 2h4v10h9v4h-9v9l6-4-2-2 8-2-2 8-2-2-10 8L6 23l-2 2-2-8 8 2-2 2 6 4v-9H5v-4h9z'],
 United:['Capital','#a32c3b','#ffe797','M4 3h8v16l4 4 4-4V3h8v18L16 30 4 21z'],
 'City SC':['Metro','#6b449a','#efffd4','M2 9l7 4 7-11 7 11 7-4-5 15H7zm5 17h18v3H7z'],
 Owls:['Palmera','#355097','#ffe7a1','M2 4l14 6 14-6-2 15-12 11L4 19zm4 8 3 7 5-3zm20 0-8 4 5 3z'],
 Bruisers:['Lake City','#aa3237','#ffc76c','M7 3h17l4 5-4 8 2 5-6 7H2zm7 6-1 4h5l2-4zm-2 9-1 5h5l2-5z'],
 Lights:['North Coast','#136c73','#d7ffda','M17 1h10L16 14h11L7 31l6-12H4z'],
 Orcas:['Puget Bay','#863156','#ffdcbb','M2 7q13 2 21 11l8-6-4 10-12 4-12-9 10 2z'],
 Coyotes:['Palmera','#b23622','#ffd080','M2 2l12 7 5-5 3 8 9 5-4 6-9 1-7 6L4 18l5 2zm10 11 6 5 2-4z'],
 Bruins:['North Woods','#2d617b','#feeb92','M3 5h7l2 4h8l2-4h7l-1 13-12 12L4 18zm5 8 4 5 2-3zm16 0-6 2 2 3zm-12 7 4 4 4-4z'],
 Tigers:['Bengal Bay','#604092','#ffcf73','M2 4l12 3-7 19-4-9 3-6zm12 8 4-8 6 2-10 23-2-8zm10 2 6-6-3 12-8 7z'],
 Bulls:['Windy City','#2055ad','#a7e8ff','M1 2l6 7 9 3 9-3 6-7-1 11-6 4-4 12h-8L8 17l-6-4zm8 12 5 6v-4zm14 0-5 2v4z']
};
function club721(name,i){return own(clubs721,name)?clubs721[name]:[i?'Away':'Home',i?'#1954a7':'#b5361b','#fff2d6','M16 2l13 6v9L16 30 3 17V8z']}
function colors721(name,i){const [,ink,gold]=club721(name,i);return `--team721:${ink};--trim721:${gold}`}
function crest721(name,i){
 const p=club721(name,i)[3];
 return `<svg class="crest721" viewBox="-3 -3 38 38" aria-hidden="true"><path d="${p}" fill-rule="evenodd" stroke="#102032" stroke-linejoin="round" stroke-width="4"/><path fill-rule="evenodd" d="${p}" stroke="#fff" stroke-width="1.1" stroke-linejoin="round" fill="var(--trim721)"/></svg>`
}
function score721(f,s,over,detail){
 const side=s.play.offense??s.play.side,base=f.id==='diamonds',soccer=f.id==='pitch';
 const card=(name,i)=>{
  const [city]=club721(name,i);
  return `<span class="club721${!over&&i===side?' ball721':''}" style="${colors721(name,i)}">${crest721(name,i)}<span class="nick721"><span>${esc(city)}</span><b>${esc(name)}</b></span><strong>${s.score[i]}</strong></span>`
 };
 const time=over?'Final':s.timer,clock=time.split(' · '),match=base&&!over?`<span class="bases568" aria-label="Bases">${[3,2,1].map(n=>`<i class="${s.bases&(1<<(n-1))?'lit568':''}"></i>`).join('')}</span>`:'';
 const sport=soccer?'Soccer':s.d.name;
 return `<section class="score721" aria-label="Palm Sports · ${sport}"><header><b><i></i>Palm Sports</b><span>${sport}</span><em>${over?'Full time':reel.hold?'Paused':'Live'}</em></header><section class="pair721">${f.names.map(card).join('')}</section><footer><span>${esc(clock[0])}</span>${clock[1]?`<b>${esc(clock[1])}</b>`:''}${match}<span class="cue721">${esc(over?L[f.id].n:detail)}</span></footer></section>`
}
