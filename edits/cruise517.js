// Factory switch on these specific fictional trims. Values are the minimum
// SET speed in km/h, not legal limits. No implied equipment on a new model.
// No speed switch fitted to the two sport/cruiser bikes, pedal and light
// rides, stripped fleet builds, or the early fastback, truck and wagon.
const switchgear517=Object.freeze({
 0:40,1:40,2:32,3:40,4:32,5:40,6:32,7:32,9:40,10:40,13:32,14:32,15:40,16:40,19:40,
 27:32,28:32,29:40,30:32,31:32,32:40,33:32,34:32,35:40,
 37:48,38:48,42:32,43:32,44:40,45:32,46:48,47:40,49:40
});
const minimum517=c=>switchgear517[c?.type]||0;
const canHold517=(c,d)=>!!minimum517(c)&&!d.off&&(d.gear==='auto'||d.gear==='drive')&&c.fuel>0&&c.hp>0&&!c.flooded&&!c.bag385&&!G.heat&&!G.accident&&!G.surrender&&!playerStop()&&!washJob&&!parkAssist&&!roadTrip();
function next517(c,d){
 if(d.off)return 'Start the vehicle';
 if(d.gear!=='auto'&&d.gear!=='drive')return 'Select Drive';
 if(!canHold517(c,d))return 'Unavailable';
 if(c.s*3.6<minimum517(c))return 'Reach '+speedText(minimum517(c));
 return ''
}
function switchCruise(c,inc=0){
 if(!c||c!==car()||!atWheel()||roadTrip())return;
 const d=controlsFor(c),floor=minimum517(c);
 if(!floor){cruiseOff();if(!inc)toast('No cruise control fitted.');return}
 if(d.speed&&!inc){cruiseOff();hudTimer=0;return}
 if(inc&&!d.speed)return;
 const why=next517(c,d);
 if(!d.speed&&why){
  // Answer on the instrument, not over the street. Never queue an old speed.
  d.hint517=worldTime+1.85;hudTimer=0;return
 }
 if(!canHold517(c,d)||key[' ']||key.s||key.arrowdown||joy.y>.08)return;
 const step=speedUnit()==='mph'?1.609344:1;
 d.model517=c.type;d.hint517=0;
 d.speed=cl((d.speed||c.s*3.6)+inc*step,floor,Math.min(CAR[c.type].max*3.6,220));
 hudTimer=0
}
function panel517(c,d,now){
 if(!minimum517(c)||roadTrip())return '';
 const why=next517(c,d),set=d.speed;
 const step=sign=>btn(sign<0?'−':'+',()=>now(()=>switchCruise(c,sign)),'grow',!set||sign<0&&set<=minimum517(c)||sign>0&&set>=Math.min(220,CAR[c.type].max*3.6));
 return `<h3>Cruise · ${keyHint('k')}</h3><div class="actions">${step(-1)}${btn(set?'Cancel · '+speedText(set):'Set current speed',()=>now(()=>switchCruise(c)),'grow',!set&&!!why)}${step(1)}</div><p>${!set&&why?why+' to set cruise. ':''}${keyHint('[')} and ${keyHint(']')} adjust speed. You keep your distance, steer and brake.</p>`
}
const gauge517='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.4 18a10 10 0 1 1 17.2 0M4 13h1.6M6.3 7.4l1.1 1.1M12 5v1.6M18.4 13H20M13 13l5-6"/><circle cx="12" cy="14" r="1.5"/><path d="M8 20h8"/></svg>';
function instrument517(c){
 const sw=$('cruise517'),status=$('status');
 const record=supervised219()?'CaseLink · Parole':'City record';
 const title=record+(boundTo('@cityRecord')?' · '+printedKey(boundTo('@cityRecord')):!c?' · '+printedKey(boundTo('k')):'');
 if(status.title!==title){status.title=title;status.setAttribute('aria-label',record)}
 const show=!!c&&!!minimum517(c)&&atWheel()&&!roadTrip()&&!parkAssist&&!washJob&&!playerStop();
 if(sw.hidden===show)sw.hidden=!show;
 if(!show)return;
 const d=controlsFor(c),set=d.speed,why=next517(c,d);
 const word=set?'Set '+speedText(set):d.hint517>worldTime&&why?why:'Cruise';
 const label=set?'Cancel cruise control · '+speedText(set):'Set cruise control';
 const hint=label+' · '+printedKey(boundTo('k'))+(!set&&why?' · '+why:'');
 if(sw.title!==hint){sw.title=hint;sw.setAttribute('aria-label',label);sw.setAttribute('aria-pressed',String(!!set))}
 paint147('cruise517',`${gauge517}<span>${esc(word)}</span><kbd>${keyHint('k')}</kbd>`)
}
