// The patrol and ambulance control heads use the same switch positions.
// Scene is a rear warning, not a right of way. Settings belong to one drive.
const bars559=['Dark','Scene','Response'],tones559={'':'Silent',wail:'Wail',yelp:'Yelp',pair:'Hi-Lo'};
function equipped559(c){return !!c&&(c.type===8||c.type===11)&&!c.showroom}
function ready559(c){return equipped559(c)&&atWheel()&&car()===c&&!c.booking&&driving?.id===c.id&&!driving.off&&!c.flooded&&c.hp>0&&c.fuel>0}
function manual559(c){return driving?.warning559&&ready559(c)?driving.warning559:null}
function code559(c){
 if(c.hp<=0||c.flooded||c.showroom)return 0;
 if(c.id===p?.ride&&!c.booking)return manual559(c)?.bar||0;
 if(c.booking)return 0;
 if(c.ems201){const q=vans316.get(c)?.q;return q&&!q.board557&&(q.phase===0||q.phase===3)?2:1}
 if(c.engine289)return G.fire289?.call?.phase===5?0:c.response?2:1;
 if(c.pursuit||c.response)return c.vacant||c.post296?1:2;
 return 0
}
function pulse559(code,s){
 if(!code)return false;
 if(calm95.matches)return true;
 const t=mod(realTime+(s>0?.5:0),1);
 return code===1?t<.34:t<.134||t>.211&&t<.345
}
function bar559(c,w,l,h,simple){
 const code=code559(c),rear=code===1;
 for(const s of [-1,1]){
  const on=pulse559(code,s),lit=s>0?'#ff4744':'#499aff',dull=s>0?'#8c2f38':'#2c4f81';
  box(s*.29,h+.13,.05,.49,.121,.24,on&&!rear?lit:dull,on&&!rear?1:.09);
  if(simple)continue;
  box(s*.29,h+.135,.178,.475,.089,.022,on?rear?'#ffb73f':lit:'#473e3a',on?.95:0);
  box(s*.54,h+.127,.05,.049,.13,.241,on?rear?'#ffbe57':'#e0f3ff':'#687882',on?1:0);
  box(s*w*.184,.59,-l*.509,.173,.071,.042,on&&!rear?lit:'#181f29',on&&!rear?1:.04)
 }
}
function button559(c,key,value){
 if(!ready559(c))return toast(equipped559(c)?'Start the vehicle to use the warning panel.':'No emergency equipment on this vehicle.');
 const w=driving.warning559??={bar:0,tone:'',until:0};
 if(key==='bar'){
  w.bar=value??(w.bar+1)%3;
  if(w.bar!==2)w.tone='';
  if(!w.bar)w.until=0
 }else if(key==='siren'){
  const keys=Object.keys(tones559);w.tone=value??keys[(keys.indexOf(w.tone)+1)%keys.length];if(w.tone)w.bar=2
 }else if(key==='blast'){
  w.until=worldTime+.71;horn326={...coords(c),at:worldTime};
  if(ui.length)closeAll()
 }
 hudTimer=0;
 if(!ui.length&&key!=='blast')toast('Light bar: '+bars559[w.bar]+' · '+tones559[w.tone]);
 return true
}
function badge559(c){const d=manual559(c);return !d||!d.bar?'':(d.tone?tones559[d.tone]:d.bar===2?'Lights':'Scene').toUpperCase()+' · '}
function panel559(c,d,refresh){
 if(!equipped559(c))return '';
 const ok=ready559(c),state=manual559(c),bar=state?.bar||0,tone=state?.tone||'';
 const pad=(id,name,key)=>`<button type="button" aria-pressed="${key==='siren'?tone===id:bar===id}" ${ok?action(()=>refresh(()=>button559(c,key,id))):'disabled'}>${name}</button>`;
 const note=!ok?'Start the vehicle to use the warning panel.':tone?'Siren active with response lights. Silent keeps the lights on.':bar===1?'Rear amber warning for a stopped vehicle.':bar===2?'Response lights on. Choose a tone to sound the siren.':'Choosing a siren also turns on the response lights.';
 return `<section class="service559" aria-label="Emergency equipment"><header><span>${ic('sound',15)} ${c.type===8?'Patrol':c.engine289?'Fire':'EMS'} · Warning panel</span><i class="${bar?'live559':''}">${!ok?'Power off':bar?bars559[bar]:'Standby'}</i></header><div class="pads559" role="group" aria-label="Light bar">${bars559.map((n,i)=>pad(i,n,'bar')).join('')}</div><div class="pads559 tones559" role="group" aria-label="Siren">${Object.entries(tones559).map(([i,n])=>pad(i,n,'siren')).join('')}</div><div class="tools559">${btn('Air horn',()=>button559(c,'blast'),'small',!ok,'sound')}${btn('All off',()=>refresh(()=>button559(c,'bar',0)),'small',!bar&&!(state?.until>worldTime),'power')}</div><p>${note}</p></section>`
}
function debug559(){
 const c=car();if(!equipped559(c)||!atWheel())return '';
 return group371('Emergency equipment',CAR[c.type].n+' · current driver',panel559(c,controlsFor(c),fn=>{fn();redraw(true)}))
}
// Continuous audio time avoids speeding up the sweep on time compression.
// The two existing oscillators share distance, obstruction and motion.
function tone559(c,type,t,d){
 if(type==='blast')return {hz:c.type===8?364:301,top:c.type===8?457:399,gain:1.38,mix:.69,lag:.012};
 const pitch=c.engine289?.882:c.type===11?1.029:1;
 const fast=type==='yelp'||type==='stop'||type==='patrol'&&d<27;
 if(type==='pair'){
  const hz=pitch*(mod(t,.88)<.44?570:763);return {hz,top:hz*2.004,gain:.88,mix:.314,lag:.016}
 }
 const beat=mod(t/(fast?.42:c.type===11?3.18:3.65),1),tip=fast?.46:.623;
 const u=beat<tip?beat/tip:(1-beat)/(1-tip);
 const hz=pitch*(fast?558+631*u:477+734*(.5-.5*cos(PI*u)));
 return {hz,top:hz*2.003,gain:fast?.83:.95,mix:.196+.118*u,lag:fast?.017:.045}
}
