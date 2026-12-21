function readAir182(v,weather){
 return {street:num(v?.street,weather==='Rain'?.72:0,0,1),room:num(v?.room,22.5,5,43),rh:num(v?.rh,51,15,97),target:num(v?.target,22,16,30),mode:valid(v?.mode,['auto','fan','open','off'],'auto'),rain:num(v?.rain,0,0,24),loss:num(v?.loss,0,0,56),kwh:num(v?.kwh,0,0,120),day:int(v?.day)}
}
const air182=()=>G.air182??=readAir182(null,G.weather);
const degrees182=(t,miles=G.modern?.miles!==false)=>miles?Math.round(t*1.8+32)+'°F':Math.round(t)+'°C';
const streetText182=()=>air182().street>.65?'Wet':air182().street>.11?'Damp':'Dry';
const vapor182=t=>6.112*Math.exp(17.67*t/(t+243.5));
const rate182=(temp,rh,wind,light)=>cl((vapor182(temp)/26)*(100-rh)/52*(.7+Math.min(27,wind)*.037+light*.51),.085,2.47);
const local182=a=>a?.lot&&L[a.lot]||a||{x:0,z:0};
function outdoor182(t=now(),w=G.weather,q=local182(p)){
 const area=district(q.x,q.z),coast=/Beach|Harbor|Quay|Bluffs|Creek|Cannery/.test(area),trees=/Laurel|Cypress|Cedar|Hollow|Grove|Park|Willow|Orchard/.test(area)||q.green87;
 const dense=/Market Row|Downtown|Civic Center|Old Quarter|Motor Mile|Yards/.test(area);
 const [cloud,haze,rain]=abs(t-now())<.001?airMix72():air72[w]||air72.Clear;
 const sky=solar85(t),sun=cl(sky.height,0,1)*(1-cloud*.74),wind=wind85(t)*(coast?1.15:trees?.78:1);
 const shift=coast?.62-2.35*sun:trees?-.4-1.18*sun:dense?1.73-.88*sun:0;
 const temp=Math.round(temperature72(t,w)+shift*(1-.79*rain));
 // Moist air holds its dew point through most of a day. Cooling at night
 // raises relative humidity without creating more atmospheric moisture.
 const vapor=14.1+sky.season*4.58+sin(t*.053+G.seed%33)*1.53+cloud*1.8+haze*2.17+(coast?1.46:trees?.79:0);
 const dew=Math.min(temp-.19,mix(vapor,temp-.91,rain));
 const rh=cl(100*vapor182(dew)/vapor182(temp),19,99);
 const feel=temp+cl((temp-22)/7,0,1)*cl((rh-42)*.126,-1.5,6.4)-cl((28-temp)/11,.18,1)*wind*.11+sun*1.65-rain*.83;
 return {temp,feel,rh,dew,rain,sun,wind,area,evap:rate182(temp,rh,wind,sun)}
}
function room182(){
 const v=air182(),on=outage114()!==1,fan=on&&(v.mode==='fan'||v.mode==='auto'),open=v.mode==='open';
 return {temp:v.room,feel:v.room+(v.room>24?(v.rh-50)*.06:0)-(fan?.58:0),rh:v.rh,rain:0,evap:rate182(v.room,v.rh,open?wind85()*.48:fan?8:1,0),area:homeLot().n}
}
function surroundings182(a){
 if(a.lot&&(a.lot===homeId()||L[a.lot]?.parent67===homeId()))return room182();
 const c=a.ride&&a===p&&car();
 if(!a.lot&&!live134()&&(!a.ride||c&&isOpenRide(c)))return outdoor182(now(),G.weather,a);
 if(c&&c.own&&(!c.cargo?.air||c.fuel<=0)){
  const v=outdoor182(now(),G.weather,a);return {...v,rain:0,temp:v.temp+v.sun*4,feel:v.temp+v.sun*5,evap:v.evap*.68,area:'Cabin · A/C off'}
 }
 const store=a.lot&&L[a.lot]?.template==='laundry';
 return {temp:store?25:22,feel:store?26:22,rh:store?63:48,evap:store?.88:1,rain:0,area:a.lot?L[a.lot]?.n:'Climate-controlled cabin'}
}
function steam182(k){
 const v=air182();v.rh=cl(v.rh+(k==='shower'?8:k==='shower2'?5:2.5),15,96);v.room=cl(v.room+(k==='stove'?.67:.19),6,41)
}
function tickAir182(dt){
 const v=air182(),out=outdoor182(now(),G.weather,homeLot()),r=out.rain;
 if(v.day!==G.day){v.day=G.day;v.kwh=0}
 v.rain=Math.min(24,v.rain+r*dt);v.loss=Math.min(56,v.loss+out.evap*dt);
 v.street=cl(v.street+dt*(r*(2.4-1.9*v.street)-(1-r)*(.12+out.evap*.49)),0,1);
 const on=outage114()!==1,auto=on&&v.mode==='auto',fan=on&&v.mode==='fan',open=v.mode==='open';
 const outside=out.temp+out.sun*(open?.16:1.41),vent=open?.93:fan?.24:.121;
 const demand=auto?cl((v.target-v.room)*1.18+(v.target-outside)*vent,-4.65,4.17):0;
 const energy=(auto?.062+abs(demand)*.397:fan?.065:0)*dt;
 if(energy){v.kwh=Math.min(120,v.kwh+energy);useMeter114(energy)}
 const prev=v.room;v.room=cl(prev+(outside-prev)*(1-Math.exp(-dt*vent))+demand*dt,5,43);
 const airRH=cl(100*vapor182(out.dew)/vapor182(v.room),21,99);
 const humid=mix(v.rh*vapor182(prev)/vapor182(v.room),airRH,1-Math.exp(-dt*vent));
 v.rh=cl(auto?mix(humid,Math.min(50,humid),1-Math.exp(-dt*(demand<-.2?1.1:.33))):humid,19,96)
}
function climateLink182(){const v=air182();return tile('home','Home climate',`${degrees182(v.room)} inside · ${Math.round(v.rh)}% humidity · ${modeText182(v)}`,()=>show('climate182'))}
function comfortLink182(){const q=surroundings182(p);return tile('sun','Temperature & clothing',`Feels like ${degrees182(q.feel)} · ${Math.round(q.rh)}% humidity${p.bio.wet>2?' · '+Math.round(p.bio.wet)+'% wet':''}`,()=>show('climate182'))}
function modeText182(v){return v.mode==='open'?'Windows open':v.mode==='off'?'System off':outage114()===1?'Power interrupted':v.mode==='fan'?'Fan only':abs(v.target-v.room)<.47?'Holding temperature':v.room>v.target?'Cooling':'Heating'}
V.climate182=()=>{
 const v=air182(),here=inHome70(),out=outdoor182(),q=surroundings182(p),miles=G.modern.miles!==false;
 const adjust=d=>{if(!inHome70())return;v.mode='auto';v.target=cl(miles?(Math.round(v.target*1.8)+d)/1.8:Math.round(v.target)+d,16,30);saveTimer=38;redraw(true)};
 const status=modeText182(v),heat=q.feel+layer182(p).warmth,guide=p.bio.wet>25?'Wet fabric draws heat from your body. Change into a dry outfit.':heat>28?'Try a lighter outfit and take a water break.':heat<17?'An extra layer will help you stay warm.':'Your layers suit the temperature here.';
 const thermostat=`<section class="dial182"><div class="between"><span>Home thermostat</span>${tag(status,outage114()===1?'gold':'good')}</div><div class="target182">${btn(ic('minus',18)+'<span class="sr181">Lower target</span>',()=>adjust(-1),'',!here||v.target<=16)}<div><strong>${degrees182(v.target)}</strong><small>Set to</small></div>${btn(ic('plus',18)+'<span class="sr181">Raise target</span>',()=>adjust(1),'',!here||v.target>=30)}</div><div class="inside182"><div>Indoors<b>${degrees182(v.room)}</b></div><div>Humidity<b>${Math.round(v.rh)}%</b></div><div>HVAC today<b>${v.kwh.toFixed(1)} kWh</b></div></div></section>`;
 const controls=here?tabs({auto:'Auto',fan:'Fan',open:'Windows',off:'Off'},v.mode,k=>{v.mode=k;saveTimer=38;redraw(true)})+`<p>${v.mode==='auto'?'The system heats or cools toward your target. Electricity is metered.':v.mode==='open'?'HVAC is off. Outside air changes room temperature and humidity.':v.mode==='fan'?'Circulate air and help indoor laundry dry. The fan won’t heat or cool the room.':'Doors and windows closed. No electricity used for climate control.'}</p>`:tile('pin','Go home to adjust','Change the target or open the windows.',()=>openMap(homeId()));
 const today=`<h3>Outside · ${esc(out.area)}</h3><div class="box">${timeFact('Temperature',degrees182(out.temp)+' · feels like '+degrees182(out.feel))}${timeFact('Humidity',Math.round(out.rh)+'% · dew point '+degrees182(out.dew))}${timeFact('Pavement',streetText182()+' · '+Math.round(v.street*100)+'% wet')}${timeFact('Line drying',out.rain>.12?'Rain · bring clothes in':out.evap>1?'Good':'Slow')}</div>`;
 return panel('Temperature & clothing',esc(q.area||'Palmera')+' · '+usClock44(G.h),`<div class="air182">${thermostat}${controls}<h3>Right here</h3><div class="box">${timeFact('Feels like',degrees182(q.feel))}${bar('Wet clothing',p.bio.wet,'#66c2ee')}<p>${guide}</p>${laundryLink79()}</div>${today}${gridLink114()}</div>`,btn('Back',back,'fill'),'narrow','sun')
};
