const modeIds502=['eco','range','ev','comfort','normal','sport','sportPlus','track','snow','tow','offroad','mud','sand','rock','baja','custom'];
const modeLabel502={eco:'Eco',range:'Range',ev:'EV Mode',comfort:'Comfort',normal:'Normal',sport:'Sport',sportPlus:'Sport+',track:'Track',snow:'Snow',tow:'Tow/Haul',offroad:'Off-Road',mud:'Mud',sand:'Sand',rock:'Rock',baja:'Rally',custom:'Individual'};
// Each row is the counterpart's own selector: [modes, fitted equipment, the maker's names where they differ,
// the name of its personal setup if it has one]. The default calibration is always "Normal".
// Equipment: d adaptive dampers · s selectable steering weight · e staged stability control · a driven front and
// rear axles · l low range · t output that differs by mode.
const fit502={
 0:['eco normal sport','se'],                                    // Camry: Eco, Normal, Sport
 1:['eco normal','se',{eco:'Econ'}],                             // Civic: ECON button
 2:['eco normal sport','dse',{},'Individual'],                   // Golf: Eco, Normal, Sport, Individual
 3:['normal','e'],                                               // Voyager: none
 4:['eco normal sport tow snow sand mud','sea',{snow:'Slippery',sand:'Deep Snow/Sand',mud:'Mud/Rut'}], // F-150
 5:['normal sport offroad tow','dsea'],                          // Tahoe: Normal, Sport, Off-Road, Tow/Haul
 6:['normal sport snow mud','sea',{snow:'Snow/Dirt',mud:'Deep Snow/Mud'}], // Outback: Sport setting, and the low-speed terrain button with its two settings
 7:['normal offroad rock','eal',{offroad:'Off-Road+',rock:'4LO'}], // Wrangler: transfer case and Off-Road+
 8:['normal','se'],9:['eco normal','se'],
 10:['comfort normal sport','dseat',{sport:'R Mode'}],           // GT-R: three switches, Comfort / Normal / R
 11:['normal tow','e'],12:['normal','e'],                        // Super Duty chassis: Tow/Haul · Sprinter: none
 13:['normal sport sportPlus','dse',{sportPlus:'Sport Plus'},'Individual'], // 718: Normal, Sport, Sport Plus, Individual
 14:['eco normal sport sportPlus','dse',{eco:'Eco Pro'}],        // 7 Series: Eco Pro, Comfort, Sport, Sport+
 15:['range normal','se',{range:'Eco'}],16:['normal sport','se'],// city EV: Eco · Challenger R/T: Sport button
 17:['normal',''],18:['normal',''],19:['normal sport','se'],     // MX-5 automatic: Sport switch
 20:['normal sport','',{sport:'A Mode'}],
 27:['range normal sport track','dseat',{range:'Chill',sport:'Overdrive',track:'Track Mode'}], // Model S: Chill, Standard, top setting, Track Mode
 28:['range normal sport snow tow offroad rock baja sand','dsealt',{range:'Conserve',offroad:'All-Terrain',rock:'Rock Crawl',baja:'Rally',sand:'Soft Sand',tow:'Towing'}], // R1S
 29:['normal sport offroad tow','sea'],                          // Silverado: Normal, Sport, Off-Road, Tow/Haul
 30:['normal sport snow track','dse',{snow:'Slippery'},'Custom'],// Mustang GT: Normal, Sport, Slippery, Track, Custom
 31:['normal sport snow mud rock','seal',{mud:'Sand/Mud'}],      // Grand Cherokee Selec-Terrain: Auto, Sport, Snow, Sand/Mud, Rock
 32:['eco normal sport ev','se'],                                // Toyota hybrid: Eco, Normal, Sport, EV Mode
 33:['eco normal sport offroad','dsea',{sport:'Dynamic',offroad:'Off Road'},'Individual'], // V90 Cross Country
 34:['normal sport snow','dse',{snow:'Snow/Ice'},'My Mode'],     // CT5: Tour, Sport, Snow/Ice, My Mode
 35:['snow normal sport track','dse',{snow:'Weather'},'My Mode'],// Corvette: Weather, Tour, Sport, Track, My Mode
 36:['normal sport','se'],                                       // Bolt: Normal, Sport
 37:['normal',''],38:['normal',''],39:['normal',''],40:['normal',''],41:['normal',''],46:['normal',''],
 42:['eco normal sport','se'],43:['normal sport offroad tow','sea'], // Camry XSE · F-150 Lightning
 44:['comfort normal track','dse',{track:'+R'},'Individual'],    // Civic Type R: Comfort, Sport (its default), +R, Individual
 45:['normal sport sportPlus snow','dsea',{sportPlus:'Sport Plus',snow:'Wet'},'Individual'], // 911: with Wet
 47:['normal sport','ea'],48:['normal sport',''],                // 2005 Outback XT: Sport shift · E30 automatic: S programme
 49:['eco normal sport snow offroad','sea']                      // Rogue AWD: Off-road, Snow, Auto, Eco, Sport
};
const base502={
 eco:{T:.36,ease:.8,thirst:.93},range:{T:.4,ease:.8,torque:.72,max:.88,coast:1.25,thirst:.85},ev:{T:.3,ease:.85,quiet:.8},
 comfort:{T:.26,ease:.95,steer:.93,damp:.94,yaw:.98,slide:.9},normal:{T:.2},
 sport:{T:.12,hold:.55,steer:1.1,damp:1.07,yaw:1.06,slide:1.25,revs:1},sportPlus:{T:.09,hold:.68,steer:1.14,damp:1.12,yaw:1.1,slide:1.5,revs:1},
 track:{T:.07,hold:.82,steer:1.16,damp:1.16,yaw:1.16,slide:1.9,revs:1},
 snow:{T:.5,ease:.7,yaw:.93,slide:.6,low:.82},tow:{T:.3,hold:.6,coast:1.7,revs:1},
 offroad:{T:.38,hold:.5,slide:1.4,sand:.35,trail:.6},mud:{T:.34,hold:.6,slide:1.6,sand:.6,trail:1},sand:{T:.3,hold:.65,slide:1.7,sand:1,revs:1},
 rock:{T:.6,hold:.9,slide:.8,trail:1,crawl:8,low:1.22},baja:{T:.1,hold:.75,steer:1.08,damp:1.1,yaw:1.12,slide:1.8,sand:.8,trail:.8,revs:1}
};
const cal502={
 27:{range:{torque:.62},normal:{torque:.9},sport:{T:.08},track:{slide:1.7}},28:{range:{torque:.6},normal:{torque:.9}},
 10:{sport:{T:.08,steer:1.16,slide:1.6}},44:{track:{T:.07,steer:1.2,slide:1.8}},13:{sportPlus:{T:.08}},45:{sportPlus:{T:.08}},
 32:{sport:{T:.14,steer:1,damp:1,yaw:1.02,slide:1.1}},35:{snow:{low:.75}},0:{sport:{T:.14,steer:1.05,slide:1.1}},42:{sport:{T:.13}},
 4:{sport:{steer:1.04,slide:1.1}},29:{sport:{steer:1.04,slide:1.1}},43:{sport:{steer:1.04,slide:1.1}},5:{sport:{steer:1.04,slide:1.1}},
 16:{sport:{T:.11,steer:1.08,slide:1.5}},48:{sport:{T:.16}},47:{sport:{T:.15}},20:{sport:{T:.13}}
};
const tuned502=c=>(c.tune||0)>=2||(c.mods?.engine||0)>=2||(c.build?.power||0)>=2||(c.build?.trans||0)>=2;
function modes502(c){
 if(!c||footPowered(c)||lightRide(c))return [];
 const row=fit502[c.type],list=row?row[0].split(' '):['normal'];
 return !list.includes('sport')&&tuned502(c)&&c.type!==18&&c.type!==11?[...list,'sport']:list
}
const gear502=c=>fit502[c?.type]?.[1]||'';
const own502=c=>fit502[c?.type]?.[3]||'';
// The dial the driver turns with right Shift: the road settings. Terrain and towing are chosen in Drive controls, as on a console.
const dial502=c=>modes502(c).filter(k=>['eco','range','comfort','normal','sport','sportPlus','track'].includes(k)||k==='snow'&&!gear502(c).includes('a'));
function label502(c,id){
 if(id==='custom')return own502(c)||'Individual';
 if(id==='normal')return 'Normal';
 return fit502[c.type]?.[2]?.[id]||(id==='sport'&&!fit502[c.type]?.[0].split(' ').includes('sport')?'Tuner':modeLabel502[id]||'Normal')
}
const mode502=c=>{const m=c?.build?.mode;return m==='custom'&&own502(c)||modes502(c).includes(m)?m:'normal'};
const sharpest502=c=>['track','sportPlus','sport'].find(k=>modes502(c).includes(k))||'normal';
const softest502=c=>['comfort','eco','range'].find(k=>modes502(c).includes(k))||'normal';
function profile502(c,id){return {...(base502[id]||base502.normal),...(cal502[c.type]?.[id]||{})}}
function feel502(c){
 const id=mode502(c),eq=gear502(c),has=k=>eq.includes(k);
 let v=profile502(c,id);
 if(id==='custom'){
  // A personal setup: Normal with the pedal and gearbox, the steering and dampers, and the stability control each chosen by the driver.
  const n=c.build?.mix502??13,src=k=>profile502(c,[softest502(c),'normal',sharpest502(c)][k]),a=src(Math.floor(n/9)%3),b=src(Math.floor(n/3)%3),e=src(n%3);
  v={T:a.T,ease:a.ease,hold:a.hold,torque:a.torque,revs:a.revs,steer:b.steer,damp:b.damp,yaw:e.yaw,slide:e.slide}
 }
 const off=has('a')?1:.3;
 return {id,T:v.T||.2,ease:v.ease||1,hold:v.hold||0,
  follow:1+(has('s')?(v.steer||1)-1:0)+(has('d')?(v.damp||1)-1:0),rack:has('s')&&(v.steer||1)>1?1+((v.steer||1)-1)*.35:1,
  yaw:has('e')?v.yaw||1:1,slide:has('e')?v.slide||1:1,
  torque:v.torque||1,max:v.max||1,low:id==='rock'&&!has('l')?1:v.low||1,quiet:v.quiet||0,coast:v.coast||1,thirst:v.thirst||1,revs:!!v.revs,
  sand:(v.sand||0)*off,trail:(v.trail||0)*off,crawl:v.crawl||0}
}
function torque502(c,v){const f=feel502(c);return f.torque*(f.low!==1&&v<8?f.low:1)*(f.quiet&&v<11?f.quiet:1)}
// Easy drive is the driver's own light foot whatever the car is set to: the gearbox sees that foot, not the mode's shift programme.
function shift502(c,pedal){const f=feel502(c);return c===car()&&limiterOn()?pedal*Math.min(1,f.ease):f.hold?Math.max(f.hold,pedal):pedal*f.ease}
function thirst502(c){
 const f=feel502(c);
 if(f.id==='ev'&&abs(c.s)<11&&(pedals439.get(c)?.open??0)<.6)return 0;
 if(f.id==='eco'&&c.cargo?.air)return .88;
 if(!f.revs||c!==car()||!driving)return f.thirst;
 const s=plant469(c),rev=cl(revs469(c,driving,pedals439.get(c)?.open??0)/s.red,0,1);
 return 1+.3*cl((rev-.4)/.5,0,1)
}
// One line, as an owner's handbook puts it.
const notes502={
 eco:'Gentler throttle and earlier upshifts.',range:'Reduced output and stronger regeneration for distance.',ev:'Electric drive at town speeds while the pedal is light.',
 comfort:'Smoother throttle and a softer set-up.',normal:'Standard calibration.',sport:'Sharper throttle. Gears are held longer.',sportPlus:'Sharpest road setting. Gears are held to high revs.',
 track:'Circuit calibration.',snow:'Gentle pull-away and early intervention for low-grip surfaces.',tow:'Holds gears on grades and adds engine braking.',
 offroad:'For unpaved roads and loose surfaces.',mud:'Keeps momentum through mud and ruts.',sand:'Keeps the wheels turning on soft sand.',rock:'Low range for slow, exact progress.',baja:'For fast driving on loose surfaces.'
};
function note502(c,id){
 const eq=gear502(c),p=profile502(c,id);let t=id==='custom'?'Your own combination, used in place of Normal.':notes502[id]||notes502.normal;
 if(id==='eco'&&c.cargo?.air)t+=' Climate control runs at reduced load.';
 if(p.steer&&eq.includes('s')&&p.damp&&eq.includes('d'))t+=p.steer>1?' Heavier steering and firmer dampers.':' Lighter steering and softer dampers.';
 else if(p.steer&&eq.includes('s'))t+=p.steer>1?' Heavier steering.':' Lighter steering.';
 if(p.slide>1&&eq.includes('e'))t+=' Stability control intervenes later.';
 return t
}
const sportNames478=Object.fromEntries(Object.entries(fit502).filter(([,r])=>r[0].split(' ').includes('sport')).map(([k,r])=>[k,r[2]?.sport||'Sport']));
const haul478=new Set(Object.entries(fit502).filter(([,r])=>r[0].split(' ').includes('tow')).map(([k])=>+k));
function sport478(c){return modes502(c).includes('sport')?label502(c,'sport'):''}
const sporty478=c=>!!c&&['sport','sportPlus','track','baja'].includes(mode502(c));
// What the instrument shows beside the gear: nothing in Normal.
function modeName478(c){
 if(!c||footPowered(c)||isOpenRide(c)&&c.build?.mode!=='sport')return '';
 const id=isOpenRide(c)?'sport':mode502(c);return id==='normal'?'':label502(c,id).toUpperCase()
}
function setMode502(c,id){
 const u=rig(c);if(id!=='custom'&&!modes502(c).includes(id)||id==='custom'&&!own502(c))return;
 u.mode=id;hudTimer=0;saveTimer=38;Sound.play('move');toast('Drive mode · '+label502(c,id),sporty478(c)?'#ff9d6b':'var(--gold)')
}
function switchSport478(){
 if(!atWheel())return;
 const c=car();
 if(isOpenRide(c)){const u=rig(c);if(!sport478(c))return;u.mode=u.mode==='sport'?'normal':'sport';hudTimer=0;saveTimer=38;Sound.play('move');return toast('Drive mode · '+(u.mode==='sport'?sport478(c):'Normal'))}
 const list=dial502(c),at=list.indexOf(mode502(c));
 if(list.length<2)return;
 setMode502(c,at<0?'normal':list[(at+1)%list.length])
}
function settle478(c){if(c.build&&!isOpenRide(c)&&c.build.mode!==mode502(c))c.build.mode='normal'}
function mixUI502(c){
 const u=rig(c),n=u.mix502??13,names=[label502(c,softest502(c)),'Normal',label502(c,sharpest502(c))],opts=Object.fromEntries(names.map((t,i)=>[i,t]));
 const row=(title,digit,scale)=>select(title,digit,opts,v=>actionNow(()=>{u.mix502=(u.mix502??13)-digit*scale+(+v)*scale;saveTimer=38}));
 return row('Engine and gearbox',Math.floor(n/9)%3,9)+(/[sd]/.test(gear502(c))?row(gear502(c).includes('d')?'Steering and suspension':'Steering',Math.floor(n/3)%3,3):'')+(gear502(c).includes('e')?row('Stability control',n%3,1):'')
}
// The Drive controls block: the selector as the car has it, then its personal setup if it has one.
function modePanel504(c){
 const list=modes502(c),id=mode502(c),road=dial502(c),other=list.filter(k=>!road.includes(k));
 if(list.length<2&&!own502(c))return '';
 let h=road.length>1?select('Drive mode · right '+keyHint('shift'),road.includes(id)?id:'normal',Object.fromEntries(road.map(k=>[k,label502(c,k)])),v=>actionNow(()=>setMode502(c,v))):'';
 if(other.length)h+=select(other.every(k=>k==='tow')?'Tow/Haul':'Terrain mode',other.includes(id)?id:'off',{off:'Off',...Object.fromEntries(other.map(k=>[k,label502(c,k)]))},v=>actionNow(()=>setMode502(c,v==='off'?'normal':v)));
 if(own502(c))h+=toggle(own502(c)+' · your own setup in place of Normal',id==='custom',v=>actionNow(()=>setMode502(c,v?'custom':'normal')))+(id==='custom'?mixUI502(c):'');
 return h+`<p>${esc(note502(c,id))}</p>`
}
