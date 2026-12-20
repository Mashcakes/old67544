function dashDisplay(c){
 const dash=$('dash'),u=rig(c),ev=electric(c),sport=sport44(c),trim=upholstery[c.cargo?.trim||0],speed=speedNumber(abs(c.s)*3.6),value=Math.round(c.fuel),trip=driving?.distance||0,nav=roadTrip()?.goal||G.pin;
 if(!$('car-dials'))dash.insertAdjacentHTML('beforeend','<div id="car-dials"></div><div id="console44"></div>');
 dash.style.setProperty('--trim',trim);dash.dataset.kind=ev?'electric':sport?'sport':trail44(c)?'truck':'sedan';
 dash.style.setProperty('--rpm44',Math.round(100*(ev?cl(abs(c.s)/CAR[c.type].max,0,1):cl(.13+abs(c.s)/Math.max(1,driving?.gearNum||1)/9.4,0,1)))+'%');
 $('car-dials').innerHTML=`<small>${CAR[c.type].n} · ${gearText(c)}</small><div><b>${speed}</b>${speedUnit()}<span>${ev?'EV':u.mode.toUpperCase()}</span></div><div class="dialbar44"><i></i></div><div>${ic(ev?'bolt':'fuel',13)} ${value}% ${c.cargo?.air?'<span>A/C</span>':''} · ${usTemp44()}</div>`;
 $('console44').innerHTML=`<div><strong>${usClock44(G.h)}</strong> ${Math.round(trip*(G.modern.miles?.621371:1)*10)/10} ${G.modern.miles?'mi':'km'}</div><span>${ic(nav?'pin':'music',14)} ${esc(nav?.n||Sound.name())}</span><div class="drive-vents44"></div>`
}
