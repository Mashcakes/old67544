# Street survey after the collectors. Keep the same addresses and road graph
# API for walkers, rides, traffic, maps and the pre-94 save upgrader.
edit(2453,'const q={x:hx+7.95+shift94(run94(i,j,true),SPAN/2+38),z:z+(pikes143.get(i*32+j)?.s===-1?24:38)};', '''const signZ=pikes143.get(i*32+j)?.s===-1?24:38;
  const q={x:hx+7.96+shift94(run94(i,j,true),SPAN/2+signZ),z:z+signZ};''')
edit(2453,'tr(seatX,z+43);planted', '''const bend=run94(i,j+1,false),station=seatX-hx,bank=shift94(bend,station);
   tr(seatX,z+43+bank,Math.atan(shift94(bend,station+.5)-shift94(bend,station-.5)));planted''')
edit(2453,'palm3(seatX+4.3*s,z+42.91,','palm3(seatX+4.3*s,z+42.91+shift94(bend,station+4.3*s),')
# Face the curb parallel to the sidewalk. The end bollards on plazas
# should be behind the diagonal crosswalk and not in either walking line.
edit(2453,'tr(x,z+side*43,side===1?0:PI);', '''const mouth=meet143.has(i*64+j+Number(side>0));
   tr(x,z+side*(mouth?40.2:43),side===1?0:PI);''')
edit(2423,'const z=r.z+face*(outer?', '''if(l.id==='addr621')d-=2.24;
 const z=r.z+face*(outer?''')
# Filter a few local streets at the residential greens. Only non-transit
# blocks without an entrance, ramp or parking approach on the affected side.
edit(2423,"[5,3,'Exchange Plaza']", "[5,3,'Exchange Plaza'],[4,1,'Cedar Mews'],[-1,-3,'Cypress Gardens'],[-4,2,'Creek Walk'],[-4,-7,'Quay Steps']")
edit(2423," ['Mariposa Drive',", """ ['Vista Bend',1,-2,false,[[-4,4.32,.53],[-1,-4.86,.45],[1,3.79,.5]]],
 ['Meridian Lane',1,7,false,[[-8,-5.71,.49],[-7,4.87,.55],[-6,-4.61,.47]]],
 ['Northgate Place',1,3,false,[[-2,-4.61,.56]]],
 ['Mariposa Drive',""")
edit(2423,'const edge=h?horizontal():vertical()||horizontal();','const edge=h?horizontal()||vertical():vertical()||horizontal();if(!edge)return null;')
edit(2423,'const l=snap143(a),r=snap143(b),path=[];', 'const l=snap143(a),r=snap143(b),path=[];if(!l||!r)return null;')
# A car coming off a diagonal is not on a grid light phase. The painted
# yield triangles apply to cross traffic and pedestrians for both AIs.
after(2423,'''function yield144(c,i,j){
 const x=road(i),z=road(j),fleet=indexed139?cars139.around(x,z,36):G.cars;
 for(const b of fleet){
  if(b===c||b.removed||b.deck88||abs(b.x-x)>36||abs(b.z-z)>36)continue;
  const dx=x-b.x,dz=z-b.z,d=dx*dx+dz*dz;
  if(d<113)return true;
  if(b.s<1.25||d>(9+b.s*1.83)**2||dx*sin(b.a)-dz*cos(b.a)<8)continue;
  if(abs(dx*cos(b.a)+dz*sin(b.a))<7.3&&(!carCuts143.has(b)||b.id<c.id))return true
 }
 return crossingGap(c)<23
}''')
edit(2899,'  const link=carCuts143.get(c);','')
edit(2899,'  let d=c.d,a=d*PI/2,right=c.taking88?2.34:arrivalLane88(c),', '''  const link=carCuts143.get(c);
  let d=c.d,a=link?link.a:d*PI/2,right=link?1.81:c.taking88?2.34:arrivalLane88(c),''')
edit(2899,'signalColor(c.ix,c.iz,d%2)===0||mustYield(c,dt,D)||circle89(c.ix,c.iz)&&circleYield89(c,c.ix,c.iz)||junctionBusy(c)', '''(link?yield144(c,c.ix,c.iz):signalColor(c.ix,c.iz,d%2)===0||mustYield(c,dt,D)||circle89(c.ix,c.iz)&&circleYield89(c,c.ix,c.iz))||junctionBusy(c)''')
edit(2899,'(D-11.8-CAR[c.type].l/2)', '(D-(link?15.43:11.8)-CAR[c.type].l/2)')
edit(2423,'stop=e.axis===2||stopAt(e.i,e.j);', "stop=e.axis!==2&&stopAt(e.i,e.j);\n if(e.axis===2&&left<17&&yield144(c,e.i,e.j))return 'Yield';")
edit(2423,"Math.min(diag.t,span143-diag.t)<29?'Yield ahead'", "(cos(c.a-diag.v.a)>0?span143-diag.t:diag.t)<34?'Yield ahead'")
