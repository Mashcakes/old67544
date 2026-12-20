// The two new streets continue the same road grid. Use pre-existing floor
// plans and collision footprints so every pin has an entrance, not a menu warp.
areas['Meridian Heights']=[.42,1.16,'meridian','Bank towers give way to the homes around the square. Find civil counsel, property agents and the city exchange along this strip.'];
areas['Willow Point']=[.57,1.02,'lens','Corner cafés, artist studios, a community legal clinic and the Lyric dance hall share the western boulevard.'];
const serviceFilters={services:'Banks & services',banks:'Bank branches',counsel:'Lawyers',agents:'Real estate agents',supply:'Food & pharmacy',culture:'Things to do',sale:'All for sale',businesses:'Businesses for sale',homes:'Homes for sale',shells:'Vacant buildings'};
const streetFronts=[
 ['meridian','Palmera Trust · Meridian',-3,-5,1,1,'work','$','bank','banks','Bank · savings, withdrawals & home loans',8,19],
 ['equity','Crown Exchange',-2,-5,-1,-1,'work','%','agency','market','Investments · portfolio & trading desk',8,18],
 ['lyle','Lyle & Ward Law',-1,-5,-1,1,'civic','L','agency','law','Lawyers · case representation and consultations',8,19],
 ['quay','Quay Estates',0,-5,1,-1,'work','H','agency','agents','Real estate agents · open homes, businesses & closing',8,20],
 ['chemist','Meridian Pharmacy',1,-5,-1,1,'shop','+','market','chemist','Personal care · pharmacy counter and pickups',6,24],
 ['growers','Clover Nursery',5,-5,1,-1,'life','G','studio','garden','Community gardens · planting workshops',7,19],
 ['bistro','Blue Heron Bistro',6,-5,-1,1,'shop','B','diner','table','Dinner · food orders and culinary shifts',8,23],
 ['willowBank','Willow Credit Union',-5,-3,-1,1,'civic','$','bank','banks','Bank · shared branch & mortgage desk',7,21],
 ['advocates','Willow Legal Aid',-5,0,1,-1,'civic','L','agency','law','Community lawyers · extended payment plans',8,21],
 ['wellness','Salt & Willow Spa',-5,1,-1,1,'shop','S','salon','spa','Body care · relaxation, salon & personal shopping',9,21],
 ['lens','Silverlight Darkroom',-5,3,1,-1,'life','P','studio','photo','Photography studio · photo walks and classes',9,21],
 ['lyric','The Lyric',-5,4,1,1,'life','D','club','dance','Dance hall · swing lessons and socials',13,23],
 ['atelier','Willow Atelier',-5,6,-1,-1,'shop','F','outfit','style','Clothing, handbags and accessories',9,22],
 ['fieldCafe','Field Coffee',-5,8,1,1,'shop','C','cafe','coffee','Pastries · coffee, books & order pickups',6,21]
];
for(const [id,n,i,j,u,v,k,s,t,desk,d,a,b] of streetFronts){spot(id,n,i,j,u,v,k,s,d);Object.assign(L[id],{outer:true,template:t,desk,hours:[a,b]})}
for(const [id,n,i,j] of [['bus15','Meridian Heights',-2,-5],['bus16','Willow Point',-5,3]]){spot(id,'Bus Stop · '+n,i,j,-12,46.8,'life','b','Transit shelter · connections',true);L[id].outer=true}
Object.assign(L.bank,{desc:'Bank · savings, investments & mortgages'});
function branchTerminal(){
 // Local facade coordinates: keep the doorway, walk and interaction ring clear.
 const x=2.08;
 propBounds(x,.315,1.11,.54,2.19);
 box(x,.04,.299,1.132,2.14,.52,'#273e4c');box(x,.91,.575,.94,1.06,.063,'#517f85');
 box(x,1.38,.614,.721,.444,.055,'#152539');box(x,1.417,.65,.635,.353,.02,'#7adad1',.69);
 box(x,.86,.618,.98,.078,.177,'#b4bec5');box(x,.648,.581,.68,.083,.033,'#162029');
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)box(x-.238+.098*i,1.019+.102*j,.631,.077,.063,.061,'#d6e0d9');
 box(x+.193,1.182,.613,.26,.049,.122,'#7be1b9',.87);
 facadeType(x,2.064,.578,'ATM',.72,.16,'#f2f9de',.8)
}
function avenueTraffic(add,r){
 for(const side of [true,false]){
  const q=toSea(side,center(EDGE)+bayOffset(2),lastStreet+bayCenter);add(1,q.x,q.z,side?0:PI/2,pickSeed(r,paints));
  for(let i=-4;i<9;i+=2){const ix=side?EDGE:i,iz=side?i:EDGE,d=side?2:1,a=d*PI/2,v=localPoint({x:road(ix),z:road(iz),a},3.25,-r(17,81));
   const c=add(pickSeed(r,[0,1,5,6,12]),v.x,v.z,a,pickSeed(r,paints));Object.assign(c,{ai:true,d,ix,iz,cruise:r(10,14),s:6})
  }
 }
}
const saleKeys={sale:'',homes:'house',businesses:'shop',shells:'empty'};
const saleView=()=>own(saleKeys,mapGroup);
const serviceStops=()=>saleView()?parcels:places.concat(ownedLots());
const saleColor=l=>({house:'#ffb474',shop:'#75e5bb',empty:'#b4c0da'})[l.parcel?.type]||l.col;
const isAgent=l=>l?.desk==='agents'||l?.id==='laurelOffice';
function matchesService(l,k){
 if(own(saleKeys,k))return !!l.parcel&&!ownership(l)&&(!saleKeys[k]||l.parcel.type===saleKeys[k]);
 if(k==='banks')return l.template==='bank';if(k==='agents')return isAgent(l);if(k==='counsel')return l.desk==='law';
 if(k==='services')return isAgent(l)||['market','law','chemist','banks','spa'].includes(l.desk)||['bank','clinic','post','union'].includes(l.id);
 if(k==='supply')return ['market','cafe','diner','clinic','bodega','orchard','harbor'].includes(l.template);
 return k==='culture'&&(l.desk&&['photo','table','garden','coffee','dance'].includes(l.desk)||['life','shop'].includes(l.kind)&&['theater','arcade','gym','club','exhibit','studio','garden'].includes(l.template))
}
function serviceSearch(l){return [l.desk==='law'?'attorney lawyer counsel':'',isAgent(l)?'property agents real estate businesses for sale':'',l.template==='bank'?'atm deposit withdraw cash savings':'',l.parcel?useName[l.parcel.type]+' for sale':'',l.desk==='chemist'?'health medicine care':''].join(' ')}
const mapLayerGo=k=>{openMap();switchMap(k)};
const serviceShortcuts=()=> (saleView()?[['homes','Homes'],['businesses','Businesses'],['shells','Vacant']]:[['banks','Banks'],['counsel','Lawyers'],['agents','Agents']]).map(([k,n])=>btn(n,()=>switchMap(k),'small '+(mapGroup===k?'selected':''))).join('');
function serviceLegend(){return `<div class="note"><b>${serviceFilters[mapGroup]}</b><br>${saleView()?'Select a price or pin to view the deed. Orange marks homes, mint marks businesses and gray marks vacant premises.':'Choose a location to check hours, set your route or open its app.'}</div>`}
function serviceApp(l){const dest=l.template==='bank'||l.desk==='market'?'bank':isAgent(l)?'property':l.desk==='law'?'legal':l.desk==='chemist'?'orders':'';return !dest?'':btn(({bank:'Bank',property:'Listings',legal:'Lawyers',orders:'Order'})[dest],()=>show(dest,l.desk==='market'?{tab:'markets'}:l.desk==='chemist'?{store:'chemist'}:{}),'small')}
function streetDesk(l,inside,open){
 let h='';
 if(l.desk&&careers[l.id]){
  const job=careers[l.id],hired=p.job?.id===l.id;
  h+=hired&&shiftReady(p.job)?tile('clock','Clock in for work',job[5][p.job.level],()=>show('shift')):tile('job',hired?'My shift':job[0]+' careers',clock(job[2])+'–'+clock(job[3])+' · '+(hired?job[5][p.job.level]:job[5][0]),()=>show('work',{tab:'jobs'}))
 }
 if(open&&counterOpen(l)&&l.id!==homeId())h+=collectionLink();
 if(l.desk==='banks'&&!inside||l.id==='bank'&&!inside&&!open)h+=tile('money','Outdoor ATM','Cash deposits and withdrawals · open 24 hours',()=>show('bank'),'',bankingOffice()!==l);
 if(l.desk==='banks'&&inside)h+=tile('money','Banking & investments',open?'Teller · deposits, withdrawals and loans':'Branch closed · ATM outside',()=>show('bank'));
 if(l.desk==='market')h+=tile('money','Investment desk','Compare funds & trade from savings',()=>show('bank',{tab:'markets'}));
 if(l.desk==='law')h+=lawLink();
 if(isAgent(l))h+=propertyLink()+tile('job','Businesses for sale','Browse income, fitting costs and financing',()=>mapLayerGo('businesses'));
 if(l.desk==='chemist'||l.template==='clinic')h+=tile('care','Pharmacy','Personal supplies & care kit',()=>show('health',{tab:'kit'}))+tile('bag','Body care products','Skin, hair and recovery items',()=>show('shop',{id:'clinic',branch:l.id}));
 if(l.desk==='photo')h+=tile('bag','Studio materials','Canvas & supplies',()=>show('shop',{id:'studio',branch:l.id}));
 if(l.desk==='garden')h+=tile('bag','Garden stand','Seeds & fresh produce',()=>show('shop',{id:'orchard',branch:l.id}));
 if(l.desk==='spa')h+=tile('heart','Wellness studio','Rest, skincare and body care',()=>show('health',{tab:'daily'}));
 if(l.id===homeId()&&inside)h+=collectionLink();
 if(l.desk==='dance'||l.desk==='garden'||l.desk==='photo'||l.desk==='coffee')h+=tile('star','Local activities','Classes and shared interests',()=>show('interests',{local:l.id}));
 return h?`<div class="stack street-desk">${h}</div>`:''
}
