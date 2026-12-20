// Station IDs have their own map pins and interaction radii. Reuse only the
// stop code for fares and transfers, not the bus shelter's world position.
const lift280=i=>L['metro'+i];
const railLines280=i=>patterns134.filter(([code,,,stops])=>code.length===1&&stops.includes(i));
for(const i of stations134.filter(platform134)){
 const h=hub134(i),side=h.z>center(h.j)?1:-1,id='metro'+i,lines=railLines280(i);
 const l={id,n:'Subway · '+place134(i),metro280:i,i:h.i,j:h.j,u:h.u,v:side,kind:'life',symbol:'M',col:'#77dfcf',x:h.x-side*5.068,z:h.z,desc:lines.map(([k,n])=>k+' · '+n).join(' / ')+' · Street lift'};
 subways280.push(l);L[id]=l
}
const atLift280=i=>!p.lot&&!p.ride&&!!lift280(i)&&dist(p,lift280(i))<=3.65&&dist(p,lift280(i))<dist(p,hub134(i));
const railSelected280=(o,i)=>platform134(i)&&(o.rail280??(dist(outside(),lift280(i))<dist(outside(),hub134(i))));
const stationWalk280=i=>railLines280(i).map(([k])=>k).join(' / ')+' line · '+usDistance44(dist(outside(),lift280(i)))+' to lift';
const stationPage280=(i,rail=true)=>show('bus',{from:i,rail280:rail});
function mapStation280(i,rail=true){
 const target=rail&&lift280(i)||hub134(i);openMap(target.id);
 if(!mapAvailable160())return;
 mapGroup='transit135';focusOn(target,6.8);redraw()
}
function boardingPage280(o,i,near){
 const rail=railSelected280(o,i),select=v=>{o.rail280=v;delete o.first;redraw(true)};
 const bar=platform134(i)?`<div class="access280"><button aria-pressed="${!rail}" ${action(()=>select(false))}>${ic('bus',18)} Bus stop</button><button aria-pressed="${rail}" ${action(()=>select(true))}>${ic('rail280',18)} Subway</button></div>`:'';
 let first='';
 if(rail){
  const why=tapBlock135(i,true);
  if(atLift280(i))first=btn('Enter subway station',()=>enterPlatform135(i),'entry135 fill',!!why,'rail280')+(why?`<p>${esc(why)}</p>`:'');
  else first=`<div class="lift280"><span><b>Street lift</b><small>${stationWalk280(i)}</small></span>${btn('Set GPS',()=>pinLocation(lift280(i)),'small',false,'pin')}</div>`
 }else if(!near)first=btn('Set GPS to stop',()=>pinLocation(hub134(i)),'primary fill',false,'pin');
 return bar+first+departList135(o,i,rail)+(near&&!rail?curbAction278(i):'')
}
function stationsPage280(o){
 const filter=o.filter280||'All',list=subways280.filter(l=>filter==='All'||lines134[filter].stops.includes(l.metro280));
 list.sort((a,b)=>dist(a,outside())-dist(b,outside()));
 const picks=tabs({All:'All',A:'A · Liberty',C:'C · Crosstown',L:'L · Laurel'},filter,v=>{o.filter280=v;redraw()});
 const rows=list.map(l=>{
  const i=l.metro280,when=departures135(i).find(h=>lines134[h.key].rail&&(filter==='All'||lines134[h.key].id===filter));
  const lines=railLines280(i).map(([k])=>shield135(lines134[k])).join('');
  return `<button class="stop280" aria-label="${l.n}" ${action(()=>stationPage280(i))}><span><b>${place134(i)}</b><small>${atLift280(i)?'At lift':usDistance44(dist(outside(),l))} · ${when?lines134[when.key].id+' in '+away134(departed134(when)-sec134()):'Terminus'}</small></span>${lines}${ic('right',16)}</button>`
 }).join('');
 return `<div class="head135"><div class="pole135">${ic('rail280',33)}</div><div><small>PALMERA TRANSIT</small><strong>Subway</strong><span>${list.length} stations · Street entrances</span></div></div><div class="filters280">${picks}</div><div class="stationlist280">${rows}</div>`
}