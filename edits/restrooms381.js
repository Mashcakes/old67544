// A 2 by 2 clear interior, with two returns, a pocket door and a shared wet wall.
// Keep floor-plan order (it is also used for shifts, mail, board and store IDs).
function public381(l){return !!l&&!l.private&&!l.parent67&&['park','beach','pier','station','library','motorOffice','civicHall','commons','fieldhouse','clinic','pavilion','orchard','stadium','diamonds','kitePark','tailgate','aquatics','moonMarket','artCourt','railMuseum','jubilee','libertyTrack','sundown','icePark','flagField','quayCourse','glasshouse','sunwheel','pool','terrace','lotusWalk','ciderRow','beacon','museo','outpost','canyonClub','backlot','starHill','baths','north','boardwalk','rink','courts','college'].includes(l.id)}
function dry381(id){return !!(id&&G.works372?.active&&L[id]&&ticket372(supply164(house246(L[id]),true)))}
const planCache381=new Map();
function restrooms381(l,fs){
 if(!l?.entry||!fs.length||l.floors246||l.parent67||fs.some(f=>f.k==='toilet'&&!['station','county'].includes(l.id)))return fs;
 const publicSide=['station','county'].includes(l.id);
 const key=l.template+'|'+(l.seq%2)+'|'+fs.map(f=>(f.prop||f.k)+':'+f.i+','+f.j+','+f.r+(f.wait380?'w':'')).join('|');
 if(planCache381.has(key))return planCache381.get(key).map(f=>({...f}));
 const fits=[];
 for(const left of [false,true])for(const near of [false,true]){
  if(publicSide&&!left||l.template==='benchHall'&&!near)continue;
  const x=left?0:8,z=near?5:0;
  const hit=fs.filter(f=>{const [w,h]=furnSize(f);return x<f.i+w&&x+3>f.i&&z<f.j+h&&z+3>f.j});
  if(hit.some(f=>structure257(f)||f.k==='disco'||f.prop==='demo'||f.key))continue;
  const weight=hit.reduce((n,f)=>n+(['plant','lamp'].includes(f.k)?1:wet329(f)?16:6),0)+(near?0:2)+(left===!!(l.seq%2)?0:1);
  fits.push({x,z,near,left,hit,weight})
 }
 function solve({x,z,left,near,hit},end){
  const u=left?1:-1,v=near?-1:1,face=near?2:0,side=left?3:1;
  const task=fs.filter(f=>hit.includes(f)).map(f=>({...f}));
  const parts=[],add=(k,i,j,r)=>parts.push({k,i:x+(left?i:2-i),j:z+(near?2-j:j),r,condition:100,col:'',key:false,prop:'',wc381:true,upgrade:0});
  add('toilet',0,0,face);add('sink',1,0,face);
  add('wall',2,0,side);add(end?'wall':'door',2,1,side);add('wall',2,2,face);
  add(end==='outer'?'door':'wall',0,2,face);add(end==='inner'?'door':'wall',1,2,face);
  const door=parts.find(f=>f.k==='door'),pass={i:door.i+(end?0:u),j:door.j+(end?v:0),k:'lamp',r:0};
  const base=fs.filter(t=>!hit.includes(t)),blocked=[...base,...parts];
  if(!canPlace(blocked,pass))return;
  blocked.push(pass);
  for(const f of task){
   const candidates=[];
   for(let i=0;i<11;i++)for(let j=0;j<8;j++){
    if(i>=x&&i<x+3&&j>=z&&j<z+3||publicSide&&i+furnSize(f)[0]>7)continue;
    const d=abs(i-f.i)+abs(j-f.j)+(+!!(i>0&&i<10&&j>0&&j<7))*(['lamp','plant'].includes(f.k)?4:0);
    candidates.push({i,j,d})
   }
   let ok=false;
   for(const c of candidates.sort((a,b)=>a.d-b.d)){
    const g={...f,i:c.i,j:c.j};if(!canPlace(blocked,g))continue;
    if(['plant','lamp'].includes(f.k)&&c.i===5)continue;
    if(!face329(blocked,g)&&!face329(blocked,{...g,r:(g.r+2)%4}))continue;
    f.i=g.i;f.j=g.j;ok=true;blocked.push(f);break
   }
   if(!ok)return
  }
  const next=fs.map(f=>hit.includes(f)?task[hit.indexOf(f)]:{...f}).concat(parts);
  face380(next);
  for(const f of next)if(wet329(f)&&!face329(next,f)){
   const r=[0,2,1,3].find(r=>furnSize(f).every(v=>v===1)&&face329(next,{...f,r}));if(r==null)return;f.r=r
  }
  const report=pathProblems(next);if(report.cut||report.bad.length||next.some(f=>(f.wait380||controls380(f))&&!face329(next,f)))return;
  return next
 }
 for(const corner of fits.sort((a,b)=>a.weight-b.weight))for(const end of ['', 'inner','outer']){
  const result=solve(corner,end);if(result){planCache381.set(key,result);return result.map(f=>({...f}))}
 }
 return fs
}
function inside381(pt,lot){
 if(!lot)return false;
 const fs=roomFurniture(lot),f=fs.find(v=>v.wc381&&v.k==='toilet');
 if(!f)return false;
 const c=cell314(pt);return abs(c.i-f.i)<2&&abs(c.j-f.j)<2||fs.some(v=>v.wc381&&v.k==='door'&&c.i===v.i&&c.j===v.j)
}
function tile381(){
 const fs=roomFurniture(),f=fs.find(f=>f.wc381&&f.k==='toilet');if(!f)return;
 const sx=f.i? -1:1,sz=f.j? -1:1,{x,z}=furnPos(f);tr(x+.75*sx*TILE,z+.75*sz*TILE);
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)flat(i*.457,.029,j*.457,.447,.447,(i+j)%2?'#aac6c6':'#c5d4cf');
 if(!wall104(-sz)){tr();return}
 tr(x+sx*.63,z-sz*.521,sz<0?PI:0);
 box(0,1.17,.014,2.37,.067,.05,'#558788');
 for(let i=0;i<5;i++)box(-.93+i*.465,.08,0,.454,1.08,.066,'#709698');
 const side=sx*sz;
 box(-.65*side,.88,.14,.68,.056,.063,'#cde0df');box(.653*side,1.37,.063,.81,.736,.057,'#355565');box(.653*side,1.41,.105,.724,.65,.051,'#94bdbf');box(.172*side,1.29,.118,.2,.33,.131,'#e8eeee');box(.172*side,1.36,.192,.089,.11,.018,'#457782');tr()
}
function stall381(f,pos){
 const doorway=f.k==='door',side=f.r%2,axis=side?'x':'z',inside=inside381(p,p.lot);
 const eye=CAM.eye[side?0:2],nearer=(eye-pos[axis])*(p[axis]-pos[axis])<0;
 const across=side?'z':'x',cross=nearer?mix(p[across],CAM.eye[side?2:0],(pos[axis]-p[axis])/(eye-p[axis])):0;
 const blocked=nearer&&(abs(cross-pos[across])<2.4||abs(p[across]-pos[across])<2.1);
 const high=camMode===1||!inside&&(!blocked&&(eye-pos[axis])*pos[axis]>.1||doorway&&doorBusy333(f));
 const h=high?2.68:.38,paint='#518486',spec={trim:'#c4dbda',wood:'#3a575f',metal:'#b2c6cb'};
 if(!doorway){
  box(0,.01,0,1.30,h,.164,paint);box(0,h-.067,0,1.301,.117,.202,spec.trim);box(0,.014,0,1.301,.145,.19,'#345867');
  if(high&&!side&&f.i===5+4*Math.sign(f.i-5)){
   const face=f.r===2?-1:1;
   box(0,1.42,.098*face,.87,.58,.046,'#274951');
   if(face<0)tr(pos.x,pos.z,0);facadeType(0,1.73,.132,'WC',.62,.265,'#f6efe1',.57)
  }
  if(!side&&abs(f.i-5)===3){box(0,.009,-.365,.16,h,.736,paint);box(0,h-.067,-.37,.206,.115,.76,spec.trim)}
 }else{
  pocket303(f,pos,high,h,paint,spec);
  const busy=doorBusy333(f)||dry381(p.lot);
  box(0,h-.052,0,1.298,.099,.242,busy?'#ed765f':'#64dfbc',.51);
  if(high){box(0,2.29,0,1.28,.32,.178,'#284858');facadeType(0,2.46,.105,'WC',.58,.188,'#faf6e6',.3)}
 }
}