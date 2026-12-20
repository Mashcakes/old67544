// Fictional Palmera credentials. Record only issue dates and flags — never
// ask for a real name, document image, address or Social Security number.
const licenseNames={D:'Passenger car',M:'Motorcycle',B:'Commercial',P:'For-hire passenger'};
const licenseTypes=Object.keys(licenseNames);
const termText=t=>t?(t<G.day?'Expired day '+t:'Valid through day '+t):'Not issued';
function credentialData(g,id,f){
 const person=g.people[id],b=person?.f?.background,age=person?.f?.age||26;
 const experience=['repair','rider','transit','courier'].includes(b)||person?.f?.trait==='wheelman';
 const chance=experience?1:age<20?.66:age<24?.82:age>=78?.81:.94;
 const issued=own(f,'license')?int(f.license):rng(g.seed*29+id.length*321+age)()<chance?g.day+27:0;
 const endorsements=Array.isArray(f.endorsements)?licenseTypes.filter(k=>k!=='D'&&f.endorsements.includes(k)):!issued?[]:b==='transit'&&age>=21?['B','P']:b==='rider'?['M']:[];
 const hiring={},lessons={},passed={},dependents={};
 for(const k of licenseTypes){lessons[k]=int(f.lessons?.[k]);passed[k]=int(f.passed?.[k])}
 for(const k of Object.keys(careers))if(f.hiring?.[k]){const a=f.hiring[k];hiring[k]={merit:int(a.merit,0,0,30),expires:num(a.expires),retry:int(a.retry)}}
 for(const [k,v] of Object.entries(f.dependents||{}))if(/^child\d{1,4}$/.test(k))dependents[k]=int(v);
 return {card:int(f.card),social:int(f.social),address:f.address&&L[f.address]?f.address:f.card?g.property.home:'',voted:int(f.voted),proof:int(f.proof),license:issued,endorsements,lessons,passed,hiring,dependents,suspended:int(f.suspended),revoked:int(f.revoked),appealed:int(f.appealed),points:int(f.points,0,0,120),lastPoint:int(f.lastPoint)}
}
function driverClass(c){return !c||lightRide(c)?'':motorCycle(c)?'M':c.type===9?'P':[11,17,18].includes(c.type)?'B':'D'}
function qualified(k='D',a=residentCard()){
 return !k||!!(a.license>=G.day&&a.suspended<=G.day&&!a.revoked&&(k==='D'||a.endorsements.includes(k)))
}
function statusLicense(a=residentCard()){
 return a.revoked?'Revoked · retest required':a.suspended>G.day?'Suspended through day '+(a.suspended-1):termText(a.license)
}
function licenseList(a){return a.license?['D',...a.endorsements].join(' · '):'No license'}
function driverNotice(c){
 const k=driverClass(c);return qualified('D')?'Class '+k+' required · see Driving School':statusLicense()+' · visit the DMV'
}
function addDemerits(amount,id=p.id){
 const owner=G.house.includes(id)?id:p.id,active=owner===p.id;
 const a=active?residentCard():G.municipal.people[owner];if(!a)return;
 const previous=active?G.points:a.points;a.points=cl(previous+amount,0,120);a.lastPoint=G.day;
 if(active){G.points=a.points;G.local.lastPoint=G.day}
 if(a.points>=5&&!a.revoked){
  a.revoked=G.day;a.suspended=0;a.appealed=0;a.passed={};a.lessons={};a.endorsements=[];
  msg('Palmera DMV',G.people[owner].f.name+' · Driving privileges revoked. Complete a new Class D course and apply for reinstatement from day '+(G.day+3)+'.');recordCase('DMV','Driving privileges','Revoked · '+a.points+' points')
 }else if(previous<3&&a.points>=3&&!a.revoked){
  a.suspended=G.day+2;msg('Palmera DMV',G.people[owner].f.name+' · Your license is suspended until day '+a.suspended+'. Five points trigger revocation.');recordCase('DMV','Temporary suspension','Eligible again day '+a.suspended)
 }
}
function walletLink(){
 const a=residentCard(),need=!a.card?'Get your resident ID':!a.social?'Get your Social Security card':!qualified('D')?statusLicense(a):'ID · Social Security · Class '+licenseList(a);
 return tile('file','Documents',need,()=>show('credentials'))
}
V.homeGarage=()=>{
 const home=homeLot(),b=home.apron,inside=p.lot===home.id,local=!!b&&(inside||!p.lot&&dist(p,b)<=10),busy=G.heat||G.rideJob||exchange||!local;
 const fleet=G.cars.filter(c=>c.own&&(c.stored||!c.removed&&homeBay(c)));
 const rows=fleet.map(c=>{
  const stowed=c.stored,locked=busy||inOtherUse(c)||stowed&&!!p.ride||!stowed&&abs(c.s)>.4;
  return tile('car',CAR[c.type].n,(stowed?'Inside · retrieve at driveway':'In driveway · store inside')+' · '+Math.round(c.hp)+'% condition',()=>{
   if(locked||!c.own||inOtherUse(c))return;
   if(!stowed)return storeFromDrive(c);
   if(inside)exitLot();summon(c,0)
  },tag(stowed?'Retrieve':'Store',locked?'':'good'),!!locked)
 }).join('');
 return panel('Home garage',esc(home.n),`<div class="stack">${rows||'<div class="note">There are no vehicles in your garage or driveway.</div>'}</div><p>Stop inside the marked driveway to store a vehicle. Keep the sidewalk and curb cut clear.</p>`+btn('Vehicles',()=>show('vehicles'),'fill',false,'car'),btn('Back',back,'primary fill'),'narrow','home')
};
function licenseLink(c){
 const k=driverClass(c);if(!k)return '';
 return tile('file','Driving record',qualified(k)?'Class '+k+' · '+statusLicense()+' · '+G.points+' pts':driverNotice(c),()=>show('credentials',{focus:k}))
}
function registryLink(id,n,line,tail=''){return tile(id==='drivingSchool'||id==='motorOffice'?'car':'file',n,line,()=>show('municipal',{id}),tail)}
function licensePanel(a){
 return `<div class="city-id"><div class="between"><small>PALMERA · DRIVER RECORD</small>${tag(a.license?'Class '+licenseList(a):'No class',qualified('D')?'good':'gold')}</div><div class="driver-name">${portrait(p)}<div><strong>${esc(p.f.name)}</strong><span>${statusLicense(a)}</span></div></div><div class="record-base"><span>${G.points} driving point${G.points===1?'':'s'}</span><span>${a.warnings} warning${a.warnings===1?'':'s'}</span></div></div>`
}
V.credentials=o=>{
 const a=residentCard(),focus=licenseTypes.includes(o.focus)?o.focus:'';
 let html=licensePanel(a);
 if(focus&&!qualified(focus))html+=`<div class="note">${licenseNames[focus]} · Class ${focus} required. ${!qualified('D')&&focus!=='D'?'Restore or earn Class D first.':'Complete training and file at the DMV.'}</div>`;
 const status=n=>tag(n?'Issued':'Needed',n?'good':'gold');
 html+=`<h3>Identity & employment</h3><div class="stack">${registryLink('civicHall','Resident ID',a.card?'Filed day '+a.card+' · '+(a.address===homeId()?esc(homeLot().n):'Update your address'):'City Hall · free photo ID',status(a.card))}${registryLink('socialOffice','Social Security card',a.social?'Employment verified · day '+a.social:'Bring your resident ID to North Quay',status(a.social))}</div>`;
 html+=`<h3>Licenses & permits</h3><div class="stack">${registryLink('motorOffice','DMV','Licenses, registration and reinstatement')}${registryLink('drivingSchool','Driving school','Class D · M · B · P · closed practice range')}${tile('scales','Tickets and hearings','Court dates, points and payment options',()=>show('reports',{}))}${tile('shield','Personal licenses',validTier()?papers[validTier()].name+' · '+dayStamp(locker().until):'Check eligibility at a licensing counter',()=>show('gear',{tab:'papers'}))}</div>`;
 return panel('Documents','Resident wallet · Day '+G.day,html,btn('Back',back)+btn('All offices',()=>show('municipal'),'grow primary',false,'map'),'narrow','file')
};
function identityServices(a,offer){
 if(a.card&&!a.address)a.address=homeId();
 if(a.card&&a.address!==homeId())offer('home','Change address','Update your residency record','notes',.2,0,()=>{a.address=homeId();return 'Address updated'});
 if(a.card&&a.address===homeId())offer('file','Proof of residence','Certified address record · 14 days','notes',.15,0,()=>{a.proof=G.day+13;return 'Proof added to your record'},a.proof>=G.day?'Valid through day '+a.proof:'');
 return registryLink('socialOffice','Social Security office',a.social?'Employment record and family filings':'Next: apply for your employment card')
}
function documentOffice(l,offer,once){
 const a=residentCard();if(l.id==='drivingSchool')return drivingCourses(a,offer);
 const verified=a.card&&(!a.address||a.address===homeId());
 const issue=()=>{if(!a.card||a.social)return;a.social=G.day;logMemory('Social Security record verified.','confident');msg('Social Security','Your card is in Inventory → Documents. You can now sign employment offers.');return 'Social Security card issued'};
 let extra=`<div class="resident-pass"><small>RESIDENT RECORDS</small><b>${esc(p.f.name)}</b><span>${a.social?'Social Security card · issued day '+a.social:'Awaiting identity verification'}</span></div><p>Your character’s record is fictional. No real numbers or personal details are needed.</p>`;
 if(!a.social)offer('file','Get Social Security card','Verify identity and sign your record','notes',.4,0,issue,!a.card?'Get a resident ID first':!verified?'Update address at City Hall':'');
 if(!verified)extra+=registryLink('civicHall','City Hall',a.card?'Update address':'Free resident ID');
 if(a.social){
  once('job','earnings','Earnings statement','Review the household’s lifetime receipts','notes',.2,()=>{msg('Earnings desk',money(G.stat.earned)+' earned to date · '+G.stat.shifts+' career shifts.');return 'Statement in Messages'});
  G.children.forEach((c,i)=>{const k='child'+i;offer('baby','Dependent · '+esc(c.name||'Child '+(i+1)),'Link a registered child to the household','notes',.32,0,()=>{a.dependents[k]=G.day;skill('parenting',.2);return 'Dependent recorded'},!c.registered?'Visit Vital Records':a.dependents[k]?'Recorded day '+a.dependents[k]:'')});
  if(G.children.some(c=>!c.registered))extra+=registryLink('vitalRecords','Vital Records','Register a birth or adoption');
  extra+=tile('job','Find an opening','See current interviews and offers',()=>show('work',{tab:'jobs'}))
 }
 return extra
}
function docsMissing(a){return !a.card?'Resident ID required':!a.social?'Social Security card required':a.address&&a.address!==homeId()?'Update address at City Hall':''}
function paperwork(a){return docsMissing(a)?walletLink():''}
function motorDesk(a,offer){
 let extra=licensePanel(a)+`<p>Three points suspend driving for two city days. Five revoke your license. Only settled or overdue moving tickets count. Basic liability cover is included in registration.</p>`;
 const blocked=docsMissing(a),locked=a.suspended>G.day;
 const process=(k,retest=false)=>{
  if(docsMissing(a)||a.suspended>G.day||!a.passed[k]||a.passed[k]<G.day)return;
  if(k==='D'){
   if(retest){G.points=a.points=0;a.lastPoint=G.local.lastPoint=G.day;a.revoked=0}
   a.license=G.day+27;a.suspended=0
  }else if(!a.endorsements.includes(k)&&qualified('D'))a.endorsements.push(k);
  a.passed[k]=a.lessons[k]=0;correctTicket('license');recordCase('DMV',licenseNames[k],'Class '+k+' issued');return 'Class '+k+' · '+termText(a.license)
 };
 if(!a.license||a.revoked){
  const rev=!!a.revoked,earliest=a.revoked+3;
  offer('file',rev?'Reinstate Class D':'Issue Class D license','Passenger vehicles · 28 days','photo',.42,rev?55:24,()=>process('D',rev),blocked||(rev&&earliest>G.day?'Reapply day '+earliest:!(a.passed.D>=G.day)?'Pass the Class D road test':''))
 }else{
  offer('file','Renew driver license','All current classes · extend 28 days','photo',.42,35,()=>{a.license=Math.max(a.license,G.day-1)+28;correctTicket('license');return 'Renewed through day '+a.license},blocked||(locked?statusLicense(a):a.license>G.day+6?'Renew in the last 7 days':''));
  for(const k of ['M','B','P'])if(!a.endorsements.includes(k))offer('car','Add Class '+k+' · '+licenseNames[k],'Expires with your base license','notes',.25,18,()=>process(k),blocked||(!qualified('D')?'Active Class D required':!(a.passed[k]>=G.day)?'Driving school test required':''))
 }
 extra+=paperwork(a)+registryLink('drivingSchool','North Quay Driving School','Written lessons and road tests · all classes');
 if(locked||a.revoked)extra+=tile('scales','Review driving record','Get advice or contest pending citations',()=>show('legal'));
 return extra
}
// Administration of existing fictional permits only. The original eligibility,
// expiry, legal barriers and custody outcomes still apply at completion.
function filePermit(t,renewal){
 const paper=papers[t],site=p.lot;if(!deskHere()||licenseBlock(t)||p.q.length)return;
 const label=renewal?'Renew personal license':'Review application';
 guardTime(.35,()=>livedStep('notes',label,.35,paper.fee,closestFixture(['counter','desk']),{category:'service',title:label,speaker:'Registry clerk',parts:['Verify ID','Review record','Sign decision'],motions:['speaking','notes','photo'],lines:['Let me confirm your identity.','I’m reviewing the city record.','Please check the expiration date.']},()=>{
  if(p.lot!==site||!deskHere()||licenseBlock(t)||!spend(paper.fee,paper.name))return toast('Application could not be completed.');
  const f=locker();f.tier=t;f.until=(renewal?Math.max(now(),f.until):now())+24*(t===1?14:28);recordCase('License',p.f.name,paper.name+' · until '+dayStamp(f.until));msg('Palmera registry',paper.name+' issued until '+dayStamp(f.until)+'.');saveTimer=39;show('credentials')
 }))
}
