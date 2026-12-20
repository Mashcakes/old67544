function tracker106(o,j,c){
 o.car106=c.id;o.phase106=j.state;o.paused106??=!rate;
 const waiting=j.state==='waiting',inCar=j.state==='riding',incoming=j.state==='dispatch';
 const headline=waiting?'Your driver is here':incoming?'Driver on the way':j.early?'Pulling over':'On your way';
 const stage=waiting?'Meet at pickup':incoming?'To pickup':'To drop-off',stageLine=`<div class="tripStage106"><b>${stage}</b><strong id="vdist106"></strong></div><div class="mileBar106"><i id="vbar106"></i></div>`;
 const plate=plate62(c),name=CAR[c.type].n;
 const driver=`<div class="driver106">${portrait({f:driverOf(c)})}<div><b>${esc(j.driver)}</b><small>${ic('star',13)} ${rating105(c)} · ${service105(j.product105)}</small></div><span>${carArt106(j.product105,c.col)}<b>${esc(plate)}</b></span></div>`;
 const ride=`<div class="fareLine106"><b>${esc(name)}</b><span>${funds106(j.account105)} · ${money(j.fare)}</span></div>`;
 const pause=!waiting?`<button id="run106" class="run106" ${action(()=>{o.paused106=!o.paused106;if(!rate&&!o.paused106)rate=1;stamp106(o,true)})}></button>`:'';
 const after=()=>{if(G.rideJob===j){closeAll();cancelRide()}};
 const controls=!inCar?`<button class="soft106" ${action(after)}>Cancel · refund ${money(j.fare)}</button><button class="cta106" ${action(()=>{if(j!==G.rideJob)return;closeAll();if(waiting)startExchange(c,'board');else facePickup61(j.pickup)})}>${waiting?'Get in':'Show curb'} ${ic(waiting?'car':'pin',17)}</button>`:
 j.early?`<button class="cta106" ${action(closeAll)}>Return to ride</button>`:`<button class="soft106" ${action(()=>{if(j===G.rideJob)stopTrip()})}>Stop early</button><button class="cta106" id="vskip106" ${action(()=>{if(j!==G.rideJob)return;closeAll();skipRide()})}></button>`;
 const message=waiting?'Look for '+plate+'. Get in on the curb side.':incoming?'Meet me at the curb by the dark pin. The blue dot is you.':'';
 const note=!inCar?`<button class="note106" ${action(()=>{o.message106=!o.message106;redraw(true)})}>${ic('chat',17)} ${o.message106?'Hide driver message':'Message from '+esc(j.driver.split(' ')[0])} ${ic('right',14)}</button>${o.message106?`<div class="bubble106">${esc(message)}${waiting?'':` I’m in a ${esc(name)}. I’ll sound the horn when I arrive.`}</div>`:''}`:!j.early?`<button id="vfast106" class="note106" ${action(()=>{if(j===G.rideJob){hurryRide();redraw(true)}})}></button>`:'';
 return shell106(`<div class="trackBody106">${mapBox106('Live route')}<div class="vtBody106"><div class="phase106"><h1>${headline}</h1>${pause}</div><div id="vnotice106"></div>${stageLine}${driver}${ride}${note}${stops106(j.from105||district(j.origin.x,j.origin.z),j.early?'Next open curb':j.dest.n)}</div></div><div class="tray106 trackerTray106">${controls}</div>`,{cls:'track106',backAction:closeAll,home:true})
}
function stamp106(o,force=false){
 const j=G.rideJob,c=tripCar(),canvas=$('fareMap106');if(!j||!c||!canvas||o.car106!==c.id)return;
 if(!force&&realTime-o.refresh106<.14)return;o.refresh106=realTime;
 const g=ridePaths61.get(j),waiting=j.state==='waiting',riding=j.state==='riding',eta=eta61(j),left=tripDistance();
 const set=(id,text)=>{const el=$(id);if(el&&el.textContent!==text)el.textContent=text};
 drawRoute106(canvas,null,j);
 set('vtime106',usClock44(now()));set('run106',o.paused106?'▶ Resume':'Ⅱ Live · '+rate+'×');
 set('vdist106',waiting?miles106(dist(p,c))+' away':g?miles106(left)+' · '+duration105(eta):'Checking route');
 set('mapTag106',waiting?'Parked · '+plate62(c):!g?'Rerouting…':(riding?'Arrive':'Pickup')+' ≈ '+cityClock105(eta));
 const expected=riding?j.time105:j.first105,elapsed=j.elapsed-(riding?j.stageStart105||0:0);
 const delay=expected&&elapsed+eta>expected*1.14+4;
 set('vnotice106',waiting?'Walk to the car or choose Get in.':j.courtesy?'Traffic delay · free skip available':(delay?'Delayed · ':'')+(g?.notice||'Finding another curb'));
 $('vbar106').style.width=100*(waiting?1:!g?0:riding?1-remaining105(j):g.at/g.length)+'%';
 const fast=$('vfast106'),skip=$('vskip106'),funds=balance105(j.account105);
 if(fast){fast.disabled=j.hurry||left<40||funds<hurryFee(j);set('vfast106',j.hurry?'Priority pace requested':left<40?'Nearing your stop':'Request priority pace · +'+money(hurryFee(j)))}
 if(skip){skip.disabled=funds<skipFee(j);set('vskip106',skipFee(j)?'Skip ahead · +'+money(skipFee(j)):'Skip ahead · Free')}
}
function tickTracker106(dt){
 const o=current().arg;if(!o.car106)return;
 const j=G.rideJob;if(!j||o.car106!==j.carId||G.over||G.heat||exchange||G.accident){closeAll();return}
 if(!o.paused106&&j.state!=='waiting'){
  for(let n=0;n<rate&&j===G.rideJob&&!exchange&&current()?.arg===o&&j.state===o.phase106;n++)simulate(dt)
 }
 if(current()?.arg!==o)return;
 if(G.rideJob!==j||exchange){closeAll();return}
 if(j.state!==o.phase106){if(j.state==='waiting')o.message106=true;redraw();return}
 stamp106(o)
}