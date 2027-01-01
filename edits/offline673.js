// The calendar on paper, a PC, a vehicle's own stereo, the city kiosk and
// in-person services do not depend on having a working phone in a pocket.
function needsDevice673(id,o){
 if(workspace83()||o?.pc||o?.kiosk)return false;
 if(['contacts','clock292','dash287','controlCenter','myCloud','messages','thread','free677'].includes(id))return true;
 if(id==='calendar'||id==='planning272')return !o?.desk315&&!o?.desk&&!paper317();
 if(id==='mobileExtras')return !techAt();
 if(id==='internet')return !o?.tv;
 if(id==='wavePlayer')return !car()&&!o?.tv&&!o?.booth&&!o?.stereo;
 if(id==='bank')return !bankingOffice()&&L[p.lot]?.template!=='bank'&&L[p.lot]?.desk!=='market'&&!L[p.lot]?.agency;
 if(id==='rides')return !G.rideJob&&!o?.source;
 return false
}
function cut673(a){
 hudTimer=radar139.next=0;
 // Some apps spend the last fraction of a percent while opening another
 // screen. Don't re-enter a renderer or tear down an in-person activity.
 queueMicrotask(()=>{
  if(!playing||!G||mapUnit160()!==a||phone361()||!ui.length||workspace83()||inFacility())return;
  const u=current();if(['phone','map'].includes(u.id)||needsDevice673(u.id,u.arg))redraw()
 })
}
function powerState673(){
 const a=mapUnit160();if(!a)return 'No phone';
 if(a.found121>now())return a.found121>=AWAY651?'Left behind':'Lost phone';
 if(a.charge<1)return source397(handUnit())?'Charging':'Phone off';
 return ''
}
function radarPower673(canvas){
 const b=$('radar-btn'),reason=powerState673();
 if(!reason){
  if(canvas.power673){canvas.power673='';b.classList.remove('off673');$('radar-wrap').classList.remove('asleep673');$('empty673')?.remove();if(!canvas.project389)b.setAttribute('aria-label','City map');radar139.next=0}
  return false
 }
 if(canvas.power673!==reason){
  canvas.power673=reason;canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);
  b.classList.add('off673');$('radar-wrap').classList.add('asleep673');$('empty673')?.remove();
  const dead=reason==='Phone off',on=reason==='Charging',txt=dead?'Charge phone':on?'Charging':reason;
  b.setAttribute('aria-label',txt+' · Map unavailable');
  b.insertAdjacentHTML('beforeend',`<span id="empty673" class="${on?'plug673':''}">${on?ic('bolt',22):dead?'<i></i>':ic('phone',20)}<b>${txt}</b></span>`)
 }
 return true
}
function portRow673(u){
 const c=car(),a=u.data;if(!a.mount||!port672(c))return '';
 return `<div class="plugrow673">${plugButton672(c,u,'small')}${abs(c.s)>=.35?'<small>Stop to change the connection.</small>':!powerCar397(c)?'<small>Turn on the ignition for power.</small>':''}</div>`
}
function flat673(u){
 const c=car(),a=u.data,droid=u.model.os==='droid',source=source397(u),on=!!source;
 const plugged=cord672(a,c),ready=port672(c)&&a.mount;
 const text=on?(source==='car'?'Connected by USB':names397[source]||'Power connected'):plugged?!powerCar397(c)?'Turn on the ignition to charge.':'USB charging is off.':ready&&abs(c.s)>=.35?'Stop to connect your cable.':droid?'Connect a charger':'Connect to power';
 const unit=$('panel');unit.className='phone blank673 '+(droid?'arc673':'fruit673')+(on?' powered673':'');
 unit.style.setProperty('--rim',a.shell||u.model.color);
 const meter=droid?`<div class="disk673"><strong>0<span>%</span></strong>${on?ic('bolt',17):''}</div>`:`<div class="cell673"><b></b>${on?ic('bolt',27):''}</div>`;
 return `<div class="silence673"><header><span>${esc(u.model.n)}</span><button aria-label="Put away" ${action(closeAll)}>${ic('close',19)}</button></header><div class="center673">${meter}<h2>${on?'Charging':droid?'Battery empty':'Phone off'}</h2><p>${esc(text)}</p></div><footer>${ready?plugButton672(c,u,'primary fill'):''}<button ${action(()=>open398())}>${ic('battery225',18)} Charging options ${ic('right',16)}</button>${on?btn('Resume',closeAll,'fill'):''}</footer></div>`
}
