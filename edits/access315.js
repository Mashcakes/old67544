const stamp315=f=>[f.k,f.i,f.j,f.r].join(':');
const bed315=f=>f?.k==='bed'||f?.k==='bed2';
const onLap315=(u=handUnit(true))=>book300(u)&&u.data.place300===carried300()&&!!(seat244()||p.q[0]?.lap315===u.id);
const plug315=u=>placed300(u)?workingDesk(placed300(u)):u.data.place300===carried300()&&!!(plugAtHome()||techAt()||workingDesk());
function beside315(f){
 if(!p.lot||dist(p,furnPos(f))>2.04)return false;
 return [-.5,.5].some(s=>{const pos=fixturePoint(f,TILE*s,TILE);return dist(p,pos)<.793&&footSegment(p,pos,p.lot,.31)})
}
function here315(f){
 if(!f||!p.lot||reserved(f)||!roomFurniture().includes(f))return false;
 if(f.k==='desk'&&beside315(f))return true;
 const path=routeStep(p,{kind:'packUp',station:f});
 return !!path&&(!path.length||path.length===1&&dist(p,path[0])<.64)
}
function touch315(f,label,run){
 if(!f||!p.lot||!roomFurniture().includes(f)||p.ride||G.heat||G.surrender||inFacility())return toast('Return to the room first.');
 if(f.condition<=0)return toast('Repair this object first.');
 if(p.q.length&&!seat244())return toast('Finish or cancel your current action first.');
 if(here315(f)&&!seat244())return run();
 const q={kind:'packUp',label,option:'reach',index:-1,duration:0,fee:0,touch315:stamp315(f),done:()=>{
  if(!p.q.length&&here315(f)&&!G.heat&&!G.surrender&&!G.accident)run();else toast('The controls are no longer within reach.')
 }};
 prepareStep(q,f,p);q.path=routeStep(p,q);q.total=.61;
 if(!q.path)return toast('No clear path to '+objectName(f)+'.');
 if(seat244())stand198();startStep(q)
}
function pcAccess315(next){
 const u=handUnit(true),f=placed300(u);if(!f||here315(f)&&!seat244())return false;
 touch315(f,'Use '+u.model.n,()=>{
  if(placed300(u)===f&&handUnit(true).data===u.data&&usable300(u))next();else toast('Computer unavailable.')
 });return true
}
function relocate315(o,u,to){
 const key=spot300(u),shelf=closestFixture(['shelf']);
 if(p.q.length||!present300(u))return toast('Finish your activity or return to this computer first.');
 const from=placed300(u)||(key==='shelf'?shelf:null),end=to==='shelf'?shelf:typeof to==='object'?to:null;
 const done=()=>{if(spot300(u)!==key||!present300(u))return toast('The computer moved.');move300(o,u,to,true)};
 const carry=()=>end&&end!==from?touch315(end,'Set down '+u.model.n,done):done();
 if(from)touch315(from,'Pick up '+u.model.n,carry);else carry()
}
function light315(f,n){
 const set=()=>{f.light122=n;if(L[p.lot]?.level246)keepFixture246(f);saveTimer=38;Sound.play('action');if(ui.length)redraw(true);else toast('Reading light · '+lamps122[n][0])};
 const q=seat244();if(q&&within315(q.station,f))return set();
 touch315(f,'Reading light',set)
}
function within315(seat,f){
 const pos=routinePoseAt(p,seat244()),b=furnPos(f);return seat&&dist(pos,b)<=1.68&&roomLine213({...pos,seated:true},b)
}
function seatTools315(f){
 const lamp=roomFurniture().find(v=>v.k==='lamp'&&v.condition>0&&within315(f,v));
 const books=units300().filter(u=>book300(u)&&u.data.place300===carried300());
 const load=load184(p),washer=load&&load.place===p.lot&&machineAt184(load);
 return books.map(u=>tile('desktop',u.model.n,Math.floor(u.data.cell269)+'% · '+net269(u)+' · On battery',()=>use300(u.id),'',!usable300(u))).join('')+(lamp?lamp199(lamp):'')+(washer?tile('shirt',phase184(load),load.left?spanLabel(load.left)+' left':'Go to the washer',()=>touch315(washer,'Laundry',()=>show('linen79',{machine:roomFurniture().indexOf(washer)}))):'')
}
function bedUse315(f,h){
 if(!bed315(f)||!roomFurniture().includes(f))return;
 queueFurn(roomFurniture().indexOf(f),'use',h?{sleep315:h}:null)
}
function sleepPanel315(f,short=false){
 if(!bed315(f))return '';
 const alarm=ready292()?next292():null,h=alarm?.at-now(),live=h>1/60&&h<=12;
 const hours=FURN[f.k][5],choice=t=>btn('Sleep · '+spanLabel(t),()=>bedUse315(f,t),'grow small',f.condition<=0,'moon');
 return `<h3>Sleep</h3><div class="actions">${short?'':choice(hours)}${choice(2)}${choice(4)}${live?btn('Until '+plannerClock227(alarm.at),()=>bedUse315(f,h),'grow small',f.condition<=0,'clock'):''}</div>`+(live?`<small>${esc(alarm.row.name)} · ${spanLabel(h)} until alarm</small>`:!ready292()?'<small>Phone unavailable · alarms won’t wake you.</small>':'')
}
function lapMesh315(m,q){
 const u=handUnit(true,q.lap315),c=u.model.color,base=m.f.k==='table'?.809:m.f.k==='sofa'?.801:.824;
 tr(m.x,m.z,m.a);
 box(0,base,-.385,.555,.027,.363,'#9caab4');box(0,base+.029,-.453,.498,.006,.162,'#303c44');
 box(0,base+.03,-.292,.142,.005,.072,'#b9c7cc');box(0,base,-.553,.562,.345,.031,'#25333e');
 box(0,base+.02,-.532,.515,.298,.011,c,.46);box(0,base+.07,-.523,.355,.202,.009,'#d4e6ee',.45);tr()
}
