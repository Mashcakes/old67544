# Chart offsets, tidal wet line, diver clearance, swimmers and fish use the
# same two shoreline profiles. No changes to pools, the estuary or addresses.
before(790,part('shelf324.js'))
edit(790,'let d=Math.max(seaDistance(p),river),b=p.bio;', 'let d=Math.max(wet324(p),river),b=p.bio;')
edit(1826,'return Math.max(water126(q),seaDistance(q));','return Math.max(water126(q),wet324(q));')
section(790,' let t=Math.min(444,alongCoast(p));','\n}\nfunction saltStep',' direct324()')
edit(790,'When swimming, Dive for a short breath dive, or descend farther with a tank.', 'Dive inside the buoys. The sand slopes away from shore. Check the bottom depth above the air gauge; a tank lets you go deeper over the reef. In a rip, swim along the beach before turning in. Swim ashore looks for a clear stretch of sand.')
edit(2049,"surf.aim>5?'Rise to 3 m':'Dive to 7 m',()=>{if(surf.air>8)surf.aim=surf.aim>5?3.2:7}","surf.aim>5?'Rise to '+length324(3.2):'Dive to '+length324(7),lower324")
edit(2049,"surf.returning=!surf.returning;walkTarget=null", "surf.returning=!surf.returning;surf.land324=walkTarget=null")
edit(2049,"+(surf.depth||0).toFixed(1)+' m'", "+length324(surf.depth||0)")
edit(2049,"let label=surf.warning?'Beyond buoys · turn back':surf.returning?'Swimming ashore':", "let label=surf.warning?'Beyond buoys · turn back':surf.returning?'Swimming ashore':surf.pull324>.32?'Rip current · swim across':")
edit(2049,'const east=eastSide(p);if(!surf.ride86&&!surf.returning)moveActor(p,(east?0:1)*dt*t.drift,(east?1:0)*dt*t.drift);', 'drift324(dt,t);const east=eastSide(p);d=seaDistance(p);')
edit(2049,'surf.air-dt*(1+Number(!!moving)*.18)', 'surf.air-dt*(1+Number(!!moving)*.18+surf.depth*.031)')
edit(2049,'surf.depth+=cl(surf.aim-surf.depth,-dt*3.31,dt*2.87);', '''const floor=clearance324(),want=Math.min(surf.aim,floor);
  surf.depth=Math.min(floor,surf.depth+cl(want-surf.depth,-dt*3.31,dt*2.87));''')
edit(2049,"+' s':v?'BALANCE'", "+' s   ·   Bottom '+length324(depth324()):v?'BALANCE'")
edit(2049,"return toast('Paddle 11–43 m out.')", "return toast('Paddle '+length324(11)+' – '+length324(43)+' out.')")
edit(2049,'p.a=(e?-PI/2:0)+r.tilt*.79;', 'const slope=current324(p,tide85()).k;p.a=(e?-PI/2:0)+(e?-1:1)*Math.atan(slope)*.69+r.tilt*.79;')
edit(2049,'W<740?H*.281:78','W<740?H*.297:78')
edit(3033,"swimming()?[['e',surf.returning?'Stop':'Shore']", "swimming()&&sub86()?[['r','Up'],['x','Log'],...(surf.kit==='tank'?[['q',surf.aim>5?'Rise':'Dive']]:[['shift','Fast']])]:swimming()?[['e',surf.returning?'Stop':'Shore']")
edit(2435,'const lap=x=>.32-.55*direction+sin(time*1.15+x*.32)*.59+.21*sin(time*1.74-x*.18);','const lap=x=>wash324(x,time,direction);')
edit(2435,'const q=toSea(e,14*i+(j%2)*5.4+cos(a)*3.7,shoreAt(14*i,e)+[10,19,28,38][j]+sin(a)*2.56+2*hash86(i,36));', '''const along=14*i+(j%2)*5.4+cos(a)*3.7;
  if(along>=450||along<WORLD_MIN)continue;
  const q=surfBand(e,along,[10,19,28,38][j]+sin(a)*2.56+2*hash86(i,36));''')
edit(2435,'level=alongCoast(p);','level=station324(p,seaDistance(p));')
edit(2435,'rows.push({...q,x:q.x+sin(yaw)*avoid*1.55,z:q.z-cos(yaw)*avoid*1.55,kind,depth:Math.max(.23,depth+.73*cos(a*2)-rise),a:yaw,r:n})', '''const x=q.x+sin(yaw)*avoid*1.55,z=q.z-cos(yaw)*avoid*1.55,floor=seabed324(x,z,tide85().level)-1.07;
   if(floor>.57&&seaDistance({x,z})>6.9)rows.push({x,z,kind,depth:cl(depth+.73*cos(a*2)-rise,.31,floor),a:yaw,r:n})''')
edit(2435,'camera({x:p.x,y:-d+.02,z:p.z},camYaw,cl(camPitch-.099,-.2,.66),camMode===1?.08:3.42*camZoom,1.59);','camera324(d);')
section(2435,' const centerX=Math.floor(p.x/3.4)',' for(const v of reefActors86())',' bottom324(t,d,tide85().level);')
edit(2435,'if(camMode!==1){\n  humanoid(coastGear87()', 'if(camMode!==1&&CAM.len>1.04){\n  humanoid(coastGear87()')
