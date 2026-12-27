# Extend fitted proportions without changing the IDs of the existing shapes,
# old outfits, pose anchors, or the city RNG stream.
edit(816,"'Full','Narrow'];", "'Full','Narrow','Long & lean','Compact','V taper','Soft hourglass','Power build','Straight'];")
edit(816,'[.88,.94,.96]];', '[.88,.94,.96],[.92,.97,.95],[1.035,1,1.09],[1.04,1.24,.87],[1.07,1.02,.9],[1.17,1.1,1.04],[.99,.96,1.08]];')
edit(816,'size:int(f.size,50,15,90)', 'hipSpan:int(f.hipSpan,50,20,80),legRatio:int(f.legRatio,50,20,80),buildDepth:int(f.buildDepth,50,20,80),definition:int(f.definition,50,20,80),carriage:int(f.carriage,50,20,80),size:int(f.size,50,15,90)')
edit(816,'if(r()<.39)f.body=choose([0,1,2,3,4,5,6,7]);', '''if(r()<.39)f.body=choose([0,1,2,3,4,5,6,7,8,9,10,11,12,13]);
 const proportions=rng((f.size*241+f.waist*311+f.shoulders*41+f.lean*79+f.age*207)>>>0);proportions();
 for(const k of ['hipSpan','legRatio','buildDepth','definition','carriage'])f[k]=int(proportions(30,71));''')
edit(1535,"'height','body','size','shoulders','waist'", "'height','body','size','shoulders','waist','hipSpan','legRatio','buildDepth','definition','carriage'")
edit(1535,"html+=choice('Body shape','body',frameNames)", "html+=bodyViews48(f,refresh)+choice('Body shape','body',frameNames)")
edit(1535,"+range('Waist',f.waist,20,80,1,v=>f.waist=v)+colorRows", "+range('Waist',f.waist,20,80,1,v=>f.waist=v)+bodySliders48(f)+colorRows")
edit(1654,'g.body===3||g.lean>60', '[3,10,12].includes(g.body)||g.lean>60')
edit(1654,'build>1.09', 'build*frameCut(g,1)>1.09')
after(816,part('proportions48.js'))
edit(2299,'{roll=0;leanPose=0;', '{bodyFit48=null;roll=0;leanPose=0;')
edit(2300,'function pt(x,y,z){','''function pt(x,y,z){
if(bodyFit48){
 const m=bodyFit48,h=y-m.bob;
 if(h>.1&&h<1.485){
  const hips=Math.max(0,1-abs(h-.79)*2.91),trunk=Math.max(0,1-abs(h-1.13)*2.83);
  x*=1+hips*m.hip;z*=1+hips*m.seat+trunk*m.chest;
  y+=m.length*Math.min((h-.1)*1.39,(1.485-h)*1.52)
 }
}''')
edit(2554,'const hip=.815+bob', '''const form=bodyFit48=bodyForm48(f,bob,!pose&&!swim&&!fallen&&!seated&&!leap);
 if(!pose&&!swim&&!seated&&!fallen&&!leap&&!dance)leanPose+=form.rest*(1-moving*.68);
 const hip=.815+bob''')
