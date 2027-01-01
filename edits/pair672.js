function plugButton672(c,u,style='fill'){
 const a=u.data,plugged=cord672(a,c);
 if(!a.mount)return btn('Get cable · '+money(accessoryList.mount[1]),()=>show('mobileExtras'),style,!!c&&abs(c.s)>=.35,'bolt');
 return btn(plugged?'Unplug USB':'Plug in USB',()=>cable672(c,a),style,!port672(c)||abs(c.s)>=.35,'bolt')
}
function wireRow672(c,u){
 const a=u.data,atRest=abs(c.s)<.35,plugged=cord672(a,c);
 const info=!atRest?'Stop to change connections.':plugged?batteryLine225(u):'Wireless uses phone power.';
 return `<div class="wire672"><span>${esc(info)}</span><div>${atRest?plugButton672(c,u,'small'):''}${btn('Disconnect',()=>disconnect672(a,c),'small')}</div></div>`
}
function savedCars672(a,c){
 if(!a.paired287?.length)return '';
 return `<section class="cars672"><h3>Paired cars</h3>${a.paired287.map(k=>{
  const v=G.cars.find(q=>key287(q)===k),here=c&&k===key287(c),live=here&&linked287(c)&&!cord672(a,c),model=CAR[+k.split(':')[1]];
  const subtitle=live?'Wireless':a.paused672?.includes(k)?'Disconnected':'Saved';
  return `<div>${ic('car',19)}<span><b>${esc(model?.n||'Saved car')}</b><small>${esc(v?plate62(v):k.split(':').slice(2).join(':'))} · ${subtitle}</small></span>${btn('Forget',()=>forget287(a,k),'small',!!c&&abs(c.s)>=.35)}</div>`
 }).join('')}</section>`
}
function pairing287(c,u){
 const a=u.data,here=port672(c),on=linkable287(c),moving=here&&abs(c.s)>=.35,known=known672(a,c);
 const title=here?CAR[c.type].n:'No car connected';
 const tip=!here?'Take the driver’s seat to connect your phone.':moving?'Stop before connecting this phone.':!on?'Turn on the ignition to use USB power or wireless.':known?'Wireless is disconnected for this car.':'Pair this car to share Maps, music and hands-free controls.';
 const pair=here?btn(known?'Reconnect':'Pair phone',()=>pair672(c,a),'primary fill',!on||moving,'signal'):'';
 const sub=a.mount?'USB lasts for this drive only. It won’t save a wireless pairing.':'Wireless uses your phone battery. A Driver mode cable also charges your phone.';
 return `<section class="connect287"><div>${logo151('Driver mode')}<b>${name287(u)}</b><small>${esc(u.model.n)}</small></div><div><h2>${esc(title)}</h2>${here?`<small>${esc(plate62(c))}</small>`:''}<p>${tip}</p>${pair}${here||!a.mount?plugButton672(c,u):''}<p>${sub}</p></div></section>${savedCars672(a,c)}`
}
