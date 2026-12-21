// Shared local wire. Keep private messages, unreported incidents and
// speculative identifications out of the news and off the public web.
function readPress111(raw){
 return arr(raw).filter(t=>t&&t.title&&t.line).slice(0,18).map(t=>({at:num(t.at,0,0,1e8),slug:text(t.slug,'Local',19),title:text(t.title,'Around town',47),line:text(t.line,'',172),datum:text(t.datum,'Palmera',20),id:own(L,t.id)?t.id:''}))
}
function publish111(slug,title,line,datum,id=''){
 if(!G||watching)return;
 const t=readPress111([{at:now(),slug,title,line,datum,id}])[0];if(!t)return;
 G.cityPress111=[t,...(G.cityPress111||[]).filter(a=>t.at-a.at<99&&(a.title!==t.title||a.id!==t.id))].slice(0,18);
 saveTimer=38
}
function wire111(){
 const hour=now(),feed=(G.cityPress111||[]).filter(t=>hour>=t.at&&hour-t.at<(t.slug==='Elections'?70:40));
 const seen=new Set();
 for(let i=G.local.log.length-1;i>=0;i--){
  const e=G.local.log[i],age=hour-e.at;
  if(!e.reported||e.pending||e.citation||age<0||age>22||!e.kind||e.level<2&& !/collision|theft|robbery|burglary|fraud|attack|assault|fire/i.test(e.kind))continue;
  const area=e.area||'Palmera',kind=e.kind.split(' · ')[0].slice(0,33),key=kind+':'+area;
  if(seen.has(key))continue;seen.add(key);
  const title=area+' · '+(e.resolved?'Case update':'Incident report');
  const line='Officials received a report of '+kind.toLowerCase()+' in '+area+' at '+usClock44(e.at)+(forDay(e.at)<G.day?' yesterday.':'.')+(e.resolved?' The city has since closed its response.':' The report has not been ruled on in court.');
  feed.push({at:e.at,slug:'City desk',title,line,datum:'D'+forDay(e.at)+' · '+usClock44(e.at),id:own(L,e.place)?e.place:'',incident:true});if(seen.size>=2)break
 }
 // A major result stays prominent for its first few editions. Don't let a
 // run of incident reports crowd out every community story.
 const score=t=>t.at+(t.slug==='Elections'?5:t.incident?0:1.4);
 feed.sort((a,b)=>score(b)-score(a));
 if(feed[0]?.incident&&feed[1]?.incident&&feed.length>2)[feed[1],feed[2]]=[feed[2],feed[1]];
 return feed.slice(0,5)
}
function wireCards111(){return wire111().slice(0,3).map(a=>`<article class="box"><div class="between"><h3>${esc(a.slug)}</h3>${tag('D'+forDay(a.at)+' · '+usClock44(a.at))}</div><strong>${esc(a.title)}</strong><p>${esc(a.line)}</p>${a.id?btn('Show on map',()=>openMap(a.id),'small',false,'map'):''}</article>`).join('')}
function graphic111(c,t){
 const label=c.slug.toUpperCase().slice(0,15),ballot=c.slug==='Elections';
 facadeType(0,2.501,-2.461,label,2.754,.311,'#f5fcff',1);
 if(ballot){
  const list=hallState().result.slice().sort((a,b)=>b.count-a.count).slice(0,4);
  for(const [i,r] of list.entries()){
   const w=2.24*r.count/Math.max(1,list[0].count),y=2.205-i*.182;
   if(w>0)box(-1.27+w/2,y,-2.459,w,.119,.045,i?'#73bdf3':'#ffc56d',.95);
   facadeType(1.232,y+.061,-2.39,String(r.count),.256,.11,'#eefbff',.9)
  }
 }else{
  for(let i=-6;i<7;i++){const h=.147+.26*(.5+.5*cos(i*3.41));box(i*.195,1.506,-2.421,.154,h,.032,'#579bc5',.65);box(i*.195,1.506+h,-2.421,.153,.025,.031,'#f2b972',.81)}
  facadeType(0,2.112,-2.419,c.datum.toUpperCase().slice(0,17),1.92,.222,'#ffd893',1);
  box(1.17*sin(t*.91),1.458,-2.452,.264,.031,.039,'#fd9068',.93)
 }
}