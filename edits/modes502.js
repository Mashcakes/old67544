// Drive modes by vehicle. Each model has the modes its counterpart has, under
// that maker's names, and a mode only moves the systems the vehicle is fitted
// with. Equipment: d adaptive dampers · s selectable steering weight ·
// e staged stability control · a driven front and rear axles · l low range
// or lockers · t torque maps that differ by mode.
const modeIds502=['eco','range','ev','comfort','normal','sport','sportPlus','track','snow','tow','offroad','mud','sand','rock','baja','custom'];
const modeLabel502={eco:'Eco',range:'Range',ev:'EV',comfort:'Comfort',normal:'Normal',sport:'Sport',sportPlus:'Sport+',track:'Track',snow:'Snow/Wet',tow:'Tow/Haul',offroad:'Off-road',mud:'Mud/Ruts',sand:'Sand',rock:'Rock Crawl',baja:'Baja',custom:'Individual'};
const fit502={
 0:['eco normal','se'],1:['eco normal','se',{eco:'Econ'}],2:['eco comfort normal sport custom','dse'],3:['normal','e'],
 4:['eco normal sport tow snow mud sand','sea',{snow:'Slippery',sand:'Deep Snow/Sand'}],5:['normal sport tow offroad snow','dsea',{snow:'Snow/Ice'}],
 6:['normal sport snow mud','sea',{normal:'Intelligent',sport:'S',snow:'Snow/Dirt',mud:'Deep Snow/Mud'}],7:['normal offroad sand rock','eal',{offroad:'Off-Road+'}],
 8:['normal sport','se',{sport:'Pursuit'}],9:['eco normal','se'],10:['comfort normal sport custom','dseat',{sport:'R Mode'}],11:['normal tow','e'],12:['eco normal','se'],
 13:['normal sport sportPlus snow custom','dse',{sportPlus:'Sport Plus',snow:'Wet'}],14:['eco comfort normal sport sportPlus custom','dse',{eco:'Eco Pro'}],
 15:['range normal sport','se',{range:'Eco'}],16:['normal sport track custom','dset',{normal:'Street'}],17:['normal',''],18:['normal',''],19:['normal sport','se'],
 20:['normal sport','',{sport:'A Mode'}],
 27:['range normal sport track custom','dseat',{range:'Chill',sport:'Overdrive'}],
 28:['range normal sport snow tow offroad rock baja sand','dsealt',{range:'Conserve',normal:'All-Purpose',offroad:'All-Terrain',baja:'Rally',sand:'Soft Sand'}],
 29:['normal sport tow offroad snow','sea',{snow:'Snow/Ice'}],30:['normal sport track snow custom','dse',{snow:'Slippery',custom:'MyMode'}],
 31:['eco normal sport snow sand mud rock baja','seal',{snow:'Slippery'}],32:['eco normal sport ev','se',{sport:'PWR'}],
 33:['eco comfort normal sport offroad custom','dsea',{sport:'Dynamic'}],34:['normal sport snow custom','dse',{normal:'Tour',snow:'Snow/Ice',custom:'My Mode'}],
 35:['snow normal sport track custom','dset',{snow:'Weather',normal:'Tour',custom:'My Mode'}],36:['range normal sport','se',{range:'Eco'}],
 37:['normal',''],38:['normal',''],39:['normal',''],40:['normal',''],41:['normal',''],46:['normal',''],
 42:['eco normal sport','se'],43:['normal sport tow offroad','sea'],44:['comfort normal sport track custom','dse',{track:'+R'}],
 45:['normal sport sportPlus snow custom','dsea',{sportPlus:'Sport Plus',snow:'Wet'}],47:['normal sport sportPlus','ea',{normal:'Intelligent',sportPlus:'Sport Sharp'}],
 48:['eco normal sport','',{eco:'Economy'}],49:['eco normal sport snow offroad','sea',{normal:'Standard'}]
};
// T: seconds for the pedal to follow the foot · ease/hold: how the gearbox reads the pedal · steer, damp: only with s, d
// yaw, slide: only with e · torque, max: output and top speed · low: torque below walking-to-town pace · coast: engine or regen braking
// sand, trail: how much of the soft-ground penalty the driveline recovers · crawl: speed ceiling in metres a second
const base502={
 eco:{T:.36,ease:.8,thirst:.93},range:{T:.4,ease:.8,torque:.72,max:.88,coast:1.25,thirst:.85},ev:{T:.3,ease:.85,quiet:.8},
 comfort:{T:.26,ease:.95,steer:.93,damp:.94,yaw:.98,slide:.9},normal:{T:.2},
 sport:{T:.12,hold:.55,steer:1.1,damp:1.07,yaw:1.06,slide:1.25,revs:1},sportPlus:{T:.09,hold:.68,steer:1.14,damp:1.12,yaw:1.1,slide:1.5,revs:1},
 track:{T:.07,hold:.82,steer:1.16,damp:1.16,yaw:1.16,slide:1.9,revs:1},
 snow:{T:.5,ease:.7,yaw:.93,slide:.6,low:.82},tow:{T:.3,hold:.6,coast:1.7,revs:1},
 offroad:{T:.38,hold:.5,slide:1.4,sand:.35,trail:.6},mud:{T:.34,hold:.6,slide:1.6,sand:.3,trail:1},sand:{T:.3,hold:.65,slide:1.7,sand:1,revs:1},
 rock:{T:.6,hold:.9,slide:.8,trail:1,crawl:8,low:1.22},baja:{T:.1,hold:.75,steer:1.08,damp:1.1,yaw:1.12,slide:1.8,sand:.8,trail:.8,revs:1}
};
// Calibrations that differ from the general case on particular models.
const cal502={
 16:{normal:{torque:.9},sport:{T:.1},track:{T:.06,slide:2.1}},27:{range:{torque:.62},normal:{torque:.9},sport:{T:.08},track:{slide:1.7}},
 28:{range:{torque:.6},normal:{torque:.9}},10:{sport:{T:.08,steer:1.16,slide:1.6}},44:{track:{T:.07,steer:1.2,slide:1.8}},
 13:{sportPlus:{T:.08}},45:{sportPlus:{T:.08}},32:{sport:{T:.11,steer:1,damp:1,yaw:1.02,slide:1.1}},35:{snow:{low:.75}},14:{eco:{torque:.92}},
 4:{sport:{steer:1.04,slide:1.1}},29:{sport:{steer:1.04,slide:1.1}},43:{sport:{steer:1.04,slide:1.1}},8:{sport:{T:.1,yaw:1.08,slide:1.3}},20:{sport:{T:.13}}
};
const tuned502=c=>(c.tune||0)>=2||(c.mods?.engine||0)>=2||(c.build?.power||0)>=2||(c.build?.trans||0)>=2;
function modes502(c){
 if(!c||footPowered(c)||lightRide(c))return [];
 const row=fit502[c.type],list=row?row[0].split(' '):['normal'];
 return !list.includes('sport')&&tuned502(c)&&c.type!==18&&c.type!==11?[...list,'sport']:list
}
const gear502=c=>fit502[c?.type]?.[1]||'';
function label502(c,id){
 const own=fit502[c.type]?.[2]?.[id];
 return own||(id==='sport'&&!fit502[c.type]?.[0].split(' ').includes('sport')?'Tuner':modeLabel502[id]||'Normal')
}
const mode502=c=>{const m=c?.build?.mode;return modes502(c).includes(m)?m:'normal'};
const sharpest502=c=>['track','sportPlus','sport'].find(k=>modes502(c).includes(k))||'normal';
const softest502=c=>['comfort','eco','range'].find(k=>modes502(c).includes(k))||'normal';
function profile502(c,id){return {...(base502[id]||base502.normal),...(cal502[c.type]?.[id]||{})}}
function feel502(c){
 const id=mode502(c),eq=gear502(c),has=k=>eq.includes(k);
 let v=profile502(c,id);
 if(id==='custom'){
  // Individual: the pedal and gearbox from one setting, steering and dampers from another, stability from a third.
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
function shift502(c,pedal){const f=feel502(c);return f.hold?Math.max(f.hold,pedal):pedal*f.ease}
function thirst502(c){
 const f=feel502(c);
 if(f.id==='ev'&&abs(c.s)<11&&(pedals439.get(c)?.open??0)<.6)return 0;
 if(f.id==='eco'&&c.cargo?.air)return .88;
 if(!f.revs||c!==car()||!driving)return f.thirst;
 const s=plant469(c),rev=cl(revs469(c,driving,pedals439.get(c)?.open??0)/s.red,0,1);
 return 1+.3*cl((rev-.4)/.5,0,1)
}
// What a mode moves on this vehicle, as the handbook would list it.
function moves502(c,id){
 const eq=gear502(c),p=profile502(c,id),out=[];
 if(id==='custom')return 'Your own mix of pedal, steering and stability';
 if(p.T&&p.T!==.2||p.hold||p.ease)out.push('throttle and gearbox');
 if(p.steer&&eq.includes('s'))out.push('steering');
 if(p.damp&&eq.includes('d'))out.push('dampers');
 if((p.yaw||p.slide)&&eq.includes('e'))out.push('stability control');
 if((p.sand||p.trail)&&eq.includes('a'))out.push('four-wheel drive');
 if(p.crawl&&eq.includes('l'))out.push('low range');
 if(p.torque&&p.torque<1)out.push('power output');
 if(p.coast&&p.coast>1)out.push(electric(c)?'regeneration':'engine braking');
 if(id==='ev')out.push('electric drive at low speed');
 if(id==='eco'&&c.cargo?.air)out.push('climate load');
 return out.length?out.join(', '):'Standard calibration'
}
const sportNames478=Object.fromEntries(Object.entries(fit502).filter(([,r])=>r[0].split(' ').includes('sport')).map(([k,r])=>[k,r[2]?.sport||'Sport']));
const haul478=new Set(Object.entries(fit502).filter(([,r])=>r[0].split(' ').includes('tow')).map(([k])=>+k));
function sport478(c){return modes502(c).includes('sport')?label502(c,'sport'):''}
const sporty478=c=>!!c&&['sport','sportPlus','track','baja'].includes(mode502(c));
function modeName478(c){
 if(!c||footPowered(c))return '';
 if(limiterOn()&&!sporty478(c)&&mode502(c)==='normal')return 'EASY';
 return label502(c,mode502(c)).toUpperCase()
}
function setMode502(c,id){
 const u=rig(c);if(!modes502(c).includes(id))return;
 u.mode=id;if(id!=='normal')p.limiter=false;
 hudTimer=0;saveTimer=38;Sound.play('move');toast(label502(c,id)+' · '+moves502(c,id),sporty478(c)?'#ff9d6b':'var(--gold)')
}
function switchSport478(){
 if(!atWheel())return;
 const c=car(),list=modes502(c);
 if(list.length<2){Sound.play('move');return toast(list.length?label502(c,'normal')+' · the only drive mode on this vehicle':'No drive modes on this one.','var(--gold)')}
 setMode502(c,list[(list.indexOf(mode502(c))+1)%list.length])
}
// A vehicle cannot be left in a mode it does not have by an old save, a swap or a part removed.
function settle478(c){if(c.build&&!isOpenRide(c)&&c.build.mode!==mode502(c))c.build.mode='normal'}
function mixUI502(c){
 const u=rig(c),n=u.mix502??13,names=[label502(c,softest502(c)),label502(c,'normal'),label502(c,sharpest502(c))],opts=Object.fromEntries(names.map((t,i)=>[i,t]));
 const row=(title,digit,scale)=>select(title,digit,opts,v=>actionNow(()=>{u.mix502=(u.mix502??13)-digit*scale+(+v)*scale;saveTimer=38}));
 return row('Pedal and gearbox',Math.floor(n/9)%3,9)+(/[sd]/.test(gear502(c))?row('Steering and dampers',Math.floor(n/3)%3,3):'')+(gear502(c).includes('e')?row('Stability control',n%3,1):'')
}
