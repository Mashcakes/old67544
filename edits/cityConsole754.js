function read754(v){return {street:num(v?.street,1,.1,4),wages:num(v?.wages,1,.25,4),savings:num(v?.savings,1,0,10),hold:v?.hold===true}}
const rules754=()=>G.local.balance754??=read754();
function clear754(){
 clearHeat();G.local.bolos=[];refreshBulletins();for(const e of G.local.log)if(e.player===p.id)e.pending=false
}
function settings754(o,labels){return Object.entries(labels).map(([key,n])=>toggle(n,!!G.flags[key],v=>{G.flags[key]=v;refresh685(o)})).join('')}
function reroute754(o,t){o.atlas753={zoom:4.8,to:point753(t),off:{x:t.x-MAP_CENTER,z:t.z-MAP_CENTER},bring:!!car()}}
function crime754(o,{quick}){
 const area=district(outside().x,outside().z),r=streetRisk(),v=rules754(),off=!G.flags.streetLife;
 const options={all:'Any opportunity',property:'Vehicles & property',shop:'Store or building',personal:'Personal encounter',trade:'Illicit exchange'};
 const near=()=>{
  const type=o.event754||'all',pick=s=>type==='all'||(type==='property'?s.property||s.driverCar:type==='shop'?s.store:type==='trade'?s.partner:s.target||s.victim);
  if(!G.flags.streetLife||scene||inFacility()||p.lot&&!incidentRoom(L[p.lot])||!liveIncident(!!p.lot,pick))o.log754='No eligible encounter here. Try a different time, location or category.';
  else{sceneChance=0;streetWait=worldTime+9;closeAll();toast('Street scene · '+scene.kind)}
 };
 const far=()=>{const n=G.local.seq;backgroundIncident(now());o.log754=G.local.seq>n?'Across town · '+G.local.log.at(-1).kind:'No eligible encounter across town.'};
 let h=group371(esc(area),r.label+' risk · '+r.crowd+' nearby · '+(crewTerritory(area)?.name||'No controlling crew'),
 settings754(o,{streetLife:'Street incidents',biasStories:'Bias & unwanted attention'})+
 pack371(v,[['street','Event rate ×',4,.1,1]])+action371(quick('Normal rate',()=>v.street=1,'clock'),quick('Quiet streets',()=>v.street=.25,'eye'),quick('Busy streets',()=>v.street=2.5,'bolt')));
 h+=group371('Scene test','Uses residents already nearby. They can change their minds or walk away.',pick371(o,'event754','Encounter',options,o.event754||'all')+
 action371(quick('Start nearby',near,'pin',off||!!scene),quick('Across town',far,'map',off),quick('End scene',()=>{finishScene();o.log754='Scene ended. Filed reports remain.'},'check',!scene))+receipt685(o.log754));
 h+=debug745(quick);
 const list=walkers.filter(w=>!w.gone&&!w.dead&&!minor662(w)&&w.f&&recordOf(w)?.life743&&personKey(w)).sort((a,b)=>dist(a,outside())-dist(b,outside()));
 const a=list.find(w=>personKey(w)===o.actor754)||list[0];
 if(a){
  const l=citizen(a),t=l.life743,who=personKey(a),key=crewIndex(t.crew);
  h+=group371('Resident behavior',esc(history743[t.past])+' · '+esc(t.work&&L[t.work]?L[t.work].n:l.dayJob||'Off duty'),
   pick371(o,'actor754','Street resident',Object.fromEntries(list.map(w=>[personKey(w),w.f.name+' · '+usDistance44(dist(outside(),w))])),who)+
   select('Crew affiliation',key<0?'':t.crew,{'':'Independent',...labels754()},k=>{t.crew=crewIndex(k)<0?'':k;refresh685(o)})+
   pack371(l,[['restraint','Restraint',1,0,2],['temper','Temper',1,0,2],['stress','Stress'],['cash','Cash',100000]])+
   action371(quick('Settle down',()=>{l.temper=.2;l.restraint=.9;l.stress=10},'care'),quick('Under pressure',()=>{l.temper=.85;l.restraint=.22;l.stress=78},'bolt'),jump685(o,'teleport753','Locate',()=>reroute754(o,{...coords(a),n:a.f.name}))))
 }
 const events=G.local.log.slice(-4).reverse().map(e=>timeFact(e.kind,e.status||'Open')).join('');
 return h+group371('Police record',G.local.bolos.length+' bulletins · '+G.fines.length+' unpaid fines. Clearing a search does not remove convictions.',events+action371(quick('Clear wanted',clear754,'shield',inFacility()),jump685(o,'patrol547'),jump685(o,'gang754')))
}
function labels754(){return Object.fromEntries(syndicates.map(c=>[c.key,c.name]))}
function enlist754(a,c){
 const i=crewIndex(c.key);if(i<0||!a||a.f.age<18)return;
 const who=orgContact(c),m=G.network.members[a.id]={key:c.key,joined:G.day,rep:20,completed:0,receipts:0,spent:0,seen:[0,0,0],goods:stockNumbers(),notes:[],order:null};
 m.goods[i]=1;G.cool['induct_'+a.id]=G.cool['joined_'+a.id]=1;delete G.cool['break_'+a.id];
 if(who&&who!==a)relation(who.id,a.id).met=true;
 crewHistory(m,'Joined '+c.name+' · '+rankName(m)+'.');return m
}
function changeCrew754(o,c){
 const before=memberFile(),label=c?'Join '+c.name:'Leave crew';
 const commit=()=>{
  if(before!==memberFile())return;
  if(before){clearOrder(before);delete G.network.members[p.id];clearRoleNavigation('crew');loadoutKey()}
  if(c)enlist754(p,c);o.note754=c?'Joined '+c.name+'.':'Left the crew.';refresh685(o)
 };
 if(!before)return commit();
 confirmBox(label+'?','This removes your current standing, stock and open deal. It does not change any police records.',()=>{back();commit()},label)
}
function gang754(o,{quick}){
 const i=crewIndex(o.crew754),c=i<0?crewOf()||syndicates[0]:syndicates[i],m=memberFile(),active=crewOf(),site=L[c.base];
 const choose=select('Crew',c.key,labels754(),k=>{o.crew754=k;delete o.note754;refresh685(o)});
 let h=group371('Membership',active?active.name+' · '+rankName(m)+' · '+m.rep+' standing':'Not affiliated',choose+timeFact('Base',site.n)+timeFact('Territory',territoryText124(c))+
  action371(btn('Join '+c.name,()=>changeCrew754(o,c),'small primary',active===c||inFacility()||p.f.age<18,'flag'),btn('Leave crew',()=>changeCrew754(o,null),'small',!m||inFacility()),jump685(o,'teleport753','Find base',()=>reroute754(o,site)))+receipt685(o.note754));
 if(m){
  h+=group371(active.name+' · standing',m.order?'Active deal · '+wares[m.order.item].special:'No active deal',
   pack371(m,[['rep','Standing'],['completed','Deals completed',9999]])+
   action371(...[15,45,80].map((n,i)=>quick(['Associate','Regular','Partner'][i],()=>orgNews(m,n-m.rep),'star')),quick('Refresh offers',()=>{m.seen=[0,0,0];o.note754='Today’s offers are available again.'},'clock',!!m.order),quick('Cancel deal',()=>clearOrder(m),'back',!m.order)));
  const items=wares.map((v,i)=>[i,v.special]).filter(([i])=>!wares[i].effect746||p.f.age>=21),k=items.some(([i])=>i===+o.good754)?+o.good754:0;
  const adjust=delta=>{m.goods[k]=cl(m.goods[k]+delta,0,12);loadoutKey()};
  h+=group371('Crew supplies',stockTotal(m)+' / 12 lots carried · '+m.goods[k]+' selected',pick371(o,'good754','Item',Object.fromEntries(items),k)+
   action371(quick('Add lot',()=>adjust(1),'plus',stockTotal(m)>=12),quick('Remove lot',()=>adjust(-1),'back',!m.goods[k]),btn('My crew',()=>show('crew',{}),'small',false,'flag')))
 }
 const here=district(outside().x,outside().z),wards=G.network.wards124,options=['Downtown',...wards.map(r=>r.area)],area=options.includes(o.zone754)?o.zone754:options.includes(here)?here:c.districts[0];
 const row=wards.find(q=>q.area===area),points=row?.points||G.network.district;
 const set=(values,line)=>{values.forEach((n,i)=>points[i]=n);if(row){row.last=G.day;row.line=line}o.note754=area+' · '+line};
 return h+group371('Territory','Lead: '+(crewTerritory(area)?.name||'Contested'),pick371(o,'zone754','District',Object.fromEntries(options.map(k=>[k,k])),area)+
 pack371(points,syndicates.map((v,i)=>[i,v.name]))+action371(quick('Lead · '+c.name,()=>set(syndicates.map(v=>v===c?80:18),c.name+' took the lead.'),'flag'),quick('Contest',()=>set([40,40,40],'No clear lead.'),'people'),quick('Reset territory',()=>set(row?.prior||[10,10,10],'Starting influence restored.'),'back'),jump685(o,'crime754')))
}
function economy754(o,{quick}){
 const v=rules754(),cost=houseCost91().total,job=p.job,role=careers[job?.id];
 const market=(prices,pay)=>{G.market=prices;v.wages=pay};
 const h=group371('Local economy','1.00 is the normal rate. Existing receipts, loans and orders keep their original terms.',
 pack371(G,[['market','Price index',1.65,.68,2]])+pack371(v,[['wages','Shift pay ×',4,.25,2],['savings','Savings interest ×',10,0,1]])+
 toggle('Hold prices overnight',v.hold,b=>{v.hold=b;refresh685(o)})+
 action371(quick('Recovery',()=>market(.93,1.18),'money'),quick('Squeeze',()=>market(1.17,.93),'clock'),quick('Reset economy',()=>{Object.assign(v,read754());G.market=1},'back'))+
 timeFact('Grocery basket',money(price('groceries','market')))+(role?timeFact('Standard shift',money(Math.round(role[4]*(1+job.level*.5)*degreeRate(role[1])*shiftMultiplier(role[1])*(perk('income')?1.2:1)))):'')+
 timeFact('Savings today',money(Math.floor(savings91())))+timeFact('Bills estimate',money(cost)));
 return h+group371('Household funds',esc(p.f.name)+' · '+esc(homeLot().n),pack371(G,[['cash','Cash',1e9],['bank','Savings',1e9],['bills','Bills',1e9]])+
 action371(quick('Add $1,000 cash',()=>G.cash=Math.min(1e9,G.cash+1000),'plus'),quick('Add $5,000 to savings',()=>bankChange(Math.min(5000,1e9-G.bank),'Debug deposit'),'money',G.bank>=1e9),quick('Clear bills',()=>G.bills=0,'check',!G.bills)))+
 group371('Businesses & supply','Edit individual shops, shareholdings, debts and delivery routes.',action371(jump685(o,'retail','Shelf stock'),jump685(o,'business'),jump685(o,'finances','Debts & investments'),jump685(o,'freight')))
}
