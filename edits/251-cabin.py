# A single hinged assembly for a closed, partly open or open door. Do not
# exchange an entire side of the car for a completely different door mesh.
before(2105,part('jamb251.js'))
edit(2617,'  if(k!==opened)skin(start,end);','  jamb251(c,k,w,start,end,liner);')
edit(2617,'   if(!c.door||c.doorSide!==i)box(i*w*.424,.739,cz-.351,.054,.097,.69,trim)','   box(i*w*.418,.526,hinge71(c,cz,cd).end+.039,.037,.083,.04,dark)')
edit(2617,'box(0,h-.156,z+.024,.267,.069,.07,dark);box(0,h-.151,z+.063,.241,.051,.008,\'#5f707b\')', '''const m=cz-Math.min(.58,cd*.264);link([0,h-.056,m+.08],[0,h-.154,m],.018,dark,.021,6);
 box(0,h-.189,m,.267,.069,.047,dark);box(0,h-.18,m+.028,.241,.051,.009,'#75859a')''')
edit(2617,'link([x,y,z],[x,y-.118,z-.207],.043,trim,.061,6)', '''if(c.type==null||c.coach175)link([x,y,z],[x,y-.118,z-.207],.043,trim,.061,6);
 else{
  const {cabZ,cd}=glass62(c),back=hinge71(c,cabZ,cd).start+.064,level=cl(CAR[c.type].h-.58,.802,1.009);
  link([x,y,z],[x,level-.139,back],.042,trim,.063,7);
  box(x,level-.191,back+.004,.173,.112,.167,trim)
 }''')
# Keep the sill, rear door and B-pillar trims on the stationary body.
line(2630,"if(!inside145)box(s*w*.47,.42,.04,.055,.064,l*.68,'#282d37');")
line(2631,"if(!simple&&!inside145)mirror71(c,s,w,l,cabZ,cd,color);")
edit(2105,"if(!(c.door>.001&&c.doorSide===side)){box(side*w*.429,.838,cabZ,.046,.048,cd*.94,chrome);", "if(!detailed251(c)){box(side*w*.429,.838,cabZ,.046,.048,cd*.94,chrome);")
edit(2105,'if(!(c.door>.001&&c.doorSide===side)){box(side*w*.498,.489,.05,.047,c.type===41?.22:.043,l*.77,c.type===41?\'#804933\':silver);',"if(!detailed251(c)){box(side*w*.498,.489,.05,.047,c.type===41?.22:.043,l*.77,c.type===41?'#804933':silver);")
edit(2105,'box(side*w*.498,.687,.05,.051,.013,l*.75,silver);','box(side*w*.498,.687,.05,.051,.013,l*.75,silver);}')
edit(2105,'box(side*w*.415,h-.055,z+.042,.047,.055,len*.797,silver);}', 'box(side*w*.407,h-.055,z+.042,.047,.055,len*.754,silver);')
edit(2105,"if(!c.door||c.doorSide!==s)box(s*w*.492,.309,.017,.063,.131,l*.506,dark);", "box(s*w*.492,.254,.017,.063,.088,l*.506,dark);")
edit(2647,"  if(s===openSide71){if(c.type===9)taxiFill71(s*w*.492,cabZ+.21,cd*.42);continue}","  if(inside145){sideTrim251(c,s,w,l,cabZ,cd,low);continue}")
edit(2647,'if(openSide71)panel71(c,w,h,color,openSide71);','if(inside145)for(const s of [-1,1])panel71(c,w,h,color,s);')
edit(2621,'c.showroom||c.id===p.ride||exchange?.c===c||openSide71||dist(c,p)<23','detailed251(c)')
edit(2105,'''const {cabZ,cd}=glass62(c),{start,len}=hinge71(c,cabZ,cd),k=localPoint(c,s*w*.471,-start),mid=len*.5;
 tr(k.x,k.z,c.a-s*cl(c.door,0,1)*1.081,-vehicleDrop(c));''','''const {cabZ,cd}=glass62(c),{start,len}=hinge71(c,cabZ,cd),mid=len*.5;
 swing251(c,s,w,start);''')
edit(2105," if(c.type===9)taxiFill71(s*.044,0,len);", " frontTrim251(c,s,len);")
edit(2105,"if(CAR[c.type].used)box(s*.044,.491,mid,.03,c.type===41?.22:.04,len,c.type===41?'#804933':'#beb7ab');tr()", "tr()")
edit(2105,'const a=[-s*.123,h-.061,len*.201],b=[-s*.119,h-.058,len-.039];', '''const inset=Math.max(.088,w*(sport44(c)?.103:.078));
  const a=[-s*inset,h-.066,len*.228],b=[-s*inset,h-.059,len-.039];''')
# Steering knuckles turn with the actual lock. No change to tyre contact,
# hitboxes, saved vehicles, the elevated-road grade or the dealership scale.
edit(2634,'else{link([s*w*.385,.35,z]', '''else{const swivel=z<0&&abs(c.steer||0)>.001&&!c.showroom;
 if(swivel){const q=localPoint(c,s*w*.467,-z);tr(q.x,q.z,c.a+cl(c.steer,-.51,.51),-vehicleDrop(c));wheel251(c,s,w,tall);tr(c.x,c.z,c.a,-vehicleDrop(c));continue}
 link([s*w*.385,.35,z]''')
