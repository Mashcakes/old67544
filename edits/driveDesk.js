// Driver controls are transient. The chosen physical parts remain with the vehicle.
let driving=null,washJob=null;
function clearDriving(){driving=null;washJob=null}
function ignition(c){driving={id:c.id,gear:'auto',speed:0,secure:true,coast:0,hold:0,reverse:0,gearNum:1};c.hazards=false;hudTimer=0;rig(c)}
function controlsFor(c){if(!driving||driving.id!==c.id)ignition(c);return driving}
function cruiseOff(){if(driving)driving.speed=0}
const beltOn=c=>c!==car()||!driving||driving.id!==c.id||driving.secure;
const safetyName=c=>isOpenRide(c)?'Helmet':'Seat belt';
function gearText(c){const u=driving;if(!atWheel()||!u||u.id!==c.id)return 'D';if(u.gear==='park')return 'P';if(u.gear==='neutral')return 'N';if(u.gear==='reverse'||c.s<-.12)return 'R';if(lightRide(c))return c.type===24?'SK':rig(c).mode==='eco'?'1':rig(c).mode==='sport'?'3':'2';return 'D'+u.gearNum}
function shiftDrive(c,g){if(abs(c.s)>.4)return toast('Stop completely before changing direction.');const u=controlsFor(c);c.s=0;u.speed=0;u.gear=g;u.reverse=0;u.hold=0;hudTimer=0}
function switchCruise(c,inc=0){
 if(!c||!atWheel()||lightRide(c))return;
 const u=controlsFor(c),step=speedUnit()==='mph'?1.609344:1;
 if(!inc&&u.speed){cruiseOff();toast('Cruise cancelled');return}
 if(c.s<3||c.fuel<=0||c.hp<=0||!['auto','drive'].includes(u.gear))return toast('Reach '+speedText(11)+' in Drive first.');
 const max=Math.min(CAR[c.type].max*3.6,limiterOn()?localLimit(c):220);
 u.speed=cl((u.speed||c.s*3.6)+inc*step,10,max);hudTimer=0;toast('Cruise set · '+speedText(u.speed)+'. You steer and brake.')
}
function driveKey(k){
 const c=car(),d=controlsFor(c);
 if(k==='b'){d.secure=!d.secure;toast(safetyName(c)+(d.secure?' secured':' unfastened'));hudTimer=0;return true}
 if(k==='k'||k==='['||k===']'){switchCruise(c,k==='['?-1:k===']'?1:0);return true}
 if(k===';'){c.hazards=!c.hazards;setTurn(c,0);toast('Hazards '+(c.hazards?'on':'off'));return true}
 return false
}
function openDrive(c){if(atWheel()&&!playerStop()&&!washJob)show('driveDesk',{id:c.id})}
function driveBadges(c){if(!atWheel()||!driving||driving.id!==c.id)return '';let n=(c.hazards?'⚠ ':'')+(beams(c)?'◁ ':'')+(!beltOn(c)?'! ':'')+(driving.speed?'SET '+speedNumber(driving.speed):'');return n?`<small class="drive-dot">${n}</small>`:''}
V.driveDesk=o=>{
 const c=car();if(!c||!atWheel())return V.vehicles();const data=rig(c),d=controlsFor(c),low=lightRide(c),ice=!electric(c)&&!footPowered(c),stopped=abs(c.s)<.4;
 const actionNow=(fn)=>{fn();redraw(true);hudTimer=0};
 const gear=Object.entries({auto:'Auto',park:'P',reverse:'R',neutral:'N',drive:'D'}).map(([k,n])=>btn(n,()=>actionNow(()=>shiftDrive(c,k)),'grow '+(d.gear===k?'selected':''),!stopped)).join('');
 const signals=()=>[-1,0,1].map((j)=>btn(j===-1?'← Left':j?'Right →':'Off',()=>actionNow(()=>{c.hazards=false;setTurn(c,j)}),'grow '+(!c.hazards&&blinking(c)===j?'selected':''))).join('');
 return panel(low?'Ride controls':'Drive controls',CAR[c.type].n+' · '+CAR[c.type].body,`<div class="drive-display"><div><strong>${speedText(abs(c.s)*3.6)}</strong><span>${gearText(c)} · ${data.mode}</span></div><div><small>LIMIT</small><strong>${speedNumber(localLimit(c))}</strong></div></div>${bar(footPowered(c)?'Stamina':ice?'Fuel':'Charge',footPowered(c)?p.bio.stamina:c.fuel)}${toggle(safetyName(c)+' · B',d.secure,v=>actionNow(()=>d.secure=v))}${!low?`<h3>Transmission</h3><div class="actions">${gear}</div><p>${!stopped?'Stop to shift. ':''}${d.gear==='auto'?'W moves forward. S brakes, then reverses after a short hold.':d.gear==='park'?'Parked. Select D or Auto to move.':d.gear==='neutral'?'Coast in neutral. Brake and stop to shift.':'W accelerates in selected direction. S brakes.'}</p>`:''}${select(low?'Riding effort':'Drive mode',data.mode,low?{eco:'Easy · conserve energy',normal:'Steady · balanced',sport:'Sprint · maximum pace'}:{eco:'Eco · lower consumption',normal:'Normal · balanced',sport:'Sport · faster response'},v=>actionNow(()=>data.mode=v))}${toggle('Speed limiter · Shift',limiterOn(),v=>actionNow(()=>{p.limiter=v}))}${low?'':`<h3>Cruise · K</h3><div class="actions">${btn('−',()=>actionNow(()=>switchCruise(c,-1)),'grow',!d.speed)}${btn(d.speed?'Cancel · '+speedText(d.speed):'Set current speed',()=>actionNow(()=>switchCruise(c)),'grow',c.s<3&&!d.speed)}${btn('+',()=>actionNow(()=>switchCruise(c,1)),'grow',!d.speed)}</div><p>Maintains speed, not distance. Steer and brake yourself. [ and ] adjust the set speed.</p>`}
 <h3>Signals</h3><div class="actions">${signals()}</div><div class="actions">${btn('Hazards',()=>actionNow(()=>driveKey(';')),'grow '+(c.hazards?'selected':''))}${btn(low?'Bell':'Horn',()=>{closeAll();handleKey('x')},'grow',false,'sound')}</div>${select('Lights',data.lamps,{auto:'Automatic',on:'On',off:'Off'},v=>actionNow(()=>data.lamps=v))}${select('Speed display',G.modern.miles?'mi':'km',{mi:'mph · posted units',km:'km/h · converted limit'},v=>actionNow(()=>G.modern.miles=v==='mi'))}<div class="stack">${tile('car','Parking or wash','Lots, meters and vehicle care',()=>show('vehicles'))}${c.own?tile('tool','Installed parts','Review performance & customize while parked',()=>show('rideBuild',{id:c.id})):''}</div>`,btn('Resume',closeAll,'primary fill'),'narrow',low?'cycle':'car')
};
function driveLoad(c){const d=rig(c);return (d.mode==='eco'?.81:d.mode==='sport'?1.24:1)*(1-d.power*.077)*(lightRide(c)?2.5:motorCycle(c)?1.23:1)}
function motionInput(c,dt,fw,lr){
 const d=controlsFor(c),u=rig(c),mode=u.mode,tired=footPowered(c)&&p.bio.stamina<12,low=lightRide(c),gear=d.gear,park=gear==='park',v=abs(c.s),brake=gear!=='auto'&&fw<-.06;
 if(key[' ']||fw<-.06||c.fuel<=0||c.hp<=0||c.flooded||G.heat||G.accident)d.speed=0;
 if(gear==='auto'){
  if(fw<-.04&&c.s>.08)d.hold=.42;
  if(fw>=-.04)d.hold=0;
  if(fw<0&&c.s<=.08&&d.hold>0){d.hold-=dt;fw=0;c.s=0}
 }else fw=gear==='neutral'||park?0:Math.max(0,fw)*(gear==='reverse'?-1:1);
 if(d.speed){if(limiterOn())d.speed=Math.min(d.speed,localLimit(c));if(fw<.07)fw=cl((d.speed/3.6-c.s)*2+.19,0,1)}
 const next=cl(1+Math.floor(v/(motorCycle(c)?6:6.55)),1,6);
 if(next!==d.gearNum){d.gearNum=next;d.coast=electric(c)||low?0:.12}d.coast=Math.max(0,d.coast-dt);
 const weight=c.cargo?(usedSpace(c.cargo.cabin)+usedSpace(c.cargo.trunk))*(low?.004:.00022):0;
 return {throttle:fw,steer:lr,park,brake,torque:(tired?.49:mode==='eco'?.77:mode==='sport'?1.21:1)*(1+u.trans*.077)*(d.coast>0?.39:1)/(1+weight),max:(tired?.43:mode==='eco'?.85:mode==='normal'&&low?.93:1)*(1+u.trans*.044),grip:(1+.057*u.chassis+(c.mods?.spoiler&&v>12?.037:0))*(c.service<16?.92:1),brakes:(1+u.brakes*.13)*(c.type===24?.59:low?.7:1),coast:footPowered(c)?.47:electric(c)?1.45:1}
}
function rideEffort(c,dt,fw){
 const u=rig(c),distM=dt*abs(c.s);if(distM<.002)return;
 u.dust=cl(u.dust+distM*(G.weather==='Rain'?.019:seaward(c)>sandLine?.069:.009)*(u.wax>now()?.33:1),0,100);
 if(!isOpenRide(c))return;
 c.pedal=mod((c.pedal||0)+Math.sign(c.s)*distM*1.22,TAU);c.kicking=fw>.15;
 if(!footPowered(c)&&c.type!==26)return;
 const effort=distM*(c.type===26?.22:fw>.15?1:.15)*(u.mode==='sport'?1.42:u.mode==='eco'?.76:1)*(1-u.power*.12);
 if(G.flags.biology){p.bio.stamina=cl(p.bio.stamina-effort*(.061-.00031*(p.bio.fitness||0)),0,100);p.bio.load=cl(p.bio.load+effort*.008,0,100);p.bio.fitness=cl(p.bio.fitness+effort*.00068,0,100)}
 if(G.flags.motives){p.need.water=cl(p.need.water-effort*.012,0,100);p.need.energy=cl(p.need.energy-effort*.006,0,100)}
 skill('body',effort*.00028)
}
function observedRule(c,dt,mine,sand){
 if(sand||c.s<1.55)return '';
 if(mine&&!beltOn(c)&&c.s>4)return 'Missing safety gear';
 if(!crossers.size)return '';
 const dx=sin(c.a),dz=-cos(c.a);
 for(const [a,t] of crossers)if(t.go&&dist(c,a)<9){const x=a.x-c.x,z=a.z-c.z,f=x*dx+z*dz-CAR[c.type].l*.5;if(f>=-.14&&f<.24+c.s*dt&&abs(x*dz-z*dx)<3.04)return 'Crosswalk violation'}return ''
}