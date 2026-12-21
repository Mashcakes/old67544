function mirrorAngle122(o,h,lift){
 const m=pane122(o.mirror,[p.x,0,p.z]),[x,,v]=m.e,tall=o.mirror.k==='mirror';
 o.heading=o.mirror.r*PI/2;
 const eye={...localPoint({...p,a:o.heading+(o.pose==='Vogue'?.171:0)},.22*h,.34*h),y:1.369*h+lift};
 const at={x:m.x+x*m.c+v*m.s,z:m.z+x*m.s-v*m.c,y:(tall?.955:1.454)*h+lift};
 const span=dist(eye,at),fit=Math.min(1,o.ratio/(tall?.67:.79));
 o.clear=v>.45&&abs(x)<m.w+.025;
 lensPoint121(eye,at,(tall?.783:1.82)*fit*span/h,o)
}
function eye207(o){
 const m=pane122(o.mirror,[p.x,0,p.z]),h=p.f.height,lift=heelGain(p.f)*.01,face=!o.mode;
 const yaw=o.mirror.r*PI/2,depth=m.e[2],forward=.098*h;
 const eye={x:p.x+m.s*forward,y:1.59*h+lift,z:p.z-m.c*forward};
 const d=2*depth-forward;
 const high=Math.atan2(eye.y-1.91*h-lift,d),lo=face?1.1:o.mirror.k==='mirror'?0:.54,low=Math.atan2(eye.y-lo*h-lift,d);
 const pitch=(high+low)*.5+(low-high)*(H<520?.077:.056)+o.tilt;
 const focal=(H<520?.674:.715)/Math.tan((low-high)*.5)*Math.min(1,(W/H)/(face?.803:.49));
 camera(eye,yaw,cl(pitch,-.68,.94),.009,focal)
}
V.glass207=o=>{
 $('panel').className='reflection207';
 const frame=(name,i)=>`<button aria-pressed="${o.mode===i}" ${action(()=>{o.mode=i;o.tilt=0;redraw()})}>${name}</button>`;
 return `<div id="pan207" aria-label="Drag to shift your view" role="region"></div><button type="button" class="exit207" aria-label="Leave mirror" ${action(closeAll)}>${ic('close',19)}</button><footer><small>Drag to shift your view</small><div><button aria-label="Turn left" ${action(()=>turn207(o,-1))}>${icon190('prev',19)}</button>${frame('Face',0)}${frame(o.mirror.k==='mirror'?'Outfit':'Portrait',1)}<button aria-label="Turn right" ${action(()=>turn207(o,1))}>${icon190('next',19)}</button><button aria-label="Center view" ${action(()=>{o.turn=0;step207(o,0,0)})}>${icon190('again',18)}</button></div></footer>`
};
function turn207(o,d){o.turn=cl(o.turn+d,-3,3);step207(o,o.shift,o.tilt)}
function step207(o,shift,tilt){
 const f=o.mirror,base=f.r*PI/2,d=f.prop==='stylist'?.196:f.k==='mirror'?.299:.398;
 const u=cl(shift,-d,d),x=o.origin.x+cos(base)*u,z=o.origin.z+sin(base)*u;
 if(!indoorBlocked(x,z,.296)){o.shift=u;p.x=x;p.z=z}
 p.a=base+o.turn*.241;o.tilt=cl(tilt,-.33,.44);renderDelay=0
}
function bindGlass207(o){
 renderDelay=0;const pad=$('pan207');let start;
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,o.shift,o.tilt]};
 pad.onpointermove=e=>{if(start&&pad.hasPointerCapture(e.pointerId))step207(o,start[2]+(e.clientX-start[0])*.78/Math.min(780,W),start[3]+(start[1]-e.clientY)*.78/H)};
 pad.onlostpointercapture=()=>start=null
}
document.addEventListener('keydown',e=>{
 if(current()?.id!=='glass207'||!e.key.startsWith('Arrow'))return;
 const o=current().arg;e.preventDefault();e.stopImmediatePropagation();
 step207(o,o.shift+(e.key==='ArrowLeft'?-.043:e.key==='ArrowRight'?.043:0),o.tilt+(e.key==='ArrowUp'?-.041:e.key==='ArrowDown'?.041:0))
},true);
