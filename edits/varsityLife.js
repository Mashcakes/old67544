// The north campus is separate from the two central quads. Campus keys,
// tuition, guest access, grades and chapter rules still come from Westgate.
Object.assign(dormRates,{palmHall:18,sunriseHall:51});sportNames.stadium='Football';
const northPlaces=[
 ['palmHall','Palmetto Hall','Budget single',1,-24,-23,29,19,13,'dorm','Private single · kitchenette, desk and courtyard','P'],
 ['sunriseHall','Sunrise Commons','Corner suite',1,24,-23,29,19,17,'suite','Premium suite · full kitchen and living room','U'],
 ['unionHall43','Morrison School of Business','Business school',1,-24,23,33,21,11,'stacks','Business practicum · management and markets','M'],
 ['screenHall','Westgate School of Film','Film school',1,24,23,33,21,10,'arts','Studio practicum · acting, camera and television','F'],
 ['groveHouse','Phi Grove House','Phi Grove',0,-22,-16,26,24,10,'chapter','Sorority · campus radio and journalism','Φ','grove'],
 ['summitHouse','Lambda Summit House','Lambda Summit',0,22,-16,26,24,11,'chapter','Fraternity · entrepreneurship and scholarships','Λ','summit']
];
for(const [id,n,short,i,u,v,w,d,h,template,desc,symbol,chapter] of northPlaces){
 const side=-Math.sign(v),dorm=own(dormRates,id),col=chapter?housesOfWestgate[chapter][6]:dorm?'#f7b36f':'#64d1ce';
 spot(id,n,i,-9,u,v+side*(d*.5+1.68),dorm?'home':chapter?'life':'civic',symbol,desc,true);
 const l=L[id];Object.assign(l,{north:true,chapter,template,short,col,dorm,private:dorm,v:side,campus:true,brick:chapter==='grove'?'#b87669':'#987655',hours:dorm?[0,24]:chapter?[9,23]:[7,22],elective:!dorm&&!chapter});campusLots.push(l)
}
Object.assign(L.stadium,{short:'Union Stadium',annexStop:true});Object.assign(L.tailgate,{short:'Tailgate',annexStop:true});
for(const id of ['stadium','tailgate','routeEight','aquatics','canyonClub']){const l=L[id];l.county=true;l.pool=id==='aquatics'||id==='canyonClub'}
const northPlans={
 palmHall:'bed@0,0 lamp@2,0 shelf@0,4 desk@3,1 plant@0,6 stereo@9,3 resdesk@1,6 fridge@8,0 sink@9,0 shower@10,7 toilet@9,7 divider@8,6,1 mirror@10,4',
 sunriseHall:'bed2@0,0 vanity@3,0 lamp@0,4 plant@0,7 tv@0,6 sofa@3,4,1 rug@4,3 desk@6,0 fridge@8,0 stove@9,0 sink@10,0 table@7,3 mirror@9,6 toilet@9,7 shower@10,7 shelf@10,4',
 unionHall43:'faculty@4,0 shelf@1,0 shelf@9,0 plant@0,0 plant@10,0 lesson@1,2 lesson@4,2 lesson@7,2 lab@1,5 lab@4,5 lab@7,5 chart@0,6',
 screenHall:'stage@4,0 lens@0,0 speakers@8,0 tv@9,1 piano@0,4 desk@3,3 desk@7,3 seat@3,5 seat@7,5 lamp@10,4 stereo@9,7',
 groveHouse:'piano@0,0 lamp@3,0 speakers@4,0 stage@7,0 shelf@10,0 disco@2,3 sofa@7,3,2 rug@4,3 fridge@0,6 sink@1,6 table@8,6 plant@10,5',
 summitHouse:'tv@0,0 desk@3,0 speakers@7,0 stereo@9,0 shelf@10,0 coffeeMaker@0,6 sink@1,6 sofa@1,3 weights@7,4 table@8,1 disco@2,5 plant@10,7'.replace('coffeeMaker','coffeemaker')
};
function northHalls(i,x,z,r){
 tr();flat(x,.045,z,6,93,'#d6c49d');flat(x,.048,z+(i?0:6),95,7,'#d8c19d');
 for(const [id,,,block,u,v,w,d,h] of northPlaces){if(i!==block)continue;
  const l=L[id],side=l.v;building(x+u,z+v,w,d,h,l.chapter?'R':'S',r,side,l);tr(x+u,z+v+side*d*.5,side===1?0:PI);
  const ink=l.chapter?l.col:'#244b68';flat(0,.054,6,6,13,'#d7bea1');
  for(let k of [-1,1]){
   for(let j of [3,6.23]){cylinder(k*j,.07,2.12,.29,4.45,'#f9e7cd',8);propBounds(k*j,2.12,.58,.58,4.55)}
   box(k*9,3.67,.172,2.46,h-4.2,.23,ink);facadeType(k*9,6.14,.307,l.short[0],1.61,1.6,'#ffe6af',.49);
   planted(k*9.77,1.83,4.64,'#cbb590',true);streetBench(k*10,3.1,3.5,.76,-1)
  }
  box(0,4.39,1.29,14.42,.41,3.66,'#f7dec1');if(l.chapter)tapered(0,4.76,1.29,14.68,2.23,3.68,.26,3.42,ink);
  box(0,3.5,3.14,13.8,1.31,.2,ink);facadeType(0,4.21,3.26,(l.dorm?l.n:l.short).toUpperCase(),12.6,.88,'#fff0c0',.63);
  if(!l.chapter){box(0,h+.4,0,w+.81,.52,d+.84,ink);for(let a of [-1,1])box(a*w*.34,h+.78,0,4,2.3,6,'#806e63')}
 }
 tr();usPole(x+5.38,z+(i?-8:-2),9.4)
}
const electiveSets={
 unionHall43:[['Unit economics','logic','Your shop sells 100 meals. Each contributes $4 after food, staff and packaging. Rent is $350. What remains?','$50','$400',0,'Contribution is $400. Subtract the fixed $350 before calling it profit.','desk'],['The board meeting','social','Suppliers want payment in 30 days. Your customers take 60. Which would close the gap?','Book more credit sales','Request a deposit',1,'A deposit brings some of that cash forward. Revenue alone does not pay your staff.','speaking'],['Consumer behavior','social','Students who use the app spend more. What should we do before claiming the app caused it?','Run a controlled trial','Publish the claim',0,'Existing shoppers may simply have been more likely to install it.','notes']],
 screenHall:[['Match cuts','art','We filmed a car leaving frame right. Which way should it move in the next shot to keep direction consistent?','To the left','To the right',1,'Preserving screen direction helps the audience follow the same movement.','photo'],['Actor’s workshop','social','Your scene partner changes their delivery. How can you stay present in the scene?','Listen, then respond','Ignore the change',0,'Pick up the cue and let it affect how you reply.','speaking'],['Sound for television','art','There’s a gap between two dialogue takes. What helps disguise the edit?','Total silence','Room tone',1,'Room tone maintains the sound of the space between cuts.','desk']]
};
const electiveToday=id=>electiveSets[id][mod(G.day-1,3)];
const northCampusLink=()=>tile('book','North campus','Electives, residences and Union Stadium',()=>show('northSchool'));
function electivePanel(l){
 const [label,sk]=electiveToday(l.id),here=p.lot===l.id,completed=G.cool['elective_'+p.id]===G.day,active=enrolled()&&!completed&&schoolDay()&&G.h>=15.25&&G.h<=15.75;
 let b=`<div class="box"><div class="between"><strong>${label}</strong>${tag(completed?'Attended':'+1 credit',completed?'good':'gold')}</div><p>${l.n} · ${SKILLS[sk]}<br>Weekdays · Check in 3:15–3:45 PM · 1 hour</p>`;
 if(!here)b+=btn('Find '+l.short,()=>openMap(l.id),'small',false,'map');
 else if(!completed){b+=btn('Attend elective',()=>startElective(l),'primary',!active||!!p.q.length,'book');if(schoolDay()&&G.h<15.25)b+=btn('Wait until 3:15 PM',()=>waitForTime(15.25-G.h),'grow',!canWaitHere(),'clock')}
 return b+'</div>'
}
V.northSchool=()=>enrolled()?panel('North campus',days[mod(G.day-1,7)]+' · '+usClock44(G.h),`<p>Select one elective per weekday. The answer you give in the workshop affects your grade.</p>${electivePanel(L.unionHall43)}${electivePanel(L.screenHall)}<div class="stack">${tile('home','Student living','Palmetto Hall and Sunrise Commons',()=>show('campus',{id:'palmHall'}))}${tile('people','Chapter houses','Phi Grove and Lambda Summit',()=>show('chapters'))}${tile('trophy','Union Stadium','Varsity football and city games',()=>show('sports',{id:'stadium'}))}${tile('car','Campus North','Visitor parking',()=>openMap('greekBays'))}</div>`,btn('Back',back,'fill'),'narrow','book'):V.uni({});
function startElective(l){
 const u=G.uni,key='elective_'+p.id;
 if(!enrolled()||p.lot!==l.id||G.cool[key]===G.day||!schoolDay()||G.h<15.25||G.h>15.75||p.q.length||G.access?.forced)return;
 const [label,sk,detail,left,right,correct,explanation,motion]=electiveToday(l.id),f=closestFixture(['lesson','lab','desk']);
 const v={category:'practicum',title:label,parts:['Review the brief',label,'Class critique'],motions:['study',motion,'notes'],choice:[left,right],speaker:l.id==='screenHall'?'Prof. Hall · Film':'Prof. Wood · Business',detail,replies:[0,1].map(k=>(correct===k?'Right. ':'Not quite. ')+explanation),seconds:15};
 guardTime(1,()=>livedStep(motion,label,1,0,f,v,()=>{
  if(G.uni!==u||G.cool[key]===G.day)return;G.cool[key]=G.day;
  const score=Math.round(cl(52+(v.answer===correct?30:0)+u.prep*.1+p.skills[sk]*1.2,45,100));
  u.credits++;u.grades.push({day:G.day,label,credits:1,score});u.prep=cl(u.prep+5,0,100);u.standing=cl(u.standing+(score>=80?4:1),0,100);
  changeNeed({energy:-6,social:8,fun:4});skill(sk,.42);for(const a of studentList())if(a.lot===p.lot&&!unavailable(a))changeRel(a,3);
  campusLog(u,label+' · '+score+'%');banner(label,'+1 credit · '+score+'%');saveTimer=38
 }),'elective')
}
