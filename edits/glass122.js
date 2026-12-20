let plane122=null;
const lamps122=[['Off','#716861',0],['Warm','#ffe3ac',.67],['Daylight','#eaffff',.94],['Rose','#ffa9ac',.59]];
const light122=f=>lamps122[fault114('lamp')||f?.condition<=0?0:f?.light122??1];
const isGlass122=f=>f?.k==='mirror'&&!f.prop||f?.k==='vanity'&&(!f.prop||f.prop==='stylist');
function glassLink122(f){
 const vanity=f.k==='vanity';let h=btn(vanity?'Vanity portrait':'Full-length mirror photo',()=>useGlass122(f),'fill',f.condition<=0,'camera');
 if(vanity){const off=!!fault114('lamp');h+=`<div class="box light122"><strong>Mirror lighting</strong>${off?'<p>The power is out. Use natural light.</p>':`<div>${lamps122.map(([title,col],i)=>`<button aria-pressed="${(f.light122??1)===i}" ${action(()=>{if(f.condition>0){f.light122=i;saveTimer=38;renderDelay=0;redraw(true)}})}><i style="background:${col}"></i>${title}</button>`).join('')}</div>`}</div>`}
 return h
}
function mirrorRoute122(f){
 if(!isGlass122(f)||f.condition<=0)return null;
 for(const u of f.k==='vanity'?[-.65,.65]:[0]){
  const q=fixturePoint(f,u,1.3);if(indoorBlocked(q.x,q.z,.297))continue;
  const path=roomPath(p,f,{i:Math.round(q.x/TILE+5),j:Math.round(q.z/TILE+3.5)});
  if(path){if(dist(path.at(-1)||p,q)>.05)path.push(q);return path}
 }return null
}
function useGlass122(f){
 const issue=lensIssue121();if(issue)return toast(issue);
 const path=mirrorRoute122(f);if(!path)return toast('Clear the space in front of the mirror.');
 const launch=()=>{
  if(!roomFurniture().includes(f)||f.condition<=0||lensIssue121())return;
  const o={mirror:f};p.a=f.r*PI/2;reset121(o,'mirror');o.hint=f.k==='mirror'?'Full length':'Vanity · '+light122(f)[0];
  show('cityCamera',o)
 };
 if(!path.length||dist(path.at(-1),p)<.075){closeAll();return launch()}
 perform('photo','Set up a mirror photo',.018,0,launch,f);
 const q=p.q[0];if(q?.station===f){q.total=1.487;q.mirror122=true;q.path=path}
}
function mirrorMenu122(){
 const mirrors=p.lot?roomFurniture().filter(isGlass122):[];if(mirrors.length===1&&mirrorRoute122(mirrors[0]))return useGlass122(mirrors[0]);
 show('mirrors122',{mirrors})
}
V.mirrors122=({mirrors})=>{
 const items=mirrors.map((f,i)=>{const on=!!mirrorRoute122(f);return tile('camera',(f.k==='mirror'?'Full length':'Vanity portrait')+' · '+(i+1),on?'Walk to mirror · '+dist(p,furnPos(f)).toFixed(1)+' m':f.condition<=0?'Needs a repair':'Access blocked',()=>useGlass122(f),'',!on)}).join('');
 return panel('Mirror photo',p.lot?esc(L[p.lot].n):'On foot',items?`<div class="stack">${items}</div>`:`<p>Use the full-length wardrobe mirror or a vanity at home, or step up to a mirror at the salon.</p><div class="stack">${[homeLot(),L.salon].map(l=>tile('pin',l.n,'Show on map',()=>openMap(l.id))).join('')}</div>`,btn('Back',back),'phone','camera')
};
function pane122(f,eye){
 const tall=f.k==='mirror',pair=f.prop==='stylist',a=f.r*PI/2,s=sin(a),c=cos(a),pos=furnPos(f);
 const u=(n,m)=>(n-pos.x)*c+(m-pos.z)*s,shift=pair?(u(p.x,p.z)<0?-.6:.6):0;
 const z=tall?.486:pair?-.151:-.297,center=fixturePoint(f,shift,z);
 const local=(x,y,z)=>[u(x,z)-shift,y,(z-center.z)*c-(x-center.x)*s];
 const gain=tall?.98:[.84,1.04,1.18,1][light122(f)===lamps122[0]?0:f.light122??1];
 return {e:local(...eye),f,s,c,x:center.x,z:center.z,local,gain,w:tall?.489:pair?.386:1.02,lo:tall?.116:pair?.899:.928,hi:tall?1.85:pair?1.788:1.922}
}
function mirrorAngle122(o,h,lift){
 const m=pane122(o.mirror,[p.x,0,p.z]),[x,,v]=m.e,tall=o.mirror.k==='mirror';
 const eye={...localPoint({...p,a:o.mirror.r*PI/2},.222*h,.337*h),y:1.366*h+lift};
 const at={x:m.x+x*m.c+v*m.s,z:m.z+x*m.s-v*m.c,y:(tall?.982:1.487)*h+lift};
 o.clear=v>.5&&abs(x)<m.w+.06;o.heading=o.mirror.r*PI/2;
 const span=dist(eye,at);lensPoint121(eye,at,(tall?.801:1.91)*span/h,o)
}
// Intersect each reflected ray with the glass, clip all four edges, then
// compress depth along that ray. This preserves self-occlusion and works
// on the portable software renderer without allocating a framebuffer.
function through122(points,m){
 const [x,y,z]=m.e;let poly=[];
 for(const point of points){const [u,h,v]=m.local(...point);if(v<.003)return null;
  const t=z/(z+v);poly.push([mix(x,u,t),mix(y,h,t),.043/(1+v)])
 }
 for(const [axis,sign,lim] of m.cut){
  if(!poly.length)return null;
  let out=[],a=poly.at(-1),p=a[axis]*sign<=lim;
  for(const b of poly){const q=b[axis]*sign<=lim;
   if(p!==q){const t=(sign*lim-a[axis])/(b[axis]-a[axis]);out.push([mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)])}
   if(q)out.push(b);p=q;a=b
  }poly=out
 }
 if(poly.length<3)return null;
 return poly.map(([u,h,d])=>{const a=mix(u,x,d/z);return [m.x+m.c*a-m.s*d,mix(h,y,d/z),m.z+m.s*a+m.c*d]})
}
function roomGlass122(){
 const o=finder121(),panes=o?.mode==='mirror'?[o.mirror]:roomFurniture().filter(isGlass122);
 let m=null;
 for(const pane of panes){
  if(pane.condition<=0||dist(furnPos(pane),p)>4.6)continue;
  const n=pane122(pane,CAM.eye),[u,,v]=n.local(p.x,1,p.z);
  if(n.e[2]<.164||n.e[2]>6||v<.094||abs(u)>v+1.53||!visible(n,1.82))continue;
  if(!m||dist(n,p)<dist(m,p))m=n
 }
 if(!m)return;
 const f=m.f;
 m.cut=[[0,1,m.w],[0,-1,m.w],[1,-1,-m.lo],[1,1,m.hi]];
 plane122=m;
 try{
  const home=homeId()===p.lot,back=home?walls[G.room.wall]:'#a08696',floor=home?floors[G.room.floor]:'#967e76';tr();
  const localPt=(a,y,b)=>[m.x+m.c*a-m.s*b,y,m.z+m.s*a+m.c*b];
  const band=(a,b,z,c)=>quad(localPt(-18,a,z),localPt(18,a,z),localPt(18,b,z),localPt(-18,b,z),c);
  band(0,3.1,12.7,back);band(.17,.41,12.61,tint(back,.64));band(3.1,12,12.7,'#ddd8c9');
  quad(localPt(-18,.011,.061),localPt(18,.011,.061),localPt(18,.011,12.72),localPt(-18,.011,12.72),floor);
  for(const a of roomFurniture())if(a!==f&&!a.prop&&['bed','sofa','wall','divider','plant','shelf','rug','desk','lamp'].includes(a.k)){
   const pos=furnPos(a),[x,,d]=m.local(pos.x,.1,pos.z);if(d>.4&&abs(x)<5.8)furniture3(a)
  }
  let remaining=3;
  for(const a of [...guests,...people()]){
   if(!remaining)break;
   if(a===p||!a.f||a.lot!==p.lot||a.gone||a.ride||a.ward||a.down||a.dead||residentSteps.has(a))continue;
   const [x,,d]=m.local(a.x,1,a.z);if(d<.35||d>5.7||abs(x*m.e[2]+d*m.e[0])>(m.w+.48)*(m.e[2]+d))continue;
   humanoid(careLook(a),a.x,a.z,a.a,a.ph||0,a.motion||0,0,1,a.seated?'seat':'',true);remaining--
  }
  if(o?.mode==='mirror')humanoid(model121(p,o),p.x,p.z,o.heading+(o.pose==='Vogue'?.171:0),realTime*5.87,0,0,1,o.pose==='Sway'?'dance':'');
  else if(p.q[0]?.station===f&&p.q[0].elapsed)drawStep(p,p.q[0]);
  else if(!p.q[0]?.elapsed)humanoid(careLook(p),p.x,p.z,p.a,walkPhase,runAnim,jump)
 }finally{plane122=null;tr()}
}
function frame122(w,z,c){
 const trim=tint(c,.83);for(const s of [-1,1]){
  box(s*(w*.5-.032),.081,z*.421,.066,1.818,.081,trim);
  box(s*.504,.101,.488,.018,1.772,.023,'#c6b696')
 }
 box(-.535,.839,.534,.053,.356,.042,'#e0be8a');box(0,1.87,.473,w,.061,.063,trim)
}
function vanityTop122(w,f){
 const col=tint(f.col||'#865a4a',.92);box(0,.407,.08,w*.74,.233,.85,col);
 for(let s of [-1,1]){box(.43*s,.435,.516,.81,.175,.041,tint(col,1.16));box(.43*s,.498,.55,.174,.035,.04,'#eec286')}
 // Brush cup, comb, tray and a compact set on the actual table top.
 cylinder(-.899,.836,-.074,.106,.184,'#c29377',9);
 for(let i=-1;i<2;i++){const x=-.903+i*.052;link([x,.924,-.073],[x+i*.041,1.162+i*.036,-.055],.019,'#594439',.02,7);oval(x+i*.041,1.207+i*.036,-.055,.039,.056,.037,'#76565a',7)}
 box(-.427,.834,.159,.429,.043,.24,'#544058');for(let i=0;i<5;i++)box(-.583+i*.079,.877,.159,.067,.016,.176,['#874252','#be795c','#ce9591','#9a6076','#dcb69b'][i]);
 const lamp=light122(f);box(0,1.958,-.341,w-.45,.034,.053,lamp[1],lamp[2])
}