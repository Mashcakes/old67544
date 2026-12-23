# Keep the rigid contact shell for the broad phase. Partition the visible
# skin locally. Deform attached parts in closed coordinates, before a door
# swings, a car moves up a grade or a dealership display scales it down.
after(2105,part('bend436.js'))
edit(2105,'return {c,g,simple,near,deck,scale,dx:', 'return {c,g,simple,near,deck,scale,strain:field435(c),dx:')
edit(2300,'function pt(x,y,z){','''function pt(x,y,z){
 if(shell434?.strain&&shell434.on&&y>.107&&y<1.226){
  const q=bend436(shell434,x,y,z);if(q){x=q[0];y=q[1];z=q[2]}
 }''')
edit(2308,'shell434?.on&&y<shell434.g.top&&cutBox434', 'shell434?.on&&(shell434.strain?y<1.15:y<shell434.g.top)&&cutBox434')
edit(2105,''' if(abs(X)+Math.max(w,tw)*.5+abs(offX)<g.axles[0].inner)return false;
 if(Math.min(abs(Z-g.front),abs(Z-g.rear))>Math.max(d,td)*.5+abs(offZ)+g.axles[0].R)return false;
 const key=[X,y,Z,w,h,d,tw,td,offX,offZ].join('|');let mesh=g.cache.get(key);''',''' const full=f.strain&&!f.simple&&(w>.32||d>.38||h>.284);
 if(!full){
  if(abs(X)+Math.max(w,tw)*.5+abs(offX)<g.axles[0].inner)return false;
  if(Math.min(abs(Z-g.front),abs(Z-g.rear))>Math.max(d,td)*.5+abs(offZ)+g.axles[0].R)return false
 }
 const cache=full?(g.flex436??=new Map()):g.cache;
 const key=[X,y,Z,w,h,d,tw,td,offX,offZ].join('|');let mesh=cache.get(key);''')
edit(2105,'if(g.cache.size<172)g.cache.set(key,mesh)', '''if(full)mesh=divide436(g,mesh);
  if(cache.size<186)cache.set(key,mesh)''')
edit(2105,'  polygon(world,c,k,e)\n }\n return true\n}\nfunction liner434', '''  polygon(world,c,full?light436(ps,world,k):k,e)
 }
 return true
}
function liner434''')
section(2105," const d=c.panels290,steel='#32313a';",' if(!simple&&d[0]>16&&c.hp<21', ''' const d=c.panels290;
 covers436(c,w,l,simple);''')
# A disabled lamp does not get a second working bulb under its lens.
edit(2105,'if(c.type===39){for(let k=0;k<2;k++)link(', 'if(c.type===39){if(!brokenLight290(c,false,side))for(let k=0;k<2;k++)link(')
edit(2105,'  link([s*w*.334,.769,-l*.482]', '  if(!brokenLight290(c,false,s))link([s*w*.334,.769,-l*.482]')
edit(2105,"box(x*.35,y,z+end*.015,w*.241,h,.028,'#292733');if(!simple)box(x*.31,y+.022,z+end*.035,w*.055,.021,.014,'#997276');continue", '''box(x*.35,y,z+end*.015,w*.241,h,.028,'#252331');if(!simple)lens436(x,y,z,end,w,h);continue''')