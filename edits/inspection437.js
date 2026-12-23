const zones437=['Front','Rear','Left','Right'],order437=[0,2,1,3];
function where437(r){
 const i=r.side,u=r.offset435;
 return zones437[i]+(u==null||abs(u)<.265?i>1?' side':'':(i<2?u<0?' left':' right':u<0?' front':' rear'))
}
function dot437(r){
 if(r.offset435==null)return '';
 const x=r.side<2?45+24*r.offset435:r.side===2?14:76;
 const y=r.side<2?r.side===0?17:121:67+47*r.offset435;
 return `<circle cx="${x}" cy="${y}" r="5" stroke="#fff" stroke-width="2.2" fill="#a02e22"/>`
}
function bodyLink437(c,shop=false,part){
 if(!c||isOpenRide(c)||c.type===18||c.engine289||c.ems201)return '';
 const p=c.hp<100&&c.panels290,damage=p?p.indexOf(Math.max(...p)):0;
 const moving=c===car()&&abs(c.s)>.39;
 const desc=moving?'Stop to inspect the car':alignment435(c)>.22?'Check wheel alignment':p?.[damage]>.01?'Inspect '+zones437[damage].toLowerCase()+' damage':'Inspect panels, lights and wheel alignment';
 return tile('tool','Body & suspension',desc,()=>show('inspect437',{id:c.id,part:part??damage,shop}),p?'':tag('OK','good'),moving)
}
// Isolated pose of the current model. The preview must not drive, contain
// its passengers, change its odometer or write a frame into the main view.
function inspectFrame437(out,c,yaw){
 if(exposing209||activePreview||!playing||stream68||glReady&&gl.isContextLost())return;
 const lab=lab209??=darkroom209(),d=CAR[c.type];
 const restore=[W,H,CAM,lit,fog,night,farPlane,soft,markers,faces,verts,attend142,write68,grade88];
 exposing209=true;
 try{
  W=lab.width;H=lab.height;markers=[];faces=[];verts=[];attend142=0;grade88=null;tr();
  if(glReady){gl.bindFramebuffer(gl.FRAMEBUFFER,lab.frame);stream68=pool68??=new Float32Array(700000);write68=0}
  else soft=lab.color;
  const display={...c,x:0,z:0,a:0,s:0,id:-437,bench437:plate62(c),steer:c.steer||0,showroom:true,displaySize:1,door:0,deck88:0,pilot:null,ai:false,stand:true,vacant:true,booking:null,serviceRide:false,hire71:null,braking:false,hazards:false,pursuit:false,build:{...(c.build||readBuild())}};
  const target={x:0,z:0,y:d.h*.466+.119};
  camera(target,yaw,.28,d.l*1.16,2.28);
  lit=[1.085,1.071,1.045];night=.06;fog=[.44,.53,.6];farPlane=91;
  bodyCar88(display,false);renderMeshes([finishMesh(true)]);
  if(glReady){gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,lab.buffer);lab.color.putImageData(lab.pixels,0,0)}
  out.canvas.width=W;out.canvas.height=H;
  // Cool work lights and a level concrete floor. No baked-in demo damage.
  const tone=out.createLinearGradient(0,0,0,H);tone.addColorStop(0,'#303e50');tone.addColorStop(.53,'#667889');tone.addColorStop(.54,'#7c8995');tone.addColorStop(1,'#495666');
  out.fillStyle=tone;out.fillRect(0,0,W,H);
  const beam=out.createRadialGradient(W*.5,H*.48,2,W*.5,H*.46,W*.55);beam.addColorStop(0,'#e9f4ff57');beam.addColorStop(1,'#18223155');out.fillStyle=beam;out.fillRect(0,0,W,H);
  const bay=out.canvas.parentElement,ratio=(bay.clientWidth||320)/(bay.clientHeight||158);
  const project=(x,y,z)=>{
   const {eye,R,U,F,scale}=CAM;
   const dot=v=>(x-eye[0])*v[0]+(y-eye[1])*v[1]+(z-eye[2])*v[2];
   const k=scale/dot(F);return [W*.5+k*dot(R),H*.5-k*dot(U)]
  };
  let l=W,r=0,t=H,b=0;
  for(const side of [-1,1])for(const j of [-1,1]){
   for(const [y,half] of [[.12,.46],[.98,.52],[d.h+.21,[11,12,17].includes(c.type)?.46:.274]]){
    const [x,v]=project(d.w*.51*side,y,d.l*half*j);
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,v);b=Math.max(b,v)
   }
  }
  const viewH=Math.min(H,W/ratio),sc=Math.min(1.38,viewH*ratio*.752/(r-l),viewH*.77/(b-t));
  out.save();out.translate(W*.5,H*.5+viewH*.051);out.scale(sc,sc);out.translate(-(l+r)*.5,-(t+b)*.5);
  const floor=(x,z,w,l,alpha)=>{
   out.fillStyle=alpha;out.beginPath();
   for(let j=0;j<28;j++){const a=j*TAU/28;const q=project(x+w*cos(a),.128,z+l*sin(a));out.lineTo(...q)}
   out.closePath();out.fill()
  };
  const g=layout434(c);
  for(let i=12;i>0;i--)floor(0,0,d.w*(.457+i*.021),d.l*(.434+i*.014),'#11182620');
  for(const a of g.axles)for(const s of [-1,1])floor(s*g.track,a.z,g.half+.072,g.r*.87,'#10172086');
  if(glReady){out.translate(0,H);out.scale(1,-1)}out.drawImage(lab.color.canvas,0,0);out.restore();
  out.canvas.hidden=false;out.canvas.previousElementSibling.hidden=true
 }finally{
  [W,H,CAM,lit,fog,night,farPlane,soft,markers,faces,verts,attend142,write68,grade88]=restore;
  if(glReady){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,view.width,view.height)}
  stream68=null;tr();exposing209=false
 }
}
function bind437(o){
 const canvas=$('spin437'),c=G.cars.find(v=>v.id===o.id);if(!canvas||!c)return;
 const out=canvas.getContext('2d'),side=o.part;
 const u=c.skin435?.strips[side];let right=u&&u.indexOf(Math.max(...u))>(u.length-1)*.5;
 let yaw=o.orbit??[right?-2.526:2.526,right?-.617:.617,1.586,-1.586][side],drag=null,raf=0;
 const draw=()=>{raf=0;if(canvas.isConnected&&current()?.arg===o)inspectFrame437(out,c,yaw)};
 const turn=angle=>{o.orbit=yaw=mod(angle,TAU);if(!raf)raf=requestAnimationFrame(draw)};
 canvas.onpointerdown=e=>{drag={x:e.clientX,at:yaw,id:e.pointerId};canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag?.id===e.pointerId)turn(drag.at-(e.clientX-drag.x)*5/canvas.clientWidth)};
 canvas.onlostpointercapture=()=>{drag=null};
 for(const d of [-1,1])$('view437'+d).onclick=()=>turn(yaw+d*PI/6);
 draw()
}
function estimate437(c,i){
 const align=i>3,n=align?c.skin435?.links[i-4]||0:c.panels290?.[i]||0;
 if(!n||c.hp>=100)return;
 const label=align?corners295[i-4]+' alignment':zones437[i]+(i<2?' end repair':' side repair');
 const price=garagePrice(align?7+18*n:3+n*1.06),duration=align?20:n>=21?50:30;
 const final=!align&&c.hp+n>=99.99999;
 return {align,n,label,price,duration,locked:final&&(c.bag385||alignment435(c)>.0001)}
}
function fit437(c,i){
 const work=estimate437(c,i);if(!work||work.locked||!atWorkshop(c)||c.flooded)return;
 const {label,price,duration,align,n}=work,me=p;
 confirmBox(label+'?',money(price)+' in parts · '+duration+' min. '+(align?'Replace the bent mount and set the toe angle. Tire pressure and tread will not change.':'Refit this section and its lights. Other panels, tires and wheel alignment are separate.')+' Self-repairs do not provide an insurance invoice.',()=>{
  if(!atWorkshop(c)||c.flooded||G.cash<price||!estimate437(c,i))return back();
  if(!p.lot)p.a=angle(p,c);
  const live={category:'solo',title:label,parts:align?['Raise the car','Fit the mount','Set alignment']:['Remove trim','Refit bodywork','Check lights'],motions:['notes','garageWork','garageWork'],outdoors:!p.lot,seconds:duration*.13+2.24,work437:true};
  livedStep('garageWork',label,duration/60,price,null,live,()=>{
   const now=estimate437(c,i);
   if(p!==me||!now||now.n!==n||now.locked||unsafe289(c)||inSalt(c)||c.flooded||!c.own||inOtherUse(c)||G.heat||!G.cars.includes(c)||c.removed&&!garageAccess(c)||!garageAccess(c)&&dist(outside(),c)>22||!spend(price,label))return toast('Repair interrupted. No parts fitted.');
   if(align)c.skin435.links[i-4]=0;
   else{
    const amount=Math.min(n,100-c.hp);motorBill358(c,0,amount,'');
    c.panels290[i]=0;c.skin435?.strips[i].fill(0);soft435.delete(c);
    c.hp=Math.min(100,c.hp+amount);
    if(c.hp>=99.99999){c.hp=100;reset435(c)}
   }
   skill('mechanic',.27);saveTimer=38;hudTimer=0;
   show('inspect437',{id:c.id,part:align?(i-4)%2+2:i,done:label+' complete'})
  })
 },'Fit parts · '+money(price))
}
function fixButton437(c,i){
 const e=estimate437(c,i);
 if(!e||!c.own)return '';
 if(e.locked)return `<p>${c.bag385?'Airbag deployed. Tessa can finish this repair.':'Realign the wheels before fitting the last panel.'}</p>`;
 if(!atWorkshop(c)||c.flooded)return '';
 return btn((e.align?'Align':'Refit')+' · '+money(e.price),()=>fit437(c,i),'small',G.cash<e.price)
}
V.inspect437=o=>{
 const c=G.cars.find(v=>v.id===o.id);if(!c)return V.vehicles({});
 contact295(c);
 const i=o.part,d=c.hp<100&&c.panels290||[0,0,0,0],n=d[i],front=i===0;
 const zones=i<2?[2*i,2*i+1]:[i-2,i],blocked=!c.own||!atWorkshop(c)||c.flooded;
 const grade=k=>!k?'Clear':k<7?'Scuffed':k<22?'Dented':'Crushed';
 const color=k=>!k?'good':k<15?'gold':'red';
 const controls=order437.map(j=>`<button ${action(()=>{o.part=j;delete o.done;delete o.orbit;redraw(true)})} aria-pressed="${i===j}"><i class="${color(d[j])}"></i>${zones437[j]}</button>`).join('');
 const part=i<2?front?'Bumper & hood':'Bumper & rear body':'Doors & fenders';
 const note=front&&n>21?'Reduced power':n>=22?'Panel buckled':n>=7?'Surface pushed in':n?'Finish damaged':'No collision damage';
 let rows=`<div class="piece437"><div><b>${part}</b><small>${note}</small></div><strong class="${color(n)}">${grade(n)}</strong>${fixButton437(c,i)}</div>`;
 const lamps=i<2?[-1,1].filter(s=>brokenLight290(c,i===1,s)).map(s=>s<0?'Left':'Right'):[brokenLight290(c,false,i===2?-1:1)?'Front':'',brokenLight290(c,true,i===2?-1:1)?'Rear':''].filter(Boolean);
 rows+=`<div class="piece437"><div><b>${i<2?front?'Headlights':'Brake lights':'Front & rear lights'}</b></div><strong class="${lamps.length?'red':'good'}">${lamps.length===2?'Both out':lamps.length?lamps[0]+' out':'Working'}</strong></div>`;
 if(four295(c))for(const j of zones){
  const mount=c.hp<100&&c.skin435?.links[j]||0,t=c.rubber295?.[j]||fresh295(),issue=issue295(t);
  rows+=`<div class="piece437"><div><b>${corners295[j]} mount</b><small>${psi295(t,target295(c,j))} psi · ${Math.round(t.life)}% tread${issue?' · '+issue:''}</small></div><strong class="${!mount?'good':mount<.55?'gold':'red'}">${!mount?'Aligned':mount<.55?'Off center':'Bent'}</strong>${fixButton437(c,j+4)}</div>`
 }
 const risk=unsafe289(c)?'Wait for the fire crew to clear the car.':c.flooded?'Arrange recovery before repairs.':c.hp<=0?'Disabled. Get roadside help or repair the car.':c.bag385?'Airbag deployed. Full service is required.':alignment435(c)>=.55?'Speed limited. Replace the bent mount before using assisted driving.':'';
 const hint=c.own&&blocked&&!o.shop&&d.some(Boolean)?'For self-repair, stand beside the parked car or open it in your home garage.':'';
 const caption=o.done||risk||hint;
 const body=`<div class="bay437"><div class="studio437"><div class="alt437">${rideArt(c.type,c.col)}</div><canvas hidden id="spin437" aria-label="${esc(CAR[c.type].n)}, drag to rotate"></canvas><div class="badge437">${Math.round(c.hp)}% condition</div><span>${plate62(c)}</span><button aria-label="Rotate left" id="view437-1">${ic('back',19)}</button><button aria-label="Rotate right" id="view4371">${ic('right',19)}</button></div><div class="tabs437">${controls}</div></div>${caption?`<p class="memo437${o.done?' fixed437':''}">${esc(caption)}</p>`:''}<div class="parts437">${rows}</div>`;
 let tail=four295(c)?btn('Tires',()=>show('wheels295',{id:c.id}),'grow',false,'car'):'';
 tail+=o.shop?btn('Back to Tessa',back,'grow primary'):btn('Tessa Respray',()=>openMap('paint'),'grow',false,'pin');
 return panel('Body & suspension',esc(CAR[c.type].n)+' · '+money(G.cash),body,tail,'narrow inspection437','tool')
}