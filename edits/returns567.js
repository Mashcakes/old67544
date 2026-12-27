function return415(s,teams,end,carry,level,ux,uz){
 const {play:v,beat:t}=s,id=s.f.id,ice=id==='icePark',d=v.dir,row=teams[1-v.side],g=row.at(-1);
 const dt=s.at-v.result75,span=v.seconds75-v.result75;
 if(id==='court'){
  const a=row[2],contact=v.points?1.155:.828;
  const lift=at=>v.points?level:level+.81*(1-easeBody(portion(at,contact,contact+.61)));
  s.hand567=portion(dt,contact-.12,contact);
  if(dt>=contact)return carry(a,lift(dt),-d);
  // Hit the rim or net, then meet a fixed place and time. A made
  // ball bounces on hardwood once before it can be taken out of bounds.
  const at=.89+.11*contact/span;
  const meet=carry(shape75(s,at,ux,uz)[1-v.side][2],lift(contact),-d);
  if(!v.points)return toss566(end,meet,dt,contact);
  const low={...end,y:.26},fall=.613;
  return dt<fall?toss566(end,low,dt,fall):toss566(low,meet,dt-fall,contact-fall)
 }
 if(ice&&!reset415(id,v)){
  const carom={x:23.73*d,y:level,z:4.62*v.wide};
  return t<.915?pass63(end,carom,portion(t,.89,.915),.012):pass63(carom,carry(row[2],level,-d),easeBody(portion(t,.915,1)),.007)
 }
 const wide=v.text==='Wide of the net',down=easeBody(portion(t,.945,1));
 const hold=ice?{...glove415(v),y:1.08}:carry(g,v.points?1.09:mix(1.12,level,down),-d);
 if(!wide&&!v.points&&!ice){s.returnGrip415=[g,1-down];g.snap368=down*(1-easeBody(portion(t,.986,1)));return hold}
 const dead={x:d*(ice?22.44:18.48),z:v.wide*(wide?4.32:ice?.87:1.77),y:level};
 const iceGlove=ice&&!wide&&!v.points;
 const contact=ice?1.19:1.35;
 if(dt<contact){
  // Low carom off the back / side netting. No vertical hover on the
  // way to a goal kick. A stopped puck stays on the ice until picked up.
  const meet=ice?{...glove415(v),y:level}:{...dead,x:d*18.39};
  if(iceGlove)return pass63(end,meet,easeBody(dt/contact));
  if(dt<.323)return ice?pass63(end,dead,dt/.323,.012):toss566(end,dead,dt,.323);
  return pass63(dead,meet,easeBody(portion(dt,.323,contact)))
 }
 const held=ice?1:v.points?1:1-down,up=easeBody(portion(dt,contact,contact+.411));
 g.snap368=(1-up)*.96;s.returnGrip415=[g,held];
 if(ice)return {...hold,y:mix(level,1.08,up)};
 if(wide){g.snap368=1-up;return carry(g,level,-d)}
 return {...hold,y:mix(level,hold.y,up)}
}
