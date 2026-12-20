function serviceCard241(f,refresh){
 const h=head241(p.f),v=service241(f),changed=f.hair!==p.f.hair;
 const change=changed&&f.hair!==5?v.extend?length241(v.extra)+' extensions · natural length stays '+length241(h.mm):'After styling · '+length241(v.state.mm):'Natural length · '+length241(h.mm);
 const option=!changed&&(h.grown>.3||h.roots>.3)?btn(f.touch241?'Undo maintenance':h.roots?'Trim & touch up roots':'Trim new growth',()=>{f.touch241=!f.touch241;refresh()},'small grow'):'';
 return `<section class="quote241"><small>${change}</small>${v?`<div class="between"><b>${v.label} · ${v.mins} min</b><strong>${money(v.fee)}</strong></div>`:''}${option}</section>`
}
function headCard241(f,here){
 const h=head241(f),speed=G.flags.biology?daily241(f):0,limit=f.hair<=0?5:h.tone!==f.pal.hair?12:15;
 const next=G.day+Math.max(1,Math.ceil((limit-Math.max(h.roots,h.grown))/speed));
 const blocked=!here||p.q.length>0||p.ride||G.heat||inFacility();
 const book=()=>show('entry227',{day:next,edit:{name:'Salon · '+(h.roots?'Root touch-up':'Trim'),day:next,minute:600,span:h.roots?60:30,place232:'salon',memo:'Check in at '+L.salon.n,lead:30,repeat:0,end:0,clip:0}});
 return `<section class="head241"><header><i style="--tone:${h.tone};--tip:${f.pal.hair}"></i><span><small>Head hair · ${speed?length241(speed)+'/day':'Growth paused'}</small><b>${f.hair===-1?'Shaved':hairNames[f.hair+1]}</b></span><strong>${length241(h.mm)}</strong></header><div class="strands241"><span style="width:${Math.min(100,h.grown*100/limit)}%"></span></div><div class="between"><span>New growth · ${length241(h.grown)}</span><span>${h.added?'Extensions · '+length241(h.added):h.last?'Styled '+short227(h.last):'Natural length'}</span></div>${h.tone!==f.pal.hair?`<small>Natural roots · ${length241(h.roots)}</small>`:''}<div class="actions">${btn('Trim regrowth · 10 min',()=>trim241(here),'small grow',blocked||h.grown<.3)}${speed&&next<100001?btn('Remind me · '+short227(next),book,'small grow',false,'calendar'):''}</div></section>`
}
function trim241(fixture){
 const a=p,h=head241(a.f),site=p.lot;
 if(!fixture||h.grown<.3||p.q.length)return;
 const next=clone(a.f),v=next.scalp241={...h,mm:mm241(h.mm-h.grown),grown:0,last:G.day};
 v.roots=Math.min(v.roots,v.mm);if(v.roots>=v.mm&&!v.added){next.pal.hair=v.tone;v.roots=0}
 guardTime(1/6,()=>{
  if(p!==a||p.lot!==site||p.q.length||!roomFurniture().includes(fixture)||!stationAvailable(fixture))return;
  perform('vanity','Trim regrowth',1/6,0,()=>{
   if(p!==a||p.lot!==site||!stationAvailable(fixture))return;
   a.f.scalp241=v;a.f.pal.hair=next.pal.hair;advance(1/6);saveTimer=38;toast('Trimmed · '+length241(v.mm),'var(--green)')
  },fixture);
  if(p.q[0]?.label==='Trim regrowth')p.q[0].changing=next
 })
}
