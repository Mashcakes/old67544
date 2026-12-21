// The year and trim describe the game's fictional, compressed vehicle economy.
for(const [n,year,body,w,h,l,max,acc,pay,used,service,trim] of [
 ['Toyoda Camara LE',1993,'Sedan',1.78,1.42,4.72,27,12,235,173610,72,'Column shifter · cloth seats · four-speed'],
 ['Hondo Civita Si',1999,'Sport hatch',1.72,1.38,4.15,33,18,332,129885,84,'Short wheelbase · twin cam · five-speed'],
 ['Forde Prairie Mach',1972,'Fastback',1.91,1.35,4.83,35,20,727,94621,77,'Restored V8 · shaker hood · chrome bumpers'],
 ['Forde F-160 XL',1987,'Pickup',1.99,1.83,5.32,26,11,385,206400,61,'Single cab · long bed · dual range'],
 ['Chevro Estate',1982,'Family wagon',2.01,1.54,5.44,27,12,368,152870,78,'Full-size wagon · wood paneling · roof rack'],
 ['Toyoda Camara XSE',2025,'Sport sedan',1.86,1.45,4.93,38,21,1170,0,100,'Panoramic roof · light bar · all-wheel drive'],
 ['Forde F-160 Volt',2026,'Electric pickup',2.07,1.91,5.71,34,23,1670,0,100,'Crew cab · dual motor · 109 kWh battery'],
 ['Hondo Civita R',2025,'Hot hatch',1.86,1.42,4.56,42,25,1260,0,100,'Track package · triple exhaust · wing'],
 ['Portsche Spyre 4S',2026,'Sports coupe',1.88,1.29,4.55,49,27,2630,0,100,'Flat six · wide arches · twin exhaust']
])CAR.push({n,year,body,w,h,l,max,acc,pay,used,service,trim});
const era62=i=>CAR[i].used?'classic':CAR[i].year?'new':'regular';
const modelNote62=i=>(CAR[i].year?CAR[i].year+' · ':'')+CAR[i].body;
const usedNote62=d=>Math.round(d.used*(G.modern.miles?.621371:1)).toLocaleString('en-US')+(G.modern.miles?' mi':' km')+' · Service '+d.service+'%';
function trimNote62(i){const d=CAR[i];return d.trim?`<p class="trim62">${d.trim}${d.used?'<br><b>Pre-owned · '+usedNote62(d)+'</b>':''}</p>`:''}
function vintage62(o,stock){
 const picks=[['','All'],['classic','Classics'],['new','2025–26']].filter(([k])=>!k||stock.some(i=>era62(i)===k));
 return picks.length===1?'':`<div class="era62">${picks.map(([k,n])=>btn(n,()=>{o.era=k;o.selected=stock.find(i=>!k||era62(i)===k);redraw()},'small '+(k===(o.era||'')?'selected':''))).join('')}</div>`
}
function coachSketch62(i,a,b,h,col){
 const d=CAR[i];if(!d.year)return '';
 const vintage=d.used,streak=i===39||i===44||i===45;
 return `<path d="M${a+2} 62H${b-4}" stroke="${i===41?'#774529':vintage?'#ced2cc':'#1d2534'}" stroke-width="${i===41?10:2.6}"/>${vintage?`<path d="M${a} 70h22m${b-a-46} 0h28" stroke="#d2daa9" stroke-width="5"/>`:''}${streak?`<path d="M${a+10} 48v-6h-6m-5 0h20m133 5h22" stroke="#222730" stroke-width="4" fill="none"/>`:''}${i===41||i===42?`<path d="M68 ${h}v-4h68v4" stroke="#273440" stroke-width="3" fill="none"/>`:''}${i===43?`<path d="M27 49H89L103 30L106 48H162L112 65H38Z" fill="${col}"/><path d="M113 62h78" stroke="#83deed" stroke-width="3"/>`:''}`
}
function glass62(c){
 const {l}=CAR[c.type],i=c.type,pickup=[4,29,40,43].includes(i),van=[11,12,17,18].includes(i);
 const cabZ=i===40?-.62:pickup?-.41:van?.32:i===35?-.24:i===30||i===39?.29:i===33||i===41?.25:i===38?.17:.06;
 const cd=l*(van?.81:i===40?.375:i===43?.521:pickup?.46:i===35?.465:i===30||i===39||i===45?.534:[3,5,7,28,31,33,36,38,41,44].includes(i)?.71:.59);
 return {cabZ,cd}
}
function details62(c,w,l,h,z,len,col){
 const d=CAR[c.type],old=d.used,front=-l*.5,back=-front,silver='#ced0c8',dark='#262933';
 // Registration characters are cached vector strips, not a floating label.
 const close=c.showroom||c.id===p.ride||dist(c,p)<16;
 for(const sign of [-1,1]){
  const y=sign>0?.451:.325,Z=(back+.069)*sign;
  box(0,y-.013,Z,.556,.196,.037,dark);box(0,y,Z+.021*sign,.531,.172,.012,old?'#ffda89':'#f2eed8',.14);
  box(0,y+.137,Z+.031*sign,.529,.035,.009,old?'#98594b':'#385980');
  if(close){
   const label=plate62(c);if(sign<0){tr(c.x,c.z,c.a+PI,c.showroom?.12:-vehicleDrop(c),c.showroom?c.displaySize||.53:1)}
   facadeType(0,y+.069,abs(Z)+.042,label,.472,.092,'#17223a',.08);
   box(.21,y+.141,abs(Z)+.039,.053,.026,.008,'#ffc441');
   if(sign<0)tr(c.x,c.z,c.a,c.showroom?.12:-vehicleDrop(c),c.showroom?c.displaySize||.53:1)
  }
 }
 if(old){
  for(const side of [-1,1]){
   box(side*w*.498,.489,.05,.047,c.type===41?.22:.043,l*.77,c.type===41?'#804933':silver);
   box(side*w*.498,.687,.05,.051,.013,l*.75,silver);
   box(side*w*.415,h-.055,z+.042,.047,.055,len*.797,silver);
   if(c.type===39){for(let k=0;k<2;k++)link([side*(.479+k*.196),.644,front-.039],[side*(.479+k*.196),.644,front-.084],.088,'#ffeeaf',.082,10);box(side*.153,.853,-l*.345,.088,.018,l*.23,dark)}
   if(c.type===40)box(side*w*.49,.86,l*.258,.087,.183,l*.449,col);
   if(c.type===41){box(side*w*.326,h+.049,z,.045,.078,len*.63,dark);box(0,h+.115,z+side*.694,1.38,.041,.059,silver)}
   for(const sign of [-1,1])box(side*w*.315,.359,back*sign,.624,.112,.14,silver)
  }
 }else if(d.year){
  for(const s of [-1,1]){
   box(s*w*.32,.642,front-.055,.426,.043,.034,'#eef9ff',beams(c)?1:.44);
   box(s*w*.39,.511,front-.055,.044,.156,.032,'#f1faff',.42);
   if(c.type===44){box(s*.499,.856,l*.37,.055,.227,.099,dark);link([s*.108,.315,back],[s*.108,.315,back+.11],.05,silver,.053,8)}
  }
  box(0,.709,back+.031,w*.77,.04,.035,c.braking?'#ff4333':'#af2632',c.braking?1:.33);
  if(c.type===42||c.type===43){box(0,h+.053,z+.049,w*.61,.019,len*.552,'#24293d');box(0,.673,front-.05,w*.611,.039,.041,'#bcf6fc',.71)}
  if(c.type===44){box(0,1.04,l*.377,w*.91,.062,.17,dark);link([0,.33,back],[0,.33,back+.12],.062,silver,.064,8)}
 }
}
const lit62=(c,s)=>(c.hazards||blinking(c)===s)&&mod(realTime,.8)<.44;
function signals62(c,w,l,simple){
 for(const side of [-1,1]){
  const active=lit62(c,side);if(!active&&simple)continue;
  for(const sign of [-1,1])box(side*w*.412,.579,sign*(l*.5+.068),w*.083,.128,.058,active?'#ffb327':'#af5b25',active?1:.07);
  if(active){box(side*w*.538,.853,-l*.19,.099,.042,.251,'#ffbd45',1);box(side*w*.497,.59,-l*.249,.044,.073,.134,'#ffab31',1)}
  if(c.s<-.09)box(side*w*.24,.581,l*.5+.067,.102,.066,.029,'#fffcdf',1)
 }
}
function turnLights62(c){return [-1,1].map(s=>`<i class="${lit62(c,s)?'on':''}">${s===-1?'◀':'▶'}</i>`).join('')}