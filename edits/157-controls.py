# Automatic uses the browser's standard physical game-key positions for all
# bindings, not the characters that text input or an IME happens to produce.
# Character mode remains available. No interception of OS input or text.
edit(1542," if(opt.inputLayout==='position'||e.shiftKey&&(/^Digit/.test(code)||own(codeLabels,code)))return position;", " if((opt.inputLayout!=='character'||e.shiftKey)&&keyChoices.includes(position))return position;")
edit(1542,'Automatic · game keys','Automatic · physical keys first')
edit(1580,'const o=current().arg,key=e.key.toLowerCase(),k=', 'const o=current().arg,key=gameKey(e),k=')
edit(1542,"const codeLabels={Minus:","const codeLabels={IntlBackslash:'\\\\',NumpadDecimal:'.',NumpadSubtract:'-',NumpadDivide:'/',Minus:")
edit(1573,"${tools108?tile('key','Debug menu','Unlocked for this session',askRoyal):''}",'')
# A held stick or movement key belongs to one side of a doorway only.
edit(1432,"key={};heldBindings.clear();joy.x=joy.y=0;", "key={};heldBindings.clear();stickId=null;heldTouch.clear();joy.x=joy.y=0;")
edit(3098,"$('stick').onpointerup=", "$('stick').onlostpointercapture=$('stick').onpointerup=")
before(1879,'''const lifted157=new Set();
function doorway157(){
 for(const [slot,id] of heldBindings)if(motionKeys.has(id)||id==='q'||id==='z')lifted157.add(slot);
 resetKeys();stride113=null;boom108=null;shot95=null;runAnim=0;walkTarget=null;camHold=0
}''')
edit(1542,' const slot=controlSlot(e,k);if(e.repeat', ''' const slot=controlSlot(e,k);
 if(e.repeat&&lifted157.has(slot))return;lifted157.delete(slot);
 if(e.repeat''')
edit(1542,'function releaseBinding(e){', 'function releaseBinding(e){\n lifted157.delete(controlSlot(e,gameKey(e)));')
edit(1879,' p.lot=id;syncPerspective();',' doorway157();p.lot=id;syncPerspective();')
edit(1887,'let l=L[p.lot];p.lot=', 'doorway157();let l=L[p.lot];p.lot=')
edit(1411,'  p.lot=id;G.access={...G.access,id};', '  doorway157();p.lot=id;G.access={...G.access,id};')
# A wall behind the door could spin the boom 137 degrees without rotating
# the movement axes. Shorten the boom and lift, never change the bearing.
section(2744,' let a=0,b=pitch,space=free;', 'function chooseCamera(){', ''' let b=pitch,space=free;
 if(free<Math.min(2.94,reach-.02)){
  for(const lift of [.48,.7,.91,1.13,1.3]){
   if(lift<=pitch)continue;
   const n=ray(yaw,lift,reach);
   if(n-space>.098+(lift-b)*.68){b=lift;space=n}
   if(space>2.74)break
  }
 }
 if(old){
  const v=mix(old.v,b,relax),n=ray(yaw,v,reach);
  if(n>1.24||n>=space){b=v;space=n}
 }
 const n=Math.max(.21,old?Math.min(space,mix(old.n,space,relax)):space);
 boom108={x:p.x,z:p.z,id:p.id,t:realTime,u:0,v:b,n};
 const tight=easeBody((3.05-n)/1.58);
 camera(target,yaw,b,n,1.77-tight*.66)
}
''')