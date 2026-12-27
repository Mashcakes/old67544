# Keep the cut, dye, part and accessories when crossing the sill. Previously
# the cheap seated crown stopped at exactly .170, coplanar with the scalp.
# Only fold the part of a style that reaches the headliner / headrest.
edit(2617,'const height=crop?.073:coil?.125:.103;', 'const height=crop?.099:coil?.125:.111;')
edit(2617,'top=Math.min(.203,h-.034)', 'top=cl(h-.023,.195,.213)')
edit(2617,'tapered(0,.101,-.01,.329,top-.101,.328,.247,.229,c);','tapered(0,.101,-.01,.329,top-.101,.328,.282,.277,c);')
edit(2617,'seatHair145(f,close,space);if(close)roots241(f,0,false,true);', '''const prev=bodyFit48;
 bodyFit48=cap456(0,space);
 if(close){hair3(f,0,0,false);roots241(f,0,false,true);hairFinish(f,0)}
 else seatHair145(f,false,space);''')
edit(2617,'if(close&&[5,7,8].includes(f.jewel))earFit166(f);','if(close&&[5,7,8].includes(f.jewel))earFit166(f);\n bodyFit48=prev;')
edit(2300,'if(rise>m.space275*.65)y=m.crown275+m.space275*(1-.35*Math.exp((.65-rise/m.space275)/.35))','''if(rise>m.space275*.63)y=m.crown275+m.space275*(1-.37*Math.exp((.63-rise/m.space275)/.37));
   if(z>.152&&m.rest456)z-=m.rest456*((z-.152)-.043*(1-Math.exp(-23.26*(z-.152))))''')
after(2105,'''function cap456(y,room){
 // Protect a full layer outside the .180 scalp even in a short coupe.
 return {crown275:y+.184,space275:Math.max(.029,room-.184),rest456:cl((.48-room)*7,0,1)}
}''')
edit(2601,'bodyFit48={crown275:Y+.16,space275:pose.room-.16}', 'bodyFit48=cap456(Y,pose.room)')
# The headband is drawn with the face, before the rest of the hair.
edit(2599,'faceDetails3(f,Y);', '''if(pose?.cab275)bodyFit48=cap456(Y,pose.room);
faceDetails3(f,Y,pose?.cab275?pose.room:undefined);''')
# Breathing in a car must not be a function of the *world coordinates*.
# The old world-space phase could traverse a whole breath in half a second.
edit(2554,'let time=realTime+(x+z)*.23,preview=', 'let time=realTime+(pose?.cab275?pose.cab275.id*.31:(x+z)*.23),preview=')
edit(2554,'breath=sin(time*2.7)*.008','breath=sin(time*2.7)*(pose?.cab275?.0028:.008)')
edit(2617,' const turn=m.sill?-.128*m.sill.fold*m.sill.side:m.photo?', ' const turn=m.photo?')
edit(2617,'tr(x,z,a+turn,y,m.scale)', '''const look=m.sill?mix(-.128*m.sill.fold*m.sill.side,turn,easeBody(portion(m.sill.progress??m.sill.t,.765,1))):turn;
 tr(x,z,a+look,y,m.scale)''')
edit(2617,'const front=z-1.138,top=y+.362,base=y-.365,', 'const front=z-1.138,top=d.h-.061,base=y-.365,')
# The seat remains on the vehicle's plane during both halves of a handoff.
edit(2105,'const v=sill251(f,e);\n if(e===exchange)cab284(e.c,f,v,v.eye,v.cz,v.scale,false,v.seat,v);\n else occupant62(e.c,f,v.seat,v.cz,true,v);\n tr()', '''const v=sill251(f,e),prev=grade88;
 if(e.c.deck88){const r=slope88(e.c);grade88={...r,dx:r.dx*v.travel,dz:r.dz*v.travel}}
 try{
  if(e===exchange)cab284(e.c,f,v,v.eye,v.cz,v.scale,false,v.seat,v);
  else occupant62(e.c,f,v.seat,v.cz,true,v)
 }finally{tr();grade88=prev}''')
edit(2617,'const bend=sin(realTime*2.31+c.id)*.003,down=vehicleDrop(c);', '''const bend=sin(realTime*2.31+c.id)*.003,down=entry?vehicleDrop(c)*entry.travel-walkHeight126(at.x,at.z)*(1-entry.travel):vehicleDrop(c);''')
# Use the rear footwell once both feet have cleared the sill.
edit(2617,'const depth=Math.min(.634,(cz-.32-hinge71(c,cz,glass62(c).cd).start)/scale);','const depth=s>0&&rear454(c)?cl((rearZ454(glass62(c).cd)-.512)/scale,.404,.618):Math.min(.634,(cz-.32-hinge71(c,cz,glass62(c).cd).start)/scale);')
edit(2617,'if(entry)stepLegs251(entry,f);else if(close)trousers145(c,f,s,cz,eye,scale);','if(entry&&entry.t<.88)stepLegs251(entry,f);else if(close)trousers145(c,f,s,cz,eye,scale);')
