# Open small east–west connectors through both woodlands. Draw, route and
# test the same centerline. Don't displace neighboring sites or parking.
edit(2453,'function reserve87(x,z,i,j){',part('parkway127.js')+'\nfunction reserve87(x,z,i,j){')
edit(2453,'stripe(x-46,z,x+46,z,3.64);stripe(x,z-46,x,z+46,3.24);','stripe(x,z-46,x,z+46,3.24);')
edit(2453,'for(const s of [-1,1])streetBench(x+s*7.21,z-3.37,3.41,.69,1);', '''parkway127(x,z,wood);
 for(const s of [-1,1])streetBench(x+s*7.21,z-6.12,3.41,.69,1);''')
edit(2453,'trailMarker87(x+3.9,z-2.58,1,wood?', 'trailMarker87(x+3.9,z-6.14,1,wood?')
edit(2453,"for(let s of [-1,1]){tr(x+s*26,z+5);planted(0,0,8.02", "if(!woods87(i,j))for(let s of [-1,1]){tr(x+s*26,z+5);planted(0,0,8.02")
edit(2453,"-6,2,0,-4,'High canopy and a quiet loop trail'", "-6,2,0,-5,'Cedar Parkway · forest drive and a quiet loop trail'")
edit(2453,"3,-4,0,3,'Pines, wildflowers and woodpeckers'", "3,-4,0,5,'Laurel Parkway · pines, wildflowers and woodpeckers'")
edit(2453,'ctx.arc(x,z,27,0,TAU);ctx.stroke()}', 'ctx.arc(x,z,27,0,TAU);ctx.stroke();mapWoods127(ctx,x,z,s)}')
edit(790,"if(k==='recreation')return !!(l.sight", "if(k==='recreation')return !!(l.green87||l.sight")
edit(790,"nature birds wildlife forest nature reserve trails hiking park greenway river fishing bridge water wetlands birding", "nature birds wildlife forest nature reserve trails hiking park greenway river fishing bridge water wetlands birding swim drive deer mallard fish cleanup")
edit(2398,'return mapPath88(a,b)||gridRoute74(a,b)', 'return route127(a,b)||mapPath88(a,b)||gridRoute74(a,b)')
edit(2423,'if(lessonFor(c))return 24;if(c.deck88)', 'if(lessonFor(c))return 24;if(!c.deck88&&wood127(c))return 16;if(c.deck88)')
edit(2423,"if(onWalk94(c))return {reason:'Pedestrian walk'};", "if(wood127(c))return {reason:'Use the trailhead lot'};if(onWalk94(c))return {reason:'Pedestrian walk'};")
edit(2423,'if(c.deck88)return shield88(c);const alley=', '''if(c.deck88)return shield88(c);const wood=wood127(c);if(wood)return `<div class="light-ahead" style="color:#bee9bc">${wood.name} · ${speedText(16)}</div>`;const alley=''')
edit(2423,"if(gameCurb(c))return 'Stadium zone", "if(wood127(c))return abs(c.s)>5?'Slow down · watch for wildlife':'Yield to hikers · use the trailhead lot';\n if(gameCurb(c))return 'Stadium zone")
edit(2842,'ground=seaward(c)>sandLine&&!onPier(c)?.67:1;', 'ground=wood127(c)?(rain?.82:.94):seaward(c)>sandLine&&!onPier(c)?.67:1;')
edit(2863,'force*=controls.torque;limit*=controls.max;', '''force*=controls.torque;limit*=controls.max;
 if(wood127(c)){force*=.81;limit=Math.min(limit,11.51)}''')
# Small field populations use the bay and park records. A close pass can
# startle wildlife; the render loop never awards a sighting.
edit(2179,'function readGreen87(v,day){\n return {moisture:', '''function readGreen87(v,day){
 return {observed127:[0,1,2].map(i=>int(v?.observed127?.[i],0,0,day)),clean127:int(v?.clean127,0,0,day),rescued127:int(v?.rescued127,0,0,100000),moisture:''')
