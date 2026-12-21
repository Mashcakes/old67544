const programs={
 'General Studies':['logic','book','Evidence & argument','Research design','Public policy'],
 'Business':['social','money','Markets & incentives','Negotiation','Venture planning'],
 'Culinary Arts':['cooking','food','Kitchen economics','Menu design','Pastry studio'],
 'Health Sciences':['logic','heart','Public health','Access to care','Health statistics'],
 'Fine Arts':['art','star','Visual composition','Critique','Print studio'],
 'Engineering':['mechanic','tool','Design principles','Materials','Prototyping']
};
const classTimes=[['lecture','Morning lecture',9,11,2],['seminar','Afternoon seminar',13,15,2],['lab','Evening lab',17,19,3]];
const societies={Radio:['Westgate Radio','Record a show about the city','social','music'],Robotics:['Design Society','Build a working exhibition model','mechanic','tool'],Community:['Community Kitchen','Plan a meal service for neighbors','cooking','food']};
const classData={
 'General Studies':[
  ['Which is a primary source for the history of Palmera Bay?','A dockworker’s diary','A recent textbook','A museum summary','Firsthand accounts are primary sources.'],
  ['You want residents’ views on a new bus line. Which sample is strongest?','A random sample across neighborhoods','Only your friends','Only people at City Cabs','Including different neighborhoods reduces selection bias.'],
  ['Two things rise together. What can we conclude directly?','They are correlated','One caused the other','The change is permanent','An association alone does not prove causation.']
 ],
 Business:[
  ['A meal sells for $15. Variable cost is $9. Contribution per sale?','$6','$9','$24','Contribution is the price minus variable costs.'],
  ['Your supplier cannot cut the price. What else could add value?','Longer payment terms','Repetition of your first offer','Refusing all future orders','Negotiating terms can improve cash flow.'],
  ['Monthly fixed costs are $300. Each sale contributes $10. Break-even volume?','30 sales','10 sales','300 sales','Divide fixed costs by the contribution per sale.']
 ],
 'Culinary Arts':[
  ['A tray costs $48 and serves eight guests. Cost per portion?','$6','$8','$4','Divide the tray cost by the portions it yields.'],
  ['A sauce tastes rich but flat. What balances the richness?','A little acidity','More cooking oil','Another layer of cream','Acidity can brighten a rich flavor.'],
  ['A recipe for eight calls for 200 g of flour. How much for twelve?','300 g','250 g','400 g','Scale each ingredient by 12 divided by 8.']
 ],
 'Health Sciences':[
  ['Which figure lets us compare communities of different sizes?','A rate per 1,000 residents','A raw count','Total spending alone','Rates account for population size.'],
  ['Patients working daytime shifts miss appointments. What addresses that barrier?','Evening appointments','Shorter opening hours','Higher missed-visit fees','Service hours affect access to care.'],
  ['A survey reached 80 of 200 households. What was the response rate?','40%','20%','80%','80 divided by 200 is 0.4.']
 ],
 'Fine Arts':[
  ['In a painting, what is value?','How light or dark a color is','The size of its frame','The purity of a pigment','Value describes relative lightness.'],
  ['Which change makes an area a stronger focal point?','More local contrast','Less separation from the background','Identical tones throughout','Contrast can direct the viewer’s eye.'],
  ['What does registration mean when printing multiple colors?','Aligning successive layers','Changing the paper texture','Mixing a gradient','Registration makes each layer line up.']
 ],
 Engineering:[
  ['What is a design constraint?','A limit on the solution','An optional flourish','A sales slogan','Limits such as cost and size guide design choices.'],
  ['Which property describes resistance to bending?','Stiffness','Transparency','Color','Stiffness measures resistance to deformation.'],
  ['A 1:20 model is 15 cm long. How long is the original?','3 m','30 m','75 cm','A scale factor of 20 gives 300 cm.']
 ]
};
function courseState(v){
 if(!v||typeof v!=='object')return null;let dept=own(programs,v.dept)?v.dept:'General Studies';
 return{dept,deptSkill:programs[dept][0],grad:!!v.grad,credits:int(v.credits,0,0,999),started:int(v.started,1),balance:int(v.balance,0,0,600),due:int(v.due,0),exam:!!(v.exam||v.grad),examDay:int(v.examDay),grades:arr(v.grades).slice(-40).map(q=>({day:int(q.day,1),label:text(q.label,'Class',50),score:int(q.score,70,0,100),credits:int(q.credits,0,0,6)})),attended:classTimes.map((_,i)=>int(v.attended?.[i])),prep:num(v.prep,16,0,100),standing:num(v.standing,38,0,100),club:own(societies,v.club)?v.club:'',meeting:int(v.meeting),partner:cohort.some(q=>q[0]===v.partner)?v.partner:'',project:int(v.project,0,0,3),projectDay:int(v.projectDay),help:int(v.help),debate:int(v.debate),bursary:!!v.bursary,log:arr(v.log).map(s=>text(s,'',120)).slice(-15),review:int(v.review)}
}
const schoolDay=(day=G.day)=>mod(day-1,7)<5;
const onCampus=()=>p.lot==='college'&&serviceOpen(L.college)&&!G.access?.forced;
const studentList=()=>cohort.map(([id])=>G.people[id]).filter(a=>a&&a!==p&&!a.dead&&!a.ward&&!a.down);
const activeStudents=()=>studentList().filter(a=>a.lot==='college'&&!a.ride);
const faculty=()=>G.people.sam!==p&&!G.people.sam.dead&&!G.people.sam.ward?G.people.sam:null;
const average=u=>u.grades.length?Math.round(u.grades.reduce((n,g)=>n+g.score,0)/u.grades.length):0;
function campusLog(u,t){u.log.push('D'+G.day+' · '+t);u.log=u.log.slice(-15)}
function enrollUni(dept,plan){
 if(G.uni||!own(programs,dept))return;
 if(!spend(plan?150:600,'Westgate tuition'))return;
 let u=courseState({dept,started:G.day,balance:plan?450:0,due:plan?G.day+3:0});G.students[p.id]=G.uni=u;
 campusLog(u,'Enrolled in '+dept+'.');msg('Westgate University','Welcome to '+dept+'. Join us in the lecture hall at 09:00, 13:00 or 17:00 on weekdays. Use your phone to check classes and study.');
 moodlet('focused','My first term at Westgate.',8,59,p,true);Sound.play('cash');syncNPCs(true);replace('uni',{});toast('Enrollment confirmed · '+dept,'var(--green)')
}
function payTuition(u,n=150){
 let v=Math.min(n,u.balance);if(!v||!spend(v,'Westgate tuition'))return;
 u.balance-=v;u.due=u.balance?Math.max(G.day,u.due)+3:0;campusLog(u,'Paid '+money(v)+' tuition.');if(!graduate(u))redraw(true)
}
function campusDay(){
 for(let [id,u] of Object.entries(G.students)){
  if(!u||u.grad)continue;let person=G.people[id];if(!person||person.dead)continue;
  if(u.balance&&G.day>=u.due){
   if(G.cash>=150){spend(150,'Tuition installment');u.balance-=150;u.due=u.balance?G.day+3:0;msg('Bursar',person.f.name+' · $150 installment paid. Outstanding: '+money(u.balance))}
   else msg('Bursar','Your installment is overdue. You can still study, but new credits are on hold. Pay at University → Record.')
  }
  u.prep=Math.max(0,u.prep-4);if(schoolDay(G.day-1)&&G.day>u.started+1&&!u.attended.includes(G.day-1)){u.standing=cl(u.standing-3,0,100);campusLog(u,'Missed a full day of classes. Standing −3.')}
  if(u.partner&&G.people[u.partner].dead){u.partner='';u.project=0}
  if(u.partner&&u.project<3&&G.day-u.projectDay===3){relation(u.partner,id).tension+=6;msg(G.people[u.partner].f.name,'We haven’t worked on the project in days. Let’s make time this week.')}
  if(id===p.id&&schoolDay())msg('Westgate University',programs[u.dept][2]+' at 09:00. '+(u.partner?'Meet your partner to work on your project.':'Find a partner in your cohort.'));
 }
}
function graduate(u){
 if(u.grad||u.credits<30||!u.exam||u.balance>0||average(u)<60)return false;
 u.grad=true;closeAll();badge('Westgate graduate');transact(800,'Graduation grant',true);compliance(6);campusLog(u,'Graduated with a '+average(u)+'% average.');msg('Westgate University','Degree conferred: '+u.dept+'. Receive a 25% pay premium in a matching career or 10% in other career tracks.');moodlet('confident','I earned my degree in '+u.dept+'.',24,91,p,true);banner('Class of Westgate',u.dept+' · $800 graduation grant',3200);saveGame(AUTO,true);return true
}
function nextClass(u){
 for(let d=0;d<=7;d++)if(schoolDay(G.day+d))for(let i=0;i<classTimes.length;i++){
  let row=classTimes[i];if(!d&&(u.attended[i]===G.day||G.h>=row[3]-.15))continue;
  return{i,day:G.day+d,name:row[1],hours:Math.max(0,d*24+row[2]-G.h),start:row[2]}
 }
}
function attendClass(i){
 let u=G.uni,slot=classTimes[i];if(!u||u.grad||!onCampus()||!schoolDay()||u.attended[i]===G.day||G.h<slot[2]||G.h>=slot[3]-.15||G.heat)return;
 let topic=mod(i+G.day-u.started,3);
 let question=classData[u.dept][topic];
 let order=[1,2,3],offset=int(rnd(0,2));order=order.slice(offset).concat(order.slice(0,offset));
 show('lesson',{i,topic,order,question})
}
function finishLesson(o,answer){
 let u=G.uni,slot=classTimes[o.i],today=G.day;if(!u||u.grad||u.attended[o.i]===today||!onCampus())return;
 let peers=activeStudents(),prof=faculty(),k=o.i===0?'logic':u.deptSkill,ok=answer===1,late=cl((G.h-slot[2])*.5,0,1),credits=slot[4]-(late>.67?1:0),time=slot[3]-G.h;
 let score=int(36+readiness()*.18+u.prep*.18+p.skills[k]*1.45+(ok?31:0)-late*12+(u.partner?3:0),72,28,100);
 if(score<50)credits=0;
 u.attended[o.i]=today;u.credits+=credits;u.grades.push({day:today,label:programs[u.dept][o.topic+2],credits,score});u.standing=cl(u.standing+(ok?4:1),0,100);u.prep=cl(u.prep-11,0,100);
 for(let a of peers){changeRel(a,a.id===u.partner?5:2);skill(u.deptSkill,.21,a);changeNeed({energy:-6,social:10},a);a.bio.stress=cl(a.bio.stress+4,0,100)}
 if(prof)changeRel(prof,ok?5:1);
 changeNeed({energy:-time*5,fun:-4,social:14});skill(k,ok?.72:.34);stress(ok?-4:5);moodlet(ok?'focused':'inspired',ok?'My answer made sense in class.':'I learned from a mistake in class.',5,43,p,true);
 closeAll();advance(time);if(graduate(u))return;
 show('lessonResult',{title:slot[1],score,credits,ok,line:o.question[4],people:peers.length});saveGame(AUTO,true)
}
function studyCourse(){let u=G.uni;if(!u||u.grad||G.heat||G.rideJob||G.task?.time)return;let quiet=['home','college','library'].includes(p.lot),v=(quiet?27:18)*(readiness()<38?.66:1);u.prep=cl(u.prep+v,0,100);skill(u.deptSkill,.28);changeNeed({energy:-5,fun:-3});advance(1);toast('Reviewed class notes · '+Math.round(u.prep)+'% prepared','var(--green)');redraw(true)}
function uniExam(){
 let u=G.uni;if(!u||u.grad||!onCampus()||u.exam||G.day===u.examDay||u.credits<12)return;
 const order=[0,1,2].sort(()=>Math.random()-.5);show('exam',{q:0,correct:0,order,choices:order.map(()=>[1,2,3].sort(()=>Math.random()-.5))})
}
function examAnswer(o,choiceID){
 if(choiceID===1)o.correct++;if(++o.q<3){redraw();return}
 let u=G.uni,pass=o.correct>=2,score=int(o.correct*30+u.prep*.1,0,0,100),credits=pass?6:0;
 u.examDay=G.day;u.exam=pass;u.credits+=credits;u.grades.push({day:G.day,label:'Midterm',score,credits});u.prep=0;stress(pass?-16:12);campusLog(u,pass?'Midterm passed.':'Midterm failed. Retake tomorrow.');closeAll();advance(1.4);if(!graduate(u))show('lessonResult',{title:'Midterm',score,credits,ok:pass,line:o.correct+' of 3 correct. '+(pass?'The exam requirement is complete.':'Review your subject notes and retake on another day.')});
}
function campusRoute(){if(!p.lot&&distanceToLot(p,L.college)<8&&!p.ride){enterLot('college');if(p.lot==='college')return}openMap('college')}
function waitClass(next){
 let fn=()=>{closeAll();if(p.lot&&p.lot!=='college')exitLot();advance(next.hours+.001);if(!G.over)show('uni',{})};
 if(next.day>G.day)confirmBox('Wait overnight?',days[(next.day-1)%7]+' at '+clock(next.start)+'. This advances time without sleeping. Rent, work and check-ins still apply.',fn,'Wait until class');else fn()
}
function joinSociety(id){
 let u=G.uni,old=u.club;if(old===id)return;
 for(let a of studentList()){let d=DEF[a.id];if(d.club===id)changeRel(a,5);if(d.club===old)changeRel(a,-3)}
 u.club=id;campusLog(u,'Joined '+societies[id][0]+'.');toast('Member · '+societies[id][0],'var(--green)');redraw(true)
}
function clubMeeting(){
 let u=G.uni,club=societies[u.club];if(!club||!onCampus()||u.meeting===G.day)return;
 let group=activeStudents().filter(a=>DEF[a.id].club===u.club);
 if(!group.length){toast('No other members are here right now.');return}
 u.meeting=G.day;u.standing=cl(u.standing+7,0,100);skill(club[2],.58);changeNeed({social:26,fun:19,energy:-6});for(let a of group){changeRel(a,8);relation(a.id).memories++;moodlet('happy','A good society meeting.',4,42,a)}
 campusLog(u,club[0]+' · '+group.map(a=>a.f.name.split(' ')[0]).join(' & '));advance(1);toast('Society meeting · +7 standing','var(--green)');redraw(true)
}
function choosePartner(id){
 let u=G.uni,r=relation(id),a=G.people[id];if(!a||a.lot!=='college'||!onCampus())return;
 if(r.trust<13||r.tension>38||u.standing<15){toast(a.f.name+': “Let’s get to know each other first.”');return}
 if(u.partner&&u.partner!==id)changeRel(G.people[u.partner],-9);
 u.partner=id;u.project=0;u.projectDay=G.day-1;changeRel(a,6);campusLog(u,'Project partner: '+a.f.name+'.');
 for(let x of studentList())if(x!==a){let pair=relation(x.id,a.id);if(pair.trust<=-12){changeRel(x,-4);relation(x.id).tension+=6;msg(x.f.name,'I didn’t realize you two were working together. We have some history.')}else if(pair.trust>35)changeRel(x,2)}
 redraw(true)
}
function projectSession(){
 let u=G.uni,a=G.people[u.partner];if(!a||a.lot!=='college'||!onCampus()||u.project>=3||u.projectDay===G.day)return;
 if(relation(a.id).trust<5||relation(a.id).tension>55){toast('Your partner wants to talk things through first.');return}
 u.project++;u.projectDay=G.day;u.prep=cl(u.prep+21,0,100);changeRel(a,6);skill(u.deptSkill,.5);changeNeed({social:12,energy:-6});relation(a.id).memories++;
 if(u.project===3){let score=int(60+u.standing*.24+relation(a.id).trust*.2,73,50,100);u.credits+=4;u.grades.push({day:G.day,label:'Group project',score,credits:4});campusLog(u,'Submitted a joint project with '+a.f.name+'.');msg('Westgate University','Project accepted · '+score+'% and 4 credits.');toast('Project submitted · +4 credits','var(--green)')}
 else toast('Team progress · '+u.project+'/3 sessions','var(--green)');advance(1.2);if(!graduate(u))redraw(true)
}
function cohortEvent(a,b,topic){
 let u=G.uni;if(!a||!b||u.debate===G.day)return;
 let r=relation(a.id,b.id),friction=r.trust<10||r.tension>20;
 let question=friction?a.f.name+' thinks '+b.f.name+' has been taking credit for their work. Both want you on their side.':a.f.name+' and '+b.f.name+' are preparing a showcase. One presentation slot is left. Who should take it?';
 const decide=(side)=>{
  let fair=!side,skilled=p.skills.social>2||trait('empathetic')||u.standing>53;
  let delta=fair?(skilled?12:6):-9;r.trust=cl(r.trust+delta,-100,100);r.tension=cl(r.tension-delta,0,100);
  changeRel(a,fair?5:side===a?12:-9);changeRel(b,fair?5:side===b?12:-9);
  u.debate=G.day;u.standing=cl(u.standing+(fair?6:-4),0,100);skill('social',.36);stress(fair&&skilled?-4:6);
  let t=fair?'Agreed on a shared presentation.':'Backed '+side.f.name+'. '+(side===a?b:a).f.name+' felt excluded.';campusLog(u,t);msg('Cohort chat',t);advance(.5);back();toast(t)
 };
 show('campusChoice',{title:topic,question,choices:[[friction?'Mediate':'Split the time','Build common ground',()=>decide(null)],...([a,b].map(q=>['Back '+q.f.name,'Stronger bond · risk a falling out',()=>decide(q)]))]})
}