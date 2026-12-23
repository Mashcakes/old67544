// A short pair of non-regenerating early reflections. Only physical
// gestures feed this path, never menus, saved songs, or dialogue.
const reflect442=new Set(['step','soft52','tap123','jar123','place221','enter221','garage221','shut130','action','swing','switch217']);
function prepare442(g){
 g.air442=tone439(g,.72,-.21,.033);g.glass442=tone439(g,.59,.14,2.23);
 g.coil442=tone439(g,'sine');g.fan442=tone439(g,.93,.21,.863);
 g.room442=ctx.createBiquadFilter();g.room442.type='lowpass';g.room442.frequency.value=2450;g.room442.Q.value=.58;
 g.taps442=[-1,1].map(side=>{
  const delay=ctx.createDelay(.22),level=ctx.createGain(),pan=ctx.createStereoPanner?.();level.gain.value=0;
  g.room442.connect(delay);delay.connect(level);
  if(pan){pan.pan.value=side*.652;level.connect(pan);pan.connect(g.out)}else level.connect(g.out);
  return {gain:level.gain,lag:delay.delayTime}
 })
}
function space442(e){
 const {g,loc:l,home}=e;
 if(!l)return {depth:0,power:false,fan:0};
 const power=home?outage114()!==1:powerAt397(l),name=l.template;
 const large=['warehouse','library','exhibit','dealer','fieldhouse','station','benchHall','workshop','depot'].includes(name);
 const carpet=['loft','residence','home','motel','suite','shelter','library','theater'].includes(name);
 const depth=large?1:carpet?.32:.61;
 const fan=power?(home?g.air182?.mode==='fan'?1:g.air182?.mode==='auto'?.58:0:name==='laundry'?.97:name==='theater'?.23:.51):0;
 const ref=power&&home&&roomFurniture().find(f=>f.k==='fridge'&&!f.prop&&f.condition!==0);
 const pos=ref&&furnPos(ref),near=pos?cl(1-dist(pos,p)/8,0,1):0;
 return {power,fan,depth,carpet,large,near,pos,fridge:ref}
}
function tuneRoom442(g,room,t){
 const {depth,carpet}=room;
 fade439(g.room442.frequency,carpet?1520:3710,t,.073);
 for(const [j,tap] of g.taps442.entries()){
  fade439(tap.gain,depth*(carpet?.141:.251)*(j?.61:1),t,.039);
  fade439(tap.lag,.009+depth*(j?.083:.035),t,.083)
 }
 const coil=room.near&&mod(now()*60+room.fridge.i*3.4,21)<13;
 const side=coil?sin(angle(p,room.pos)-camYaw)*.65:0;
 aim439(g.coil442,t,60+sin(t*1.38)*.53,coil?room.near*.009:0,side,.117);
 aim439(g.fan442,t,396+room.fan*211,room.fan*.068+(coil?room.near*.074:0),coil?side:.17,.134)
}
function tone442(g,e,t,change){
 const {g:town,pos:q,tour,loc:l,c,home,draft}=e,kit=kitFor221(),r=kit.random;
 const sky=tour?air72[town.weather]||air72.Clear:airMix72();
 const rain=sky[2],wind=tour?.41:cl(wind85()/26,.1,1.3);
 const shade=town.h>=19.5||town.h<5.4,coast=cl((seaward(q)-366)/74,0,1);
 const districtName=district(q.x,q.z),green=/Grove|Park|Hollow|Laurel|Willow|Cypress|Orchard|Cedar/.test(districtName)||!!wood127(q);
 const canopy=green?1:.42,leaf=wind*canopy,window=l?draft?.76:.102:e.cabin?.148:1;
 const glass=l?home?draft?.29:.56:.42:c&&!isOpenRide(c)?e.cabin?.95:.43:0;
 const gust=1+.18*sin(t*1.856+sin(t*.71))+.13*sin(t*.74);
 if(change){g.drop442=t+.125;g.call442=t+r(1.31,4.27);g.clink442=t+r(.56,2.46);g.part442=null}
 const room=space442(e);
 tuneRoom442(g,room,t);
 aim439(g.air442,t,273+wind*307+152*gust,window*(.026+coast*.057+leaf*.119)*gust,sin(t*.46)*.46,.155);
 aim439(g.glass442,t,e.cabin?1774:1211,glass*rain*(.105+.022*gust),-.14,.158);
 const noise=(f,v,d,x,lag=0,to=0,Q=.9)=>brush221(f,v,d,x,lag,to,Q,g.out);
 if(rain>.146&&glass&&t>=g.drop442){
  g.drop442=t+r(.135,.553)/rain;
  const side=r(-.74,.74),tone=r(1739,3412),gain=glass*rain*r(.057,.127);
  noise(tone,gain,.106,side);noise(tone*.46,gain*.275,.059,side,.021,tone*.28);
  if(rain>.71)noise(tone*1.27,gain*.61,.111,r(-.77,.77),r(.04,.18))
 }
 if(t>=g.call442){
  g.call442=t+r(4.5,10.1);
  if(rain<.24&&window>.3&&(green||coast>.39)){
   const x=r(-.82,.82),v=window*r(.009,.022);
   if(coast>.39&&!shade){
    const f=r(1240,1650);noise(f,v,.277,x,0,f*1.17);noise(f*1.17,v*.875,.436,x*.88,.193,f*.65)
   }else if(shade&&green){
    const f=r(3310,4020);
    for(let i=0;i<5;i++)noise(f+i*13,v*.68,.119,x,.097*i,f*1.06);
    g.call442=t+r(1.85,5.71)
   }
  }
 }
 if(!l)return;
 const activity=p.q[0],eating=activity?.elapsed&&['cook','meal','drink','fridge','stove'].includes(activity.kind);
 const dining=['cafe','diner','commons'].includes(l.template)&&guests.some(a=>!a.gone&&!a.down&&a.role!=='Staff');
 if(g.part442!==activity){g.part442=activity;g.sip442=-1}
 if(eating&&activity.kind==='drink'){
  const sip=Math.floor(activity.elapsed/activity.total*3);
  if(g.sip442!==sip){g.sip442=sip;noise(690,.067,.178,.093);noise(315,.032,.108,.09,.063,179)}
 }else if(t>=g.clink442&&(eating||dining)){
  g.clink442=t+(eating?r(.88,1.84):r(2.1,5.43));
  const side=eating?.183:r(-.89,.89),loud=eating?.044:.022,f=r(1900,3010);
  noise(f,loud,.156,side,0,f*.989);noise(f*.736,loud*.74,.169,side,.051,f*.731);noise(2873,loud*1.61,.086,side,.086)
 }
}