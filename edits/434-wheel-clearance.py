# The shell and the wheels share a measured model, including tiny dealer
# cars. Axles do not change just because the camera crosses a detail cutoff.
after(2105,part('axles434.js')+'\n'+part('openings434.js'))
# Remove the two sets of stranded spokes and the limousine's second hubcap.
section(2105,' if(c.showroom||c.id===p.ride||dist(p,c)<13){\n  for(const side of [-1,1])for(const z0 of [-l*.325,l*.328])','\n}\n// The year and trim','')
edit(2105,'  for(const s of [-1,1])for(const q of [-l*.325,l*.328])link([s*w*.543,.35,q],[s*w*.548,.35,q],.143,rail,.143,10)','')
section(2105,'function rim295(c,s,w,tall,z){','function tireLink295(c,station){','')
section(2105,'function wheel251(c,s,w,tall){','// The same model is used for the display','')
setlines(2632,2635,'')
# The emergency bodies have their own wheel spacing, not a second renderer.
section(2617,'  for(const z of [-1.826,1.773]){','  box(.778*s,.669,-2.795', '')
edit(2423,"  for(const z of [-1.63,1.787]){box(.95*s,.079,z,.245,.64,.81,dark);if(!simple)link([1.02*s,.393,z],[1.105*s,.393,z],.218,metal,.218,10)}",'')
edit(2617,'function bodyCar88(c,simple){','''function bodyCar88(c,simple){
 if(isOpenRide(c))return openRide3(c,CAR[c.type],simple);
 const frame=begin434(c,simple),was=shell434;
 try{
  shell434=frame;exterior434(c,simple);
  shell434=null;runningGear434(frame)
 }finally{shell434=was;tr()}
}
function exterior434(c,simple){''')
# A scoped clipping pass only on the rigid body and hinged skins. Chairs,
# people, lettering, glass, exhibits on foot and the rest of town are not wheels.
edit(2299,'{bodyFit48=null;roll=0;', '''{if(shell434){const f=shell434;f.on=x===f.c.x&&z===f.c.z;f.dx=f.dz=0;f.flip=f.on&&cos(a-f.c.a)<0}
 bodyFit48=null;roll=0;''')
after(2308,'if(shell434?.on&&y<shell434.g.top&&cutBox434(shell434,x,y,z,w,h,d,tw,td,c,e,offX,offZ))return;')
edit(2105,'tr(q.x,q.z,c.a-s*sweep*1.081,c.showroom?.12:-vehicleDrop(c),scale)', '''tr(q.x,q.z,c.a-s*sweep*1.081,c.showroom?.12:-vehicleDrop(c),scale);
 if(shell434?.c===c)Object.assign(shell434,{on:true,dx:s*w*.471,dz:start})''')
edit(2617,'tr(pivot.x,pivot.z,c.a-s*opening*1.09,deck);','tr(pivot.x,pivot.z,c.a-s*opening*1.09,deck);if(shell434)Object.assign(shell434,{on:true,dx:.985*s,dz:-1.732});')
edit(2621,' openCabin(c,w,l,h,cd,cabZ,ch,color)',''' const skin=shell434;shell434=null;
 try{openCabin(c,w,l,h,cd,cabZ,ch,color)}finally{shell434=skin;frame434(skin)}''')
# Turn the visual rack with the actual AI turn, including backing out.
edit(2899,'  c.km+=abs(c.s*dt)*.001;', '''  if(!isOpenRide(c))c.steer=mix(c.steer||0,abs(v)>.001?cl(Math.atan(turn*layout434(c).base/v),-.61,.61):0,1-Math.exp(-9*dt));
  c.km+=abs(c.s*dt)*.001;''')
# Opening a door in a scale model must restore its scale for the other side.
edit(3147,'link(back,[0,.849,len-.046],.043,dark,.049,5);\n tr(c.x,c.z,c.a,-vehicleDrop(c))','link(back,[0,.849,len-.046],.043,dark,.049,5);\n if(shell434)frame434(shell434);else tr(c.x,c.z,c.a,-vehicleDrop(c))')