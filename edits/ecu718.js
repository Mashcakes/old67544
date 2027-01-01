const ecuLink718=c=>tile('bolt','ECU calibration',controller718(c)+' · '+summary718(c),()=>show('dyno718',{id:c.id}));
function debug718(c,quick){
 return group371('ECU & tools',controller718(c)+' · '+summary718(c),action371(btn('Tune anywhere',()=>show('dyno718',{id:c.id,cheat:true}),'small',false,'bolt'),quick('Give tools',()=>{for(const k of ['roll718','reader718'])if(!G.inv[k])giveItem(k);saveTimer=39},'tool'),quick('Restore map',()=>{delete rig(c).map718;sync688(c)},'reset180',!!why688(c)||!!c.order702)))
}
function curve718(c,v){
 const e=plant469(c),factory=neutral718(),y=(n,q)=>{
  const t=n/28,r=e.ev?1-Math.pow(t,.9)*.4:e.hybrid?.44+.4*Math.sin(PI*t*.86):e.turbo?.36+.48*Math.sin(PI*Math.pow(t,.82)*.93):.29+.51*Math.sin(PI*Math.pow(t,1.18)*.79);
  return 82-70*r*(1+q.pull*.005+q.trim*.004+q.pedal*(1-t)*.003)
 };
 const line=q=>Array.from({length:29},(_,n)=>`${12+n*11},${y(n,q).toFixed(1)}`).join(' ');
 return `<svg viewBox="0 0 332 88" preserveAspectRatio="none" aria-label="Relative delivery across the rev range"><defs><linearGradient id="shade718" x2="0" y2="1"><stop stop-color="#61d9b5" stop-opacity=".26"/><stop offset="1" stop-color="#61d9b5" stop-opacity="0"/></linearGradient></defs><path d="M12 26H320M12 52H320M12 78H320M89 4V80M166 4V80M243 4V80" stroke="#91bdcd29" fill="none"/><polygon points="12,84 ${line(v)} 320,84" fill="url(#shade718)"/><polyline points="${line(factory)}" stroke="#ebbf83" stroke-dasharray="3 3" stroke-width="1.6" fill="none"/><polyline points="${line(v)}" stroke="#74e5be" stroke-width="2.3" fill="none"/></svg>`
}
function manual718(o,c,v){
 if(self718(c)||p.q.length)return redraw(true);
 const actor=p,old=rig(c),at=p.lot;
 livedStep('notes','Calibrate '+CAR[c.type].n,.33,0,null,{category:'solo',title:'ECU calibration',seconds:5.3,parts:['Read controller','Apply new map','Verify readings'],motions:['notes','garageWork','notes'],outdoors:!p.lot},()=>{
  if(p!==actor||c.build!==old||at!==p.lot||!G.inv.reader718||!allowed718(c)||c.order702||!G.cars.includes(c)||abs(c.s)>.1||!access700(c)||!c.own||G.heat)return toast('Map not written.');
  commit718(c,v);skill('mechanic',.21);toast('Calibration saved · '+summary718(c),'var(--green)')
 })
}
V.dyno718=o=>{
 const c=G.cars.find(c=>c.id===o.id);if(!c||isOpenRide(c))return V.vehicles({});
 const b=rig(c),e=plant469(c),t=limits718(c),name=controller718(c),sets=recommendations718(c),cur=clean718(c,b.map718),draft=o.v=clean718(c,o.v||cur),changed=diff718(draft,cur);
 const demo={...c,build:{...b,map718:draft}},tech=shop647(c)&&!c.order702,blocked=why688(c)||c.order702,why=self718(c),absent=analog718(c),fee=garagePrice(105+levelOf501(c,'engine')*14+(e.ev?27:0)),install=garagePrice(absent?570:e.ev?470:335);
 const set=v=>{o.v={...v};redraw(true)};
 const techJob=()=>{if(tech&&changed&&!absent)job479(c,o,'Technician calibration',fee,['cal718',{...draft}],summary718(demo))};
 const fit=()=>{if(o.cheat){if(!blocked){b.open718=true;sync688(c);redraw(true)}}else if(tech)job479(c,o,'OpenLine programmable ECU',install,['ecu718',1])};
 const titles={pull:e.ev?'Motor output':e.turbo?'Boost request':'Torque request',pedal:'Pedal response',shift:'Shift points',lift:e.ev||e.hybrid?'Regeneration':'Engine braking',trim:'Economy bias'};
 const knobs=lanes718.map(k=>{
  const [lo,hi]=t[k];if(lo===hi)return '';
  const step=by=>{draft[k]=cl(draft[k]+by,lo,hi);redraw(true)};
  return `<div class="lane718"><span>${titles[k]}</span><button aria-label="Reduce ${titles[k]}" ${action(()=>step(-1))} ${draft[k]<=lo?'disabled':''}>−</button><input aria-label="${titles[k]}" type="range" min="${lo}" max="${hi}" value="${draft[k]}" step="1" ${change(v=>{draft[k]=+v})}><button aria-label="Increase ${titles[k]}" ${action(()=>step(1))} ${draft[k]>=hi?'disabled':''}>+</button><b>${number718(draft[k])}</b></div>`
 }).join('');
 const body=`<div class="board718"><div><b>${name}</b><small>${boxName562(c)} · ${e.ev?'Motor':'Engine'} ${c.mods?.engine||0}/3 · ${b.trans}/3 trans</small></div>${curve718(c,draft)}<div class="between"><span>Est. delivery</span><strong>${number718((output718(demo)-1)*100)} output</strong><span>${number718((cost718(demo)-1)*100)} energy</span></div></div><h3>Suggested maps</h3><div class="maps718">${sets.map(([n,v])=>btn(n,()=>set(v),'small '+(diff718(draft,v)?'':'selected'))).join('')}</div>${knobs}<p>${o.cheat?blocked?'Park first and finish active work.':'Debug · apply changes free of charge.':why?esc(why)+' '+(tech?'The shop can do the work for you.':'Bring the car to an open workshop for professional tuning.'):'Write with your console · 20 min. Changes are limited by the installed hardware.'}</p>`;
 const row=(!b.open718?btn(o.cheat?'Fit OpenLine':'Programmable ECU · '+money(install),fit,'small',o.cheat?!!blocked:!tech||purse607()<install,'bolt'):'')+(!o.cheat?btn('Tools',()=>show('tools718'),'small',false,'tool'):'');
 return panel('ECU calibration',esc(CAR[c.type].n)+' · '+plate62(c),body+'<div class="flex">'+row+'</div>',btn('Back',back,'small')+(o.cheat?btn('Apply free',()=>{if(!blocked){commit718(c,draft);sync688(c);redraw(true)}},'primary grow',!!blocked||!changed||absent):btn('Write',()=>manual718(o,c,draft),'small',!!why||!changed)+(tech?btn('Mechanic · '+money(fee),techJob,'primary grow',!changed||absent||purse607()<fee):btn('Find shop',()=>show('clubs716',{}),'primary grow'))),'narrow ecu718','bolt')
};
function bind718(){
 for(const el of $('panel').querySelectorAll('.lane718')){
  const input=el.querySelector('input');
  input.oninput=()=>{el.querySelector('b').textContent=number718(+input.value)};
  input.onchange=()=>{const focused=document.activeElement===input;redraw(true);if(focused)$('panel').querySelector(`input[aria-label="${input.ariaLabel}"]`)?.focus({preventScroll:true})}
 }
}
