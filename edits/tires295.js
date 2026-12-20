// Tires are saved in FL, FR, RL, RR order. Pressure is a fraction of the
// placard value; cooling, slow leaks and an inactive car use city hours.
const four295=c=>!!c&&!isOpenRide(c)&&![8,11,18].includes(c.type)&&!c.engine289;
const corners295=['Front left','Front right','Rear left','Rear right'];
const fresh295=()=>({life:100,air:1,leak:0,heat:0,at:0});
function read295(v){
 if(!Array.isArray(v)||v.length!==4)return;
 return v.map(t=>({life:num(t?.life,100,0,100),air:num(t?.air,1,0,1),leak:num(t?.leak,0,0,1),heat:num(t?.heat,0,0,1),at:num(t?.at,0,0,2400000)}))
}
function set295(c){return c.rubber295??=Array.from({length:4},fresh295)}
function settle295(t,time){
 if(t.at!==time){
  const h=Math.max(0,time-t.at);t.at=time;
  if(t.heat)t.heat*=Math.exp(-h/1.8);
  if(t.leak)t.air=Math.max(0,t.air-h*t.leak)
 }return t
}
function target295(c,i){return (trail44(c)?36:electric(c)?38:sport44(c)?34:32)+(i>=2&&trail44(c)?2:0)}
const psi295=(t,goal)=>Math.round(t.air*(goal+t.heat*3));
const flat295=t=>t.air<=.38;
const issue295=t=>flat295(t)?'Flat':t.leak?'Leak':t.life<=14?'Bald':t.air<=.75?'Low air':t.life<=30?'Worn':'';
function severity295(t){return flat295(t)||t.life<=14?3:t.leak||t.air<=.75?2:t.life<=30?1:0}
const nominal295={grip:1,steer:1,pull:1,cap:Infinity,drag:0,drift:0,unsafe:false,worst:-1};
function contact295(c){
 if(!c?.rubber295)return nominal295;
 const time=now(),wet=G.weather==='Rain'||G.air182?.street>.38;
 let worst=-1,alert=0,drag=0,drift=0,traction=0,cap=Infinity,steer=0;
 for(let i=0;i<4;i++){
  const t=settle295(c.rubber295[i],time),flag=severity295(t),loss=cl((.92-t.air)/.8,0,1),bald=cl((48-t.life)/48,0,1);
  if(flag>alert){alert=flag;worst=i}
  if(flat295(t))cap=4.2;else if(t.air<.62)cap=Math.min(cap,9);
  drag+=loss*.094;drift+=(i%2?1:-1)*loss*(i<2?.092:.025);
  if(i<2)steer+=loss*.235;
  traction+=loss*.165+bald*(wet?.132:.058)
 }
 return {worst,drag,drift,cap,unsafe:alert===3||cap<Infinity,steer:1-steer,grip:Math.max(.36,1-traction),pull:1-drag,}
}
function roll295(c,dt,old){
 const v=abs(c.s);if(v<.025||cheats.condition)return;
 const km=v*dt*.001,hard=cl((old-v)/(dt||1)/9,0,1),curve=cl(c.steer||0,-.62,.62)*cl(v/7,0,1),skid=abs(c.slip||0)*3;
 const time=now(),bank=set295(c),compound=rig(c).compound,wear=(compound==='summer'?1.26:compound==='trail'?.77:.92)/(1+.1*(c.mods?.tires||0));
 for(let i=0;i<4;i++){
  const t=bank[i],prior=severity295(t);settle295(t,time);
  const outer=Math.max(0,(i%2?-1:1)*curve);
  const load=1+outer*2.4+skid+hard*(i<2?2.1:1.25)+(i<2?.13:0);
  t.heat=cl(t.heat+km*load*.21,0,1);
  t.air=Math.max(0,t.air-km*(.0021+load*.00042+t.leak*.26));
  t.life=Math.max(0,t.life-km*wear*load*(flat295(t)?12:1+Math.max(0,.89-t.air)*2));
  if(!t.life&&!t.leak)t.leak=.55;
  if(prior<severity295(t)&&c===car()){toast(corners295[i]+' · '+issue295(t)+' · Check tires','var(--gold)');hudTimer=0}
 }
}
function strike295(c,part,front,v){
 if(!four295(c)||!G.flags.accidents||cheats.condition||(!c.own&&c!==car())||lessonFor(c))return;
 const i=(front<0?2:0)+part-2,t=settle295(set295(c)[i],now()),hit=cl((v-7)/20,0,1);
 t.life=Math.max(0,t.life-29*hit);t.air=Math.max(0,t.air-hit*.69);
 if(v>=16)t.leak=Math.max(t.leak,.082+hit*.17);
 if(c===car()&&issue295(t)&&c.hp>0)toast(corners295[i]+' tire · '+issue295(t),'var(--gold)')
}
function warning295(c){const k=contact295(c).worst;return k<0?'':issue295(c.rubber295[k]).toUpperCase()+' '}
function rim295(c,s,w,tall,z){
 const i=(z>0?2:0)+Number(s>0),t=c.rubber295?.[i],r=tall?.365:.325;
 const low=t?cl((.84-t.air)*1.34,0,1):0,y=.35-.09*low,side=s*w;
 const theta=mod((c.km||0)*1000/r,TAU),metal=rimColor(c),tire=t?.life<22?'#252631':'#151923';
 const band=(a,b,rad,hue,n=14)=>link([side*a,y,0],[side*b,y,0],rad,hue,rad,n);
 band(-.082,.067,r-.086*low,tire);band(.067,.072,r-.036-.076*low,'#272a33');
 if(low>.3)box(0,.015,0,w*.175,.082,.16+.28*low,tire);
 band(.072,.078,.216,metal);band(.078,.079,.192,'#202635');band(.079,.08,.138,'#484f58');
 const spoke=(a,l)=>[side*.082,y+l*cos(a),-l*sin(a)];
 for(let j=0;j<5;j++){
  const a=theta+TAU*j/5;link(spoke(a,.042),spoke(a+.15,.204),.024,metal,.018,5)
 }
 band(.08,.084,.064,metal,9);band(.084,.086,.034,'#212731',8)
}
function tireLink295(c,station){
 if(!four295(c))return '';
 const {worst}=contact295(c),bank=c.rubber295||[],low=Math.round(Math.min(100,...bank.map(v=>v.life)));
 const caption=worst>=0?corners295[worst]+' · '+issue295(bank[worst]):'Pressure normal · '+low+'% tread';
 return tile('car',station?'Air pump & tires':'Tires',caption,()=>show('wheels295',{id:c.id,station:station?.id}),tag(worst>=0?'Check':tires44[rig(c).compound][0],worst>=0?'gold':'good'))
}
function pump295(c,station){
 if(!c||c.removed&&!c.stored||unsafe289(c)||G.heat||p.q.length||G.accident||G.rideJob||abs(c.s)>.34)return false;
 return atWorkshop(c)||station&&stationVehicle(station)===c
}
V.wheels295=o=>{
 const c=G.cars.find(v=>v.id===o.id),station=L[o.station];if(!four295(c))return V.vehicles({});
 const w=set295(c),u=rig(c),allowed=atWorkshop(c),pair=Math.ceil(tires44[u.compound][2]*.53),ready=pump295(c,station),v=contact295(c);
 const corners=w.map((t,i)=>{
  const goal=target295(c,i),pct=Math.round(t.life);
  return `<article class="${severity295(t)>1?'red295':severity295(t)?'gold295':''}"><small>${corners295[i]}</small><b>${psi295(t,goal)} <i>psi</i></b>${meter(pct,'var(--bar295)')}<span>${pct}% tread</span><strong>${issue295(t)||(t.heat>.4?'Warm':'Normal')}</strong></article>`
 });
 const art=`<svg viewBox="0 0 90 175" aria-hidden="true"><path d="M18 37V17Q45 5 72 17V150Q45 166 18 150Z" fill="#637b92" stroke="#cedfea" stroke-width="2"/><path fill="#182636" d="M24 47Q45 40 66 47L61 67H29Zm5 68h32l5 20q-21 7-42 0ZM21 57l5 13v45l-5 9Zm48 0-5 13v45l5 9Z"/><path d="M25 22h10m20 0h10" stroke="#f9f4d3" stroke-width="4"/><path d="M24 148h12m18 0h12" stroke="#ff7058" stroke-width="4"/>${w.map((t,i)=>`<rect x="${i%2?69:8}" y="${i<2?26:120}" rx="4" width="13" height="30" fill="${['#65dfbf','#ffbf72','#ff8c6d','#ff6d61'][severity295(t)]}" stroke="#202634" stroke-width="2"/>`).join('')}</svg>`;
 const air=()=>{if(!pump295(c,station))return;for(const t of w)if(!t.leak)t.air=1;saveTimer=38;hudTimer=0;Sound.play('ok');redraw(true)};
 const changePair=(i)=>fitPart(c,i?'Rear tires':'Front tires',pair,()=>{c.rubber295[i]=fresh295();c.rubber295[i+1]=fresh295()});
 const buttons=[0,2].map(i=>btn('Replace '+(i?'rear':'front')+' · '+money(pair),()=>changePair(i),'small fill',!allowed||G.cash<pair||w.slice(i,i+2).every(t=>t.life>=99.99&&!t.leak))).join('');
 const note=w.some(t=>t.leak)?'Air loss detected. Replace the damaged pair before driving.':v.unsafe?'Unsafe tires. Restore pressure or replace bald tires.':v.worst>=0?'Low pressure and worn tread reduce grip.':'Warm tires can read up to 3 psi above the cold target.';
 return panel('Tires',CAR[c.type].n+' · '+tires44[u.compound][0],`<div class="rubber295"><div class="between"><b>Cold pressure</b><span>${target295(c,0)} front · ${target295(c,2)} rear</span></div><div class="corners295">${corners[0]}${art}${corners[1]}${corners[2]}${corners[3]}</div><p>${note}</p>${btn('Inflate to target · Free',air,'fill',!ready||!w.some(t=>t.air<.999&&!t.leak),'tool')}${!ready?'<small>Use a station pump or stand beside your parked car.</small>':''}<h3>Service</h3><div class="stack">${buttons}${btn('Rotate tires · $12',()=>fitPart(c,'Rotate tires',12,()=>{c.rubber295=[w[2],w[3],w[0],w[1]]}),'small fill',!allowed||G.cash<12||v.unsafe||w.some(t=>t.leak)||w.every(t=>t.life>99))}</div><p>${allowed?'Each service takes 20 city minutes.':'Park, get out and stand by your own vehicle for tire work.'}</p></div>`,btn('Back',back)+btn('Service stations',openFuelMap,'grow',false,'map'),'narrow','car')
};
