def swap632(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
before(2423,part('lean632.js'))
# Motorcycles go down too. They are heavier, so it takes a harder knock.
swap632(" if(b&&lightRide(c)!==lightRide(b)&&spill512(c,b,hit,speed,liable219))return;"," if(b?isOpenRide(c)!==isOpenRide(b)&&spill512(c,b,hit,speed,liable219):hit.environment&&solo632(c,hit,speed))return;")
swap632(" const first=lightRide(c),cycle=first?c:b,h=first?b:c;"," const first=isOpenRide(c),cycle=first?c:b,h=first?b:c;")
swap632(" if(relative<(occupied?2.7:1.1))return false;\n const mass=[14,17,4,19,25][cycle.type-22]+(occupied?77:0)"," const heavy632=motorCycle(cycle);if(relative<(heavy632?occupied?4.2:2.6:occupied?2.7:1.1))return false;\n const mass=(heavy632?cycle.type===20?195:285:[14,17,4,19,25][cycle.type-22])+(occupied?77:0)")
swap632("cl(125-7.8*strike,0,100)","cl(125-(heavy632?5.2:7.8)*strike,0,100)")
swap632("if(lightRide(c)&&!c.ai&&!c.stand&&c.vacant&&abs(v.laid512)===1)","if(isOpenRide(c)&&!c.ai&&!c.stand&&c.vacant&&abs(v.laid512)===1)")
swap632(" if(c.laid512&&lightRide(c))v.laid512=c.laid512;"," if(c.laid512&&isOpenRide(c))v.laid512=c.laid512;")
swap632("(lightRide(c)&&beltOn(c)?.81:1)","(beltOn(c)?.81:1)")
# Drawing
swap632("  const t=cl((worldTime-(c.tip512??-1))/.31,0,1);roll=c.laid512*1.47*t*(2-t)\n }","  const t=cl((worldTime-(c.tip512??-1))/.31,0,1);roll=c.laid512*1.47*t*(2-t)\n }\n const bank632=lean632(c);if(!c.laid512&&!c.showroom)roll=bank632;")
swap632("roll:-cl((c.steer||0)*.29,-.14,.14),drop,","roll:bank632*(motor?1.08:1),drop,")
