# One strip from the back of the county rail to the skyline. The farm and
# valley occupy holes in that strip, rather than being laid over another map.
before(1475,part('ridges761.js')+'\n'+part('headland761.js'))
region711('// 629 · East and west these hills', 'function build617(){', '')
unique690(' tr();hills617(r);',' tr();hills761();')
unique690('flat(x+40.5,-.13,z-39.75,81.1,79.6,','flat(x+40.5,-.13,z-39.75,81,79.5,')
# Keep city props, orchards and wildlife on the same slope as the mesh.
region711('function rise326(k,d,west){\n if(!west)',' const fields=west?[-8,-5]:[4,6],bank=', 'function ridge617(k,d,west){\n')
region711('// Back slopes meet the last row of the near terrain.', 'let horn326=0;', '')
region711(' // Continuous datum beneath the culvert and across chunk seams, with trees', ' for(let t=7.86;t<u;t+=3.56){',''' const flat617=!west&&(i===4||i===5);
 if(!flat617&&(!west||i< -8||i>=-4))skirt761(i,west,off,dir,u,r,earth,field);
''')
unique690("if(i===9){for(let n=0;n<12;n++)tapered(dir*r(2,13),-.11,-r(2.9,7),r(1.4,3.2),r(.6,1.66),3.12,1.1,1.25,'#867968');return}","if(i===9){pavement761(dir);return}")
unique690("flat(dir*(u+8)/2,-.032,4.61,u-7.94,.13,'#f6ecd7');", "if(i!==9)flat(dir*(u+8)/2,-.032,4.61,u-7.94,.13,'#f6ecd7');")
region711('function corner613(){',' for(let n=0;n<46;n++){\n  const u=r(9,118)', 'function corner613(){\n'+part('turn761.js')+'\n')
unique690('x=WORLD_MIN-u,z=WORLD_MIN-v,y=high(u,v)-.35;', 'x=foot761-u,z=foot761-v,y=high(u,v)-.35;')
# Keep the bluff toes, including the width of end rocks, beyond the fence.
unique690("const center=local553(d+48,z+48);tr();flat(center.x,-.128,center.z,96.1,96.1,'#888d5d');", """const center=local553(d+48,z+48);tr();
  const lo=Math.max(d,12.4),a=Math.max(-32,z),b=Math.min(560,z+96);
  flat(h0-(lo+d+96)/2,-.128,NORTH553+(a+b)/2,d+96-lo,b-a,'#888d5d');""")
unique690('if(v< -35||v>563||dist(q,spine553[closest553(q)])<14', 'if(v< -32||v>560||dist(q,spine553[closest553(q)])<14')
region711('  tr();for(let j=0;j<18;j++){\n   const q=local553(16+i*98', '}rim577(i,north);store(','''  tr();for(let j=0;j<9;j++){
   const d=31+i*92+j*10.1+r(-1.5,1.5),m=north?-1:1,v=(north?-32:560)+m*r(9,15),q=local553(d,v);
   const scale=easeBody((d-34)/275),h=r(1.1,3.7)+scale*r(3,14);
   if(d<270&&j%3===1)continue;
   bluff577(q,7+r(0,2.4)+scale*2,h,7.7+scale*5.1,j%2?'#9d684a':'#855943',true)
  ''')
unique690('[WORLD_MIN-(end-14)*n/80,y,Z+dx]', '[foot761-(end-12.4)*n/80,y,Z+dx]')
unique690(' // Follow the actual western margin in four metre intervals.', ''' if(i===3)box(westLimit553(Z),-.155,Z,.152,1.152,.166,'#725437');
 // Follow the actual western margin in four metre intervals.''')
unique690('quad(a,b,c,d,[\'#8d6850\',\'#c69765\',\'#b27c54\'][k],.94+sin(j*.8)*.064)', '''quad(a,b,c,d,['#8d6850','#c69765','#b27c54'][k],.94+sin(j*.8)*.064);
  if(k===2)quad(d,c,[c[0]-6,-.28,c[2]],[d[0]-6,-.28,d[2]],'#805540');
  if(j===0){quad(a,d,[d[0],-.3,d[2]],[a[0],-.3,a[2]],'#a97754');if(k===2)polygon([d,[d[0],-.3,d[2]],[d[0]-6,-.28,d[2]]],'#835443')}''')
# Keep land and water continuous past both public ends. A hard coast
# shoulder also protects against going around the rail at low tide.
unique690('let start=i===EDGE?WORLD_MIN-28:road(i),end=i===9?', '''if(i===EDGE){shoreMesh(east,foot761-516,foot761);cape761(east);
   chunks.push({...toSea(east,foot761-52,sandLine),m:finishMesh()})}
  let start=i===EDGE?foot761:road(i),end=i===9?''')
unique690('tr();const n=Math.ceil((end-begin)/3.2),stops=', 'tr();const n=Math.ceil((end-begin)/(end<=foot761?9.5:3.2)),stops=')
unique690('function solid(x,z,r=.35,height=0){', 'function solid(x,z,r=.35,height=0,lens761=false){')
unique690('if(x<WORLD_MIN+r&&edge576(x,z,r,r)||', 'if(((x-r<foot761+2.3||z-r<foot761+2.3)&&back761(x,z,r,r)||x<WORLD_MIN+r&&edge576(x,z,r,r)||')
unique690('||x>OUTER_LIMIT-r||z>OUTER_LIMIT-r)return true;', '||x>OUTER_LIMIT-r||z>OUTER_LIMIT-r)&&(!lens761||!overlooks761(x,z,height)))return true;')
unique690('if(solid(x,z,.43,y-.24))return true;', 'if(solid(x,z,.43,y-.24,true))return true;')
unique690('if(solid(x,z,.119,y-.098)||t>.69&&cameraBlock87', 'if(solid(x,z,.119,y-.098,true)||t>.69&&cameraBlock87')
unique690('!indoorBlocked(x,z,.16):!solid(x,z,.14,y);','!indoorBlocked(x,z,.16):!solid(x,z,.14,y,true);')
unique690('if(x-ex<WORLD_MIN){const rim=edge576(x,z,ex,ez,q);', '''if(x-ex<foot761+2.3||z-ez<foot761+2.3){const edge=back761(x,z,ex,ez);if(edge)return edge}
  if(x-ex<WORLD_MIN){const rim=edge576(x,z,ex,ez,q);''')
