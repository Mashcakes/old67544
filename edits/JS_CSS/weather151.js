const skyIcon151=(w,s)=>w==='Rain'?'rain':w==='Clouds'?'cloud':w==='Haze'?'mist':s.height<0?'moon':'sun';
function skyMood151(t,w){return solar85(t).height<0?'night151':w==='Rain'||w==='Haze'?'grey151':solar85(t).height<.26?'gold151':'blue151'}
function sky151(t,w){
 const night=solar85(t).height<0,wet=w==='Rain',dim=night||wet;
 return `<svg aria-hidden="true" viewBox="0 0 216 116" preserveAspectRatio="xMaxYMax slice"><g opacity="${dim?.68:1}">${night?'<path d="M176 16a14 14 0 1014 19 13 13 0 01-14-19" fill="#feefc9"/><path d="M102 27h1m48 10h2m42 4h1m-58-29h1" stroke="white" stroke-width="2"/>':'<circle cx="173" cy="40" r="26" fill="#ffeab1"/>'}
 ${w==='Clear'?'':`<path d="M83 52q2-11 20-10 9-18 32-8 23-28 53-3 24-6 36 21zM145 66q10-15 29-8 26-10 42 8z" fill="${dim?'#8b9bb7':'#ecf5fc'}" opacity=".87"/>`}
 <path fill="#43487d" opacity=".7" d="M0 96l92-21 16-7 20 1 30-11 32 8 28-8v58H0z"/><path d="M109 99V75h16v17h6V63h14v18h4V69h7V50h11v45h6V76h12v12h8V54h11v31h12v31H0V98z" fill="#313358"/>
 <path d="M134 70h8m-8 7h8m18-21h4m-4 6h4m-4 8h4m32-10h5m-5 9h5m-5 6h5" stroke="#ffc888" stroke-width="2"/><path d="M0 91q59-6 120 2t98-11v34H0z" fill="#222944"/><path d="M187 111q-1-27-9-44m0 0q8-17 18-9m-18 9q14-4 20 6m-20-6q-21-7-24 10m24-10q-5-18-20-14" fill="none" stroke="#14213a" stroke-width="5"/>
 ${wet?Array.from({length:14},(_,k)=>`<path d="M${18+k*15} ${16+(k*37)%69}l-4 9" stroke="#e7f4ff" opacity=".63" stroke-width="1.5"/>`).join(''):''}</g></svg>`
}
function native151(u,o,status){
 const el=$('panel');el.classList.add('native151');const name=o.app151;
 const home=()=>{if(ui.at(-2)?.id==='phone')back();else{delete o.app151;redraw()}};
 const content=weather151(o);
 return status+`<div class="nativeNav151"><button aria-label="Go back" ${action(home)}>${ic('back',16)} Back</button><strong>${esc(name)}</strong><button aria-label="Put phone away" ${action(closeAll)}>${ic('close',17)}</button></div><div class="device-scroll">${content}</div><button class="phone-home" aria-label="Home screen" ${action(home)}><span></span></button>`
}
function weather151(o){
 const hour=now(),miles=o.miles151??(G.modern.miles!==false),temp=v=>Math.round(miles?v*1.8+32:v),unit=miles?'°F':'°C';
 const area=district(outside().x,outside().z),focus=o.focus151||0;
 const next=Array.from({length:6},(_,i)=>{const t=i?Math.floor(hour)+i*2:hour,w=i?outlook72(Math.floor(t/4)):G.weather;return {t,w,sky:solar85(t),value:temp(temperature72(t,w))}});
 const {t,w,sky,value}=next[focus],tide=tide85(t),wind=wind85(t);
 const stamp=focus?`${forDay(t)>G.day?'Tomorrow':'Today'} · ${usClock44(t)}`:'Now · '+usClock44(G.h);
 const cells=next.map(({t,w,sky,value},i)=>`<button aria-pressed="${focus===i}" aria-label="${i?usClock44(t):'Now'}, ${esc(w)}, ${value}${unit}" ${action(()=>{o.focus151=i;redraw(true)})}><small>${i?usClock44(t).replace(':00',''):'Now'}</small>${ic(skyIcon151(w,sky),17)}<b>${value}°</b></button>`).join('');
 const daily=Array.from({length:3},(_,i)=>{const day=(G.day-1+i)*24,slots=Array.from({length:6},(_,j)=>outlook72(day/4+j));const v=Array.from({length:24},(_,h)=>temp(temperature72(day+h,slots[Math.floor(h/4)])));return `<div><b>${i?days[(G.day-1+i)%7]:'Today'}</b><span>${slots.includes('Rain')?'Showers':name85(day+12,slots[3])}</span><strong>${Math.min(...v)}° &nbsp; ${Math.max(...v)}°</strong></div>`}).join('');
 return `<div class="day151 ${skyMood151(t,w)}">${sky151(t,w)}<div class="between"><b>${esc(area)}</b><button aria-label="Switch weather units" ${action(()=>{o.miles151=!miles;redraw(true)})}>${unit}</button></div><small>${stamp}</small><strong>${value}°</strong><span>${name85(t,w)}</span></div><div class="hours151">${cells}</div>
 <div class="measure151"><div><small>Wind</small><b>${Math.round(miles?wind*.621371:wind)} ${miles?'mph':'km/h'}</b></div><div><small>${esc(tide.name)} · swell</small><b>${(tide.swell*(miles?3.281:1)).toFixed(1)} ${miles?'ft':'m'}</b></div><div><small>Sunrise</small><b>${usClock44(sky.rise)}</b></div><div><small>Sunset</small><b>${usClock44(sky.set)}</b></div></div>
 <div class="week151">${daily}</div><div class="weatherLinks151">${btn('Parks · '+fieldStatus87(),()=>show('place',{id:'bend87'}),'fill',false,'sun')}${btn('Bay conditions',()=>show('bay86',{id:'beach',tab:'health'}),'fill',false,'water')}${btn('Palmera Daily',()=>launchDownload('City news'),'fill',false,'file')}</div>`
}