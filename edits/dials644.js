// 644 · Every car gets instruments of its own kind instead of one shared
// readout: a rev counter on sports cars, a round or strip speedometer on
// everyday ones, segment bars, or a power bar for electric and hybrid cars.
// Which car has which is a judgement by type and era, not a copy of a real
// cluster. The number stays in all of them, and the drive modes keep their
// meaning: on cars with a screen, sport and track bring the revs forward.
const faces644={};
for(const [f,l] of Object.entries({center:[10,13,19,45],bar:[20,30,35,44],strip:[41],power:[15,27,28,32,36,42,43],none:[22,23,24,25,26]}))for(const i of l)faces644[i]=f;
const skins644={};
for(const [f,l] of Object.entries({classic:[37,38,39,40,41,46],amber:[14,48],cool:[2,33,34],volt:[15,27,28,32,36,42,43]}))for(const i of l)skins644[i]=f;
const screen644=new Set([1,2,14,34,49]),hot644=/sport|track|race|drag|dynamic/i;
const arc644=(x,y,r,a,b)=>{const at=t=>(x+r*sin(t)).toFixed(1)+' '+(y-r*cos(t)).toFixed(1);return `M${at(a)}A${r} ${r} 0 ${b-a>PI?1:0} 1 ${at(b)}`};
function face644(c){
 const f=faces644[c.type]||'one';
 return f==='one'&&screen644.has(c.type)&&hot644.test(mode502(c)||'')?'center':f
}
// Top of the scale. Two eighties family cars keep the 85 mph dial of their day.
function scale644(c){
 const miles=G.modern.miles!==false;
 if(miles&&[40,41].includes(c.type))return {top:85,step:10,show:20};
 const top=Math.ceil(CAR[c.type].max*(miles?2.237:3.6)*1.04/20)*20;
 return {top,step:miles?10:20,show:40}
}
function revs644(c){const red=plant469(c).red*60,top=Math.ceil(red*1.12/1000);return {red,top,step:1,show:2}}
function round644(w,x,y,r,edge,s,kind,red){
 const at=v=>mix(-edge,edge,v/s.top);let out=`<path class="rim644" d="${arc644(x,y,r,-edge,edge)}"/>`;
 if(red)out+=`<path class="red644" d="${arc644(x,y,r,at(red),edge)}"/>`;
 for(let v=0;v<=s.top+.001;v+=s.step){
  const a=at(v),big=Math.round(v/s.step)%Math.round(s.show/s.step)===0,k=r-(big?5:3);
  out+=`<path class="tick644" d="M${(x+r*sin(a)).toFixed(1)} ${(y-r*cos(a)).toFixed(1)}L${(x+k*sin(a)).toFixed(1)} ${(y-k*cos(a)).toFixed(1)}"/>`;
  if(big){const t=r-13;out+=`<text x="${(x+t*sin(a)).toFixed(1)}" y="${(y-t*cos(a)+3.3).toFixed(1)}">${v}</text>`}
 }
 const inner=r-19;
 return out+`<path class="hand644" data-hand="${kind}" style="transform-origin:${x}px ${y}px" d="M${x} ${y-inner}L${x} ${y-r+2}"/>`
}
const wrap644=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
function dial644(c,f){
 if(f==='center'){const r=revs644(c);return wrap644(168,72,round644(168,84,74,64,1.42,r,'rev',r.red/1000))}
 if(f==='one')return wrap644(168,72,round644(168,84,74,64,1.42,scale644(c),'speed'));
 if(f==='strip'){
  const s=scale644(c),at=v=>4+144*v/s.top;let out='<path class="rim644" d="M4 17H148"/>';
  for(let v=0;v<=s.top;v+=5)out+=`<path class="tick644" d="M${at(v).toFixed(1)} 17V${v%10?20:23}"/>`+(v%20?'':`<text x="${at(v).toFixed(1)}" y="11">${v}</text>`);
  return wrap644(152,25,out+'<path class="hand644" data-hand="strip" d="M4 13V25"/>')
 }
 if(f==='power')return `<div class="power644"><i data-hand="power"></i></div><div class="ends644"><span>Charge</span><span>Power</span></div>`;
 return f==='bar'?'<div class="bar644"><i data-hand="bar"></i></div>':''
}
const pull644=new WeakMap();
// Power is read from how hard the car is pulling against its own mass and the
// wind, so lifting off shows the motor charging the battery.
function power644(c){
 const m=pull644.get(c),dt=m?worldTime-m.t:0;if(m&&dt<=0)return m.v;
 const a=m&&dt<1?(abs(c.s)-m.s)/dt:0,v=mix(m?.v||0,cl(a/(CAR[c.type].acc*.4)+.3*(c.s/CAR[c.type].max)**2,-1,1),m?cl(dt*6,0,1):1);
 pull644.set(c,{s:abs(c.s),t:worldTime,v});return v
}
function hands644(c,el){
 const rev=plant469(c).ev?0:tach469(c)*plant469(c).red*60,rs=revs644(c),shown=speedNumber(abs(c.s)*3.6);
 for(const h of el.querySelectorAll('[data-hand]')){
  const k=h.dataset.hand,edge=h.closest('.k-center,.k-one')?1.42:1.85;let t='';
  if(k==='rev')t=`rotate(${mix(-edge,edge,cl(rev/1000/rs.top,0,1)).toFixed(3)}rad)`;
  else if(k==='speed')t=`rotate(${mix(-edge,edge,cl(shown/scale644(c).top,0,1)).toFixed(3)}rad)`;
  else if(k==='strip')t=`translateX(${(144*cl(shown/scale644(c).top,0,1)).toFixed(1)}px)`;
  else if(k==='bar'){const v=cl(rev/rs.red,0,1);h.style.clipPath=`inset(0 ${(100-100*v).toFixed(1)}% 0 0)`;continue}
  else if(k==='power'){const v=power644(c);h.style.left=v<0?(25+25*v).toFixed(1)+'%':'25%';h.style.width=(v<0?-25*v:75*v).toFixed(1)+'%';h.className=v<0?'back644':'';continue}
  if(h.style.transform!==t)h.style.transform=t
 }
}
function carPanel644(c){
 const el=$('speed'),wheel=seat671(c),f=wheel?face644(c):'none',mode=wheel?mode502(c)||'':'',miles=G.modern.miles!==false,over=abs(c.s)*3.6>localLimit(c)+.2;
 const key='644|'+[c.type,f,miles].join();
 if(el.hud147!==key){
  // A thin rev line under the dial where the driver changes gear, and on
  // phones, which have no room for the dial itself.
  const line=wheel&&!plant469(c).ev&&!plant469(c).manual&&f!=='bar'&&f!=='power';
  el.innerHTML=`<div data-part="top"></div><div data-part="dots"></div><div class="dials644 k-${f}" aria-hidden="true">${dial644(c,f)}</div><div class="mid671"><div class="signal671" data-part="signal"></div><div class="read644 k-${f}" data-part="read"></div></div>${line?`<div class="bar644 slim644${f==='one'&&stick508(c)?' shift645':''}" aria-hidden="true"><i data-hand="bar"></i></div>`:''}<div class="foot645" data-part="foot"></div>`;
  el.hud147=key;el.dataset.skin=skins656[c.type]||skins644[c.type]||'';el.parts644={}
 }
 const heat=wheel&&easy505(c)&&mode==='normal'?'easy':hot644.test(mode)?'hot':/eco|chill|snow|rain|wet|weather/i.test(mode)?'calm':'';if(el.dataset.tone!==heat)el.dataset.tone=heat;
 const put=(k,v)=>{if(el.parts644[k]!==v){el.parts644[k]=v;el.querySelector(`[data-part="${k}"]`).innerHTML=v}};
 const energy=footPowered(c)?p.bio.stamina:c.fuel,line=line671(c,mode);
 // The car's name is not news while driving; the line is for the road ahead.
 const ahead=atWheel()&&!footPowered(c)&&(roadBadge(c)||lightAhead(c));put('top',atWheel()&&!footPowered(c)?(ahead?`<div class="dash77 ahead656"><div>${ahead}</div></div>`:''):dashTop77(c).replace(/<div class="tiny">[^<]*<\/div>/,''));put('dots',driveBadges(c));
 put('read',`<strong${speedNumber(abs(c.s)*3.6)>99?' class="long671"':''}>${speedNumber(abs(c.s)*3.6)}</strong><small>${speedUnit()}<i style="font-style:normal"> · </i><span>${gearText(c)}</span></small>`);
 put('foot',`<span class="road-limit${over?' bad':''}${speedNumber(localLimit(c))>99?' three647':''}" title="Posted limit">${speedNumber(localLimit(c))}</span><div class="info645"><div class="fuel645${energy<15?' low645':''}"><span>${footPowered(c)?'Energy':electric(c)?'Battery':'Fuel'}</span><i><i style="width:${Math.round(energy)}%"></i></i><b>${Math.round(energy)}%</b></div><div class="mode645">${line}</div>${footPowered(c)?'':`<div class="tells671">${tells671(c)}</div>`}</div>`);
 hands644(c,el)
}
