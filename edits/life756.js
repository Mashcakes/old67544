// Work, habits and interests inform what somebody brings with them.
// Carry style does not use romantic preference. All manual picks still win.
function bag756(f,work,n,litres=0,pool=[]){
 const school=work==='college'||work==='Student',trade=careers[work]?.[1]==='mechanic'||['repair','shipping','fleet756','cycling'].includes(f.background);
 let options=school?['pack','roller','satchel','pack']:trade?['roller','trail','pack','belt']:f.likes.includes('Sports')||f.training==='endurance'?['duffel','pack','roller','sling']:['bank','office','equity','library','Office hours','union'].includes(work)?['satchel','roller','satchel','sling']:pool.length?pool:['pack','satchel','sling','mini','roller','belt'];
 options=options.filter(k=>k!=='tote');
 if(f.gender!=='man'&&!trade&&!school)options=options.concat(f.likes.includes('Fashion')?['tote','tote']:['tote']);
 const fits=options.filter(k=>bagTypes[k].space+pocketSize(f)>=litres);
 return fits.length?fits[(n>>>0)%fits.length]:'pack'
}
function balance756(f,years,tenure,tier,seed){
 const y=Math.min(40,years),saving=.46+f.structure*.041+f.patience*.016;
 return Math.round(y*(17+tier*20)*saving*(tenure<.116?.6:1)*(.65+mix69(seed,756,71)%81*.01))
}
const temperaments756={
 steady:['Steady planner',[8,4,5,3,7],8,8,5,4,7],
 connector:['Neighborhood regular',[4,9,5,8,8],5,6,7,8,6],
 maker:['Quiet maker',[7,3,6,6,6],6,8,9,4,8],
 explorer:['Restless explorer',[4,7,9,7,5],3,4,8,7,4],
 coach:['Team leader',[6,8,8,4,6],7,5,6,7,6],
 reserved:['Private observer',[6,2,4,3,6],6,7,7,2,4]
};
function applyTemper756(f,k){
 const [,traits,structure,patience,curiosity,expressive,flexibility]=temperaments756[k];
 Object.assign(f,{personality:[...traits],structure,patience,curiosity,expressive,flexibility})
}
const temperOptions756=()=>Object.fromEntries(Object.entries(temperaments756).map(([k,v])=>[k,v[0]]));
function temper756(o,f){
 const active=Object.keys(temperaments756).find(k=>{
  const preset={};applyTemper756(preset,k);return Object.entries(preset).every(([key,n])=>String(f[key])===String(n))
 });
 return `<div class="box temp756">${select('Personality starting point',active||'',{'':'Custom · keep your settings',...temperOptions756()},k=>{if(own(temperaments756,k))applyTemper756(f,k);redraw(true)})}<small>Sets social habits and daily routines. Adjust the traits below to make them your own.</small></div>`
}
const paths756={steady:'Established in the field',second:'Changed careers',rebuild:'Rebuilding after a setback',first:'First job · limited experience',school:'Full-time student'};
const affinity756={Music:'art',Art:'art',Cooking:'cooking',Cars:'mechanic',Sports:'body',Nature:'body',Books:'logic',Fashion:'art',Travel:'drive',Games:'logic',Dance:'body',Gardening:'cooking',Photography:'art',Volunteering:'social',Theater:'social',Wellness:'body'};
const extra756={dockhand:'body',smooth:'social',wheelman:'drive',athlete:'body',artist:'art',scholar:'logic',neat:'cleaning',night:'art',empathetic:'social',resilient:'body',explorer:'drive',steady:'logic',mentor:'parenting',host:'cooking'};
function practice756(f,seed,role,level,previous,kids,drives,settings={}){
 const age=int(f.age,27,18,99),r=rng(mix69(seed,756,2)),school=role==='college',career=careers[role]?.[1]||'logic';r();
 const path=school?'school':own(paths756,settings.path)?settings.path:age<21?'first':age>=30&&level<2?'second':'steady';
 const years=Math.min(54,Math.max(0,age-18)),first=path==='first',total=first?0:Math.floor(years*r(.58,.98)),recent=path==='second'||path==='rebuild'||school;
 const tenure=recent?Math.min(total,Math.floor(r(0,4))):Math.floor(total*r(.62,1)),life=1-Math.exp(-years/18),depth=1-Math.exp(-total/12);
 const prior=own(SKILLS,settings.prior)?settings.prior:historySkills[previous]?.[1]||affinity756[f.likes[0]]||career;
 const s=Object.fromEntries(Object.keys(SKILLS).map(k=>[k,0]));
 const gain=(k,v)=>{if(own(s,k))s[k]=Math.max(s[k],v)};
 for(const k of ['cooking','cleaning','social','logic'])gain(k,r(.12,.65)+life*r(1.05,3.5));
 if(drives)gain('drive',.72+r(0,.65)+life*r(1.4,4.1));
 if(kids)gain('parenting',1.65+.55*Math.min(kids,3)+life*r(1.45,3));
 const training={light:.35,regular:.8,endurance:2.4,strength:2.7};gain('body',(training[f.training]||.7)+f.personality[2]*.07+life*r(.2,1));
 for(const interest of f.likes)gain(affinity756[interest],r(.5,1.25)+life*r(1.3,3.2));
 gain(extra756[f.trait],1.25+life*1.93);gain('social',f.personality[1]*.13+life*.84);gain('cleaning',f.personality[0]*.15+life);
 gain(historySkills[previous]?.[1],1+depth*r(2.87,4.61));gain(prior,first?.52:1+r(.18,.76)+depth*(recent?5.54:4.29));
 gain(career,school?1.08+r(.16,1.4):.48+level*1.36+Math.min(2.14,tenure*.128)+r(0,.68));
 for(const k in s)s[k]=Math.round(Math.min(8.6,s[k])*10)/10;
 return {path,years:total,tenure,prior,career,skills:s,age}
}
function brief756(f,seed,role,level,history,ride,kin,options={}){
 const data=practice756(f,seed,role,level,history,kin?.kids?.length,driverClass(ride),options),driver=!!driverClass(ride)&&!lightRide(ride);
 const hard=kin?.record==='hard',school=role==='college',cover=options.cover||'auto',plus=cover==='plus'||cover==='auto'&&!hard&&level>=3&&data.path!=='rebuild';
 const insured=cover!=='minimum',medical=insured&&(cover!=='auto'||!hard)?plus?2:1:0;
 const work=['courier','transit','routes756','rider'].includes(history)||['post','taxi'].includes(role);
 const motor=driver&&insured?(plus?2:1):0,house=insured&&(cover!=='auto'||!hard&&!school&&data.path!=='rebuild');
 const garage=history==='repair'||history==='fleet756'||data.career==='mechanic';
 const ckey=options.crew||'auto',crew=ckey==='auto'?['oldhand','returning'].includes(history)?syndicates[mix69(seed,756,19)%syndicates.length].key:'':crewIndex(ckey)>=0?ckey:'';
 return {...data,crew,history,work,motor,medical,house:house?plus?2:1:0,garage,driver}
}
function readOrigin756(v){
 return {path:valid(v.path,Object.keys(paths756),'steady'),years:int(v.years,0,0,54),tenure:int(v.tenure,0,0,54),prior:own(SKILLS,v.prior)?v.prior:'logic',age:int(v.age,18,18,99),history:own(historySkills,v.history)?v.history:'new',crew:crewIndex(v.crew)>=0?v.crew:''}
}
function preview756(o,f){
 const b=o.roll,k=o.edits||{},role=k.role||b.id;
 return brief756(f,b.seed,role,+(k.level??(role===b.id?b.level:0)),b.history,{type:+(k.vehicle??b.type)},o.kin666,o.start756)
}
const historyLine756=v=>v.years?v.years+' '+(v.years===1?'year':'years')+' working · '+v.tenure+' in this field':v.path==='first'?'New to paid work':'Learning on the job';
function historyPanel756(o,f){
 const k=o.start756??={},v=preview756(o,f),best=Object.entries(v.skills).sort((a,b)=>b[1]-a[1]).slice(0,4);
 const edit=(label,id,choices)=>select(label,k[id]||'auto',choices,s=>{k[id]=s;if(id==='path'&&s==='first')(o.edits??={}).level=0;redraw(true)});
 const car=v.motor?'Collision '+(v.motor===2?'Plus':'Essential')+(v.work?' · paid trips':''):v.driver?'No collision coverage':'';
 const policies=[car,v.house?'Home':'',v.medical?plans120[v.medical][0]:'Self-pay health'].filter(Boolean);
 const ties=syndicates.find(t=>t.key===v.crew);
 return `<section class="past756"><div class="between"><strong>${paths756[v.path]}</strong>${btn(o.more756?'Done':'Edit history',()=>{o.more756=!o.more756;redraw(true)},'small',false,o.more756?'check':'edit')}</div><small>${historyLine756(v)}</small>`+
 (o.more756?`<div class="fields756">`+(v.path!=='school'?edit('Work history','path',{auto:'Based on age & career',steady:paths756.steady,second:paths756.second,rebuild:paths756.rebuild,first:paths756.first}):'')+edit('Earlier experience','prior',{auto:'Based on background',...SKILLS})+edit('Existing insurance','cover',{auto:'Based on work & circumstances',essential:'Essential plans',plus:'Plus plans',minimum:'No optional policies'})+edit('Old neighborhood ties','crew',{auto:'Based on history',none:'No past crew ties',...labels754()})+`<small>Contacts are not membership. Policies are already paid for the first term and won’t renew automatically.</small></div>`:'')+
 `<div class="scores756">${best.map(([k,n])=>`<div><span>${SKILLS[k]}</span><b>${n.toFixed(1)}</b><i><em style="width:${n*10}%"></em></i></div>`).join('')}</div>`+
 timeFact('Coverage',policies.join(' · '))+(ties?timeFact('Old contact',ties.name):'')+
 `<small>${v.driver?(isOpenRide(ride756(o))?'Road kit stowed on the bike.':'First aid in the glove box. Supplies in the trunk.'):'Travel supplies at home.'}${v.garage?' Mechanic’s tool roll included.':''}</small></section>`
}
const ride756=o=>({type:+(o.edits?.vehicle??o.roll.type)});
function originNote756(a){const v=a.origin756;if(!v)return '';
 return `<div class="box"><b>${paths756[v.path]}</b><p>At ${v.age} · ${historyLine756(v)}</p>`+timeFact('Background',historySkills[v.history][0].split(' · ')[0])+timeFact('Early practice',SKILLS[v.prior])+'</div>'
}
function debug756(a,o){
 const v=a.origin756;return group371('Life history',v?historyLine756(v):'Live skills and habits',
 (v?timeFact('At move-in',paths756[v.path]+' · '+SKILLS[v.prior]):'')+select('Apply a temperament','',{'':'Keep current',...temperOptions756()},k=>{if(own(temperaments756,k)){applyTemper756(a.f,k);refresh685(o)}})+
 pack371(a.skills,Object.keys(SKILLS).map(k=>[k,SKILLS[k],10,0,1]))+action371(btn('Use experience levels',()=>{const j=a.job;Object.assign(a.skills,practice756(a.f,G.seed,j?.id||'college',j?.level||0,a.f.background,a===p?G.kin661?.kids?.length:0,a===p&&!!residentCard().license,v).skills);refresh685(o)},'small',false,'clock'),jump685(o,'economy754'),jump685(o,'gang754')))
}
