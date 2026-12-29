# Units go round a standing bus the way they already go round a stopped car.
# The lane check named the bus but not where it was, so no pass was planned.
def swap643(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
before(2423,"// A bus at its stop, in the shape the passing code expects of a vehicle.\nconst coach643=c=>{const b=near136.filter(b=>b.speed<.12).sort((a,b)=>dist(a,c)-dist(b,c))[0];return b&&dist(b,c)<46?{x:b.x,z:b.z,a:b.a,s:0,type:18,coach175:true,vacant:true}:null};")
swap643(" if(hit){stop=Math.min(stop,hit.gap);if(!g.apron522&&!g.pass162&&hit.what==='Traffic'&&c.s>1.3)"," if(hit?.what==='Bus'&&c.pursuit&&!c.response)hit.other=coach643(c);\n if(hit){stop=Math.min(stop,hit.gap);if(!g.apron522&&!g.pass162&&(hit.what==='Traffic'||hit.what==='Bus'&&hit.other)&&c.s>1.3)")
swap643("&&c.pursuit&&!c.response&&hit?.what==='Traffic'&&round630","&&c.pursuit&&!c.response&&(hit?.what==='Traffic'||hit?.what==='Bus'&&hit.other)&&round630")
# The free search round an obstacle knew only cars, and began after contact.
before(2423,"""const shape643=b=>({x:b.x,z:b.z,a:b.a,s:b.speed||0,type:18,coach175:true,vacant:true});
const buses643=(c,r)=>c.deck88?[]:near136.filter(b=>dist(b,c)<r).map(shape643);
function round643(c,target){
 if(c.deck88||c.back627>worldTime||worldTime<c.round643&&c.round643-worldTime<3)return;
 const w=CAR[c.type].w*.5+1.75;
 for(const b of near136){
  const dx=b.x-c.x,dz=b.z-c.z,on=dx*sin(c.a)-dz*cos(c.a);
  if(b.speed>3||on<4||on>17||abs(dx*cos(c.a)+dz*sin(c.a))>w)continue;
  c.round643=worldTime+1.6;c.nav=detour(c,c.nav?.[0]||target).concat(c.nav?.slice(1)||[]);c.reconsider=worldTime+3.7;return
 }
}""")
swap643("let around=[...G.cars,...police].filter(b=>b!==c&&!b.removed&&dist(c,b)<32);","let around=[...G.cars,...police].filter(b=>b!==c&&!b.removed&&dist(c,b)<32).concat(buses643(c,34));")
swap643(" let next=c.nav[0]||target,turn=ad(c.a,angle(c,next))"," round643(c,target);\n let next=c.nav[0]||target,turn=ad(c.a,angle(c,next))")
