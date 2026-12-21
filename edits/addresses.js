// Real addresses keep their door and building ID. The household's existing
// furnishing plan and stored vehicles follow its primary residence.
const parcels=[];
const homeId=()=>G?.property?.home||'home',homeLot=()=>L[homeId()];
const ownership=l=>G?.property?.deeds[l?.id]||'';
const ownerKey=l=>['house','empty'].includes(ownership(l));
const useName={house:'Home',let:'Rented out',shop:'Business',empty:'Vacant building'};
const fitCost={house:1850,shop:1350};
function catalogParcels(){
 for(const l of blocks){
  if((l.i!==EDGE&&l.j!==EDGE&&l.seq%6!==2)||['library','clinic'].includes(l.template))continue;
  const type=['residence','loft'].includes(l.template)?'house':l.private?'empty':'shop';
  const area=district(l.x,l.z),local=areas[area]?.[1]||1;
  const base=l.template==='loft'?2580:type==='house'?4550:type==='empty'?1320:4910;
  const price=50*Math.round(base*local*local*(.89+(l.seq%13)*.03)/50);
  const {template,kind,hours,desc,symbol,col}=l;
  l.parcel={area,price,type,dues:Math.round(price*.0035),original:{template,kind,hours,desc,symbol,col,private:l.private}};
  parcels.push(l)
 }
}
function readTitles(v={}){
 const deeds={};
 for(const l of parcels){
  const use=v?.deeds?.[l.id],k=l.parcel.type;
  if(own(useName,use)&&(use===k||k==='empty'||k==='house'&&use==='let'))deeds[l.id]=use
 }
 return {deeds,home:deeds[v?.home]==='house'?v.home:'home'}
}
function applyTitles(){
 const rental=homeId()==='home';
 Object.assign(L.home,{template:rental?'home':'loft',private:!rental,symbol:rental?'H':'A',desc:rental?'Your apartment · build & buy':'Apartments for rent'});
 for(const l of parcels){
  const use=ownership(l),primary=l.id===homeId();Object.assign(l,l.parcel.original);
  if(l.parcel.type==='empty'){
   if(use==='shop')Object.assign(l,{template:'market',private:false,hours:shopHours.market,kind:'shop',desc:'Neighborhood store · shopping & supplies'});
   else if(use==='house'||use==='let')Object.assign(l,{template:'loft',kind:'home',desc:'Converted loft'});
   else l.desc='Vacant shell · ready for renovation'
  }
  if(primary){l.desc='Your home · Build & Buy';l.symbol='H';l.col=colors.home}
  else if(use){l.symbol='◆';l.col='#80e6c4'}
 }
}
const marketValue=(l,use=ownership(l))=>l.parcel.price+(l.parcel.type==='empty'&&use&&use!=='empty'?fitCost[use==='let'?'house':use]:0);
const rentalReturn=(l,use=ownership(l))=>Math.round(marketValue(l,use)*(use==='let'?.012:use==='shop'?.023:0));
const ownedLots=()=>Object.keys(G.property.deeds).map(id=>L[id]);
const titleIncome=()=>ownedLots().reduce((v,l)=>v+rentalReturn(l),0);
const dailyIncome=()=>titleIncome()+G.estates.reduce((v,i)=>v+investments[i][2],0);
const homeRate=()=>homeLot().parcel?.dues??(G.mode==='hard'?110:65);
function listingStatus(l){
 if(l.id===homeId())return 'Your home';
 const use=ownership(l);return !use?'For sale · '+money(l.parcel.price):use==='let'?'Tenant occupied':'Owned · '+useName[use]
}
function listingLink(l){
 return tile(l.kind==='home'?'home':l.parcel.type==='empty'?'build':'job',listingStatus(l),ownership(l)?'Manage property':useName[l.parcel.type]+' · View listing',()=>show('deed',{id:l.id}))
}
function propertyLink(){return tile('key','Property',homeLot().n+' · '+ownedLots().length+' owned',()=>show('property'))}
function titleArt(type){
 const home=type==='house',empty=type==='empty',roof=home?'#f49b65':empty?'#90a4b4':'#77d6bf';
 return `<svg aria-hidden="true" viewBox="0 0 154 87"><circle cx="110" cy="38" r="33" fill="#f6b573"/><path fill="#394458" d="M0 83V58h16V30h13v18h4V24h19v29h53V24h8v-7h9v16h13v17h14v33z"/><path fill="#283042" d="M8 83V47h20v36m90 0V58h22v25"/><path fill="#dec19a" d="M32 82V37h85v45z"/>
 ${home?'<path fill="#fff0cb" d="M32 41L74 15l43 26z"/><path fill="none" stroke="#eb8051" stroke-width="7" d="M25 44L74 14l50 30"/><rect x="68" y="31" width="12" height="8" fill="#506678"/>':`<path fill="${roof}" d="M27 31h95v13H27z"/><path fill="#635163" d="M29 44h91v5H29z"/>`}
 <path fill="#30394d" d="M39 54h21v16H39zm29 0h14v28H68zm22 0h20v16H90z"/><path stroke="${roof}" stroke-width="2" d="M39 62h21m30 0h20M49 54v16m51-16v16"/>
 ${!home&&!empty?'<path fill="#f5e5ca" d="M32 43h85l6 11H26z"/><path stroke="#dc6346" stroke-width="7" d="M35 43l-4 11m14-11-3 11m14-11-2 11m13-11v11m12-11v11m11-11 2 11m9-11 3 11m8-11 5 11"/>':''}
 <path fill="#224443" d="M0 84q0-12 11-10 1-9 13-7 10 0 13 11h62q2-6 8-6 2-7 10-4 0-5 13-5t15 11q10 1 9 10z"/><path stroke="#c9bc96" stroke-width="3" d="M0 84h154"/></svg>`
}
function titleHeader(l,overview=false){
 const u=ownership(l),spec=l.parcel,main=homeId()===l.id;
 const cost=G.flags.rent?money(homeRate())+(spec?' upkeep':' rent')+'/day':'Housing bills off';
 return `<div class="deed-banner"><div><small>${main?(spec?'Owned home':'Rental home'):esc(spec.area)}</small><strong>${esc(l.n)}</strong><span>${overview?esc(district(l.x,l.z))+' · '+cost:listingStatus(l)}</span></div>${titleArt(u==='let'?'house':u||spec?.type||'house')}</div>`
}
V.property=o=>{
 const group=o.tab||'house',origin=outside(),ownGroup=group==='owned';
 const lots=ownGroup?ownedLots():parcels.filter(l=>!ownership(l)&&l.parcel.type===group);
 const range=l=>Math.round(routeLen(origin,l));
 lots.sort((a,b)=>o.low?a.parcel.price-b.parcel.price:range(a)-range(b));
 const options=tabs({house:'Homes',shop:'Businesses',empty:'Vacant',owned:'Owned'},group,k=>{o.tab=k;o.find='';redraw()});
 let rows=lots.map(l=>{
  const {area,type,price}=l.parcel,u=ownership(l),returnValue=rentalReturn(l,u||type);
  return `<button class="parcel-row" data-find="${esc(foldText(l.n+' '+area+' '+l.desc+' '+useName[type]))}" ${action(()=>show('deed',{id:l.id}))}><i class="${u||type}">${ic(l.id===homeId()?'key':(u||type)==='shop'?'job':(u||type)==='empty'?'build':'home',19)}</i><span><b>${esc(l.n)}</b><small>${esc(area)} · ${fmtRoad(range(l))}</small></span><span><b class="${u?'good':G.cash>=price?'gold':''}">${u?l.id===homeId()?'Primary':useName[u]:money(price)}</b><small>${returnValue?'+'+money(returnValue)+'/day':type==='empty'&&!u?'Renovate':u?'Manage':l.template==='loft'?'Loft':'House'}</small></span>${ic('right',15)}</button>`
 }).join('');
 const top=titleHeader(homeLot(),true)+`<div class="actions">${btn('Home map',()=>openMap(homeId()),'small grow',false,'pin')}${btn('Bank',()=>show('bank'),'small grow',false,'money')}</div>`;
 return panel('Property',money(G.cash)+' cash · '+money(titleIncome())+' daily income',top+options+`<div class="parcel-sort"><span>${lots.length} ${ownGroup?'owned':'available'}</span>${btn(o.low?'Lowest price':'Nearest first',()=>{o.low=!o.low;redraw()},'small',false,'shuffle')}</div>${lots.length?directoryBar(o,'Find an address or district'):''}<div class="parcel-list">${rows||'<p>No properties here yet.</p>'}</div>${ownGroup&&homeId()!=='home'?rentOffer():''}`,btn('Back',back,'fill'),'narrow','key')
};
function rentOffer(){return tile('home','Rent at Sunset Apartments',money(G.mode==='hard'?110:65)+'/day before utilities · Move your household back',()=>changeResidence(L.home))}
function propertyUpdate(l){
 applyTitles();delete publicRooms[l.id];
 if(p.lot===l.id){p.q=[];Object.assign(p,door);G.access={id:l.id};populateRoom()}
 hudTimer=0;saveGame(AUTO,true);back();toast(l.n+' · '+listingStatus(l),'var(--green)')
}
function titleTrade(l,next,charge=0){
 const prior=ownership(l),buy=!prior,fit=prior==='empty'&&!!next,price=buy?l.parcel.price:fit?fitCost[next]:!next?-Math.round(marketValue(l)*.8):0;
 if((!next||next==='let')&&p.lot===l.id){toast('Leave the building first.');return}
 const verb=buy?'Buy':fit?next==='house'?'Convert to a home':'Open a store':!next?'Sell':next==='let'?'Rent out':'End lease';
 const details=!next?'Ownership and income end immediately.':fit?'The conversion includes all fittings.':next==='let'?'Tenants have exclusive use until you end the lease.':buy?'The title goes to your household.':'You can move in again.';
 confirmBox(verb+'?',l.n+' · '+(price<0?'Receive '+money(-price)+'. ':price>0?'Pay '+money(price)+'. ':'')+details,()=>{
  if(ownership(l)!==prior||l.id===homeId()||G.access?.forced||inFacility())return back();
  if(price>0&&!spend(price,verb+' · '+l.n))return back();
  if(price<0)transact(-price,'Property sale · '+l.n);
  if(next)G.property.deeds[l.id]=next;else delete G.property.deeds[l.id];
  if(buy)badge('Property owner');propertyUpdate(l)
 },verb)
}
function changeResidence(l){
 if(G.party||G.access?.forced||G.rideJob||G.heat||G.task?.time||inFacility()){toast('Finish your current activity before moving.');return}
 confirmBox('Move household?',l.n+' becomes your home. Your furnishings, pantry, shelves and garage move with you. '+(homeLot().parcel?'You keep the previous home.':'Your apartment lease ends.'),()=>{
  if(l!==L.home&&ownership(l)!=='house')return back();
  const previous=homeId();G.property.home=l.id;applyTitles();delete publicRooms[previous];delete publicRooms[l.id];
  for(const a of people())if(a.lot===previous||a.lot===l.id){
   if(G.house.includes(a.id)){a.lot=l.id;a.q=[];Object.assign(a,door)}
   else{const exit=L[a.lot];a.lot='';a.visit=0;Object.assign(a,freeFoot(exit.entry))}
  }
  for(const c of G.cars)if(c.stored)Object.assign(c,coords(l));
  if(p.lot===l.id){guests=[];G.access={id:l.id};camYaw=p.a=0;walkTarget=null}
  if(G.pin?.id===previous)G.pin=null;
  buildUndo=[];buildRedo=[];logMemory('We moved to '+l.n+'.','happy');msg(l.n,'The household has moved in. The Home shortcut now leads here.');
  hudTimer=0;saveGame(AUTO,true);back();toast('Home set · '+l.n,'var(--green)')
 },'Move in')
}
V.deed=o=>{
 const l=L[o.id];if(!l?.parcel)return V.property({});
 const s=l.parcel,u=ownership(l),type=u||s.type,primary=homeId()===l.id,house=['house','let'].includes(type);
 const inside=p.lot===l.id,blocked=!!G.access?.forced;
 let body=titleHeader(l)+`<div class="actions">${btn('Map',()=>openMap(l.id),'small grow',false,'map')}${btn('GPS',()=>pinLocation(l),'small grow',inside,'pin')}${inside?btn('Leave',exitLot,'small grow'):distanceToLot(outside(),l)<8&&!p.lot?btn('Visit',()=>show('place',{id:l.id}),'small grow'):btn('Ride',()=>rideShare(l),'small grow',!canTravel(),'car')}</div><hr>`;
 if(house)body+=`<h3>${l.template==='loft'?'Loft':'House'} · ${esc(s.area)}</h3><p>Live here for ${money(s.dues)}/day in upkeep plus utilities, or rent it out for ${money(rentalReturn(l,'let'))}/day. Your primary home supports Build &amp; Buy.</p>`;
 else if(type==='shop')body+=`<h3>${esc(l.desc)}</h3><p>Staff run this location. Net earnings of ${money(rentalReturn(l,'shop'))} are deposited at midnight.</p>`;
 else body+=`<h3>Empty premises</h3><p>Convert the space to a private loft (${money(fitCost.house)}) or a staffed store (${money(fitCost.shop)}). No income until fitted out.</p>`;
 if(blocked)body+='<p class="gold">Leave the restricted property before managing titles.</p>';
 else if(!u)body+=`${btn('Buy · '+money(s.price),()=>titleTrade(l,type),'primary fill',G.cash<s.price,'key')}${G.cash<s.price?`<p>Short by ${money(s.price-G.cash)} in cash.</p>${btn('Open bank',()=>show('bank'),'fill',false,'money')}`:''}`;
 else if(primary)body+=tile('build',inside?'Build & Buy':'Your primary home',inside?'Furnish and decorate':'Go home to build and decorate',()=>inside?openBuild():openMap(l.id))+`<p>Move to another address before selling or renting out this home.</p>`;
 else{
  body+='<div class="stack">';
  if(u==='house')body+=btn('Make primary home',()=>changeResidence(l),'primary fill',false,'home')+btn('Rent out · +'+money(rentalReturn(l,'let'))+'/day',()=>titleTrade(l,'let'),'fill',inside,'key');
  if(u==='let')body+=btn('End rental',()=>titleTrade(l,'house'),'fill');
  if(u==='empty')body+=btn('Convert to loft · '+money(fitCost.house),()=>titleTrade(l,'house'),'fill',G.cash<fitCost.house,'home')+btn('Open store · '+money(fitCost.shop),()=>titleTrade(l,'shop'),'fill',G.cash<fitCost.shop,'job');
  if(u!=='let')body+=btn('Sell · '+money(Math.round(marketValue(l)*.8)),()=>titleTrade(l,''),'fill',inside,'money');
  body+='</div>'+(inside?'<p>Step outside before selling or renting out this address.</p>':'')
 }
 return panel('Property details',money(G.cash)+' available',body,btn('Back',back)+btn('All properties',()=>current().id==='deed'&&ui.at(-2)?.id==='property'?back():show('property'),'grow',false,'key'),'narrow','key')
};
// Age affects education and experience, not eligibility. Background affects
// the pool of work, study, starting gear and transport, never identity.
const pathsToWork={
 lifeguard:['clinic depot','Health Sciences',[2,6,7],'water med fruit'],service:['club diner','Business',[0,2,15],'coffee snack'],kitchen:['diner','Culinary Arts',[0,1,6],'groceries tea'],team:['depot clinic','Health Sciences',[2,5,6],'fruit water'],repair:['paint','Engineering',[4,6,12],'parts kit'],study:['clinic studio','General Studies',[0,1,15],'tea coffee'],maker:['studio','Fine Arts',[1,6,12],'canvas'],courier:['post depot','Business',[1,2,12],'fuel coffee'],carer:['clinic','Health Sciences',[0,3,6],'med tea'],housekeeping:['diner clinic','Business',[0,1,6],'detergent water']
};
function freeStart(g){
 initCity();
 const a=g.people.me,{age,background}=a.f,r=rng(9733+g.seed*31),draw=v=>pickSeed(r,v),path=pathsToWork[background];
 const chance=age<=21?.66:age<25?.46:age<30?.21:age<40?.085:age<55?.04:.012;
 const student=r()<Math.min(.92,chance*(background==='study'?1.7:background==='maker'?1.18:1));
 const tier=student?0:Math.min(4,Math.floor((age-18)*r(.07,.21)));
 let dest;
 if(student){
  const dept=path&&r()<.78?path[1]:draw(Object.keys(programs));
  g.uni=g.students.me=courseState({dept,started:1,prep:int(r(12,32)),log:['D1 · Enrolled in '+dept+'.']});
  g.h=draw([7,7.25,7.5,8]);dest=L.college
 }else{
  const id=path&&r()<.82?draw(path[0].split(' ')):draw(Object.keys(careers)),work=careers[id];
  a.job={id,level:tier,days:tier*5,perf:int(r(18,58)),last:0,vac:1+Math.floor(tier/2),miss:0};
  a.skills[work[1]]=Math.max(a.skills[work[1]],Math.round((tier*1.45+r(0,1.25))*10)/10);
  g.h=Math.max(5.5,work[2]-draw([.5,1,1.5,2]));dest=L[id]
 }
 const homes=parcels.filter(l=>l.parcel.type==='house'),budget=student?3350:r(3300,4600)+tier*1120;
 const score=l=>abs(l.parcel.price-budget)*.65+dist(l,dest)*(student?1.7:.84);
 const picks=homes.sort((a,b)=>score(a)-score(b)).slice(0,student?12:18);
 const l=draw(picks);g.property.home=l.id;g.property.deeds[l.id]='house';g.visited=[l.id];
 const side=l.v,streetZ=road(street(l.z)),curb=streetZ-side*6.16;
 const type=path&&r()<.61?draw(path[2]):draw(student?[1,2,0,15]:tier>=3?[5,6,7,14,15,19]:[0,1,2,4,6,15]);
 const c=g.cars[0],wear=int(r(student?58:69,87)+tier*2);
 Object.assign(c,{type,col:draw(paints),z:curb,a:-side*PI/2,fuel:int(r(29,89)),hp:wear,service:wear-6,km:int((105-wear)*r(380,1900))});
 Object.assign(a,{z:streetZ-side*9.4,a:c.a-.6});
 // Keep the first walk to the car clear of streetlights and parked traffic.
 for(const step of [0,3.5,-3.5,7,-7,10.5,-10.5]){
  a.x=l.x-side*step;c.x=a.x-side*2.25;
  if(!solid(a.x,a.z,1.4)&&clearLine(a,c,.33)&&!blockedAt(c,c.x,c.z,c.a,g.cars))break
 }
 g.cash=int(r(student?365:660,student?1175:1680)+tier*r(170,430));g.bank=int(r(120,650)+tier*r(190,490));
 g.inv={snack:1,water:1};const give=k=>g.inv[k]=(g.inv[k]||0)+1;
 for(const k of (path?path[3]:draw(['med','soda coffee','fruit tea','pass water'])).split(' '))give(k);
 for(let n=0,count=1+Math.floor(r(0,3));n<count;n++)give(draw(['snack','fruit','coffee','pass','water','tea']));
 const want=usedSpace(g.inv),pickBag=student?'pack':draw(['pack','tote','belt']);
 g.carry=readCarry({wear:bagTypes[pickBag].space+pocketSize(a.f)>=want?pickBag:'pack'});
 return g
}
function welcomeResident(){
 const c=G.cars.find(c=>c.own),role=G.uni?G.uni.dept+' student':careers[p.job.id][5][p.job.level],work=G.uni?L.college:L[p.job.id];
 const hours=G.uni?'Main Hall at 09:00. Your first term is paid.':clock(careers[p.job.id][2])+'–'+clock(careers[p.job.id][3])+'.';
 msg(work.n,role+' · Weekdays, '+hours+' Check Calendar for directions and times.');
 msg('Palmera Trust','You own '+homeLot().n+' and a '+CAR[c.type].n+'. Use Property to manage your home. Cash '+money(G.cash)+' · savings '+money(G.bank)+'.');
 banner(role,homeLot().n+'  ·  '+CAR[c.type].n,4000,true)
}
function freeGoal(){
 if(G.mode!=='free'||(!p.job&&!enrolled()))return;
 const m=dailySlots(G.day).find(t=>t.to>now()&&t.l&&(t.key==='shift'||t.key.startsWith('class')));
 if(m)return {...m.l,n:clock(m.from)+' · '+m.label,label:m.l.n+' · '+(m.from>now()?'Starts at '+clock(m.from):'Until '+clock(m.to))};
 return {...homeLot(),n:'Free time',label:'Home · '+homeLot().n}
}
