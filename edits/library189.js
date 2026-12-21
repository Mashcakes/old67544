// Only episode keys are persisted. A series identity never replaces the
// exact episode key used for progress, end choices or Founders billing.
function viewerData189(x={}){
 const progress={},endings={},keep=v=>[...new Set(arr(v).filter(programKey56))].slice(0,16);
 for(const k of Object.keys(x.progress||{}).filter(programKey56).slice(-40)){
  progress[k]=num(x.progress[k],0,0,1);
  if(progress[k]>0&&progress[k]<.999&&typeof x.endings?.[k]==='boolean')endings[k]=x.endings[k]
 }
 return {progress,endings,watch:keep(x.watch),likes189:keep(x.likes189),subtitles:x.subtitles!==false,auto189:x.auto189!==false,large189:!!x.large189,score189:x.score189!==false}
}
function viewer189(){
 const w=web43();if(!w.viewer189||!G.house.includes(w.viewer189))return w;
 return w.rooms189[w.viewer189]??=viewerData189()
}
const viewerName189=()=>viewer189()===web43()?'Household':G.people[web43().viewer189].f.name;
function available189(k,g=G){return programKey56(k)&&(k[0]==='n'?released69(g,k):k[0]==='a'||parseInt(k.slice(1),10)*7<g.day)}
const season189=f=>f.season??f.week;
const seasonCount189=f=>!f.series?1:f.vault189!=null?f.number:f.lines?Math.min(f.number,week69()-f.start+1):week69()+1;
function episodeKey189(f,s,e=0){return f.vault189!=null?archiveKey189(f.vault189,s,e):f.lines?key69(f.start+s,f.slot,e):takeKey43(f.id,e,s)}
const family189=f=>f.series?episodeKey189(f,0):f.key;
const familyKey189=k=>family189(program43(k));
const sequence189=f=>f.series?'S'+(season189(f)+1)+' E'+(f.ep+1):'';
const name189=f=>f.series?f.d[0]:f.title;
const runtime189=m=>m>=60?Math.floor(m/60)+'h'+(m%60?' '+m%60+'m':''):m+'m';
const progress189=f=>viewer189().progress[f.key]||0;
const locked189=f=>f.premium&&!planOn('beacon');
const picture189=f=>f.vault189!=null?12+f.vault189:f.id+Number(!!f.lines)*6;
const episodeInfo189={
 1:[['Three Lights','A signal off the coast keeps two night reporters at the pier long past their deadline.'],['Locker Seventeen','An old press pass sends the reporters into a shuttered ferry terminal.'],['The Empty Crossing','Wet footprints on an empty ferry lead to a newspaper with an impossible date.'],['Final Edition','A missing page forces the pair to decide what to do with a message left in a typewriter.']],
 2:[['A Slice for Everyone','A catering gig goes very wrong when the staff discover just how many guests are coming.'],['Table for Twelve','The mayor wants options. The kitchen has exactly one thing on the menu.'],['Cold Feet','A wedding order is due at noon, and the oven has decided to take the day off.'],['Five Stars','A rave review draws a crowd, but the diners may not be here for the food.']],
 5:[['One Last Drive','Out of timeouts and down to the last play, a walk-on faces the throw of a lifetime.'],['The Speech','The new captain takes over a familiar pregame ritual.'],['Number Eleven','A rookie gets a veteran’s jersey and leaves a message in the lining.'],['Saturday Morning','A whistle turns up in the wrong bag on the eve of retirement.']]
};
function details189(f){
 if(!f.series)return [name189(f),f.d[5]];
 if(!f.lines)return episodeInfo189[f.id][f.ep];
 if(f.vault189!=null)return [f.card,f.summary];
 const lead=f.lines[0][f.at69-4].replace(', {name}','').replace('{name}', 'you');
 return [f.card,'“'+lead+'”']
}
function seasonList189(f,s=season189(f)){
 if(!f.series)return [f];
 const pilot=program43(episodeKey189(f,s));
 return Array.from({length:pilot.total||4},(_,i)=>i?program43(episodeKey189(f,s,i)):pilot)
}
const rows189=()=>Object.keys(viewer189().progress).reverse().filter(k=>available189(k)&&viewer189().progress[k]>0).map(program43);
function unique189(list){const seen=new Set();return list.filter(f=>{const k=family189(f);if(seen.has(k))return false;seen.add(k);return true})}
function continue189(){
 const list=[];
 for(const f of unique189(rows189())){
  if(progress189(f)<.999){list.push(f);continue}
  let n=f;for(let i=0;i<40;i++){
   const k=next69(n);if(k===n.key)break;n=program43(k);
   if(progress189(n)<.999){list.push(n);break}
  }
 }
 return list
}
function shelf189(w=week69()){
 const weekly=drops69(w),local=channels43.map((_,i)=>program43(takeKey43(i,0,w))),archive=vault189.map((_,i)=>archive189(archiveKey189(i)));
 const pending=continue189(),match=f=>pending.find(t=>family189(t)===family189(f))||f;
 const current=[local[1],archive[0],local[0],archive[1],local[2],archive[2],local[3],local[4],archive[3],local[5]];
 const all=unique189(current.concat(weekly)).map(f=>w===week69()?match(f):f);
 return {weekly,archive,local,pending,match,all}
}
function saved189(list,f){const id=family189(f);return list.some(k=>familyKey189(k)===id)}
function collect189(list,f){
 if(!saved189(list,f)){if(list.length>=16)return toast('Remove a title first. This shelf holds 16 titles.');list.unshift(f.key)}
 else for(let i=list.length-1;i>=0;i--)if(familyKey189(list[i])===family189(f))list.splice(i,1);
 saveTimer=38;redraw(true)
}
function picks189(all,similar){
 const w=viewer189(),watched=unique189(rows189()).slice(0,4),liked=w.likes189.map(program43),moods=[[0,5,13],[1,9,10,12],[2,8,11,14],[3,6,15],[4,7,13]];
 const style=f=>moods.filter(a=>a.includes(picture189(f))),like=(a,b)=>a.d[1]===b.d[1]?4:style(a).some(s=>s.includes(picture189(b)))?3:a.series===b.series?.36:0;
 const score=f=>(similar?like(f,similar)*8:0)+liked.reduce((s,t)=>s+2*like(f,t),0)+watched.reduce((s,t)=>s+like(f,t),0)+(locked189(f)?0:1.7)+(progress189(f)>=.999?-4:0)+(mix69(G.seed,f.seed,G.day,681)%100)/30;
 return all.filter(f=>!similar||family189(f)!==family189(similar)).map(f=>[score(f),f]).sort((a,b)=>b[0]-a[0]).map(t=>t[1])
}
