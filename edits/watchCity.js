// A roaming, player-controlled camera. Selection changes the subject, never its behavior.
const orbit={yaw:0,pitch:0,zoom:1,drag:null};
function resetOrbit(){Object.assign(orbit,{yaw:0,pitch:0,zoom:1,drag:null})}
function viewCity(active){
 if(playing||ui.length)return;
 resetOrbit();reel.free=active;reel.time=0;reel.stamp=0;reel.dirty=true;
 $('cover').classList.toggle('observing',active);$('return-city').hidden=!active;$('cinema').style.opacity=1;
 $('focus-city').setAttribute('aria-pressed',String(active));$('focus-city').setAttribute('aria-label',active?'Exit spectator view':'Spectate city');
 (active?$('end-watch'):$('focus-city')).focus({preventScroll:true})
}
function followPatrol(){
 const v=streetStops.find(s=>!s.mine&&s.phase!=='leave')?.unit||G.cars.find(c=>onBeat(c)&&c.ai&&!c.removed&&abs(c.s)>1.5)||G.cars.find(c=>c.ai&&!c.removed)||L.station;
 reel.follow=v;return v
}
function zoomCity(delta){orbit.zoom=cl(orbit.zoom*Math.exp(delta),.46,2.53);reel.dirty=true}
function watchKey(e,k){
 if(e.target.closest?.('button')&&['enter',' '].includes(k))return;
 if(['escape','arrowright','arrowleft',' ','+','=','-','0','arrowup','arrowdown'].includes(k))e.preventDefault();
 if(k==='escape')viewCity(false);
 else if(k==='arrowleft'||k==='arrowright'){if(!e.repeat)cutScene(reel.shot+(k==='arrowleft'?-1:1))}
 else if(k===' '&&!e.repeat)$('live-toggle').click();
 else if(['+','=','arrowup','-','arrowdown'].includes(k))zoomCity(k==='-'||k==='arrowdown'?.14:-.14);
 else if(k==='0'){resetOrbit();reel.dirty=true}
}
$('focus-city').onclick=()=>viewCity(!reel.free);$('end-watch').onclick=()=>viewCity(false);
$('watch-in').onclick=()=>zoomCity(-.22);$('watch-out').onclick=()=>zoomCity(.22);
$('cinema').onpointerdown=e=>{if(!reel.free)return;$('cinema').setPointerCapture(e.pointerId);orbit.drag={id:e.pointerId,x:e.clientX,y:e.clientY}};
$('cinema').onpointermove=e=>{
 const d=orbit.drag;if(!reel.free||!d||d.id!==e.pointerId)return;
 orbit.yaw-=(e.clientX-d.x)/Math.max(250,W)*3.84;orbit.pitch=cl(orbit.pitch+(e.clientY-d.y)*2/H,-.73,1.1);
 d.x=e.clientX;d.y=e.clientY;reel.dirty=true
};
$('cinema').onlostpointercapture=()=>orbit.drag=null;
$('cinema').onwheel=e=>{if(reel.free){e.preventDefault();zoomCity(cl(e.deltaY*.0018,-.26,.26))}};