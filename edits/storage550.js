// The first number is enclosed storage, the second the usable surface.
// Physical volume, not the number of rows in the interface, limits a move.
const furniture550={
 bed:[44,14],bed2:[76,20],sofa:[0,18],fridge:[148,8],stove:[0,7],desk:[27,14],shelf:[90,10],bench:[35,24],mirror:[92,5],table:[0,30],piano:[0,8],chess:[0,8],stereo:[0,3],counter:[24,22],sink:[17,3],vanity:[24,9],washer:[0,7],console82:[15,10],tube82:[0,3],speakers:[0,6],weights:[0,5],crib:[10,0],easel:[0,2],rug:[0,24],yoga:[0,4],garden:[0,3],lamp:[0,1],shower:[0,2],shower2:[0,4],toilet:[0,3],arcade:[0,2],aquarium:[0,4],coffeemaker:[0,1],phone:[0,1]
};
const prop550={lockers:[34,0],cabinet:[40,10],till:[0,3],bar:[0,12],seat:[0,7],booth:[0,12],rack:[0,6],pallet:[0,45],cot:[0,5],terminal:[0,3],stage:[0,32],supply:[0,7],faculty:[0,8],lab:[0,8],lesson:[0,7],resdesk:[0,10],hiring:[0,6],cards:[0,4],espresso:[0,5],tire:[0,3],case:[0,5],survey:[0,5],washer:[0,6],art:[0,6],stylist:[0,4],tools:[0,9]};
function capacities550(f,loading=false){
 // Furniture is restored before the active character exists. Access
 // restrictions apply only at use, not from the room in a previous save.
 if(!f||structure257(f)||!loading&&restricted380(f)||f.wc381&&f.k==='toilet')return [0,0];
 if(f.prop)return prop550[f.prop]||[0,['table','desk','counter','bench','shelf'].includes(f.k)?6:0];
 return furniture550[f.k]||[0,0]
}
function clean550(bin,capacity){
 const out={};if(!bin||capacity<=0)return out;
 for(const k of Object.keys(bin))if(own(ITEMS,k)){
  const n=int(bin[k],0,0,Math.min(9999,Math.floor(capacity/liters(k))));if(n){out[k]=n;capacity-=liters(k)*n}
 }return out
}
function bins550(f){
 if(!f.bins550)return {};
 const bins=capacities550(f,true).map((n,i)=>clean550(f.bins550[i],n));
 return bins.some(t=>itemCount(t))?{bins550:bins}:{}
}
const packed550=f=>(f?.bins550||[]).reduce((n,b)=>n+itemCount(b||{}),0);
function restore550(raw){
 const spots=[],used=new Set();let seq=int(raw?.seq,0,0,100000000);
 for(const r of arr(raw?.spots).slice(0,512)){
  if(!r||!Number.isFinite(r.x)||!Number.isFinite(r.z)||typeof r.lot!=='string'||r.lot&&(!own(L,r.lot)&&r.lot!=='motorRoom212'))continue;
  if(Math.max(abs(r.x),abs(r.z))>(r.lot?35:5000))continue;
  const n=int(r.id,0,1,100000000);if(!n||used.has(n))continue;
  const fixed=typeof r.fixed==='string'&&/^[\w-]+:[\w-]*:\d{1,2}:[01]$/.test(r.fixed)?r.fixed:'',name=text(r.name,'',55),bag=clean550(r.bag,fixed?200:name?999999:96);
  if(!itemCount(bag))continue;
  spots.push({id:n,lot:r.lot,x:r.x,z:r.z,fixed,name,bag,private:!!r.private});used.add(n);seq=Math.max(seq,n)
 }return {seq,spots}
}
const places550=()=>G.places550??={spots:[],seq:0};
const inReach550=(a,r=2.4)=>!p.ride&&sceneLot(a)===p.lot&&dist(p,a)<=r&&(p.lot?roomLine213(p,a):samePlane321(p,a)&&clearLine(p,a,.1));
function loose550(){return !p.ride&&!swimming()&&!inFacility()&&!exchange&&!p.ward&&!p.down&&!G.surrender&&!live134()}
function addSpot550(pt,lot,bag,name='',isPrivate=false,fixed=''){
 const v=places550(),spot={id:++v.seq,x:pt.x,z:pt.z,lot,bag,name,private:isPrivate,fixed};v.spots.push(spot);return spot
}
function nearPiece550(f){
 if(!p.lot||p.ride)return false;
 const pos=furnPos(f),[w,d]=furnSize(f),x=cl(p.x,pos.x-w*TILE*.5,pos.x+w*TILE*.5),z=cl(p.z,pos.z-d*TILE*.5,pos.z+d*TILE*.5);
 const edge={x:mix(x,p.x,.13),z:mix(z,p.z,.13)};
 return dist(p,edge)<1.52&&roomLine213(p,edge)
}
function piece550(f,i,kind,cap){
 const pt=furnPos(f),tile=f.i+f.j*11,where=`${String.fromCharCode(65+f.i)}${1+f.j}`,fixed=f.k+':'+(f.prop||'')+':'+tile+':'+kind;
 const movable=p.lot===homeId()||G.property.fitted262?.[p.lot];
 const spot=!movable&&places550().spots.find(t=>t.lot===p.lot&&t.fixed===fixed);
 const inside=({desk:'Drawer',bed:'Under bed',bed2:'Under bed',sink:'Cabinet',mirror:'Closet',shelf:'Shelves',fridge:'Inside'})[f.k]||'Inside';
 return {id:'piece:'+i+':'+kind,name:objectName(f)+' · '+(kind?'Surface':inside)+' '+where,icon:kind?'home':'box',cap,bin:movable?f.bins550?.[kind]||{}:spot?.bag||{},pt,f,kind,spot,dist:dist(p,pt),
  store(bin){if(movable)(f.bins550??=[{},{}])[kind]=bin;else if(!spot)addSpot550(pt,p.lot,bin,'',false,fixed)}
 }
}
// Named residents use their existing simulation kit. Visitors keep a small
// persistent pocket on their civic record, including an empty one.
function pockets550(a){
 if(!a||!a.f||a===p||a.unit||!G.flags)return null;
 if(G.people[a.id]===a){
  if(G.house.includes(a.id)){
   const old=bagLocations().away[a.id]??={wear:'none',items:{}};return {bin:old.items,cap:bagLimit(old.wear,a.f),home:true}
  }
  const t=kit322(a);return {bin:t,keys:['water','snack'],cap:Math.max(0,pocketSize(a.f)+bagTypes[t.wear].space-1-t.books),limit:2}
 }
 const id=personKey(a);if(!id)return null;
 const v=citizen(a);if(!v)return null;
 if(!v.pocket550){const h=mix69(G.seed,550,id.length+(a.wid||0));v.pocket550=h%4===0?{fruit:1}:h%4===1?{water:1,snack:1}:{water:1}}
 return {bin:v.pocket550,cap:6}
}
const keys550=m=>(m.keys||Object.keys(m.bin)).filter(k=>own(ITEMS,k)&&m.bin[k]>0);
const count550=m=>keys550(m).reduce((n,k)=>n+m.bin[k],0);
const volume550=m=>m.keys?keys550(m).reduce((n,k)=>n+liters(k)*m.bin[k],0):usedSpace(m.bin);
function effects550(a){
 if(watching||!a?.f)return;
 const m=pockets550(a);if(!m)return;
 const bag={};for(const k of keys550(m)){bag[k]=m.bin[k];m.bin[k]=0}
 if(itemCount(bag))addSpot550(a,sceneLot(a),bag,a.f.name+' · Belongings',!m.home)
}
function bodies550(){
 return [...Object.values(G.people),...(p.lot?guests:walkers)].filter(a=>a!==p&&a.down&&!a.dead&&!a.unit&&!a.gone&&!a.inCare&&!a.ward&&!a.ride&&inReach550(a,2.18))
}
const spotNear550=t=>!t.fixed&&inReach550(t,2.28);
function sources550(prefer=''){
 const list=[{id:'bag',icon:'bag',name:'Your bag',bin:G.inv,cap:bagLimit()}];
 if(loose550()){
  for(const a of bodies550()){
   const m=pockets550(a);if(m)list.push({...m,id:'person:'+personKey(a),a,icon:'user',name:a.f.name+' · Pockets',private:!m.home})
  }
  for(const t of places550().spots)if(spotNear550(t))list.push({id:'spot:'+t.id,name:t.name||'Ground · '+dist(t,p).toFixed(1)+' m',bin:t.bag,icon:t.name?'bag':'pin',cap:t.name?Math.max(96,usedSpace(t.bag)):96,spot:t,private:t.private});
  if(p.lot){const fs=[];roomFurniture().forEach((f,i)=>{
   const caps=capacities550(f);if(!caps.some(Boolean)||!nearPiece550(f))return;
   caps.forEach((cap,kind)=>{if(cap)fs.push(piece550(f,i,kind,cap))})
  });list.push(...fs.sort((a,b)=>a.dist-b.dist||a.kind-b.kind))}
 }
 if(atShelf()||shelf392())list.push({id:'shelf',icon:'box',name:'Home shelves',bin:G.carry.shelf,cap:Infinity});
 const c=prefer&&G.cars.find(c=>'car:'+c.id===prefer&&canReachCar(c))||nearbyCargo();
 if(c&&canReachCar(c))for(const side of ['cabin','trunk']){
  if(car()===c&&side==='trunk')continue;
  const bin=storageFor(c)[side];list.push({id:'car:'+c.id+':'+side,side,cap:cargoLimit(c,side)-foldedVolume(c,side),icon:'car',bin,name:(side==='trunk'?'Trunk':'Cabin')+' · '+CAR[c.type].n})
 }
 if(loose550()&&places550().spots.length<500&&!list.some(t=>t.spot&&!t.spot.name&&!t.spot.fixed&&dist(t.spot,p)<.5))list.push({id:'ground',icon:'pin',name:p.lot?'Floor at your feet':'Ground at your feet',cap:96,bin:{}});
 return list
}
function allowance550(from,to,k){
 if(!from||!to||from.id===to.id||from.bin===to.bin||!own(ITEMS,k)||!keys550(from).includes(k)||to.keys&&!to.keys.includes(k)||to.side&&!smallEnough(k,to.side))return 0;
 if(to.store&&!to.spot&&places550().spots.length>=500&&!to.f.bins550)return 0;
 return Math.max(0,Math.min(from.bin[k],(to.limit||9999)-(to.bin[k]||0),Math.floor((to.cap-volume550(to))/liters(k))))
}
function addPrompt550(rows){
 if(!G||!p||dialogue||playerStop()||p.q.length||p.armed||G.heat||rows.some(v=>v[0]==='r')||!loose550())return;
 const drop=G.places550?.spots.find(spotNear550);
 if(drop)rows.push(['r',drop.name?'Belongings':'Pick up items',()=>show('transfer550',{right:'spot:'+drop.id})]);
 else if(bodies550().length)rows.push(['r','Check belongings',()=>show('transfer550')])
}
function draw550(){
 if(!G?.places550)return;
 function items(bin,x,z,y,a=0){
  let n=0;tr(x,z,a);
  for(const k in bin){if(!bin[k])continue;
   for(let i=0;i<Math.min(bin[k],3-n);i++){
    const off=(n++-1)*.186,drink=['water','soda','tea','coffee'].includes(k);
    if(drink){cylinder(off,y+.114,0,.055,.22,k==='water'?'#98d6eb':'#b86246',7);cylinder(off,y+.24,0,.035,.036,'#e8ecef',6)}
    else if(k==='fruit')oval(off,y+.075,0,.072,.076,.077,'#c0533e',6);
    else{box(off,y+.061,0,.159,.12,.156,k==='med'?'#e0e7e5':k==='parts'?'#4a5665':'#c59058');box(off,y+.123,0,.045,.005,.15,'#ebd5af')}
   }if(n===3)break
  }tr()
 }
 for(const t of G.places550.spots)if(!t.fixed&&t.lot===p.lot&&dist(t,p)<32)items(t.bag,t.x,t.z,.046);
 if(!p.lot)return;
 const fs=roomFurniture();for(const f of fs){
  const y=({desk:.854,table:.815,bench:.94,stove:.953,counter:1.025,washer:1.05,rug:.062,yoga:.046,bed:.64,bed2:.68,sofa:.58,vanity:.85})[f.k];
  if(!y||f.prop)continue;
  const bin=f.bins550?.[1]||G.places550.spots.find(t=>t.lot===p.lot&&t.fixed===f.k+'::'+(f.i+f.j*11)+':1')?.bag;
  if(bin&&itemCount(bin)){const at=fixturePoint(f,0,f.k==='desk'?.32:0);items(bin,at.x,at.z,y,f.r*PI/2)}
 }
}
