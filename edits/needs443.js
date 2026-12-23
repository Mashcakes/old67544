// The first five are physical needs. Keep the two columns in fixed order,
// even when a need is critical. Stress is the only scale where high is bad.
const symbols443={
 hygiene:'M4 12v-6a3 3 0 0 1 5-2l2 2m-3 6a6 6 0 0 1 12 0ZM10 15v1m4-1v2m4-2v1m-7 3v1m5-1v1',
 bladder:'M3 4h5v9H4L3 4Zm5 8h13a7 7 0 0 1-7 7h-3a7 7 0 0 1-7-6M8 18l-1 3h9l-1-2M10 9h10',
 comfort:'M5 11V8a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3M6 19v2m12-2v2M4 10a2 2 0 0 1 2 2v2h12v-2a2 2 0 0 1 4 0v4a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-4a2 2 0 0 1 2-2Z',
 room:'M5.2 17.3C-1 4 14 6 21 2c0 13-3 21-15.8 15.3ZM3 21l7-8 5-3',
 stress:'M2 12h4l3-9 5 18 3-12 2 3h3'
};
const short443={food:'Food',water:'Water',energy:'Rest',hygiene:'Wash',bladder:'WC',social:'Chat',room:'Env.',comfort:'Ease'};
const accent443={hp:'var(--green)',stamina:'var(--gold)',armor:'var(--blue)',food:'#ffba80',water:'#81d0ff',energy:'#fadd88',hygiene:'#80e2db',bladder:'#b1b9ff',social:'#c9a4ff',fun:'#ff9ebc',comfort:'#efc3a0',room:'#9fdeac',stress:'#b5b9df'};
let gauges443;
function addGauge443(root,k,name,icon){
 const el=document.createElement('div');el.className='level443';el.dataset.need=k;
 el.setAttribute('role','meter');el.setAttribute('aria-label',name);
 el.setAttribute('aria-valuemin','0');el.setAttribute('aria-valuemax','100');
 el.style.setProperty('--ink443',accent443[k]||'var(--green)');
 const pic=symbols443[k]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${symbols443[k]}"/></svg>`:ic(icon,16);
 el.innerHTML=pic+`<span class="long443">${name}</span><span class="short443">${short443[k]||name}</span><b><span></span><small>%</small></b><span class="rail443"><i></i></span>`;
 root.append(el);
 return {el,k,name,number:el.querySelector('b span'),fill:el.querySelector('i')}
}
function mount443(){
 const vitals=$('vitals'),list=$('gauges443');
 const base=[['hp','Health','heart'],['stamina','Stamina','torch'],['armor','Armor','shield']].map(a=>addGauge443(vitals,...a));
 const daily=Object.entries(NEEDS).map(([k,[label,,symbol]])=>addGauge443(list,k,label,symbol));
 daily.push(addGauge443(list,'stress','Stress'));
 return {base,daily}
}
function level443(g,input,alert=0){
 const n=Math.round(cl(num(input),0,100));
 if(n===g.n&&g.alert===alert)return;
 g.alert=alert;g.n=n;g.number.textContent=n;g.fill.style.width=n+'%';
 g.el.dataset.alert=alert;g.el.setAttribute('aria-valuenow',n);
 const hint=g.k==='stress'?' · Lower is better':g.k==='food'?' · Higher means fuller':g.k==='bladder'?' · Higher means less need for a bathroom':'';
 const state=alert?(alert===3?' · Urgent':g.k==='stress'?' · High':alert>1?' · Very low':' · Low'):'';
 g.el.title=g.name+' · '+n+'%'+state+hint;
 g.el.setAttribute('aria-valuetext',n+'%'+state+hint)
}
function readGauges443(){
 const deck=gauges443??=mount443(),[hp,stamina,armor]=deck.base;
 level443(hp,p.hp,p.hp<30?2:0);level443(stamina,p.bio.stamina,p.bio.stamina<15?2:0);
 if(armor.el.hidden!==!p.armor)armor.el.hidden=!p.armor;
 if(p.armor)level443(armor,p.armor);
 for(const g of deck.daily)level443(g,g.k==='stress'?p.bio.stress:p.need[g.k]);
}