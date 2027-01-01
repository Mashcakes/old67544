# Keep 18 x 18 addresses and the two waterfronts. Distances are in metres;
# this is the actual survey used by the meshes, physics and timetable.
unique690('const SPAN=132,ORIGIN=', 'const SPAN=160,ORIGIN=')
unique690("z:road(-6),id:'',n:'Juniper Motor Court'", "z:NORTH553+264,id:'',n:'Juniper Motor Court'")
unique690('const local553=(d,v)=>', '''function ease763(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function stretch763(v){return v+4*(SPAN-132)*ease763((v-386)/142)}
const local553=(d,v)=>''')
# Stretch only the south leg, not the trailer parks, parking or their turning radii.
unique690('const edge=v<264?0:528;', 'v=stretch763(v);const edge=v<264?0:SPAN*4;')
unique690('push(local553(0,528));','push(local553(0,SPAN*4));')
unique690("local553(222,398),n:'Coyote Bend'", "local553(222,stretch763(398)),n:'Coyote Bend'")
unique690('Math.hypot(c[0]-b[0],c[1]-b[1])/3.5','Math.hypot(c[0]-b[0],stretch763(c[1])-stretch763(b[1]))/3.5')
unique690('z=-64;z<600;z+=96', 'z=-64;z<SPAN*4+32;z+=96')
# Coast seam, culling, map layers and police search share the new limits.
def all763(old,new):
    hits=sum(s.count(old) for s in src)
    assert hits,old
    for i,row in enumerate(src):
        if old in row:src[i]=row.replace(old,new)
unique690('const WEST553=WORLD_MIN-488,','const south763=SPAN*4+32,WEST553=WORLD_MIN-488,')
for token in ('NORTH553+560','k-NORTH553-560','north?-32:560','north?-32+j*3.7:560','v>560+ez','v>560-ez','ez+v-560','v>560||dist(q,spine553','v>560)return WORLD_MIN','Math.min(v+32,560-v)','Math.min(560,z+96)','v<=560;v+=8','let t=560;t>=-32;t-=2','t<=560;t+=2'):
    all763(token,token.replace('560','south763'))
unique690('north?-42:570','north?-42:south763+10')
unique690('Math.abs(z-COURT553.z)>span*.8+326','Math.abs(z-NORTH553-2*SPAN)>span*.8+SPAN*2+62')
unique690('abs(z-COURT553.z)<h/(2*r)+309','abs(z-NORTH553-2*SPAN)<h/(2*r)+SPAN*2+45')
# Add the distance on the two flanks of Tule Flats. The barn and its drive
# retain local dimensions. Don't run the last ground tile into the hillside.
unique690('const at617=(u,v)=>({x:road(4)+u,', '''const tule763=u=>u+(SPAN-132)*(ease763((u-9)/70)+ease763((u-185)/70));
const at617=(u,v)=>({x:road(4)+tule763(u),''')
unique690('Math.hypot(d[0]-b[0],d[1]-b[1])/3.6', 'Math.hypot(tule763(d[0])-tule763(b[0]),d[1]-b[1])/3.6')
unique690("tr();flat(x+40.5,-.13,z-39.75,81,79.5,'#989758')", "tr();const tile763=Math.min(81,x1-x);flat(x+tile763/2,-.13,z-39.75,tile763,79.5,'#989758')")
unique690('const X=x+r(4,77),Z=z-r(4,76)', 'const X=x+r(4,tile763-4),Z=z-r(4,76)')
unique690('const q=at617(u+x,v);box(q.x,-.07', 'const q=at617(u,v);q.x+=x;box(q.x,-.07')
unique690('for(const d of [...fieldR761,213,221,228,234])', 'for(const d of [...new Set([...fieldR761,213,221,228,234,242,250,258,266,274,282,2*SPAN-30,SPAN-30].sort((a,b)=>a-b))])')
# Extend the walks, lawn slabs, driveway previews and rear lanes to the curb.
for token in ('len<1.4||len>40','a.depth>=1.3&&a.depth<=40','depth<1.3||depth>40','len*a.face<40'):
    unique690(token,token.replace('40','40+(SPAN-132)*.5'))
unique690('ctx.moveTo(x-(v?0:48),z-(v?48:0));ctx.lineTo(x+(v?0:48),z+(v?48:0))', 'ctx.moveTo(x-(v?0:SPAN/2-9),z-(v?SPAN/2-9:0));ctx.lineTo(x+(v?0:SPAN/2-9),z+(v?SPAN/2-9:0))')
# The old import already enumerates world coordinates. Reuse the same field
# list, with a per-import stationing distance rather than a global switch.
unique690('function axis387(t){','function axis387(t,former387=114.7,oldRoad387=i=>424.3+(i-9)*former387){')
unique690('function exterior387(q,oldCurves=true){','function exterior387(q,oldCurves=true,former387=114.7,oldRoad387=i=>424.3+(i-9)*former387){')
unique690('Math.floor((t+608)/former387)', 'Math.floor((t-oldRoad387(0))/former387)')
unique690('const i=Math.floor((x+608)/former387),j=Math.floor((z+608)/former387)', 'const i=Math.floor((x-oldRoad387(0))/former387),j=Math.floor((z-oldRoad387(0))/former387)')
unique690(' const spin=v=>{if(Number.isFinite(q.a))q.a+=v};', ''' if(former387===132){
  const edge=oldRoad387(EDGE),u=x-oldRoad387(4),v=z-oldRoad387(-8);
  if(x<edge-11&&v>=-32&&v<=560){q.x=x+road(EDGE)-edge;q.z=NORTH553+stretch763(v);return}
  if(z<edge-11&&u>=-30&&u<=294){q.x=road(4)+tule763(u);q.z=z+road(EDGE)-edge;return}
 }
 const spin=v=>{if(Number.isFinite(q.a))q.a+=v};''')
unique690('const s=station387(r.s),k=r.base', 'const s=station387(r.s,former387),k=r.base')
unique690('q.x=axis387(x);q.z=axis387(z)', 'q.x=axis387(x,former387);q.z=axis387(z,former387)')
unique690('const move=t=>exterior387(t,!!r.street94);', 'const old763=raw.span387===132?132:former387,move=t=>exterior387(t,!!r.street94,old763);')
unique690('dock[3]=station387(dock[3])','dock[3]=station387(dock[3],old763)')
unique690('for(const n of [2,3,4])f[n]=axis387(f[n])', 'for(const n of [2,3,4])f[n]=axis387(f[n],old763)')
unique690('for(const c of arr(r.cars))position(c);', '''for(const c of arr(r.cars))position(c);
 for(const life of arr(r.lives667))if(life?.data&&typeof life.data==='object'&&life.data.span387!==SPAN){
  const data=life.data;move(data.pin);arr(data.tripBook?.pins354).forEach(move);data.span387=SPAN
 }''')
