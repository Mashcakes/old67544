function cabin237(){
 const c=car();if(!c||isOpenRide(c)||c.coach175||exchange||playerStop()||motorRun||parkAssist||washJob||lessonFor(c))return;
 const j=G.rideJob,passenger=!!(j&&tripCar()===c&&(j.state==='riding'||j.seated77));
 if(!passenger&&!atWheel())return;
 return {c,passenger,side:passenger?1:-1}
}
function sameSeat237(o){
 const a=cabin237();return a&&a.c===o.seat237.c&&a.side===o.seat237.side
}
function leaveCab237(o){
 cancel121(o);closeAll();
 if(exchange)return;
 if(!o.seat237.passenger&&car()===o.seat237.c&&abs(car().s)>.12)toast('Camera closed · vehicle moving');
 else if(handUnit().data.charge<2)toast('Camera closed · charge your phone')
}
function cabinEye237(o){
 const {c,side,passenger}=o.seat237,{cabZ}=glass62(c),s=sitting62(c,p.f,side,cabZ),height=s.eye-vehicleDrop(c);
 const at=(x,z,y)=>({...localPoint(c,s.x+x,z-s.z),y:height+y});
 const shake=!calm95.matches&&opt.shake&&passenger&&!o.steady237?cl(abs(c.s)*.00051,0,.007)*sin(12*worldTime):0;
 o.clear=true;
 if(o.mode==='self'){
  const eye=at(-side*.133,.653,.061+shake);lensPoint121(eye,at(0,0,-.106*s.scale),1.36/s.scale,o);
 }else{
  const sideView=o.aim237==='window',eye=at(sideView?side*.086:-side*.064,sideView?.112:.187,.009+shake);
  camera(eye,c.a+(sideView?side*1.51:0)+o.yaw,o.pitch+shake,0,1.55*o.zoom*Math.min(1,W/H/o.ratio));CAM.len=.012
 }
}
function aim237(o,dx,dy){
 if(o.mode==='self'){o.pan=cl(o.pan+dx,-.252,.252);o.tilt=cl(o.tilt-dy,-.24,.29)}
 else{o.yaw=cl(o.yaw-dx,-1.28,1.28);o.pitch=cl(o.pitch-dy,-.58,.78)}renderDelay=0
}
function cabModes237(o){
 return [['road','Windshield'],['window','Window'],['self','Selfie']].map(([k,t])=>`<button aria-pressed="${k===o.aim237}" ${action(()=>{
  cancel121(o);reset121(o,k==='self'?'self':'rear');o.aim237=k;redraw()
 })}>${t}</button>`).join('')
}
function cabTools237(o,button){
 const front=o.mode==='self',passenger=o.seat237.passenger,poses=['Smile','Still','Profile'];
 const adjust=front?button('Change pose',ic('user',16)+o.pose,()=>{o.pose=poses[(poses.indexOf(o.pose)+1)%poses.length];redraw()},o.pose!=='Still'):button('Center lens',ic('camera',16)+' Center',()=>{o.yaw=0;o.pitch=.084;o.zoom=1;redraw()});
 const strip=button('Trip strip',ic('grid',15)+' Trip strip',()=>{o.strip237=!o.strip237;o.hint237=o.strip237?'3 frames · 1 photo · Keep the lens open':'Single photo';redraw()},o.strip237);
 const steady=button('Stabilization',ic('spark',15)+' Steady',()=>{o.steady237=!o.steady237;redraw()},o.steady237);
 const optic=handUnit().data.optic121?button('Frame Mini',ic('camera',15)+' Mini',()=>{o.pro=!o.pro;o.zoom=1;redraw()},o.pro):'';
 return adjust+(passenger?strip+steady:optic+button('Return to road',ic('car',16)+' To road',closeAll))
}
function cabBar237(o){
 return `<div class="cabin237"><strong>${ic('car',15)} ${o.seat237.passenger?'Passenger':'Driver'}</strong><span id="place237"></span><time id="when237"></time></div>`
}
function stampCab237(o){
 const {c,passenger}=o.seat237,u=handUnit(),place=district(c.x,c.z);
 label147('place237',place);label147('when237',passenger?speedText(abs(c.s)*3.6)+' · '+time170(u):time170(u));
 label147('finderStatus121',net36().album.length+'/'+room121()+'  ·  '+Math.floor(u.data.charge)+'%')
}
function bindCab237(o,c){
 stampCab237(o);const ptr=new Map(),move=c.onpointermove,up=c.onpointerup,down=c.onpointerdown,lost=c.onlostpointercapture;
 const distance=()=>{const [a,b]=ptr.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 let zoom=null;
 const set=v=>{if(o.series237)return;o.zoom=cl(v,o.pro?.7:.75,o.pro&&o.mode==='rear'?4:2);for(const el of c.parentNode.querySelectorAll('nav button'))el.setAttribute('aria-pressed',String(+el.getAttribute('aria-label').split('×')[0]===o.zoom));lensHint121(o.zoom.toFixed(1)+'×',.65);renderDelay=0};
 c.onpointerdown=e=>{ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptr.size===2)zoom={initial:Math.max(2,distance()),base:o.zoom};down(e)};
 c.onpointermove=e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(zoom){if(ptr.size===2)set(zoom.base*distance()/zoom.initial)}else move(e)};
 c.onpointerup=e=>{if(!zoom)up(e);ptr.delete(e.pointerId);if(!ptr.size)zoom=null};
 c.onlostpointercapture=e=>{ptr.delete(e.pointerId);if(!ptr.size)zoom=null;lost(e)};
 c.onwheel=e=>{e.preventDefault();set(o.zoom*Math.exp(-e.deltaY*.0019))};
 if(o.hint237){lensHint121(o.hint237);delete o.hint237}else if(!o.seen){lensHint121('Drag to aim · Pinch to zoom',1.9);o.seen=true}
}
function stripFrame237(o,c){
 const v=o.series237,g=v.sheet.getContext('2d');if(!v.n){g.fillStyle='#fff8e9';g.fillRect(0,0,636,742)}
 const w=Math.min(c.width,c.height*616/234),h=w*234/616;
 g.drawImage(c,(c.width-w)/2,(c.height-h)/2,w,h,10,10+v.n*244,616,234);
 // Space frames in active viewfinder time. A slow render or a hidden
 // tab must not swallow a tap to cancel, or expose three identical views.
 if(++v.n<3){v.wait=.93;$('time121').textContent=v.n+' / 3';$('shoot121').classList.add('counting121');Sound.play('shutter');return}
 cancel121(o);return v.sheet
}
const viewName237=o=>o.aim237==='self'?'Selfie':o.aim237==='window'?'Window':'Windshield';
function photoInfo237(o,u,strip,place){
 return {day:G.day,h:G.h,place,device:u.id,view:strip?'Trip strip':o.seat237?viewName237(o):modes121[o.mode],lens:o.pro?'Mini':o.zoom.toFixed(1)+'×',seat:o.seat237?(o.seat237.passenger?'Passenger':'Driver'):''}
}
function readShot237(x){
 if(!x||!own(handsetModels,x.device))return;
 return {day:int(x.day,1,1,100000),h:num(x.h,0,0,24),device:x.device,place:text(x.place,'Palmera',34),view:text(x.view,'Photo',16),seat:text(x.seat,'',12),lens:text(x.lens,'',9)}
}
function caption237(item){
 const a=item.shot237;if(!a)return esc(item.caption);
 const u=handUnit(!!workspace83()),label=[deviceSpec(handsetModels[a.device]).n,a.seat,a.view,a.lens].filter(Boolean).join(' · ');
 return `<div class="capture237"><strong>${esc(a.place)}</strong><time>${dateLabel237(a.day,u,true)} · ${deviceTime237(a.h,u)}</time><small>${esc(label)}</small></div>`
}
