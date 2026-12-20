function action135(key,label,accent=false){return `<button type="button" data-key="${key}" ${accent?'class="hit135"':''}><kbd>${keyHint(key)}</kbd>${label}</button>`}
function drawTransitHUD135(){
 const s=live134(),el=$('travel135');$('hud').classList.toggle('aboard135',!!s);el.hidden=!s;
 if(!s){el.replaceChildren();el.last135=null;return}
 const h=s.hops[s.i],l=leg134(h),r=lines134[h.key],age=sec134()-departed134(h),station=age<0||s.platform,eta=station?-age:l.seconds-age;
 const title=station?place134(l.from):place134(l.to),name=station?(s.platform?'Platform '+(r.reverse?'2':'1'):'Departing'):'Next stop';
 const duration=eta<=0?'Arrived':away134(eta),large=age<-r.dwell-4;
 const subtitle=(s.until>sec134()&&s.line)|| (s.platform?'To '+place134(r.stops.at(-1))+' · '+(age<-r.dwell?'Train approaching':'Board from the trip planner'):s.exit?'Stop requested':!s.paid?fareTitle135()+' · Pay at boarding':s.hops.length-1>s.i?'Destination · '+place134(leg134(s.hops.at(-1)).to):'Final stop · '+place134(l.to));
 const buttons=s.platform?action135('e','Plan ride',true)+(service134(s.platform).filter(l=>l.rail).length>1?action135('r','Platform'):'')+action135('x','Exit'):(large?action135('r','Skip wait'):s.hops.length>s.i+1||!s.paid?action135('e',!s.paid?'Cancel':s.exit?'Stay on':'Stop request'):'')+action135('b','Simulate',true);
 const header=shield135(r)+`<div><small>${r.rail?'Subway':'Bus'} · ${name}</small><strong>${title}</strong></div><time>${duration}<small>${usClock44(G.h)}</small></time>`;
 updateConsole135(el,r,header,subtitle,buttons,age<=0?0:cl(age/l.seconds,0,1))
}
function updateConsole135(el,r,header,caption,buttons,progress){
 const hash=[header,caption,buttons,rate].join('|');
 if(hash!==el.last135){
  el.last135=hash;el.style.setProperty('--line135',r.color);
  el.innerHTML=`<div class="transitTop135">${header}<button data-key="escape" aria-label="Pause trip">${ic('pause',18)}</button><em></em></div><div class="transitBottom135"><div class="word135">${caption}</div><div class="buttons135">${buttons}${action135('c','View')}${action135('t',rate+'×')}</div></div>`
 }
 el.querySelector('em').style.transform='scaleX('+progress+')'
}