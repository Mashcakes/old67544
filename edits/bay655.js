// 658 · The bay. Drive up, press E, and the car rolls in under the lights.
// Walk round it, try a colour or a set of wheels on the car itself, and pay
// at the end. Every job still goes through the one work order (479) and the
// one shop rule (646, 647), so prices, time and policy are the same as at the
// desk. Nothing tried on is kept unless it is paid for.
let bay658=null,wait658=null;
const names658={paint:['Tessa Respray','Paint, wheels and speed parts'],service:['Harbor Service Bay','Repairs, service and parts']};
const shop658=c=>shops646.filter(id=>dist(L[id].entry,c)<26).sort((a,b)=>dist(L[a].entry,c)-dist(L[b].entry,c))[0]||'paint';
function drive658(c){
 if(!shop647(c))return toast(refuse646(c));
 if(car()===c)leaveCar();wait658={c,at:worldTime,who:p}
}
function open658(c,tab='paint',from=false){
 bay658={c,yaw:-.62,pitch:.17,zoom:1,start:from?realTime:-99};show('bay658',{id:c.id,tab,bay:true})
}
function tick658(){
 const w=wait658;if(!w)return;
 if(w.who!==p||worldTime-w.at>9||!G.cars.includes(w.c)||p.ride&&p.ride!==w.c.id){wait658=null;return}
 if(p.ride||exchange||ui.length||!shop647(w.c))return;
 wait658=null;Sound.play('enter221');open658(w.c,'paint',true)
}
function prompt658(list){
 const c=car();if(!c||p.lot||wait658||isOpenRide(c)||!atWheel()||!shop647(c))return;
 for(let i=list.length-1;i>=0;i--)if(list[i][0]==='e')list.splice(i,1);
 list.unshift(['e','Drive into '+names658[shop658(c)][0],()=>drive658(c)])
}
const tabs658={paint:'Paint',wheels:'Wheels',engine:'Engine',handling:'Handling',body:'Body',service:'Service'};
V.bay658=o=>{
 const c=G.cars.find(a=>a.id===o.id);if(!c)return V.vehicles();
 if(!bay658||bay658.c!==c)bay658={c,yaw:-.62,pitch:.17,zoom:1,start:-99};
 bay658.o=o;const data=rig(c),d=CAR[c.type],id=shop658(c),ok=shop647(c),cash=purse607();c.mods??={engine:0,tires:0,armor:0,audio:0,spoiler:false};
 const card=(name,maker,lv,cost,fn,on='')=>`<button class="part658" ${action(fn)} ${on||!ok||cash<cost?'disabled':''}><b>${esc(name)}</b><small>${esc(maker)}</small>${lv==null?'':`<span class="pips658" aria-label="${lv} of 3">${[0,1,2].map(i=>`<i class="${i<lv?'on':''}"></i>`).join('')}</span>`}<strong>${on||money(cost)}</strong></button>`;
 const named=(k,fall)=>{const v=(isOpenRide(c)?'':next501(c,k))||fall;return v.split(' · ')};
 const mod=(k,fall)=>{const lv=c.mods[k]||0,[n,m='']=named(k,fall),cost=garagePrice(220+lv*170);return card(n,m||'Shop fitted',lv,cost,()=>job479(c,o,n+' · level '+(lv+1),cost,()=>{c.mods[k]++;skill('mechanic',.4)}),lv>=3?'Fitted':'')};
 const piece=k=>{const a=customParts(c).find(v=>v[0]===k),lv=data[k]||0,[n,m='']=named(k,a[1]),cost=garagePrice(a[3]*(lv+1));return card(n,m||a[1],lv,cost,()=>fitPart(c,n,cost,()=>data[k]=lv+1),lv>=3?'Fitted':'')};
 let row='',foot='';
 if(o.tab==='paint'){
  row=`<div class="swatch658">${paints.map(v=>`<button style="--c658:${v}" class="${(o.col||c.col)===v?'on':''}" aria-label="Paint ${v}" ${action(()=>{o.col=v;redraw(true)})}></button>`).join('')}</div>`;
  const cost=garagePrice(95),same=!o.col||o.col===c.col;foot=btn(same?'Pick a colour':'Respray · '+money(cost),()=>job479(c,o,'Respray',cost,()=>{c.col=o.col}),'primary',same||!ok||cash<cost)
 }else if(o.tab==='wheels'){
  row=`<div class="swatch658 rims658">${colorways.map((v,i)=>`<button style="--c658:${v}" class="${(o.rim??data.wheel)===i?'on':''}" aria-label="Wheel finish ${i+1}" ${action(()=>{o.rim=i;redraw(true)})}></button>`).join('')}</div>${mod('tires','Road tires')}`;
  const cost=garagePrice(96),same=(o.rim??data.wheel)===data.wheel;foot=btn(same?'Pick a finish':'Fit wheels · '+money(cost),()=>fitPart(c,'Wheels',cost,()=>{data.wheel=o.rim}),'primary',same||!ok||cash<cost)
 }else if(o.tab==='engine'){
  const cost=garagePrice(250+c.tune*150),[n,m='']=named('tune','Tune stage '+(c.tune+1));
  row=card(n,m||'Dyno tune',c.tune,cost,()=>job479(c,o,n,cost,()=>{c.tune++;skill('mechanic',.35)}),c.tune>=3?'Fitted':'')+mod('engine','Engine parts')+piece('trans')+piece('power')
 }else if(o.tab==='handling')row=piece('brakes')+piece('chassis')+tile('gear','Tires & steering','Compound, rack and trim',()=>show('runningGear44',{id:c.id}));
 else if(o.tab==='body'){
  const cost=garagePrice(180);row=card('Rear spoiler','Style, a little stability',null,cost,()=>job479(c,o,'Rear spoiler',cost,()=>{c.mods.spoiler=true}),c.mods.spoiler?'Fitted':'')+mod('armor','Panel armor')+mod('audio','Cabin audio')
 }else{
  const cost=garagePrice((100-c.hp)*1.6*(G.cover&&c.own?.4:1));
  row=card('Collision repair',Math.round(c.hp)+'% condition',null,cost,()=>job479(c,o,'Collision repair',cost,()=>{repair290(c,100,cost,names658[id][0]);skill('mechanic',.3)}),c.hp>=100?'No damage':'')
   +card(electric(c)?'Coolant & brake fluid':'Oil, filter, fluids',Math.round(c.service??100)+'% service left',null,70,()=>job479(c,o,electric(c)?'Scheduled service · coolant, brake fluid, cabin filter':'Scheduled service · oil, filter, fluids',70,()=>{c.service=100;c.hp=cl(c.hp+8,0,100);skill('mechanic',.25)}),(c.service??100)>=99?'Up to date':'')
   +tile('file','Service desk','Estimate, build sheet and gearbox',()=>show('garage',{id:c.id,col:c.col}))
 }
 const speed=speedText(potential563(c)*3.6),done=o.done479?`<div class="done658">${ic('check',15)} ${esc(o.done479.label)} · ${money(o.done479.price)}</div>`:'';
 return panel(names658[id][0],names658[id][1]+' · '+money(G.cash),`<div class="stage658" id="stage658" aria-label="Drag to look around the car"></div>${done}<div class="info658"><b>${esc(d.n)}</b><span>${speed} · ${axle44(c)} · ${Math.round(c.hp)}%</span></div><nav class="tabs658">${Object.entries(tabs658).map(([k,n])=>`<button class="${o.tab===k?'on':''}" aria-pressed="${o.tab===k}" ${action(()=>{o.tab=k;delete o.done479;redraw(true)})}>${n}</button>`).join('')}</nav><div class="row658">${row}</div>${ok?'':`<p>${esc(refuse646(c))}</p>`}`,btn('Drive out',closeAll,'grow')+foot,'bay658','car')
};
function bind658(){
 const s=$('stage658');if(!s)return;let at=null;
 s.onpointerdown=e=>{at=[e.clientX,e.clientY];s.setPointerCapture(e.pointerId)};
 s.onpointermove=e=>{if(!at||!bay658)return;bay658.yaw-=(e.clientX-at[0])*.008;bay658.pitch=cl(bay658.pitch+(e.clientY-at[1])*.004,.03,.7);at=[e.clientX,e.clientY]};
 s.onpointerup=s.onpointercancel=()=>at=null;
 s.onwheel=e=>{e.preventDefault();if(bay658)bay658.zoom=cl(bay658.zoom*(e.deltaY>0?1.08:.93),.7,1.4)}
}
function renderBay658(){
 const b=bay658,{c}=b,o=b.o||{},k=calm95.matches?1:easeBody((realTime-b.start)/2.1),L0=CAR[c.type].l,custom=shop658(c)==='paint',glow=custom?'#ff8a3d':'#59c7ff';
 const g=sky2;g.setTransform(1,0,0,1,0,0);g.fillStyle='#15131b';g.fillRect(0,0,sky.width,sky.height);ink2.clearRect(0,0,W,H);
 lit=[1.02,.99,1];night=0;fog=[.08,.075,.1];farPlane=70;
 const tall=W/H<.8;camera({x:0,y:tall?.1:-.12,z:0},b.yaw,b.pitch,(3.1+L0*.42)*b.zoom*(tall?1.75:1),1.62);
 tr();box(0,-.2,0,17,.2,19,'#3a3840');
 for(let i=0;i<8;i++)for(let j=0;j<9;j++)flat((i-3.5)*2.1,.004,(j-4)*2.1,2.06,2.06,(i+j)%2?'#4b4851':'#43404a');
 // Walls facing the camera are left out, so the car is never hidden.
 const ex=CAM.eye[0],ez=CAM.eye[2];
 if(ez>-7){box(0,0,-8.4,17,4.4,.2,'#5a5360');box(0,1.05,-8.27,17,.16,.05,glow,.7);
  for(const x of [-5.6,-2.8])box(x,0,-7.8,2.1,1.05,.8,custom?'#b8352f':'#2f6fa8');for(const x of [-5.6,-2.8])for(let i=0;i<4;i++)box(x,.12+i*.23,-7.38,1.9,.03,.03,'#d9dce2');
  for(let i=0;i<4;i++){cylinder(3+i*1.05,.3,-7.95,.42,.26,'#1b1b20',12);cylinder(3+i*1.05,1.75,-7.95,.42,.26,'#1b1b20',12)}box(4.6,1.55,-7.95,4.6,.08,.9,'#8a8f98');
  box(-4.2,2.35,-8.24,4.6,.9,.08,'#241d27');box(-4.2,2.47,-8.17,4.2,.09,.04,glow,.95);box(-4.2,3.02,-8.17,4.2,.09,.04,glow,.95)}
 if(ex<7)box(8.4,0,0,.2,4.4,17,'#4e4854');if(ex>-7)box(-8.4,0,0,.2,4.4,17,'#4e4854');
 if(ez<7){for(const s of [-1,1])box(s*5.7,0,8.4,5.4,4.4,.2,'#524b58');box(0,3.1*k<3.1?.1+2.9*(1-abs(k*2-1)):.1,8.4,6,3.2,.14,'#7c8088');box(0,3.35,8.4,6,1.05,.2,'#524b58')}
 for(const x of [-3.2,0,3.2])box(x,4.3,0,.34,.06,9,'#fff6df',1);
 cylinder(0,.005,0,L0*.56,.05,'#2a282f',36);cylinder(0,.012,0,L0*.54,.05,'#57535e',36);
 const spin=calm95.matches||b.start<0?PI*.86:PI*.86*easeBody((realTime-b.start-2.1)/1.7);
 const show658={...c,x:0,z:mix(13,0,k),a:spin,s:0,col:o.col||c.col,build:{...rig(c),wheel:o.rim??rig(c).wheel},showroom:true,removed:false,stored:false,slip:0,steer:0,deck88:null};
 vehicle(show658,false);tr();
 renderMeshes([finishMesh(true)]);develop328()
}
