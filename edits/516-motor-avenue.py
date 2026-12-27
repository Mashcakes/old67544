# 516 · Motor Ave is not a missing bridge. The channel opens EAST of the
# sidewalk; the old 6.4 m spring cap started 4.43 m from the street centre.
# Translate its start and taper only the first reach. Same seeded mesh
# samples everywhere downstream, same 24 bridges and paths beneath them.
edit(2453,'const head126=road(-8)+10.83;', '''const headRadius516=6.4,head126=road(-8)+18.65,tip516=head126-headRadius516;''')
edit(2453,'((x-head126)/6.4)**2','((x-head126)/headRadius516)**2')
edit(2453,'a.x<head126-6.4','a.x<tip516')
edit(2453,'x>head126&&x<438.23','x>=tip516&&x<438.23')
edit(700,'q.x<head126-6.4','q.x<tip516-7.8')
edit(700,'const distance=abs(q.z-riverZ87(q.x))-width126(q.x);', '''const distance=q.x<tip516?Math.hypot(q.x-tip516,q.z-riverZ87(tip516)):abs(q.z-riverZ87(q.x))-width126(q.x);''')
edit(2453,'else spring126(a);','else spring126(head126);')
edit(2453,'''  for(let x=a;x<b;x+=2.49){
   const v=Math.min(b,x+2.49),mid=.5*(x+v),z=riverZ87(mid),w=riverWidth87(mid);''', '''  const trim516=i===-8?(head126-a)/(b-a):0;
  for(let u=a;u<b;u+=2.49){
   const last=Math.min(b,u+2.49),x=u+(b-u)*trim516,v=last+(b-last)*trim516,mid=.5*(x+v),z=riverZ87(mid),w=riverWidth87(mid);''')
section(2453,'function spring126(x){','function inlet126(){',part('spring516.js'))
edit(2453,'ctx.beginPath();for(let x=road(-8)+8;x<458;x+=3)', "ctx.lineCap='butt';ctx.beginPath();for(let x=tip516;x<458;x+=3)")
