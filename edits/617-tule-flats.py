def swap617(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
import re as _re617
after(736,"const NORTH617=WORLD_MIN-318;")
before(1475,part('tule617.js')+'\n'+part('farm618.js'))
# Extent: the outer wall, vehicles, people, saves, pins.
swap617("||z<WORLD_MIN+r||x>OUTER_LIMIT-r","||z<WORLD_MIN+r&&edge617(x,z,r,r)||x>OUTER_LIMIT-r")
swap617("  if(x+ex>OUTER_LIMIT||z-ez<WORLD_MIN||z+ez>OUTER_LIMIT)return","  if(z-ez<WORLD_MIN&&flats617({x,z:Math.min(z,WORLD_MIN-.01)})){const rim=edge617(x,z,ex,ez);if(rim)return rim}else if(x+ex>OUTER_LIMIT||z-ez<WORLD_MIN||z+ez>OUTER_LIMIT)return")
swap617("z=cl(z,WORLD_MIN+4,441);if(!solid(x,z,r))return{x,z};","z=cl(z,open617(x)?NORTH617+4:WORLD_MIN+4,441);if(!solid(x,z,r))return{x,z};")
# Every saved or restored z. West already has its own limit, so any bare pair
# of WORLD_MIN and OUTER_LIMIT that is left belongs to z.
_c=0
for _i,_row in enumerate(src):
    for _m in _re617.finditer(r"([^{}]{0,46}),WORLD_MIN,OUTER_LIMIT\)",_row):assert _re617.search(r"\bz\b",_m[1]),_m[0]
    _c+=_row.count(",WORLD_MIN,OUTER_LIMIT)");src[_i]=_row.replace(",WORLD_MIN,OUTER_LIMIT)",",NORTH617,OUTER_LIMIT)")
assert _c==8,_c
swap617("a.lot?-4.9:WORLD_MIN,a.lot?4.9:OUTER_LIMIT","a.lot?-4.9:NORTH617,a.lot?4.9:OUTER_LIMIT")
swap617("d.z<WORLD_MIN||d.z>OUTER_LIMIT","d.z<NORTH617||d.z>OUTER_LIMIT")
swap617("q.z>=WORLD_MIN&&q.x>=westLimit553(q.z)&&Math.max(q.x,q.z)<=sandLine;","(q.z>=WORLD_MIN||flats617(q))&&q.x>=westLimit553(q.z)&&Math.max(q.x,q.z)<=sandLine;")
swap617("z:cl(q.z,WORLD_MIN+7,OUTER_LIMIT-1),n:'Custom waypoint'","z:cl(q.z,(open617(q.x)?NORTH617:WORLD_MIN)+7,OUTER_LIMIT-1),n:'Custom waypoint'")
# The fence opens at two streets; the ridge behind it makes way.
swap617("const gate553=(i,west)=>west&&(i===-8||i===-4);","const gate553=(i,west)=>west?i===-8||i===-4:i===4||i===6;")
swap617("function rise326(k,d,west){\n","function rise326(k,d,west){\n if(!west){if(open617(k,6))return -.29;const gap=Math.min(abs(k-FLATS617.x0),abs(k-FLATS617.x1))-6;if(gap<95)return mix(-.29,ridge617(k,d,west),easeBody(gap/95))}\n return ridge617(k,d,west)\n}\nfunction ridge617(k,d,west){\n")
swap617("shore*(25+19*cos(x*.021)+34*u),-2][j];","shore*(25+19*cos(x*.021)+34*u),-2][j]*(west?1:easeBody(cl((Math.min(abs(k-FLATS617.x0),abs(k-FLATS617.x1))-6)/95,0,1)));")
swap617("west&&k>NORTH553-38&&k<NORTH553+566?-.28:y","west&&k>NORTH553-38&&k<NORTH553+566||!west&&open617(k,6)?-.28:y")
swap617(" if(!west||i<-8||i>=-4)range326(west,off,dir,a,b,n);"," const flat617=!west&&(i===4||i===5);if(!flat617&&(!west||i<-8||i>=-4))range326(west,off,dir,a,b,n);")
swap617(" if(!west||i<-8||i>=-4)for(let j=0;j<n;j++)"," if(!flat617&&(!west||i<-8||i>=-4))for(let j=0;j<n;j++)")
swap617(" if(west&&i>=-8&&i<-4)return;\n"," if(west&&i>=-8&&i<-4||flat617)return;\n")
swap617("  if(west&&(i===-9&&t>SPAN-37||i===-4&&t<37))continue;","  if(west&&(i===-9&&t>SPAN-37||i===-4&&t<37)||!west&&(i===3&&t>SPAN-39||i===6&&t<39))continue;")
swap617("if(west&&i>=-8&&i<-4||!rail312(i,west)||i>=8||","if(west&&i>=-8&&i<-4||!west&&(i===4||i===5)||!rail312(i,west)||i>=8||")
swap617("parks310();build553();","parks310();build553();build617();")
swap617(" woods326();\n"," woods326();life618();\n")
# Road, speed, signs, parking, navigation.
swap617("if(x<WORLD_MIN&&x>=westLimit553(z))return 'Juniper Valley';","if(x<WORLD_MIN&&x>=westLimit553(z))return 'Juniper Valley';if(z<WORLD_MIN&&flats617({x,z}))return 'Tule Flats';")
swap617(" if(valley553(p))return place576(p);\n if(alongCoast"," if(valley553(p))return place576(p);if(flats617(p))return place617(p);\n if(alongCoast")
swap617(" if(!q)return '';if(valley553(q))return place576(q);"," if(!q)return '';if(valley553(q))return place576(q);if(flats617(q))return place617(q);")
swap617("function roadLabel89(c){\n","function roadLabel89(c){\n if(flats617(c))return place617(c);\n")
swap617("function localLimit(c){if(lessonFor(c))return 24;","function localLimit(c){if(lessonFor(c))return 24;if(flats617(c))return yard617(c)?16:56;")
swap617("function roadFrame(c){\n","function roadFrame(c){\n if(flats617(c))return frame617(c);\n")
swap617("function checkCurb(c){\n","function checkCurb(c){\n if(flats617(c))return curb617(c);\n")
swap617("return route553(a,b)||route127(a,b)","return route617(a,b)||route553(a,b)||route127(a,b)")
swap617("?[b]:route553(a,b)||sidewalkRoute65(a,b);","?[b]:route617(a,b)||route553(a,b)||sidewalkRoute65(a,b);")
swap617("!valley553(c)&&!valley553(g)&&dist(c,g)>12","!valley553(c)&&!valley553(g)&&!flats617(c)&&!flats617(g)&&dist(c,g)>12")
swap617("const paths=marks553.map(","const paths=marks553.concat(marks617).map(")
swap617("pick553(m,q)||pick326(m,q)","pick617(m,q)||pick553(m,q)||pick326(m,q)")
swap617("map553(ctx,s,big,cx,cz,w/s);","map553(ctx,s,big,cx,cz,w/s);map617(ctx,s,big,cx,cz,w/s);")
swap617("map553(b,1,false,c.x,c.z,wide);","map553(b,1,false,c.x,c.z,wide);map617(b,1,false,c.x,c.z,wide);")
# The farm.
swap617("if(!p.lot&&!p.q.length&&!G.heat&&!a.some(v=>v[0]==='e')){const w=zone326(p);","prompts618(a);if(!p.lot&&!p.q.length&&!G.heat&&!a.some(v=>v[0]==='e')){const w=zone326(p);")
swap617("settleDay(old);","settleDay(old);farmDay618(old);")
swap617("g.league=readLeague(g,raw.league);","g.league=readLeague(g,raw.league);if(raw.farm618)g.farm618=readFarm618(raw.farm618);")
# The full map pans and fits north far enough to show the farm.
swap617("cz=edge(mapZoom===1?MAP_CENTER+8:cz);","cz=mapZoom===1?MAP_CENTER-38:Math.min(cl(cz,low-318,high),low>high?(low+high)/2:high);")
swap617("mapOff.z=cl(mapDrag.oz-dy*k,-MAP_SPAN/2,MAP_SPAN/2)","mapOff.z=cl(mapDrag.oz-dy*k,-MAP_SPAN/2-318,MAP_SPAN/2)")
swap617("z:base.z-MAP_CENTER};mapZoom=Math.max(mapZoom,2);","z:base.z-MAP_CENTER};mapZoom=Math.max(mapZoom,flats617(base)?6.4:2);")
