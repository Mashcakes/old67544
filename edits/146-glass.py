# Preserve every fixture key, footprint and interaction. In particular a
# usable TV isn't necessarily playing a show. Route the starter set and the
# three upgrade models through the same stand, tuner and power checks.
line(2659,"else if(screenKeys82.includes(k)||k==='radio82'||k==='console82')drawSet82(f,w,c);")
section(891," const tube=k==='tube82'", "\n}",part('screen146.js'))
edit(678,'return out?{out,lot:p.lot}:null','return out?{out,lot:p.lot,set:out===\'tv\'?roomFurniture()[ui.findLast(u=>u.id===\'screen82\')?.arg.index]:null}:null')
edit(719,'return {init,volume,play,tick,preview132,',"return {init,volume,play,tick,preview132,tv146:f=>!!station&&dock80?.set===f&&dock80.lot===p.lot&&!music49().paused80,")
# A mirror inset, face frame and reveal with no coplanar edges. Keep the
# surface plane in pane122 aligned with the glass, not the back of the box.
section(2300,'function frame122(', 'function vanityTop122(', '''function frame122(w,z,c){
 const trim=tint(c,.78),high=tint(c,1.22),brass='#c6a16d';
 box(0,.044,0,w-.098,.119,z*.733,trim);
 box(0,.116,-.016,w,1.78,.927,c);
 box(0,1.89,0,w+.027,.065,.984,high);
 box(0,.088,0,w+.008,.056,.972,trim);
 box(0,.149,.462,1.002,1.717,.028,'#586370');
 for(const s of [-1,1]){
  box(s*.54,.145,.474,.066,1.745,.071,trim);
  box(s*.503,.157,.493,.014,1.702,.024,brass);
  box(0,1.005+s*.871,.472,1.013,.033,.062,high);
  box(-.54,.958+s*.147,.535,.023,.025,.065,brass)
 }
 box(-.54,.795,.564,.032,.348,.037,'#efc585');
 for(let i=-2;i<=2;i++)for(const s of [-1,1])box(s*(.5*w+.002),.177,i*.163-.013,.007,1.666,.009,trim)
}''')
edit(2300,'lo:tall?.116:', 'lo:tall?.157:')
# In mirror coordinates, interpolate reciprocal depth across the clipped
# polygon. Mixing world depth here made the reflection break up into
# competing triangles as the camera moved past the glass.
edit(2300,'const t=z/(z+v);poly.push([mix(x,u,t),mix(y,h,t),.043/(1+v)])','const t=z/(z+v);poly.push([mix(x,u,t),mix(y,h,t),t])')
edit(2300,'return poly.map(([u,h,d])=>{const a=mix(u,x,d/z);','''const reach=Math.min(.186,z*.39);
 return poly.map(([u,h,t])=>{const d=reach*t*z/(z+reach*t),a=mix(u,x,d/z);''')
edit(2300,'if(pane.condition<=0||dist(furnPos(pane),p)>4.6)continue;', 'if(pane.condition<=0)continue;')
edit(2300,'if(n.e[2]<.164||n.e[2]>6||v<.094||abs(u)>v+1.53||!visible(n,1.82))continue;', '''if(n.e[2]<.128||!visible(n,2.02))continue;
  n.player=v>.045&&abs(u*n.e[2]+v*n.e[0])<(n.w+.74)*(n.e[2]+v);''')
edit(2300,'w:tall?.489:', 'w:tall?.495:')
edit(2300,'else if(p.q[0]?.station===f&&p.q[0].elapsed)drawStep(p,p.q[0]);\n  else if(!p.q[0]?.elapsed)humanoid', 'else if(m.player&&p.q[0]?.elapsed)drawStep(p,p.q[0]);\n  else if(m.player)humanoid')
edit(2660,"else if(k==='fridge'||k==='mirror'||k==='arcade'){","else if(k==='mirror')frame122(w,z,c);\nelse if(k==='fridge'||k==='arcade'){")
edit(2661,"k==='mirror'?'#829baa':",'')
edit(2661,"else if(k==='mirror'){frame122(w,z,c)}",'')
edit(2356,'farPlane>125&&CAM.len>2?.43:.08', 'CAM.len>2?(farPlane>125?.43:.21):.08')
# Keep the auto-follow and activity shot switches distinct, even in first
# person, when a dashboard would otherwise float in front of a side window.
edit(2423,'const s=playerStop();if(!s||!opt.autocam||camMode!==0', 'const s=playerStop();if(!s||!opt.cuts145||camMode!==0')
