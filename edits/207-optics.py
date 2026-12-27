# Plane reflection: the mask is depth-tested against the ordinary view,
# then the same uncut interior is seen through the reflected eye and axes.
# Keep a CPU path for machines without a stencil buffer or WebGL.
edit(2257,'alpha:true,antialias:true,','alpha:true,stencil:true,antialias:true,')
after(2277,'initSilver207(vs,fs,sh);')
edit(2300,"let h=btn(vanity?'Vanity portrait'", "let h=btn('Look in mirror',()=>useGlass122(f,true),'fill',f.condition<=0,'eye')+btn(vanity?'Vanity portrait'")
edit(2300,"for(const u of f.k==='vanity'?[-.65,.65]:[0])", "for(const u of f.prop==='stylist'?[-.6,.6]:f.k==='vanity'?[0,-.51,.51]:[0])")
edit(2300,'function useGlass122(f){\n const issue=lensIssue121();', '''function useGlass122(f,look=false){
 const issue=look?p.q.length||p.ward||p.ride||G.heat?'Finish your current activity first.':'':lensIssue121();''')
edit(2300,"if(!roomFurniture().includes(f)||f.condition<=0||lensIssue121())return;", "if(!roomFurniture().includes(f)||f.condition<=0||!look&&lensIssue121())return;\n  if(look){p.a=f.r*PI/2;return show('glass207',{mirror:f,origin:{x:p.x,z:p.z},mode:f.k==='mirror'?1:0,tilt:0,turn:0,shift:0})}")
edit(2300,"perform('photo','Set up a mirror photo',.018,0,launch,f)","perform('photo',look?'Walk to mirror':'Set up a mirror photo',.018,0,launch,f)")
edit(2300,'function pane122(f,eye){','function pane122(f,eye,side){')
edit(2300,'shift=pair?(u(p.x,p.z)<0?-.6:.6):0;', 'shift=pair?(side??(u(p.x,p.z)<0?-.6:.6)):0;')
edit(2300,'const z=tall?.486:pair?-.151:-.297','const z=tall?.48:pair?-.15:-.297')
edit(2300,"const gain=tall?.98:[.84,1.04,1.18,1][light122(f)===lamps122[0]?0:f.light122??1];", "const gain=tall||pair?.96:[.90,1,1.09,.997][lamps122.indexOf(light122(f))];")
# Use the actual side of the handset, heel height and body turn. Indoor
# photographs shouldn't inherit the grade of a road on the same X/Z.
edit(1580,'const h=p.f.height,lift=heelGain(p.f)*.01+(!p.lot&&onPier(p)?', 'const h=p.f.height,lift=heelGain(p.f)*.01+(p.lot?0:onPier(p)?')
section(2300,'function mirrorAngle122(o,h,lift){','// Intersect each reflected ray',part('framing207.js'))
section(2300,'function roomGlass122(){','function frame122(w,z,c){',part('silver207.js'))
# Sort a software mirror as one layer, with original virtual depths inside
# it. Sorting the squashed geometry by its projected Y tears faces apart.
edit(2300,'return out.map(([u,h,t])=>{const d=reach', '''const image=out.map(([u,h,t])=>{const d=reach''')
edit(2300,'m.z+m.s*q+m.c*d]})','''m.z+m.s*q+m.c*d]});
 if(!glReady){
  const depth=(u,y,v)=>(m.x+m.c*u-m.s*v-CAM.eye[0])*CAM.F[0]+(y-CAM.eye[1])*CAM.F[1]+(m.z+m.s*u+m.c*v-CAM.eye[2])*CAM.F[2];
  const virtual=out.reduce((a,[u,h,t])=>a+depth(u,h,0)/t,0)/out.length;
  image.depth207=depth(0,(m.hi+m.lo)*.5,0)-.056+Math.min(.048,virtual*.002)
 }
 return image''')
edit(2376,'[flatGround?5000-f[0][0][1]*500+z*.004:z*.85+depth*.15,ps,', '[f[0].depth207??(flatGround?5000-f[0][0][1]*500+z*.004:z*.85+depth*.15),ps,')
edit(2706,'if(!plane122)roomGlass122();','if(!plane122&&!silverDraw207)roomGlass122();')
# Mirror photographs, direct inspections and normal first-person view all
# require the complete walls. Do not change the player's camera preference.
edit(2766,'const lens121=finder121();if(watching)',"const lens121=finder121(),check207=current()?.id==='glass207';panes207=null;if(check207)eye207(current().arg);else if(watching)")
edit(2769,'if(lens121){const mode121=camMode;', 'if(lens121||check207){const mode121=camMode;')
edit(2795,'if(lens121)portrait121(lens121);','if(check207)tr();else if(lens121)portrait121(lens121);')
edit(2797,'renderMeshes(meshes);if(glReady', 'renderMeshes(meshes);if(panes207)reflect207(panes207);if(glReady')
edit(2797,'else drawInk(state)', 'else if(check207)ink2.clearRect(0,0,W,H);else drawInk(state)')
edit(1444,"if(u.id==='cityCamera')bindFinder121(u.arg);", "if(u.id==='glass207')bindGlass207(u.arg);if(u.id==='cityCamera')bindFinder121(u.arg);")
edit(3156,'renderDelay=finder121()?.028:',"renderDelay=current()?.id==='glass207'?.025:finder121()?.028:")
edit(1551,'<h2>Camera</h2>', '<h2>Mirrors</h2><p>Choose Look in mirror at a wardrobe or vanity. Drag sideways to shift your stance, up or down to change your gaze, or use the arrow keys. Try Face and Outfit for a closer look. No phone needed. To keep a photo, choose the camera action at the mirror instead.</p><h2>Camera</h2>')
edit(286,'</style>',part('framing207.css')+'\n</style>')
# Let the boom move along a wall rather than collapsing inside the head.
edit(2744,' const n=Math.max(.21,old?Math.min(space,mix(old.n,space,relax)):space);\n boom108={x:p.x,z:p.z,id:p.id,t:realTime,u:0,v:b,n};',part('shoulder207.js'))
