// Roadside sobriety checks. They run inside the existing traffic stop, after
// the documents, and only for the player. Field tests follow the three
// standard ones used in the USA (eyes, walk and turn, one-leg stand) and
// their usual pass marks. Limits and suspensions are Palmera's own.
let roll341=null;
const chance341=()=>roll341??Math.random();
function suspect341(s){
 if(s.dui341)return !s.dui341.done;
 const v=bac341();if(v<.02&&s.event.kind!=='Weaving')return false;
 return v>=.05||s.event.kind==='Weaving'||(s.sniff341??=chance341()<.6)
}
function ask341(s){
 s.dui341={clues:null,admitted:false,denied:false,declined:false,done:false};
 if(s.o)s.o.react='talk';s.event.status='Officer suspects impairment';stopPhase(s,'ask341')
}
function field341(s){
 const v=bac341(),tired=p.need.energy<25?1:0,hurt=needsCrutches(p)||p.bio.injury>20,n=()=>chance341()-.5;
 const eyes=cl(Math.round((v-.03)/.02+n()*1.6),0,6),walk=cl(Math.round((v-.045)/.02+n()*1.8)+tired,0,8),stand=hurt?null:cl(Math.round((v-.05)/.03+n()*1.4)+tired,0,4);
 const failed=eyes>=4||walk>=2||stand!==null&&stand>=2;
 s.dui341.clues={eyes,walk,stand,failed};advance(.12);
 toast('Eyes '+eyes+'/6 · Walk and turn '+walk+'/8 · '+(stand===null?'One-leg stand not asked (injury)':'One-leg stand '+stand+'/4'),failed?'var(--red)':'var(--green)');
 stopPhase(s,'breath341')
}
function suspend341(days,why){
 const a=residentCard();a.suspended=Math.max(a.suspended||0,G.day+days);
 msg('Palmera DMV',p.f.name+' · '+why+'. Your license is suspended until '+short227(a.suspended)+'.');recordCase('DMV',why,'Suspended until '+short227(a.suspended))
}
function custody341(s,kind){
 const o=s.o;flee338(s,kind,2,'Arrest');
 if(o)o.mount338=false;
 if(G.heat){G.surrender=true;toast('Officer: “Step out of the vehicle. You are under arrest.”','var(--red)')}
}
function sample341(s,refuse){
 const d=s.dui341,v=bac341(),limit=limit341(),cause=!!d.clues?.failed||s.event.kind==='Weaving'||v>=.1||d.admitted&&v>=.05;
 d.done=true;
 if(refuse){
  suspend341(21,'Breath test refused');
  if(cause){s.event.dui341='Refused · arrested';return custody341(s,'Driving under the influence')}
  s.event.dui341='Refused · released';toast('Officer: “Refusal noted. You are free to go once we finish.”','var(--gold)');return reviewStop(s)
 }
 const reading=Math.max(0,v+(chance341()-.5)*.008);d.reading=reading;s.event.reading341=+reading.toFixed(3);
 if(reading>=limit||p.bio.warned341>0&&reading>=.05){
  suspend341(14,'Driving under the influence · '+reading.toFixed(2));s.event.dui341='Over the limit · arrested';
  return custody341(s,'Driving under the influence')
 }
 if(reading>=.05){
  p.bio.warned341=6;s.event.dui341='Impaired · warned';
  toast('Reading '+reading.toFixed(2)+'. “Under the limit, but do not drive again tonight.”','var(--gold)')
 }else{s.event.dui341='Passed';toast('Reading '+reading.toFixed(2)+'. “Thank you. One moment.”','var(--green)')}
 reviewStop(s)
}
const lines341={
 ask341:()=>'“Have you had anything to drink today?”',
 field341:()=>'“I would like you to do some balance and eye tests.”',
 breath341:s=>s.dui341.clues?'“Blow into the handheld tester, please.”':'“Then I need a breath sample.”'
};
const actions341={
 ask341:s=>[['e','Answer honestly',()=>{s.dui341.admitted=(p.bio.rounds341||0)>0;stopPhase(s,'field341')}],['r','Say no',()=>{s.dui341.denied=true;stopPhase(s,'field341')}],['v','Decline to answer',()=>stopPhase(s,'field341')]],
 field341:s=>[['e','Take the tests',()=>field341(s)],['r','Decline the tests',()=>{s.dui341.declined=true;stopPhase(s,'breath341')}]],
 breath341:s=>[['e','Give a sample',()=>sample341(s,false)],['r','Refuse',()=>sample341(s,true)]]
};
