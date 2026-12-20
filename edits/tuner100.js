const channels82=[
 ['02','Daily Palm','News','#ff795e'],['04','Vista','Movies','#d0aaec'],['07','Silver Screen','Movies','#84ded2'],['12','Coast','Series','#64c0ed'],['16','Relay','Series','#ffbd78']
];
const tvKey82=f=>'channel82_'+p.lot+'_'+f.i+'_'+f.j;
const lastStation100=f=>int(G.cool[tvKey82(f)],0,0,4);
function rememberChannel100(f,n){G.cool[tvKey82(f)]=n;saveTimer=38}
function setWorks100(f){return p.lot&&f&&!f.prop&&screenKeys82.includes(f.k)&&f.condition>0&&roomFurniture().includes(f)}
function openTV82(f,channel){
 if(!setWorks100(f))return;
 show('screen82',{index:roomFurniture().indexOf(f),channel:channel??(smart82.includes(f.k)?-1:lastStation100(f)),tv:true})
}
// Synchronized 30/60/120-minute broadcast blocks include station breaks.
// Draw pairs from one shuffled deck to avoid simulcasting the same feature.
function slot100(ch,stamp=now()){
 const span=!ch?.5:ch<3?2:1,slot=Math.floor((stamp+1e-8)/span),from=slot*span,to=from+span;
 return {ch,slot,from,to,at:cl((stamp-from)/span,0,.99999999)}
}
function listing100(slot){
 const {ch,from}=slot;if(!ch)return newsCard100(slot);
 const shows=ch>2,day=1+Math.floor(from/24),week=Math.floor((day-1)/7),period=Math.floor(slot.slot/6);
 const order=[0,1,2,3,4,5],seed=mix69(G.seed,week,shows?72:43),r=rng(seed);
 for(let n=5;n;n--){const j=Math.floor(r(0,n+1));[order[j],order[n]]=[order[n],order[j]]}
 const phase=mod(slot.slot,6),n=order[mod(phase+((ch-1)%2)*(2+seed%3),6)];
 if(n<3){
  const id=(shows?[1,2,5]:[0,3,4])[n];
  return program43(takeKey43(id,shows?mod(period+seed%4+n,4):0,week))
 }
 const id=n+(shows?0:-3),a=slot69(G,week,id),count=a.dates.filter(v=>v<=day).length;
 return program43(key69(week,id,shows?mod(period+seed%5,Math.max(1,count)):0))
}
function guide82(o,f,go){
 const i=o.channel,[num,name,type,color]=channels82[i],times=channels82.map((_,n)=>slot100(n)),line=times.map(listing100),live=line[i],block=times[i],next=listing100(slot100(i,block.to));
 const rows=channels82.map(([ch,title,kind,tone],j)=>`<button style="--ink100:${tone}" ${action(()=>go(j))} aria-label="${ch} ${title} · ${kind}" aria-pressed="${i===j}"><b>${ch}</b><span>${title}<small>${esc(line[j].title)}</small></span></button>`).join('');
 const news=!i,info=live.d,left=Math.max(1,Math.ceil(60*(block.to-now())-1e-7)),reason=playRestriction43({device:'tv',tuner82:true});
 return `<div class="guide82 tuner100" style="--station:${color}"><nav aria-label="Channel guide"><div class="tiny100">${ic('radio',16)} Live TV <span>5 channels</span></div>${rows}</nav><section><div class="mast82"><b>${num}</b><strong>${name}</strong><span>${days[mod(G.day-1,7)]} · ${usClock44(now())}</span></div>
 <article class="feature82 airCard100" style="--swatch:${info[4]}">${news?newsArt100():printArt55(live)}<div><small><i>Live</i>${esc(info[1])}</small><h2>${esc(live.title)}</h2><p>${live.card?'<b>'+esc(live.card)+'</b> · ':''}${esc(info[5])}</p><button class="light82" ${action(()=>startLive100(o))} ${reason?'disabled':''}>${ic('play',15)} Watch live</button></div></article>
 <div class="tick100"><i style="width:${100*block.at}%"></i></div><div class="time100"><b>${usClock44(block.from)} – ${usClock44(block.to)}</b><span>${left} min left</span></div>
 <div class="next100"><b>Up next</b><strong>${esc(next.title)}</strong><span>${usClock44(block.to)}</span></div>
 ${reason?'<p>'+esc(reason)+'</p>':''}${news?`<div class="actions">${btn('Forecast',()=>show('news'),'small grow',false,'sun')}${btn('GameDay',()=>show('gameDay'),'small grow',false,'trophy')}</div>`:''}</section></div>`
}