edit(2554,'let thick=has(17,18,22,25,43,47,51)?1.12:1;', 'let thick=(has(17,18,22,25,43,47,51)?1.12:1)*form.leg;')
edit(2554,'bare?.072:.097*wide*thick','(bare?.072:.097)*wide*thick')
edit(2554,'(bare?.081:.096*wide)*thick','(bare?.081:.096)*wide*thick')
edit(2554,'bare?.051:.084*wide*thick','(bare?.051:.084)*wide')
edit(2554,'let cuff=light', 'const sleeveWidth=wide*form.arm;let cuff=light')
edit(2554,'(sleeveless?.088:.105)*wide','(sleeveless?.088:.105)*sleeveWidth')
edit(2554,'(light&&!sleeveless?.092:.078)*wide','(light&&!sleeveless?.092:.078)*sleeveWidth')
edit(2554,'link(elbow,cuff,.08*wide,lk===28?accent:skin,.084*wide','link(elbow,cuff,.08*sleeveWidth,lk===28?accent:skin,.084*sleeveWidth')
edit(2554,'link(elbow,hand,.081*wide','link(elbow,hand,.081*sleeveWidth')
edit(2554,'limbHair(f,elbow,hand,side,false,wide,hip)','limbHair(f,elbow,hand,side,false,sleeveWidth,hip)')
edit(2554,'let Y=1.59+bob;', 'bodyFit48=null;let Y=1.59+bob;')
edit(816,'walkProfile(f)[1]*(1+heelGain(f)*.008)', 'walkProfile(f)[1]*(1+heelGain(f)*.008)*(1-legBias48(f)*.74)')
edit(2554,'(.32+.06*sprinting)*gait[2]', '(.32+.06*sprinting)*gait[2]*(1+legBias48(f)*.8)')
# Free look, with and without pointer lock. A holstered mouse click must not
# act on a marker, choose a walk destination or trigger a gesture.
for n in [1492,1497]:before(n,'resetLook();')
edit(1451,'if(playing&&p?.armed)syncLook(true);','if(playing&&(p?.armed||freeLook))syncLook(true);')
after(1442,'if(playing)syncLook(false);')
edit(3151,'syncLook(false);','syncLook(false);followLook(dt);')
edit(3105,'if(p?.armed&&playing&&!ui.length&&e.button===1)', 'if(playing&&!ui.length&&e.button===1)')
after(3105,"$('hud').addEventListener('pointerdown',e=>{if(playing&&!ui.length&&e.pointerType==='mouse'&&!p?.armed&&e.button===1){e.preventDefault();toggleFreeLook()}});")
edit(3107,'Sound.init();if(pointActions(e)', '''Sound.init();
if(e.pointerType==='mouse'){
 if(e.button===1&&!p.armed){e.preventDefault();toggleFreeLook();return}
 if(directMouse(e)&&!p.armed){e.preventDefault();syncLook(true);return}
 if(e.button===2&&p.armed&&!p.ride&&!lookBusy()){e.preventDefault();closeLook=true;drag=null;return}
}
if(pointActions(e)''')
edit(3116,'if(!drag||drag.id!==e.pointerId)return;', 'if(directMouse(e)&&!p.armed){drag=null;return}if(!drag||drag.id!==e.pointerId)return;')
edit(1542,"['Middle click','Gesture in combat mode · on foot or in a car']", "['Middle click','Toggle mouse look when holstered · gesture in combat'],['Hold right mouse','Closer camera in combat mode']")
edit(1542,"['h','Toggle stance']", "['h','Toggle stance'],['@look','Toggle direct mouse look']")
edit(1542,"function mappedShortcut(k){", "function mappedShortcut(k){\n if(k==='@look')return toggleFreeLook();")
edit(3028,'· Drag to look · <kbd>E</kbd> Interact · <kbd>M</kbd> Map', '· Drag or middle click to look · <kbd>E</kbd> Interact')
edit(3031,'if(p.armed&&!G.accident', "if(freeLook&&!p.armed&&lookOn()&&opt.tips&&!G.heat&&!car()&&!p.q.length&&!inSurf()&&!G.accident)help='Mouse look · Middle click to release · <kbd>E</kbd> Interact';\nif(p.armed&&!G.accident")
edit(2413,'if(!car()&&camMode!==2){camPitch=.135;camZoom=1}', 'if(!car()&&camMode!==2&&!freeLook){camPitch=camMode===1?.236:.204;camZoom=1}')
edit(2413,"toast('Holstered.')", "closeLook=false;toast(freeLook?'Holstered · Mouse look stays on':'Holstered.')")
edit(2413,'if(!p?.armed||G.over||G.surrender||G.rideJob||exchange||inFacility()||swimming())return;', 'if(!p?.armed||lookBusy()||G.over||G.surrender||G.rideJob||exchange||inFacility()||swimming())return;')
edit(2413,"return 'Mouse look · <kbd>H</kbd> Holster · <kbd>5</kbd> Kit · Middle click: gesture'", "return '<kbd>H</kbd> Holster · '+(car()?'':'Right hold: focus · ')+'Middle click: gesture'")
edit(2895,'if(camHold<=0&&opt.autocam', 'if(!freeLook&&camHold<=0&&opt.autocam')
edit(2896,'if(camMode===1&&camHold<=0)', 'if(!freeLook&&camMode===1&&camHold<=0)')
edit(2975,'p.a+=ad(p.a,target)*cl(dt*15,0,1);', 'if(!p.armed)p.a+=ad(p.a,freeLook&&!walkTarget&&camMode<2?camYaw:target)*cl(dt*15,0,1);')
# The shoulder camera and reticle both use the renderer's center, including
# in a cutaway room and at portrait aspect ratios. Preserve camera choice.
edit(2746,'if(p.lot)return interiorView();', 'if(!c&&!exchange&&shoulderBlend>0&&camMode!==1&&camMode!==2)return shoulderCamera48();\nif(p.lot)return interiorView();')
section(2756,'if(p.armed&&!c&&!exchange){','for(let d=.6;', '')
edit(2755,'-.5,.7),.035,1.65)', '-.56,.74),.035,1.65+focusBlend*.39)')
edit(2743,'1.5*cl(1/camZoom', '(1.5+focusBlend*.36)*cl(1/camZoom')
edit(2413,"else if(yaw>.36+(driver?.22:0)||camMode!==2&&dx>Math.max(.14*H,scale*(driver?1.1:.51)))return;", "else if(camMode===2?yaw>.36+(driver?.22:0):dx>Math.max(14,scale*(driver?1.1:.44))||dy>Math.max(20,scale*(driver?.91:.82)))return;")
edit(2413,'const score=point?dx+dy*.53+d*.62:yaw*H*.69+(camMode===2?0:Math.max(0,dy-scale*.74)*.63)+d*2.1;', 'const score=point||camMode!==2?Math.hypot(dx,dy*.59)+d*.94:yaw*H*.69+d*2.1;')
edit(2413,'return point&&focusInView(maxD,point,gesture)||focusInView(maxD,null,gesture)','return focusInView(maxD,point,gesture)')
section(3017,"const cursor=$('crosshair');",'let inm1=', 'reticle48();')
after(2743,part('view48.js'))
edit(286,'</style>',part('view48.css')+'\n</style>')