edit(2179,'function greenPage87(l){',part('riparian127.js')+'\nfunction greenPage87(l){')
edit(2179,"if(!near)body+=tile('pin','Set directions'", "body+=fieldNotes127(l,near);\n if(!near)body+=tile('pin','Set directions'")
edit(2179,'const time=worldTime,s=solar85(),wet=airMix72()[2],summer=s.season;', '''const time=worldTime,s=solar85(),wet=airMix72()[2],summer=s.season;
 drawHabitat127(time);''')
edit(2179,'if(!fox&&abs(q.x-l.x)<2.65||fox&&(solid(q.x,q.z,.45)||dist(q,p)<1.04))continue;', '''if(fox){const motion=woodsPath127(i===0?center(2):l.z,q.x-l.x);if(abs(q.z-motion)<4.2&&car()&&dist(p,q)<10)continue}
   if(!fox&&abs(q.x-l.x)<2.65||fox&&(solid(q.x,q.z,.45)||dist(q,p)<1.04))continue;''')
edit(3003,"if(l===L.libertyTrack", "if(!c&&!p.q.length&&!G.heat&&!a.some(v=>v[0]==='r')){const t=fieldOffer127();if(t)a.unshift(t)}\nif(l===L.libertyTrack")
edit(2969,'if(d<.28){walkTarget=null}', '''if(d<.28){
 const end=walkTarget.arrival127;walkTarget=walkTarget.next127||null;
 if(walkTarget){camYaw=angle(p,walkTarget);camHold=1.3}
 else if(end){toast(end+' complete.');hudTimer=0}
}''')
edit(2972,'if(needsCrutches(p)', 'if(walkTarget?.next127||walkTarget?.hike127)sprint=false;if(needsCrutches(p)')
edit(2453,'const x=W/2,y=H<480?34:W<740?H*.248:83,w=', 'if(W<760||H<540)return;const x=W/2,y=83,w=')
edit(3032,"$('helpbar').innerHTML=controlHints(help);", """$('helpbar').innerHTML=surf.river126&&!surf.rescue&&(W<760||H<540)&&!G.heat?`<b style="color:#99ecd7">${surf.returning?'To bank':under126(p)?'Underpass':swimming()?'Swim':'Wade'}</b> · East ${current126().toFixed(1)} m/s → · ${Math.ceil(p.bio.stamina)}% stamina`:controlHints(help);""")
edit(2799,'if(!p.lot)h+=lift126(q.x,q.z);', '''if(under126(p)&&span126(q.x,q.z))return;
if(!p.lot)h+=lift126(q.x,q.z);''')
edit(700,'doors=p?.ride?.38:1;', '''doors=p?.ride?.38:1,river=dry||abs(p.z-center(0))>34||p.x<head126-8||p.x>457?0:cl(1-(abs(p.z-riverZ87(p.x))-width126(p.x))/11,0,1);''')
edit(700,'doors*bay*(.088+.104*wash)', 'doors*Math.max(river*(.055+.045*wash),bay*(.088+.104*wash))')
edit(700,'(rain?.029:0)+bay*(.012+.037*wash)', '(rain?.029:0)+river*.019+bay*(.012+.037*wash)')
edit(700,"else if(k==='step'&&p&&!p.ride", "else if(k==='step'&&p&&!p.lot&&!p.ride&&water126(p)>.1){noise(.238,.128,1250);noise(.16,.09,376)}\n else if(k==='step'&&p&&!p.ride")
edit(1551,'In deep water vehicles stall and require a tow.', 'In deep water vehicles stall and require a tow. Use the two-way parkways at Cedar Run and North Laurel. Keep to the posted speed and yield at the striped crossings. Follow the loop on foot, approach wildlife quietly and use Observe to log a sighting. Collect litter near the trail markers to cut runoff into the bay.')