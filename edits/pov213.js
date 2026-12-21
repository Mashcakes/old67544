// n = (-sin a,0,cos a). Reflect the plane-normal component only. Reflect
// the right and up axes too; a conventional lookAt would undo handedness.
function reflectRay213(m,[x,y,z],position=false){
 const d=2*(m.c*(position?z-m.z:z)-m.s*(position?x-m.x:x));
 return [x+m.s*d,y,z-m.c*d]
}
const glassFocal213=()=>1/Math.tan((opt.fov213||66)*PI/360);
let look213=null;
function head213(yaw,pitch){
 const h=p.f.height;return {yaw,pitch:cl(pitch,-.53,.7),y:1.59*h+heelGain(p.f)*.01}
}
function neck213(v,Y,h){
 // Move the rotation centre from the ordinary waist hinge to the head.
 const k=(Y-.86)*h,dx=k*sin(v.pitch);
 tr(p.x-dx*sin(v.yaw),p.z+dx*cos(v.yaw),v.yaw,v.y-h*.86-k*cos(v.pitch),h);leanPose=v.pitch
}
function pupil213(v){
 const h=p.f.height,reach=(.178*cos(v.pitch)+.024*sin(v.pitch))*h;
 return {...localPoint({...p,a:v.yaw},0,reach),y:v.y+h*(.024*cos(v.pitch)-.178*sin(v.pitch))}
}
function mirrorAngle122(o,h,lift){
 const m=pane122(o.mirror,[p.x,0,p.z]),tall=o.mirror.k==='mirror';
 o.heading=o.mirror.r*PI/2;
 const eye={...localPoint({...p,a:o.heading+(o.pose==='Vogue'?.171:0)},.22*h,.34*h),y:1.369*h+lift};
 const [x,y,z]=reflectRay213(m,[p.x,(tall?.94:1.493)*h+lift,p.z],true),at={x,y,z};
 const d=dist(eye,at),fit=Math.min(1,o.ratio/(tall?.63:.87));
 const u=m.local(eye.x,eye.y,eye.z),t=u[2]/(u[2]+m.e[2]);
 o.clear=u[2]>.092&&abs(mix(u[0],m.e[0],t))<m.w&&mix(eye.y,y,t)<m.hi;
 lensPoint121(eye,at,(tall?.784:1.679)*fit*d/h,o)
}
function eye207(o){
 const h=p.f.height,f=o.mirror,base=f.r*PI/2,regular=o.mode===2,face=o.mode===0;
 const m=pane122(f,[p.x,0,p.z]),lift=heelGain(p.f)*.01;
 const neck=cl(ad(p.a,base+o.pan),-1,1),turn=ad(base,p.a);
 let pitch=regular?.21:0,yaw=base+o.pan,focal=glassFocal213(),eye;
 // Frame the virtual head and feet, never the mirror's bounding box. The
 // focal length only changes for a requested crop, never on a natural pan.
 for(let i=0;i<3;i++){
  const headYaw=p.a+neck*(regular?.82:.71);
  o.head213=head213(headYaw,(pitch+o.tilt)*.51);
  eye=pupil213(o.head213);
  if(regular){yaw=base+o.pan+turn*.18;break}
  const [x,,z]=reflectRay213(m,[p.x,0,p.z],true),distance=Math.hypot(x-eye.x,z-eye.z);
  const low=(face?1.09:f.k==='mirror'?0:.56)*h+lift,high=1.939*h+lift;
  const up=Math.atan2(eye.y-high,distance),down=Math.atan2(eye.y-low,distance);
  pitch=(up+down)*.5+(down-up)*(H<500?.116:.089);
  focal=(H<500?.635:.69)/Math.tan((down-up)*.5)*Math.min(1,W/H/(face?.922:.496));
  yaw=angle(eye,{x,z})+o.pan
 }
 camera(eye,yaw,cl(pitch+o.tilt,-.83,1.25),0,focal);
 const label=$('meter213');if(label){const text=`${Math.round(360/PI*Math.atan(1/focal))}° FOV  ·  ${m.local(...CAM.eye)[2].toFixed(2)} m`;if(label.textContent!==text)label.textContent=text}
}
function stance213(o,dx,dz){
 const b=o.mirror.r*PI/2,s=sin(b),c=cos(b),max=o.mirror.prop==='stylist'?.287:o.mirror.k==='mirror'?.412:.623;
 const u=cl(o.shift+dx,-max,max),depth=cl(o.depth+dz,-.265,1.48),x=o.origin.x+c*u-s*depth,z=o.origin.z+s*u+c*depth;
 if(!indoorBlocked(x,z,.303)&&!guests.some(a=>!a.gone&&dist(a,{x,z})<.46)){
  o.shift=u;o.depth=depth;p.x=x;p.z=z;renderDelay=0
 }
}
function step207(o,shift,tilt){
 if(o.shift!==shift)stance213(o,shift-o.shift,0);
 p.a=o.mirror.r*PI/2+o.turn*PI/12;
 o.tilt=cl(tilt,-.74,.89);renderDelay=0
}
function turn207(o,d){o.turn=cl(o.turn+d,-4,4);step207(o,o.shift,o.tilt)}
function center213(o){
 o.turn=o.pan=o.depth=0;Object.assign(p,o.origin);o.shift=0;step207(o,0,0)
}
V.glass207=o=>{
 $('panel').className='reflection207';
 const frame=(name,i)=>`<button aria-pressed="${o.mode===i}" ${action(()=>{o.mode=i;o.pan=o.tilt=0;redraw()})}>${name}</button>`;
 const move=(name,x,z,icon)=>`<button type="button" aria-label="${name}" title="${name}" ${action(()=>stance213(o,x,z))}><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" width="18" height="18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(${icon}deg)"><path d="M4 10h12m-6-6 6 6-6 6"/></svg></button>`;
 return `<div id="pan207" aria-label="Drag to look around" role="region"></div><span id="meter213"></span><button type="button" class="exit207" aria-label="Leave mirror" ${action(closeAll)}>${ic('close',19)}</button>
 <aside aria-label="Move in front of the mirror">${move('Step left',-.098,0,180)}${move('Move closer',0,-.145,-90)}${move('Step back',0,.145,90)}${move('Step right',.098,0,0)}</aside>
 <footer><small>Drag to look around</small><div><button aria-label="Turn left" ${action(()=>turn207(o,-1))}>${icon190('prev',19)}</button>${frame('Eyes',2)}${frame('Face',0)}${frame(o.mirror.k==='mirror'?'Outfit':'Portrait',1)}<button aria-label="Turn right" ${action(()=>turn207(o,1))}>${icon190('next',19)}</button><button aria-label="Center view" ${action(()=>center213(o))}>${icon190('again',18)}</button></div></footer>`
};
function bindGlass207(o){
 renderDelay=0;const pad=$('pan207');let start;
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,o.pan,o.tilt,CAM?.focal||1.55]};
 pad.onpointermove=e=>{if(!start||!pad.hasPointerCapture(e.pointerId))return;
  const delta=x=>Math.atan(2*x/H/start[4]);o.pan=cl(start[2]+delta(e.clientX-start[0]),-1.19,1.19);
  step207(o,o.shift,start[3]+delta(e.clientY-start[1]))
 };
 pad.onlostpointercapture=()=>start=null;
 pad.onwheel=e=>{e.preventDefault();stance213(o,0,Math.sign(e.deltaY)*.098)}
}
document.addEventListener('keydown',e=>{
 const u=current(),k=e.key.toLowerCase();if(u?.id!=='glass207'||e.ctrlKey||e.metaKey)return;
 const o=u.arg,run={arrowleft:()=>stance213(o,-.059,0),arrowright:()=>stance213(o,.059,0),arrowup:()=>step207(o,o.shift,o.tilt-.04),arrowdown:()=>step207(o,o.shift,o.tilt+.04),w:()=>stance213(o,0,-.089),s:()=>stance213(o,0,.089),q:()=>turn207(o,-1),e:()=>turn207(o,1),r:()=>center213(o)}[k];
 if(typeof run==='function'){e.preventDefault();e.stopImmediatePropagation();run()}
},true);
