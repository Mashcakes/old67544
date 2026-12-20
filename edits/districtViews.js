function focusOn(l,zoom){mapZoom=zoom;mapOff={x:l.x-MAP_CENTER,z:l.z-MAP_CENTER}}
function campusZoom(){focusOn({x:center(2),z:road(2)},4.76)}
const mapVisible=l=>mapGroup==='all'||mapGroup===l.kind||mapGroup==='campus'&&l.campus||mapGroup==='outer'&&l.outer;
function switchMap(group){
 mapGroup=group;mapPick=null;mapZoom=1;mapOff={x:0,z:0};current().arg.search='';if(group==='campus')campusZoom();redraw(true)
}
function mapViews(){return `<div class="map-tabs">${[['all','City'],['outer','New districts'],['campus','Campus'],['reports','Crime']].map(([k,n])=>btn(n,()=>switchMap(k),'small '+(mapGroup===k?'selected':''))).join('')}</div>`}
function areaNote(l){let area=district(l.x,l.z);return `<br><small>${esc(area)}${l.outer?' · local prices '+Math.round(localPrice(l.id)*100)+'%':''}</small>`}
const zoneBands=[['Low','#59d3a1'],['Moderate','#ffbd69'],['Elevated','#ff7865']];
function zoneBand(n){let rate=areaWeight(n);return zoneBands[rate<.52?0:rate<1.08?1:2]}
function districtTint(ctx){for(let j=EDGE;j<9;j++)for(let i=EDGE;i<9;i++){let n=district(center(i),center(j));ctx.fillStyle=zoneBand(n)[1]+'65';ctx.fillRect(road(i)+4,road(j)+4,SPAN-8,SPAN-8)}}
function reportDots(dot){for(let e of G.local.log)if(e.reported&&now()-e.at<24)dot(e,'#ff8064',9,'!')}
function reportLegend(){return `<div class="box"><div class="between"><strong>Local activity</strong>${tag(clock(G.h))}</div><div class="zone-legend">${zoneBands.map(([n,c])=>`<span style="color:${c}">● ${n}</span>`).join('')}</div><small>Estimated activity by time and district. ! marks reports in the past 24h. Select a neighborhood to see its log.</small></div>`}
function districtList(){return `<div class="stack districts-list">${Object.keys(areas).sort((a,b)=>areaWeight(b)-areaWeight(a)).map(n=>`<button class="choice" ${action(()=>show('district',{name:n}))}><span>${n}</span><small style="color:${zoneBand(n)[1]}">${zoneBand(n)[0]}</small></button>`).join('')}</div>`}
function incidentList(name){let cases=G.local.log.filter(e=>e.reported&&(!name||name===e.area)).slice(-9).reverse();return cases.map(e=>`<div class="listrow"><div><strong>${esc(e.kind)}</strong><br><small>${esc(e.area)} · Day ${1+Math.floor(e.at/24)} · ${clock(e.at)}</small><p class="report-details">${esc(e.status)}</p></div>${btn('Map',()=>openMap(e.place),'small',false,'pin')}</div>`).join('')||'<p>No recent reports.</p>'}
V.district=o=>{let name=o.name,[,cost,id,about]=areas[name],band=zoneBand(name);
 return panel(name,'Neighborhood report · '+clock(G.h),`<div class="between"><b style="color:${band[1]}">${band[0]} activity</b>${tag(Math.round(cost*100)+'% retail')}</div><p>${about}</p><h3>Recent reports</h3>${incidentList(name)}<hr><h3>Explore</h3><div class="stack">${places.filter(l=>district(l.x,l.z)===name).map(l=>choice(esc(l.n),Math.round(dist(l,outside()))+' m',()=>openMap(l.id))).join('')||choice('District center','Map',()=>openMap(id))}</div>`,btn('Back',back)+btn('Set GPS',()=>pinLocation(L[id]),'primary',false,'pin'),'narrow','map')};
function districtServices(l){let name=district(l.x,l.z);let row=tile('map',name,'Neighborhood prices and activity',()=>show('district',{name}));
 if(l.id==='bluffs')row+=tile('water','Swim in the bay','45 min · Fitness',()=>simpleActivity('Coral Bluffs swim',0,.75,{fun:24,energy:-9},'energized','body'));
 if(['ridge','courtyard'].includes(l.id))row+=tile('body','Join a running group','45 min · Fitness & friends',()=>simpleActivity('Group run',0,.75,{energy:-8,fun:20,social:13},'energized','body',()=>{p.bio.load=cl(p.bio.load+13,0,100);for(let a of people())if(nearby(a,10))changeRel(a,5)}));
 return `<div class="stack local-services">${row}</div>`
}
V.bus=o=>panel('Palmera Transit',esc(L[o.from].n)+' · '+(G.pass>G.day?'Pass active':'$6 one way'),`<div class="stack">${o.stops.map(l=>choice(esc(l.n.split('· ')[1]),Math.round(9+dist(l,outside())/7.5)+' min',()=>boardBus(l),G.pass<=G.day&&G.cash<6)).join('')}</div>`,btn('Back',back,'fill'),'narrow','car');
