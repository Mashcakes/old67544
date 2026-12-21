// Relative camera motion works in the standalone HTML and without pointer
// capture in sandboxed previews. Menus always get a normal cursor.
// Free look belongs to the camera, not the character's stance. Pause it for
// conversations and interactive scenes, without clearing the user's choice.
let freeLook=false,closeLook=false,shoulderBlend=0,focusBlend=0;
const lookBusy=()=>!!(dialogue||deciding()||liveMatch()||isBroadcast43()||p?.q[0]?.live?.ask||p?.q[0]?.annex);
const lookOn=()=>!!(playing&&p&&(p.armed||freeLook)&&!ui.length&&!exchange&&!G.surrender&&!G.over&&!document.hidden&&!lookBusy());
const directMouse=e=>e.pointerType==='mouse'&&lookOn();
function toggleFreeLook(){
 if(!playing||!p||ui.length||p.armed||G.surrender||G.over||exchange||lookBusy())return;
 freeLook=!freeLook;drag=walkTarget=null;camHold=2;hudTimer=0;syncLook(true);
 toast(freeLook?'Mouse look · Middle click to release':'Drag to look around')
}
function resetLook(){
 freeLook=closeLook=false;shoulderBlend=focusBlend=0;
 if(document.pointerLockElement===$('stage'))document.exitPointerLock();
 $('stage').classList.remove('mouse-look');looking=false
}
function followLook(dt){
 if(!p.armed||!lookOn())closeLook=false;
 const ease=1-Math.exp(-dt*14);
 shoulderBlend=mix(shoulderBlend,p.armed&&!p.ride&&!exchange?1:0,ease);
 focusBlend=mix(focusBlend,closeLook?1:0,ease);
 if(shoulderBlend<.001)shoulderBlend=0;
 if(focusBlend<.001)focusBlend=0
}
function lookDelta(dx,dy){
 const sensitivity=1-focusBlend*.34;dx*=sensitivity;dy*=sensitivity;
 camYaw+=(opt.invertX?-1:1)*dx*.0065*opt.mouseSens;
 if(!p.lot||lookOn())camPitch=cl(camPitch+(opt.invertY?-1:1)*dy*.004*opt.mouseSens,camMode===1?-.34:lookOn()?-.28:-.14,.91);
 camHold=2.5
}
const captureLook=()=>opt.captureLook??(window.top===window.self);
let looking=false,requestingLook=false;
function syncLook(gesture){
 const on=lookOn(),stage=$('stage');
 if(on!==looking){looking=on;stage.classList.toggle('mouse-look',on);drag=null}
 if(!on){if(document.pointerLockElement===stage)document.exitPointerLock();return}
 if(!gesture||requestingLook||document.pointerLockElement||touchMode()||!captureLook()||!stage.requestPointerLock)return;
 try{requestingLook=true;const result=stage.requestPointerLock();result?.catch(()=>{requestingLook=false})}catch{requestingLook=false}
}
document.addEventListener('pointerlockchange',()=>{requestingLook=false;drag=null;closeLook=false;syncLook(false)});
document.addEventListener('pointerlockerror',()=>{requestingLook=false});
document.addEventListener('mousemove',e=>{
 // During capture some browsers report a synthetic jump to the screen origin.
 if(requestingLook||!lookOn()||e.sourceCapabilities?.firesTouchEvents||(!document.pointerLockElement&&!$('stage').contains(e.target)))return;
 const {movementX:x,movementY:y}=e;
 if((x||y)&&Number.isFinite(x)&&Number.isFinite(y))lookDelta(x,y)
});
window.addEventListener('pointerup',e=>{if(e.button===2||!(e.buttons&2))closeLook=false});
window.addEventListener('pointercancel',()=>closeLook=false);
window.addEventListener('blur',()=>{closeLook=false;if(document.pointerLockElement===$('stage'))document.exitPointerLock()});