# Exterior and cockpit share the moving handles, mirror and hinge.
section(2617,'  box(x,base-.487,z+.223', '  box(side*w*.63,base-.089', '''  const seam=z+.37;
  box(x,base-.548,(seam+rear)*.5,.086,.566,rear-seam,dark);
  box(x*.95,base-.36,(seam+rear)*.5,.071,.208,rear-seam-.062,accent);
  box(x*.95,top-.045,z+.31,.132,.104,2.221,dark);box(x*.965,base,seam,.097,top-base,.119,dark);
  swing251(c,side,d.w,front);
  const width=seam-front-.028;
  box(0,base-.548,width*.5,.079,.566,width,dark);
  box(-side*.049,base-.372,width*.5,.061,.223,width-.047,accent);
  box(-side*.082,base-.287,width*.51,.108,.061,width*.57,edge);
  box(-side*.076,base-.117,width*.41,.046,.041,.183,'#b6bbb9');
  box(-side*.051,base-.042,width*.5,.015,.009,width-.052,light,night*.68);
  box(side*.058,base+.01,.233,.153,.048,.101,dark);
  box(side*.149,base+.036,.231,.228,.133,.087,c.col);box(side*.149,base+.053,.28,.193,.095,.014,'#718299');
  tr(c.x,c.z,c.a,-vehicleDrop(c));
''')
edit(2617,"box(0,top-.207,z-.634,.024,.184,.032,dark);", "link([0,top,z-.689],[0,top-.167,z-.635],.019,dark,.017,6);")
# Drivers transfer directly to their own seat. Only booked passengers use
# the boarding poses below. Keep the door clearance check without the walk.
edit(2842,' c.s=0;sitIn(c)\n}', ''' if(!isOpenRide(c)&&!c.coach175&&!doorSide(c))return toast('Both doors are blocked.');
 c.s=0;runAnim=0;resetKeys();sitIn(c)
}''')
edit(2842,"kind==='board'?1.02:kind==='drop'?.94", "kind==='board'?1.51:kind==='drop'?1.42")
edit(1169,"target,side:1,time:0,duration:.97", "target,side:1,time:0,duration:1.49")
# Keep one portrait from first contact to final seating. Bend the knees
# and reach for the door rather than spawning an already seated duplicate.
edit(2617,'player=board?s===exchange.side&&entered71(exchange):', 'player=board?false:')
edit(1169,'a?.ride===c.id&&(!e||entered71(e))?a.f:null','a?.ride===c.id&&!e?a.f:null')
section(2105,'function rideBody71(', 'function turnLights62(',part('crossSill251.js'))
edit(2745,'if(!freeLook&&exchange&&camMode===0', "if(camMode===1&&exchange&&!exchange.walk&&['board','drop'].includes(exchange.kind))return crossingEye251(exchange);\nif(!freeLook&&exchange&&camMode===0")
edit(2773,'(camMode===1||lens121?.seat237)&&v===c', '(camMode===1&&!exchange||lens121?.seat237)&&v===c')
edit(2773,'if(c&&(camMode===1||lens121?.seat237)', 'if(c&&(camMode===1&&!exchange||lens121?.seat237)')
edit(3017,'let inm1=!!c&&camMode===1&&!isOpenRide(c);','let inm1=!!c&&camMode===1&&!exchange&&!isOpenRide(c);')
edit(2617,'function occupant62(c,f,s,cz,close=false){','function occupant62(c,f,s,cz,close=false,entry=null){')
edit(2617,'const {x,z,scale,eye}=sitting62(c,f,s,cz),at=localPoint(c,x,-z),sn=', 'const {x,z,scale,eye}=entry||sitting62(c,f,s,cz),at=entry||localPoint(c,x,-z),sn=')
edit(2617,'tr(at.x,at.z,c.a,eye-down+bend,scale);\n if(close)trousers145', '''const facing=entry?.yaw??c.a;
 tr(at.x,at.z,facing,eye-down+bend,scale);
 if(entry)stepLegs251(entry,f);else if(close)trousers145''')
edit(2617,'if((beltOn(c)||!driver)&&(!c.door||s!==c.doorSide))link','if((beltOn(c)||!driver)&&(!entry||entry.t>.937)&&(!c.door||s!==c.doorSide))link')
edit(2617,'  link([i*.185*width,-.26,0],elbow', '  if(entry)reach251(entry,i,width,elbow,hand);\n  link([i*.185*width,-.26,0],elbow')
edit(2617,'tr(at.x,at.z,c.a+turn,eye-down+bend,headScale);','tr(at.x,at.z,facing+turn,eye-down+bend,headScale);')
edit(2617,'portrait150(f,sn,close,phone,(d.h-.096-eye-bend)/headScale);','portrait150(f,sn,close,phone,entry&&entry.t<.4?.46:(d.h-.096-eye-bend)/headScale);')
