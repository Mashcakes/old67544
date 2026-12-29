def swap604(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
# Two ambulances reached Mercy together. The second drove up behind the first
# while it was reversing into its bay, and neither could move again. One at a
# time uses the apron: the next waits on the road, 76 m of route short of it.
swap604("function rescueTick201(dt,skip){","""const APRON604=76;let bay604=null;
// The nearest arriving van takes the apron and keeps it until it is parked.
// Compare places, not route length: the three bays have different routes.
function apron604(v,g){
 const {q}=v,left=g.length-q.at;if(watching||q.phase!==3||left>190)return 0;
 const runs=[...runs201.values()],here=o=>dist(o.c,L.clinic.entry);
 if(bay604&&(!runs.includes(bay604)||bay604.q.phase!==3))bay604=null;
 // The road bends, so the nearest at first may end up behind. If it is stuck
 // outside, whoever is actually in front goes first.
 if(bay604===v&&left>APRON604-14&&q.speed<.15&&q.at>1){
  const first=runs.filter(o=>o.q.phase===3&&o.trip.length-o.q.at<130).sort((a,b)=>here(a)-here(b))[0];if(first)bay604=first
 }
 if(!bay604&&left<118&&!runs.some(o=>o!==v&&o.q.phase===3&&o.trip.length-o.q.at<150&&here(o)<here(v)))bay604=v;
 if(bay604===v||left<=APRON604-14)return 0;
 const out=runs.some(o=>!o.q.phase&&!(o.q.board557>0)&&o.q.at<46&&dist(o.c,L.clinic)<52);
 return bay604||out?Math.max(.0501,left-APRON604+.05):0
}
function rescueTick201(dt,skip){""")
swap604("if(gear)speed=Math.min(speed,Math.sqrt(5.4*(gear.at-q.at)));\n    if(near||","if(gear)speed=Math.min(speed,Math.sqrt(5.4*(gear.at-q.at)));\n    const hold604=skip?0:apron604(v,g);if(hold604)speed=Math.min(speed,Math.sqrt(5.4*Math.max(0,hold604-.05)));\n    if(near||")
# Two that already touch, one behind the other: the one in front was held by
# the van behind it, and the other way round. Nothing behind can block you.
swap604("if(b!==c&&!b.removed&&abs(c.x-b.x)<view+9&&abs(c.z-b.z)<view+9)others.push(b);","if(b!==c&&!b.removed&&abs(c.x-b.x)<view+9&&abs(c.z-b.z)<view+9&&!(c.ems201&&b.ems201&&(b.x-c.x)*sin(c.a)-(b.z-c.z)*cos(c.a)<.8))others.push(b);")
