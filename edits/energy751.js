// The hybrid power display still measures gasoline. Bikes powered only by
// the rider retain their stamina label rather than a fictitious fuel tank.
const digital751=c=>!footPowered(c)&&(electric(c)||['bar','power'].includes(face644(c)));
function store751(c){
 const ev=electric(c),level=cl(c.fuel,0,100),low=level<15;
 const title=ev?low?'Low battery':'Battery charge':low?'Low fuel':'Fuel level';
 const symbol=ev?`<rect x="1.3" y="2.6" width="17.4" height="10.8" rx="1.9" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="20.4" y="5.6" width="1.9" height="4.8" rx=".75"/><rect x="3.4" y="4.8" width="${(13.2*level/100).toFixed(2)}" height="6.4" rx=".55"/>`:
 '<path fill-rule="evenodd" d="M3 15.5v-1.7h1V2.1Q4 .5 5.6.5h6.2q1.6 0 1.6 1.6v11.7h1v1.7H3ZM5.7 2.4v4.4h6V2.4Z"/><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" d="M13 7.4h1q1.8 0 1.8 1.9v2.1a1.7 1.7 0 0 0 3.4 0V5.3l-3-3M17.2 3.6v2l1.8 1.2"/>';
 return `<span class="store751" data-power="${ev?'battery':'fuel'}"><svg viewBox="0 0 23 16" fill="currentColor" role="img" aria-label="${title}"><title>${title}</title>${symbol}</svg></span>`
}
function debug751(c){
 if(!c||footPowered(c))return '';
 const lights=lamps671(c).map(k=>sign671(k)[2]).join(', ');
 return group371('Instruments',esc(CAR[c.type].n)+' · '+(digital751(c)?'Digital':'Analog'),timeFact('Speed & gear',speedText(abs(c.s)*3.6)+' · '+gearText(c))+timeFact(electric(c)?'Battery':'Fuel',Math.round(c.fuel)+'%'+(c.fuel<15?' · Low':''))+timeFact('Warning lights',lights||'None'))
}
