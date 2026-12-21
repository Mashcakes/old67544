// A week has three movie slots and three series slots. Releases never depend
// on how often the guide was opened, or on the current household member.
const week69=()=>Math.floor((G.day-1)/7);
const key69=(w,slot,ep=0)=>'n'+w+'_'+slot+'_'+ep;
const format69=/^n(0|[1-9]\d{0,4})_([0-5])_([0-4])$/;
function mix69(seed,...inputs){
 let x=seed|0;
 for(const v of inputs){x=Math.imul(x^v^0x6f8a19bf,0x45d9f3b);x=Math.imul(x^(x>>>16),0x45d9f3b);x^=x>>>16}
 return x>>>0
}
const runs69=[[1,2,2,1],[3,1,1,1],[1,1,1,3],[2,1,2,1],[1,3,1,1],[2,1,1,2],[1,1,3,1]];
const lengths69=[null,[[2],[3],[4],[5]],[[3,4],[5,3],[2,5],[4,2]],[[3,2,3],[2,3,2],[2,2,4]]];
function slot69(g,w,slot){
 // A bounded block of four different runs gives a constant-time lookup,
 // including when opening an old save thousands of days into the game.
 const series=slot>=3,pair=slot%3,block=Math.floor(w/6),seed=g.seed;
 const schedule=runs69[mix69(seed,block,pair,1)%runs69.length];
 let start=block*6,turn=0;while(start+schedule[turn]<=w)start+=schedule[turn++];
 const genre=pair+3*((turn+Number(!series)+(mix69(seed,pair,2)&1))%2);
 if(!series)start=w;
 const season=w-start,root=mix69(seed,start,slot,genre,3),number=series?schedule[turn]:1;
 const order=series?pickSeed(rng(root),lengths69[number]):[1],total=order[season],episodes=order.reduce((a,b)=>a+b,0);
 const offset=order.slice(0,season).reduce((a,b)=>a+b,0),canceled=series&&mix69(root,4)%10<(number===1?7:3);
 const first=w*7+1,last=first+5+mix69(root,w,5)%2;
 const dates=Array.from({length:total},(_,i)=>first+Math.round(i*(last-first)/Math.max(1,total-1)));
 return {week:w,slot,genre,series,start,season,root,number,total,episodes,offset,dates,canceled}
}
function released69(g,key){
 const m=format69.exec(key);if(!m||+m[1]*7>=g.day)return false;
 const a=slot69(g,+m[1],+m[2]);return a.dates[+m[3]]<=g.day
}
function checkGuide69(g){
 const w=g.modern.web,available=k=>k[0]!=='n'||released69(g,k);
 w.watch=w.watch.filter(available);
 for(const k of Object.keys(w.progress))if(!available(k)){delete w.progress[k];delete w.endings[k]}
}
function episode69(key,g=G){
 const [,w,b,e]=format69.exec(key),week=+w,slot=+b,ep=+e;
 const a=slot69(g,week,slot),{series,root,genre:id,season,start,number,episodes,offset,dates,canceled}=a;
 const d=stories69[id],index=offset+ep,seed=mix69(root,index,7),r=rng(root),deck=d.cards.slice();
 for(let i=deck.length-1;i>0;i--){let j=Math.floor(r(0,i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 // Never repeat a case during a series. Longer films open with a second
 // incident before the main story, while episodic tags reveal a season arc.
 const card=deck[index].split('|'),pre=deck.at(-1).split('|');
 const intro=(index===0?d.opening.split('|'):[]).concat(series?[]:pre.slice(1,5).concat(pre.slice(5+2*(root%2),7+2*(root%2))));
 const lead=intro.concat(card.slice(1,5)),last=index===episodes-1;
 const tag=(last?canceled?d.cliff:d.ending:d.tags[index]).split('|');
 const lines=[lead.concat(card.slice(5,7),tag),lead.concat(card.slice(7,9),tag)];
 const nameIndex=2*((mix69(g.seed,id,72)+start)%6)+Number(series);
 const name=d.titles[nameIndex]+(start>=6?' · '+deck[0].split('|')[0]:'');
 const title=name+(series?' · S'+(season+1)+' E'+(ep+1):'');
 const minutes=series?[37,28,24,46,42,29][id]+seed%7:81+seed%39,color=pickSeed(r,d.ink);
 return {...a,key,id,ep,seed,minutes,title,series,place:d.set,lines,beats69:lines[0].length,at69:lead.length,card:card[0],names:deck.slice(offset,offset+a.total).map(s=>s.split('|')[0]),release:dates[ep],premium:series?index>0:slot===(g.seed+week)%3,d:[name,d.genre,series?'Series':'Film',minutes,color,d.hook,id]}
}
function cast69(f){
 const r=rng(mix69(f.root,67)),genre=stories69[f.id],used=new Set();
 return genre.looks.map((look,i)=>{
  const gender=r()<.5?'woman':'man',first=pickSeed(r,firstNames[gender].filter(n=>!used.has(n)));used.add(first);
  const age=Math.floor(r(24,i&&f.id===2?59:44));
  return profile({gender,age,name:first+' '+pickSeed(r,familyNames),look,shades:false,body:pickSeed(r,gender==='woman'?[1,4,8,10]:[0,2,3,6]),height:r(.927,1.06),hair:Math.floor(r(0,hairNames.length-1)),expressive:8,shoes:1,
   pal:{skin:pickSeed(r,swatches.skin),hair:pickSeed(r,swatches.hair.slice(0,7)),shirt:i?'#ffdfb6':f.d[4],pants:i?'#463957':'#253655'}})
 })
}
function cue69(m,beat){
 const n=m.beats69,i=beat%2,who=m.actors[1-i].name.split(' ')[0];
 const mood=stories69[m.id].mood,act=beat>=m.at69?2:beat>=n*.34?1:0;
 const line=m.lines[Number(m.alternate)][beat].replace('{name}',()=>who);
 return {i,act,index:Math.floor(beat/2),beat,line,emotion:mood[act],bold:act===2||line.endsWith('?')}
}
function next69(f){
 if(!f.lines)return f.series&&f.ep<3?takeKey43(f.id,f.ep+1,f.week):f.key;
 if(!f.series)return f.key;
 const k=f.ep+1<f.total?key69(f.week,f.slot,f.ep+1):f.season+1<f.number?key69(f.week+1,f.slot):f.key;
 return released69(G,k)?k:f.key
}
const cutAt69=m=>m.lines?m.at69/m.beats69:2/3;
function runStatus69(f){
 if(!f.series)return f.release+6<G.day?'Film':'New film';
 const pending=f.dates.find(d=>d>G.day);
 if(pending)return 'Next episode · '+days[mod(pending-1,7)];
 if(f.season+1<f.number)return f.week===week69()?'Renewed for season '+(f.season+2):'Season '+(f.season+2)+' available';
 return f.canceled?'Canceled after '+f.number+' season'+(f.number>1?'s':''):f.number===1?'Limited series · Complete':'Series finale'
}
function drops69(w){
 return [0,3,1,4,2,5].map(slot=>{
  const a=slot69(G,w,slot),aired=a.dates.filter(d=>d<=G.day).length;
  const progress=web43().progress;
  const next=a.dates.findIndex((d,i)=>d<=G.day&&!(progress[key69(w,slot,i)]>=.999));
  return episode69(key69(w,slot,next<0?aired-1:next))
 })
}