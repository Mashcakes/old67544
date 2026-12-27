// Real presentation intervals only, not simulated time or the number of
// simulation steps. Never interpret a menu, a load or a tab switch as fog.
let cadence139=17,rangeLimit139=520;
const timing519={data:new Float32Array(180*3),n:0,at:0,mark:0,sim:0,draw:0,pending:false,pressure:0};
function reset519(){
 const a=timing519;a.n=a.at=a.pressure=0;a.pending=false;cadence139=17;rangeLimit139=520
}
function pace139(ms){
 const a=timing519,prev=a.pending;a.pending=false;
 if(opt.autoRange139===false){a.pressure=0;rangeLimit139=520;cadence139=17}
 if(!playing||!G||!p||!rate||document.hidden||ui.length||p.lot||watching||activePreview||G.over||live128()||liveMatch()||isBroadcast43()||live134()||finder121()){
  a.pressure=0;return false
 }
 if(!prev||!Number.isFinite(ms)||ms<2||ms>550)return true;
 // Match the two CPU readings with the *following* presentation clock.
 a.data[a.at++]=ms;a.data[a.at++]=a.sim;a.data[a.at++]=a.draw;
 if(a.at===a.data.length)a.at=0;a.n=Math.min(a.n+1,a.data.length/3);
 if(!glReady||opt.autoRange139===false)return true;
 // Deliberate 30 Hz presentation is normal. Use seconds rather than frame
 // counts so a missed refresh doesn't immediately wash out the next block.
 const dt=Math.min(ms,75);
 cadence139+=(dt-cadence139)*(1-Math.exp(-dt/980));
 if(cadence139>40)a.pressure=Math.min(2000,a.pressure+dt);
 else if(cadence139<37)a.pressure=Math.max(0,a.pressure-2*dt);
 const pace=cadence139<36?14:cadence139>40&&a.pressure>=2000?-Math.min(18,(cadence139-38)*1.3):0;
 rangeLimit139=cl(rangeLimit139+dt*.001*pace,380,520);
 return true
}
function panel519(){
 const {n,data}=timing519;
 if(!n)return group371('Frame timing','Play outdoors to record a sample. Menus and pauses are excluded.');
 let span=0,peak=0,sim=0,draw=0;
 for(let i=0;i<n*3;i+=3){span+=data[i];peak=Math.max(peak,data[i]);sim+=data[i+1];draw+=data[i+2]}
 const ms=v=>v.toFixed(1)+' ms',hz=(1000*n/span).toFixed(1);
 return group371('Frame timing',`Last ${n} outdoor frame${n===1?'':'s'} · ${glReady?'WebGL':'Canvas'} · ${(span/1000).toFixed(1)} s`,
  `<div class="stats">${stat('Average',hz+' FPS')}${stat('Frame',ms(span/n))}${stat('Slowest',ms(peak))}</div>`+
  `<p>Simulation ${ms(sim/n)} · Drawing ${ms(draw/n)}</p><small>CPU time per frame, excluding display and GPU wait. ${glReady?'Distance cap before weather: '+Math.round(rangeLimit139)+' m.':''}</small>`)
}
