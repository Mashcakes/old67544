// Each lane has a real junction, a common room open to the public and
// separate, purchasable front doors. Values are Palmera game prices.
const lanes748=[],homes748=[];
function lots748(){
 if(lanes748.length)return;
 survey553();
 for(const [i,[d,v,n,label,kind]] of [[289,103,'Mesa Palms','Trailer park','laundry'],[377,214,'Larkspur Row','Worker cottages','market'],[381,313,'Dry Creek Court','Mobile home park','cafe']].entries()){
  const gate=spine553[closest553(local553(d,v))],stop={x:gate.x+32,z:gate.z,n,id:'',desc:label+' · '+({laundry:'Laundromat',market:'Corner store',cafe:'Coffee shop'})[kind]};
  const b={i,n,label,gate,stop,sites:[],kind,shop:null};lanes748.push(b);marks553.push(stop);
  for(let col=0;col<3;col++)for(const face of [1,-1]){
   const shop=col===2&&face<0,unit=101+i*100+col*2+Number(face<0),type=shop?kind:'residence';
   const x=gate.x+32+col*29,z=gate.z-face*(i===1?15.5:14),w=shop?19.4:i===1?15.4:18.2,dep=shop?10:i===1?8:6.2;
   const entryZ=z+face*(dep/2+1.68),id='addr'+entrances.length;
   const l={id,x,z:entryZ,i:idx(x),j:idx(z),u:1,v:face,lane748:i+1,unit748:unit,template:type,n:n+' '+unit,symbol:shop?'M':'H',extra:true,private:!shop,kind:shop?'shop':'home',desc:shop?stop.desc:label+' · Single level · Shared parking',col:shop?'#84c4b1':'#d7b781'};
   L[id]=l;blocks.push(l);recordDoor(x,z,w,dep,shop?'S':'R',face,l);b.sites.push(l);
   if(shop){b.shop=l;continue}
   homes748.push(l);finish185(l,x,z,'R');
   const pal=housePaint748[(unit*7+i)%housePaint748.length];
   Object.assign(l.front185,{name:i===1?'Courtyard cottage':'Manufactured home',wall:pal[0],door:pal[1],trim:pal[1],sash:'#f4ead3',face,rows:0,n:4,side:face,front:z+face*dep/2,h:i===1?4.42:3.89,depth:0,gable:i===1});
   l.cost748=(i===1?1370:i===2?860:760)+mod(unit,5)*37
  }
 }
}
function names748(){for(const b of lanes748){const l=b.shop;l.n=(l.retail357?.name||l.template)+' · '+b.n;l.desc=b.label+' · '+(l.retail357?.department||b.stop.desc)}}
function at748(q,pad=0){
 if(!q||q.x>WORLD_MIN||!lanes748.length)return null;
 for(const b of lanes748)if(q.x>=b.gate.x+7.5-pad&&q.x<b.gate.x+112+pad&&abs(q.z-b.gate.z)<25+pad)return b;
 return null
}
const crossing748=(x,z)=>lanes748.some(b=>abs(z-b.gate.z)<6.4&&abs(x-b.gate.x)<8);
function curb748(c){
 const b=at748(c),offset=abs(c.z-b.gate.z);
 return !lightRide(c)&&offset<4.35?{reason:'Keep the access lane clear'}:{}
}
function route748(a,b){
 const from=at748(a),to=at748(b),center=(q,d)=>({x:q.x,z:d.gate.z});
 if(from===to&&clearLine(a,b,.53))return [coords(b)];
 const list=[],add=q=>{if(dist(list.at(-1)||a,q)>.15)list.push(coords(q))};
 if(from)add(center(a,from));
 if(from!==to){
  if(from)add(from.gate);
  for(const q of route553(from?.gate||a,to?.gate||b)||[])add(q)
 }
 if(to)add(center(b,to));add(b);return list.length?list:[coords(b)]
}
function walk748(a,end){
 if(valley553(a)&&valley553(end)){
  const from=at748(a),to=at748(end);
  if(from&&from===to&&Math.sign(a.z-from.gate.z)===Math.sign(end.z-from.gate.z)){
   const z=from.gate.z+Math.sign(a.z-from.gate.z)*5.38;
   return [{x:a.x,z},{x:end.x,z},coords(end)]
  }
  return route748(a,end)
 }
 const west=valley553(a),row=west?at748(a):at748(end),gate=local553(0,(row?.i||0)<2?0:528),join={x:gate.x+9.6,z:gate.z+(gate.z>NORTH553+72?-9.6:9.6)};
 return west?[...route553(a,gate),join,...sidewalkRoute65(join,end)]:[...sidewalkRoute65(a,join),gate,...route553(gate,end)]
}
function residents748(){
 const book=book626();
 for(const [i,l] of homes748.entries()){
  const wid=750+i,r=rng(mix69(G.seed,748,wid)),gender=r()<.54?'woman':'man',f=profile({name:pickSeed(r,firstNames[gender])+' '+pickSeed(r,familyNames),gender,age:Math.floor(r(21,66)),personality:Array.from({length:5},()=>Math.floor(r(1,10))),look:pickSeed(r,outfitsFor(gender)),shades:false});
  pedestrianTraits(f,wid);const q=G.casualties[wid],pos=freeFoot(l.entry),b=lanes748[l.lane748-1];
  if(!book[wid]&&!mine606(l))book[wid]=[l.id,750+i,'a'];
  walkers.push({...pos,wid,lane748:l.lane748,hp:q?.hp??100,dead:!!q?.fatal,gone:!!q?.fatal||q?.until>now(),down:!!q?.fatal||q?.until>now(),recover:q?.until||0,horizontal:true,base:pos.z,lo:b.gate.x+17,hi:b.gate.x+101,dir:r()<.5?-1:1,s:r(.96,1.49),ph:r(0,6),a:0,f})
 }
}
function work748(a,v){
 const n=a.lane748-1,shop=lanes748[n].shop,i=(a.wid-750)%5;
 v.hang=lanes748[2].shop.id;v.supply=lanes748[1].shop.id;v.meal=v.hang;
 if(i<=1){v.work=shop.id;v.job=shop.template==='cafe'?'Food service':i?'Evening retail':'Early shift';v.role350='';v.r.dayJob=v.job;v.start=Math.max(i?12:6,shop.hours[0]);v.end=Math.min(v.start+8,shop.hours[1]||24)}
}
function directory748(l){
 const b=lanes748[l.lane748-1];
 return `<details class="box"><summary>${esc(b.n)} · Neighborhood</summary><p>${b.label} off Juniper Cut. Parking is shared. Leave the center lane clear.</p><div class="stack">${b.sites.filter(v=>v!==l).map(v=>tile(v===b.shop?'bag':'home',esc(v.n),v===b.shop?hoursLabel(v):money(marketValue(v))+' · '+v.front185.name,()=>show('place',{id:v.id}))).join('')}</div></details>`
}
function debug748(){
 return group371('Valley housing','Fifteen single-level homes and three neighborhood businesses.',lanes748.map(b=>tile('home',b.n,b.label+' · '+money(Math.min(...b.sites.filter(l=>l.cost748).map(l=>l.parcel.price)))+' and up',()=>show('place',{id:b.sites[0].id}))).join(''))
}
function map748(g,s,big){
 for(const b of lanes748){
  const {x,z}=b.gate;g.fillStyle=big?'#747a61':'#506156';g.fillRect(x+9,z-23,100,46);
  g.fillStyle=big?'#d9c597':'#bea67b';g.fillRect(x,z-3.8,108,7.6);
  if(s<.62)continue;
  for(const l of b.sites){const a=l.bounds;g.fillStyle=l===b.shop?'#7cdbbb':'#c89668';g.fillRect(a.x-a.w*.5,a.z-a.d*.5,a.w,a.d)}
 }
}
