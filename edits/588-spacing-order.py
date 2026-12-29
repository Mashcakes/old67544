# Each pair used to push from wherever the pairs before it had just left the
# runners. Three converging players compounded that in a fixed order, and a
# re-called court play threw one of them at 14 m/s. Measure every pair from
# the same assignment, add the pushes, then round off only the longest ones.
edit(2179,''' for(let i=0;i<list.length;i++)for(let j=0;j<i;j++){
  const a=list[i],b=list[j],x=a.fx-b.fx,z=a.fz-b.fz,r=x*x+z*z;
  if(r>=4)continue;''',''' const push=list.map(()=>[0,0]);
 for(let i=0;i<list.length;i++)for(let j=0;j<i;j++){
  const a=list[i],b=list[j],x=a.fx-b.fx,z=a.fz-b.fz,r=x*x+z*z;
  if(r>=4)continue;''')
edit(2179,'''  a.fx+=dx;b.fx-=dx;a.fz+=dz;b.fz-=dz
 }
''','''  push[i][0]+=dx;push[j][0]-=dx;push[i][1]+=dz;push[j][1]-=dz
 }
 for(let i=0;i<list.length;i++){
  const [x,z]=push[i],k=1/Math.sqrt(1+(x*x+z*z)/.36);
  list[i].fx+=x*k;list[i].fz+=z*k
 }
''')
