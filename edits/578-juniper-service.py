# City Hall used a square that stopped at the old county line. Use the
# surveyed west edge for service, submissions and imported ticket locations.
edit(1654,'Math.min(q.x,q.z)>=WORLD_MIN&&Math.max(q.x,q.z)<=sandLine;', 'q.z>=WORLD_MIN&&q.x>=westLimit553(q.z)&&Math.max(q.x,q.z)<=sandLine;')
edit(1654,"if(Math.min(x,z)<WORLD_MIN||Math.max(x,z)>sandLine)return toast('Select a point inside Palmera.');", "if(!pin395({x,z}))return toast('Select a point inside Palmera.');")
edit(1654,'s.cx=cl(drag.cx-dx*m.pt/m.r,WORLD_MIN,sandLine)', 's.cx=cl(drag.cx-dx*m.pt/m.r,WEST553,sandLine)')
edit(1654,'s.cx=s.cz=MAP_CENTER;else if(s.cx==null', 's.cx=MAP_CENTER-232,s.cz=MAP_CENTER;else if(s.cx==null')
edit(1654,'x=s.cx??MAP_CENTER,z=s.cz??MAP_CENTER,r=h/(MAP_SPAN+170)', 'x=s.cx??(zoom===1?MAP_CENTER-232:MAP_CENTER),z=s.cz??MAP_CENTER,r=h/(MAP_SPAN+170)')
edit(1654,'all??=Object.values(L).filter(l=>l.id&&l.n&&!l.parent67&&Number.isFinite(l.x)&&Number.isFinite(l.z)).map(l=>', 'all??=Object.values(L).filter(l=>l.id&&l.n&&!l.parent67&&Number.isFinite(l.x)&&Number.isFinite(l.z)).concat(marks553).map(l=>')
edit(1654,'let lo=WORLD_MIN,hi=sandLine,points=[[lo,lo],[hi,lo],[hi,hi],[lo,hi]];', '''const lo=WORLD_MIN,hi=sandLine;
 let points=[[lo,lo],[hi,lo],[hi,hi],[lo,hi],[lo,NORTH553+560]];
 for(let t=560;t>=-32;t-=2)points.push([westLimit553(NORTH553+t),NORTH553+t]);
 points.push([lo,NORTH553-32]);''')
edit(1654,'ctx.save();mapBelt88(ctx,r,false,x,z,w/r);ctx.restore();', '''ctx.save();mapBelt88(ctx,r,false,x,z,w/r);ctx.restore();
 const west=x-w/(2*r)<road(EDGE)&&abs(z-COURT553.z)<h/(2*r)+309;
 if(west){
  ctx.fillStyle='#d3e3c9';ctx.beginPath();ctx.moveTo(WORLD_MIN,NORTH553-32);
  for(let t=-32;t<=560;t+=2)ctx.lineTo(westLimit553(NORTH553+t),NORTH553+t);
  ctx.lineTo(WORLD_MIN,NORTH553+560);ctx.closePath();ctx.fill();
  ctx.beginPath();for(const p of spine553)ctx.lineTo(p.x,p.z);
  ctx.moveTo(COURT553.x,COURT553.z);ctx.lineTo(COURT553.x+46,COURT553.z);
  ctx.strokeStyle='#fff9de';ctx.lineWidth=Math.max(10,1.64*v);ctx.stroke();
  ctx.fillStyle='#b4c2bc';ctx.fillRect(COURT553.x-34.5,COURT553.z-37.5,69,75)
 }''')
edit(1654,'const used=[];\n for(const [i,j] of [[-6,-7]', '''const used=[];
 if(west)for(const a of marks553){
  const [X,Z]=U(a.x,a.z);
  if(zoom<2.25&&a!==marks553[0]||X<46*pt||X>w-54*pt||Z<h*.05||Z>h-41*pt||X>w-74*pt&&Z<115*pt)continue;
  if(used.some(m=>abs(X-m[0])<78*pt&&abs(Z-m[1])<26*pt))continue;
  const label=a===marks553[0]?'Motor Court':a.n;
  used.push([X,Z]);caption(X,Z+15*pt,label)
 }
 for(const [i,j] of [[-6,-7]''')
edit(1654,'if(zoom>3)for(let j=EDGE;j<=9;j++){const [,Z]=U(x,road(j));', 'if(zoom>3&&x>=WORLD_MIN)for(let j=EDGE;j<=9;j++){const [,Z]=U(x,road(j));')
