const cache204=new Map();
const calls204={Cars:'The missing cutlery',Sports:'Extra innings',Fashion:'Vintage, apparently',Music:'Four bars',Nature:'A minute at the river',Travel:'The end of the line',Art:'Family resemblance',Books:'A little overdue',Games:'A quarter a lesson',Cooking:'The secret ingredient'};
const speakers204=Object.freeze(Object.fromEntries(Object.values(cast204.studio).flat().map(t=>[t[0]+':'+t[1],t])));
function readAir204(x){
 const a={seq:int(x?.seq,0,0,1e8),step:int(x?.step,0,0,12),at:num(x?.at,0,-.6,15),recent:arr(x?.recent).slice(-20).map(t=>text(t,'',86)),show:null};
 const r=x?.show;
 if(r&&r.idx===a.seq&&Number.isFinite(r.hour)&&Array.isArray(r.air)&&r.air.length>1&&r.air.length<=12){
  const air=r.air.map(t=>{
   if(!Array.isArray(t)||typeof t[0]!=='string'||typeof t[1]!=='string')return null;
   return speakers204[t[0]+':'+t[1]]||takes81.shows.flatMap(t=>t[1]).find(v=>v[1]===t[1]&&v[0]===t[0])||(['Nina','Dean'].includes(t[0])?desk204(t[0],text(t[1],'',210)):null)
  });
  if(air.every(Boolean))a.show={idx:a.seq,title:text(r.title,'Open Lines',78),by:text(r.by,'Nina & Dean',90),stamp:text(r.stamp,'',42),hour:r.hour,air,kind:text(r.kind,'',18),topic:text(r.topic,'',24),tags:arr(r.tags).slice(0,5).map(t=>text(t,'',86))}
 }
 if(!a.show)a.step=a.at=0;return a
}
function desk204(who,line){return [who,line,-1,0,cl(.45+line.split(/\s+/).length*.38,1.4,10),2]}
function deck204(rows,seq,salt){
 const round=Math.floor(seq/rows.length),rank=(id,n)=>mix69(G.seed,salt,round,n);
 return rows.map((v,k)=>[v,rank(v,k)]).sort((a,b)=>a[1]-b[1]).map(t=>t[0])
}
function edition204(idx,history){
 const t=now(),day=G.day,b=cast204.studio,hash=mix69(G.seed,idx,day,204),n=Math.floor(idx/4),stamp=days[mod(day-1,7)]+' · '+usClock44(t);
 const fresh=k=>!history.includes(k),pick=(rows,seed=0)=>rows[mix69(hash,seed)%rows.length],tags=[];
 const pair=(rows,i)=>rows.slice(i*2,i*2+2),air=[];
 let title,topic='',kind='',by='Nina & Dean';
 if(idx%4===0){
  // A time-stamped edition, not a moving target. No private messages, raw
  // case files, accusations about named people or unreleased sports scores.
  kind='City desk';const airNow=outdoor182(t,G.weather,L.airwave),temp=degrees182(airNow.temp),slot=Math.floor(t/4)+1,next=slot*4,sky=outlook72(slot);
  const local=localStory(),up=local&&G.h<local.end?local:localStory(day+1);
  const publicNews=wire111().filter(s=>s.line&&fresh('wire:'+s.at+':'+s.title)).slice(0,1);
  const weather=G.weather==='Clear'&&solar85(t).height<=0?'night':G.weather;
  const openings=deck204([0,1,2,3],n,21),intro=openings[n%4];
  air.push(...pair(b.hello,intro));
  const facts=[];
  if(publicNews.length){
   const item=publicNews[0];facts.push({title:item.title,id:'wire:'+item.at+':'+item.title,line:item.line,serious:item.incident})
  }
  if(up&&fresh('event:'+up.day+up.id)){
   const when=up.day===day?(eventLive(up)?'going on now':'today at '+usClock44(up.at)):'tomorrow at '+usClock44(up.at);
   facts.push({title:up.name,id:'event:'+up.day+up.id,line:up.name+' at '+L[up.id].n+', '+when+'.'+(eventLive(up)?' You’ve got until '+usClock44(up.end)+'.':'')})
  }
  const fields=field171(idx+n).concat([sport171()]);
  for(const [slug,label,data,line] of deck204(fields,n,24)){
   const id=slug+':'+label+':'+data;
   if(fresh(id)&&!facts.some(a=>a.id===id))facts.push({title:label,id,line})
  }
  const first=facts[0];title=first?.title||name85(t,G.weather)+' skies';
  title=[`Palm report`, `Across town`, `Between stops`, `The neighborhood hour`][mod(n,4)]+' · '+title;
  by='City desk · '+name85(t,G.weather)+' · '+temp;
  if(first){
   const host=b.wire[(hash>>>5)%4];air.push(host,desk204(host[0]==='Nina'?'Dean':'Nina',first.line));tags.push(first.id.slice(0,86))
  }
  if(facts[1]&&n%2===1){air.push(desk204(air.at(-1)[0]==='Dean'?'Nina':'Dean',facts[1].line));tags.push(facts[1].id.slice(0,86))}
  const line=name85(t,G.weather)+', '+temp+' at Palm FM. '+(sky===G.weather?'No big change expected by ':name85(next,sky)+' expected by ')+usClock44(next)+'.';
  air.push(desk204(air.at(-1)[0]==='Nina'?'Dean':'Nina',line));
  if(!first?.serious){
   const rows=b[weather]||b.Clouds,i=mod(n+(hash>>>7)%2,2),k=fresh('sky:'+weather+i)?i:1-i;
   if(fresh('sky:'+weather+k)){air.push(...pair(rows,k));tags.push('sky:'+weather+k)}
  }
  air.push(b.close[mod(n+G.seed,4)])
 }else if(idx%4===2){
  kind='Comedy';by='Nina & Dean · Satire';const deck=deck204(takes81.shows,n,44);
  const sketch=deck.find(t=>!history.slice(-15).includes('sketch:'+t[0]))||deck[n%deck.length];
  title=sketch[0];air.push(...sketch[1]);tags.push('sketch:'+title)
 }else{
  kind='On the line';const j=Math.floor(idx/2),choices=deck204(Object.keys(calls204),j,32);
  // The crowd currently off shift influences the topic, never the caller's
  // identity. The skits are voiced by the station's fictional company.
  const awake=people().filter(a=>a!==p&&!a.dead&&!a.ward&&!a.down&&!detained(a)&&!G.house.includes(a.id)&&a.where!==DEF[a.id]?.work);
  const pool=choices.filter(k=>fresh('phone:'+k));
  const interests=pool.length?pool:choices.filter(k=>!history.slice(-9).includes('phone:'+k));
  const weight=k=>awake.filter(a=>a.f.likes.includes(k)).length+(k==='Cooking'&&G.h>=17&&G.h<20?3:0)+(k==='Music'&&G.h>20?2:0);
  const best=interests.sort((a,b)=>weight(b)-weight(a));topic=best[(hash>>>6)%Math.min(best.length,4)]||choices[j%choices.length];
  title=calls204[topic];tags.push('phone:'+topic);by='On the line · '+b[topic][0][0];
  air.push(b.notes[mod(j+G.seed,6)],...b[topic]);if(j%3===1)air.push(pick(b.close,j))
 }
 return {title,topic,kind,by,stamp,hour:t,idx,air,tags}
}
function talkRadio81(off=0){
 const state=music49().air204,idx=state.seq+off,key=G.seed+':'+idx+':'+Math.floor(now()*2);
 if(!off&&state.show&&state.show===cache204.get('active')?.record)return cache204.get('active');
 if(off&&cache204.has(key))return cache204.get(key);
 const record=!off&&state.show||edition204(idx,off?state.recent.concat(state.show?.tags||[]):state.recent);
 const backing=tune49(7,mod(idx+G.seed,3));backing.levels=[20,37,43,19,29];backing.voice='felt';backing.bpm=84+mod(idx,5)*3;
 const info={...record,record,label:'Open Lines',art:8,song:backing};
 if(cache204.size>16)cache204.clear();if(!off&&!state.show&&cache204.has(key))return cache204.get(key);
 cache204.set(off||!state.show?key:'active',info);return info
}
function onAir204(info){
 const state=music49().air204;if(state.seq!==info.idx)return;
 state.show=info.record;cache204.set('active',info)
}
function next204(info){
 const s=music49().air204;if(s.seq!==info.idx)return;
 s.recent=s.recent.concat(info.tags).slice(-20);s.step=s.at=0;s.show=null;s.seq++;radioIndex81=s.seq;
 cache204.clear();hudTimer=0;saveTimer=38
}
