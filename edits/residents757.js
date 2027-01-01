// These are game weights for who is interested in meeting whom, not measured
// identity rates. Style, temperament, occupation and conduct use separate draws.
function interest757(f,seed){
 const roll=(seed>>>0)/4294967296,younger=f.age<30,older=f.age>=50;
 if(roll<.035)return 'none';
 if(f.gender!=='man'&&f.gender!=='woman')return ['woman','man','any','nonbinary','any'][seed%5];
 if(roll<(younger?.096:older?.061:.077))return f.gender;
 if(roll<(younger?.214:older?.088:.137))return 'any';
 return f.gender==='man'?'woman':'man'
}
const seeking757=f=>f&&f.orientation!=='none'&&f.pace!=='platonic'&&f.pace!=='quiet';
const modes757={auto:'Based on history',avoid:'Stays out of trouble',talk:'Social opportunist',motor:'Vehicle interest',opportunist:'Opportunist',volatile:'Confrontational'};
function read757(v){
 if(!v||!own(genders,v.gender)||!own(orientations,v.orientation)||!own(historySkills,v.history))return;
 return {gender:v.gender,orientation:v.orientation,pace:own(socialPaces,v.pace)?v.pace:'natural',family:own(familyPrefs,v.family)?v.family:'open',history:v.history,role:own(careers,v.role)||v.role==='college'?v.role:'',level:int(v.level,0,0,4),age:int(v.age,24,18,99),worked:int(v.worked,0,0,100000),mode:own(modes757,v.mode)?v.mode:'auto',pause:int(v.pause,0,0,100000),review:int(v.review,0,0,100000),...(Number.isFinite(v.temper+v.restraint)?{temper:cl(v.temper,0,1),restraint:cl(v.restraint,0,1)}:{})}
}
function background757(f,role,h,past){
 const linked=Object.keys(pathsToWork).filter(k=>pathsToWork[k][0].split(' ').includes(role));
 if(linked.length&&h%4!==0)return linked[(h>>>4)%linked.length];
 if(past===5)return h%2?'repair':'fleet756';
 if(past===6)return h%2?'carer':'outreach';
 if(past===7)return h%2?'organizer756':'outreach';
 if(role==='college')return 'study';
 const skill=affinity756[f.likes[(h>>>5)%f.likes.length]]||careers[role]?.[1];
 const fit=Object.keys(historySkills).filter(k=>historySkills[k][1]===skill&&!['oldhand','returning'].includes(k));
 return fit.length?fit[(h>>>10)%fit.length]:['service','library','shipping','counter756','lodging'][h%5]
}
function cast757(a,d,seed){
 const f=a.f,h=mix69(seed,d.i,757),role=d.student?'college':d.work;
 if(f.orientation==='any'&&!d.guard&&h%5!==0)f.orientation=interest757(f,mix69(h,79));
 if(f.background==='new')f.background=background757(f,role,h);
 if(f.pace==='natural'&&h%4===1)f.pace='slow';
 const level=Math.min(4,Math.floor(Math.max(0,f.age-18)*(.06+(h%9)*.012)));
 if(a.job){a.job.level=level;a.job.days=level*5}
 const v=practice756(f,h,role,level,f.background,0,f.age>=21&&h%6!==0);
 a.origin756=readOrigin756({...v,history:f.background});Object.assign(a.skills,v.skills);
 a.workbook.team=cl(20+v.tenure*2+f.personality[4]*2,18,85)
}
function beforeHome757(a,r){
 const f=a.f,t=r.life743,cv=t?.cv757,h=mix69(hash652('social '+personKey(a)),757);
 if(cv){Object.assign(f,{orientation:cv.orientation,pace:cv.pace,family:cv.family});return}
 // Do not separate couples from a town made under the old matching rules.
 if(!t?.partner){
  f.orientation=interest757(f,h);
  const rhythm=mix69(h,233)%100;
  f.pace=f.orientation==='none'?'platonic':rhythm<5?'quiet':rhythm<36?'slow':'natural'
 }
 f.family=['open','yes','open','no','yes'][(h>>>6)%5]
}
function resume757(a,k,r,t,work){
 const f=a.f,h=mix69(hash652('life story '+(r.origin||k)),651),v=a.local250;
 if(!t.cv757){
  if(!v)beforeHome757(a,r);
  const role=v?.job==='Student'?'college':v?.role350||work||v?.work,level=Math.min(4,Math.floor(Math.max(0,t.age-18)*(.046+(h%13)*.009)));
  t.cv757=read757({gender:f.gender,orientation:f.orientation,pace:f.pace,family:f.family,role,history:background757(f,role,h,t.past),age:t.age,level})
 }
 const cv=t.cv757;if(!cv)return;
 Object.assign(f,{orientation:cv.orientation,pace:cv.pace,family:cv.family,background:cv.history});
 if(Number.isFinite(cv.temper)){r.temper=cv.temper;r.restraint=cv.restraint}
 if(a.origin756)return;
 const [,traits,order,patience,curiosity,expressive,flex]=Object.values(temperaments756)[h%6];
 f.personality=f.personality.map((n,i)=>Math.round(mix(n,traits[i],.42)));
 for(const [key,value] of Object.entries({structure:order,patience,curiosity,expressive,flexibility:flex}))f[key]=Math.round(mix(f[key]??5,value,.5));
 const plan=practice756({...f,age:cv.age},h,cv.role,cv.level,cv.history,false,h%6!==0,{path:cv.age<21?'first':t.past===3?'rebuild':t.past===2?'second':'steady'});
 a.skills=plan.skills;a.origin756=readOrigin756({...plan,history:cv.history,crew:t.crew});
 level757(a,cv)
}
function level757(a,cv){
 if(!a?.skills||!cv)return;const skill=careers[cv.role]?.[1]||historySkills[cv.history]?.[1]||'social';
 const base=a.work757??=a.skills[skill]||0;
 a.skills[skill]=Math.min(10,Math.round((base+Math.min(2.5,cv.worked*.045))*10)/10)
}
function pay757(r,wage){
 const cv=r.life743?.cv757;if(wage<=0||!cv)return wage;
 cv.worked++;
 return Math.round(wage*(.94+.044*cv.level+Math.min(.095,cv.worked*.002))*(G.local.balance754?.wages||1))
}
function day757(k,r,t,a){
 const cv=t.cv757;if(!cv)return;level757(a,cv);
 if(a?.skills&&t.child)a.skills.parenting=Math.max(a.skills.parenting,Math.min(6,1+t.days*.06));
 if(cv.review&&G.day>=cv.review){
  cv.review=0;
  if(r.restraint>.47||t.child||t.bond>61||hash652(k+' change '+G.day)%4===0){
   t.crew='';cv.mode='avoid';r.stress=cl(r.stress-8,0,100);t.news='I’m staying out of trouble. I need to be there for the people who count on me.'
  }else t.news='It’s been hard getting back to a normal week.'
 }
 if(cv.worked&&cv.worked%18===0&&r.lastWork===G.day-1&&r.stress<63&&cv.level<4&&cv.role&&cv.role!=='college'&&t.age>20){cv.level++;t.news='My manager gave me more responsibility. The extra pay will help.'}
}
function promote757(w,a,r,old,key){
 const t=r.life743,cv=t.cv757,other=recordOf(t.partner)?.life743;
 if(other?.partner===old)other.partner=key;
 t.work='';if(!cv)return;
 a.bio.stress=r.stress;a.need.energy=cl(100-r.fatigue,12,100);a.f.age=t.age;
 if(w.skills)Object.assign(a.skills,w.skills);if(w.origin756)a.origin756={...w.origin756};
 if(careers[cv.role]&&cv.role===DEF[a.id]?.work)a.job={id:cv.role,level:cv.level,days:cv.level*5+cv.worked,perf:42,last:0,vac:2,miss:0}
}
function mingle757(singles,k,r,a,place){
 const t=r.life743,f=a?.f||t.cv757;if(!seeking757(f))return;
 const list=singles.get(place)||[];
 const index=list.findIndex(other=>{
  const u=recordOf(other).life743,g=actorFor(other)?.f||u.cv757;
  if(!seeking757(g)||t.home===u.home||abs(t.age-u.age)>13||r.name.split(' ').at(-1)===recordOf(other).name.split(' ').at(-1)||!fits626({f},{f:g}))return false;
  const common=f.likes?.some(v=>g.likes?.includes(v));
  return hash652(k+':'+other+':'+G.day)%(f.pace==='slow'||g.pace==='slow'?10:common?4:6)===0
 });
 if(index<0){list.push(k);singles.set(place,list);return}
 const other=list.splice(index,1)[0];pair743(other,recordOf(other),k,r,1)
}
function story757(a,t){
 const cv=t.cv757;if(!cv||t.partner||mod(G.day+hash652(personKey(a)),3)!==0)return '';
 const work=careers[cv.role],role=work?.[5]?.[cv.level],years=a.origin756?.years;
 if(role&&cv.worked>1)return 'I’m the '+role.toLowerCase()+' at '+L[cv.role].n+'. I’ve been picking up extra shifts.';
 const text=historySkills[cv.history][0].split(' · ')[0].toLowerCase();
 return years>10?'I got my start in '+text+'. Hard to believe I’ve been working for '+years+' years.':'My background? '+historySkills[cv.history][0].split(' · ')[0]+'. I still use what I learned.'
}
// Schedule and loyalties influence the existing scene gate, never which
// genders a person likes. A cooling-off decision is not a new police record.
function pause757(a,r,t){
 const cv=t.cv757,v=a.local250;if(!cv)return false;
 if(cv.mode==='avoid'||cv.pause>G.day||r.care?.stay||r.well<26)return true;
 if(v&&schedules250()&&workday250(v,G.day)&&G.h>=v.start&&G.h<v.end&&(v.at===v.work||v.to===v.work||v.aim==='work'))return true;
 return !t.crew&&t.child&&t.days<10&&t.care<65
}
function stakes757(a,r){
 const t=r?.life743,cv=t?.cv757;if(!cv)return 0;
 const shift=a.local250,soon=shift&&schedules250()&&workday250(shift,G.day)&&shift.start>G.h&&shift.start-G.h<1.5;
 return (soon?.18:0)+(cv.level>=3?.048:0)+(cv.review?.14:0)+(t.stage>1?.048:0)+(cv.mode==='avoid'?1:0)
}
function approach757(r){
 const t=r?.life743,cv=t?.cv757;
 if(!cv)return '';
 if(cv.mode!=='auto'&&cv.mode!=='avoid')return cv.mode;
 if(t.crew)return '';
 const skill=historySkills[cv.history]?.[1];return skill==='mechanic'?'motor':skill==='social'&&r.temper<.65?'talk':''
}
function consequence757(r,convicted=false){
 const t=r?.life743,cv=t?.cv757;if(!cv)return;
 if(convicted){cv.pause=G.day+3;cv.review=G.day+5;t.news='I have a lot to sort out after court.'}
 else if(r.restraint>.6||t.child)cv.pause=Math.max(cv.pause,G.day+1);
 const peer=recordOf(t.partner),matched=peer?.life743?.partner;
 if(matched&&recordOf(matched)===r&&(convicted||r.stress>61)){
  peer.stress=cl((peer.stress||0)+(convicted?11:3),0,100);
  peer.life743.bond=t.bond=cl(t.bond-(convicted?8:2),0,100);
  if(convicted)peer.life743.news='Things at home have been hard since the hearing.'
 }
}
function controls757(t,o){
 const cv=t.cv757;if(!cv)return '';
 return select('Street behavior',cv.mode,modes757,v=>{if(own(modes757,v))cv.mode=v;refresh685(o)})+timeFact('Court follow-up',cv.review?short227(cv.review):'None')
}
function profile757(r,t,a,o,quick){
 const cv=t.cv757;if(!cv)return '';
 const primary=a?.skills&&Object.entries(a.skills).sort((x,y)=>y[1]-x[1])[0],job=careers[cv.role];
 return timeFact('Background',historySkills[cv.history][0].split(' · ')[0])+timeFact('Occupation',job?.[5][cv.level]||a?.local250?.job||r.dayJob||'Relief coverage')+(a?.origin756?timeFact('Experience',historyLine756(a.origin756)):'')+(primary?timeFact('Best skill',SKILLS[primary[0]]+' · '+primary[1].toFixed(1)):'')+timeFact('Shifts completed',String(cv.worked))+timeFact('Romantic preference',orientations[cv.orientation])+timeFact('Social pace',socialPaces[cv.pace])+timeFact('Family plans',familyPrefs[cv.family])+controls757(t,o)+action371(quick('Time to regroup',()=>{cv.pause=G.day+2;r.stress=21},'clock'),jump685(o,'crime754','Crime life',()=>{o.actor754=personKey(a)}))
}
