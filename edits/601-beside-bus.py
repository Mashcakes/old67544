def swap601(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==1,(hit,old[:70])
    src[hit[0]]=src[hit[0]].replace(old,new)
# A car changing lanes beside a bus was stopped by the bus's side, and the bus
# by the margin it kept from the car. Each held the other for 40 s or more.
# The driver now runs parallel until the bus is past. The bus keeps its margin
# from everything ahead, but not from a stopped car it is already clear of.
swap601("function hitsCoach136(c,x,z,a){","""function beside601(c,h){
 if(c.turnTo||c.deck88)return h;
 for(const t of near136){
  const dx=t.x-c.x,dz=t.z-c.z;if(abs(dx)>9||abs(dz)>9||cos(t.a-c.a)<.8)continue;
  const side=dx*cos(t.a)+dz*sin(t.a),along=dx*sin(t.a)-dz*cos(t.a);
  if(abs(along)>5.6+CAR[c.type].l*.5||abs(side)<1.4||abs(side)>3.5)continue;
  const s=Math.sign(side),gap=abs(side)-1.294-CAR[c.type].w*.5;
  const most=ad(c.a,t.a)-(gap<.4?s*.05:0);
  if(s*h>s*most)h=most
 }
 return h
}
function hitsCoach136(c,x,z,a){""")
swap601("const q=boundsFor(c);q.w+=.046;q.l+=.21;approach(q,c.s||0,'Traffic',c)","""const q=boundsFor(c),clear601=abs(c.s||0)<.6&&abs(dx*sin(b.a)-dz*cos(b.a))<4.5&&!overlap(q,shell136(b));
  if(clear601){q.w-=.04;q.l-=.04}else{q.w+=.046;q.l+=.21}
  approach(q,c.s||0,'Traffic',c)""")
swap601("heading=ad(c.a,aim);\n  if(abs(heading)>.36)goal=Math.min(goal,5.5);","heading=near136.length?beside601(c,ad(c.a,aim)):ad(c.a,aim);\n  if(abs(heading)>.36)goal=Math.min(goal,5.5);")
