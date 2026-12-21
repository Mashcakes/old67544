// A live tuner is an ephemeral view of the station clock. Only the dial is
// saved. Pause, stop, autosave and channel changes settle the queue once.
function airTake100(index,ch){
 const s=slot100(ch),f=listing100(s),news=!ch;
 return {...f,device:'tv',premium:false,air100:{...s,index,next:listing100(slot100(ch,s.to)).title},start:s.at,at:s.at,atHome:p.lot===homeId(),angle:false,
  actors:news?anchors100():cast54(f),picks:news?null:production54(f.key)?.picks,alternate:news?false:ending56(f,false),...(news?{}:score99(f))}
}
function join100(q,ch){
 const v=q.live,old=v.beacon,{index,ch:original}=old.air100;
 const m=v.beacon=airTake100(index,ch??original),f=roomFurniture()[index];
 if(f)rememberChannel100(f,m.air100.ch);
 q.duration=m.air100.to-now();q.label=m.title;
 q.total=Math.max(.15,(1-m.start)*(m.beats69||6)*(m.news100?3.75:m.lines?3.9:m.series?4:5.33));
 q.elapsed=Math.min(q.total,ch==null?q.elapsed:1e-8);v.passed=0;v.synced100=true;hudTimer=0
}
function progress100(q,m,t){
 const f=roomFurniture()[m.air100.index];
 if(G.heat||G.accident||p.ward||scene?.target||!setWorks100(f)){stopScreen56();return}
 const elapsed=Math.max(0,t-(m.paid100||0))*q.duration;
 m.at=m.start+(1-m.start)*t;m.paid100=t;
 if(elapsed){const perks=FURN[f.k][6],u=elapsed/FURN[f.k][5]*(1+f.upgrade*.12);changeNeed({fun:perks.fun*u,comfort:perks.comfort*u});stress(-elapsed*5)}
}
function startLive100(o){
 const {channel:ch,index}=o,f=roomFurniture()[index],station=slot100(ch);
 if(!setWorks100(f)||playRestriction43({device:'tv',tuner82:true}))return;
 guardTime(station.to-now(),()=>{
  if(!setWorks100(f)||ch!==o.channel||p.q.length)return;
  const take=airTake100(index,ch),v={beacon:take,category:'solo'};
  rememberChannel100(f,ch);
  livedStep('tv',take.title,take.air100.to-now(),0,f,v,()=>{
   broadcastHUD43();saveTimer=38;hudTimer=0;
   if(G.party)G.party.score+=5;
   if(!G.over&&!G.heat&&!p.ward&&!G.surrender&&setWorks100(f))openTV82(f,v.beacon.air100.ch)
  })
 })
}
function remote100(m,k){
 const q=p.q[0],a=m.air100,f=roomFurniture()[a.index];
 if(k==='x'||k==='g'){
  stopScreen56();if(k==='x'&&!G.over&&!p.ward&&!G.heat&&setWorks100(f))openTV82(f,a.ch);return true
 }
 if(k==='f'||k==='r'){
  settleTime56(q);if(q!==p.q[0]||p.ward||G.over||G.heat)return true;
  const ch=mod(a.ch+(k==='r'?1:-1),5);
  guardTime(slot100(ch).to-now(),()=>{if(p.q[0]===q&&q.live.beacon===m&&setWorks100(f)){join100(q,ch);broadcastHUD43()}});return true
 }
 if(k===' ')skipStep();
 if(k==='e')web43().subtitles=!web43().subtitles;
 if(k==='v'||k==='c')m.angle=!m.angle;
 hudTimer=0;return true
}
function airHUD100(el,m){
 const a=m.air100,c=cue43(m),cc=web43().subtitles,[num,name,,color]=channels82[a.ch],f=roomFurniture()[a.index];
 const heading=m.news100?c.slug:m.title,hash=['air',a.index,a.ch,a.slot,m.key,c.beat,m.angle,cc,boundTo('f'),boundTo('r')].join('/');
 el.hidden=false;
 if(el.last!==hash){
  el.last=hash;el.className='watch56 air100'+(m.news100?' desk100':'')+(f?.k==='tube82'?' crt100':'');el.style.setProperty('--on100',color);
  const button=(k,title)=>`<button data-key="${k}" aria-label="${title}"><kbd>${keyHint(k)}</kbd>${title}</button>`;
  const caption=cc?`<div class="subtitle43"><b>${esc(m.actors[c.i].name.split(' ')[0])}</b> ${esc(c.line)}</div>`:'';
  const strip=m.news100?`<div class="newsline100"><b>02</b><span>${esc(c.title)}</span><strong>${esc(c.datum)}</strong></div>`:'';
  el.innerHTML=`<div class="storyhead43"><b>${num} <em>${name}</em></b><small>LIVE</small><span>${esc(heading)}</span><time></time><button class="pause56" data-key="escape" aria-label="Pause">Ⅱ</button></div><div class="storybar43">${strip}<div class="line56" aria-live="polite">${caption}</div><div class="airNext100">Next · ${usClock44(a.to)} &nbsp; ${esc(a.next)}</div><div class="timeline43"><i></i></div><div>${button('f','CH −')}${button('r','CH +')}${button('e',cc?'CC on':'CC off')}${button('x','Guide')}${button(' ','Finish')}${button('g','Power off')}</div></div>`
 }
 el.querySelector('time').textContent=usClock44(mix(a.from,a.to,m.at));el.querySelector('.timeline43 i').style.width=m.at*100+'%';el.querySelector('.airNext100').hidden=m.at<.82
}