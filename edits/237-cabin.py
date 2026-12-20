# A phone in a moving ride is not a free camera. The ordinary finder owns
# the album, controls and clock. Only the eye, seat and available modes vary.
after(941,part('stamp237.js'))
edit(1580,'function lensIssue121(){',part('cabLens237.js')+'\nfunction lensIssue121(){')
edit(1580," if(p.ride||p.ward||G.surrender||inFacility()||G.heat||G.accident||G.rideJob||exchange||p.q.length||inSurf()||surf.rescue||p.armed||scene?.target||jump>.06)return 'Find a quiet spot on foot and finish your current activity first.';", """ if(p.ward||G.surrender||inFacility()||G.heat||G.accident||exchange||p.q.length||inSurf()||surf.rescue||p.armed||scene?.target||jump>.06||live134())return 'Finish your current activity before using Camera.';
 if(p.ride){
  const seat=cabin237();if(!seat)return 'Step out before using the camera here.';
  if(!seat.passenger&&abs(seat.c.s)>.12)return 'Stop the car to use Camera. Driver focus and Auto Drive still need your attention.'
 }else if(G.rideJob)return 'Finish your current activity before using Camera.';""")
edit(1580,'function reset121(o,mode){',"""function reset121(o,mode){
 const seat=cabin237();
 if(seat){
  Object.assign(o,{seat237:seat,mode:mode==='self'?'self':'rear',yaw:0,pitch:.084,pan:0,tilt:0,pose:'Smile',stick:false,zoom:1,exposure:0,other:null,mirror:null,count121:null,clear:true});
  o.aim237=mode==='self'?'self':'road';o.timer??=0;o.ratio??=W/H>1.1?4/3:1;return
 }
 delete o.seat237;delete o.strip237;""")
edit(1580,'function angle121(o){','function angle121(o){\n if(o.seat237)return cabinEye237(o);')
edit(1580,"function portrait121(o){\n if(o.mode==='rear'", "function portrait121(o){\n if(o.seat237||o.mode==='rear'")
edit(1580,"function pan121(o,dx,dy){", "function pan121(o,dx,dy){\n if(o.seat237)return aim237(o,dx,dy);")
edit(1580,"if(o.hint){lensHint121(o.hint);", "if(o.seat237){bindCab237(o,c);return}\n if(o.hint){lensHint121(o.hint);")
edit(1580,'gx.restore();o.ready121=true;', 'gx.restore();o.ready121=true;if(o.seat237)stampCab237(o);')
edit(1580,"function cancel121(o){o.count121=null;", "function cancel121(o){delete o.series237;o.count121=null;")
edit(1580,'function shoot121(o){\n if(finder121()!==o)return;', """function shoot121(o){
 if(finder121()!==o)return;
 if(o.seat237&&(!sameSeat237(o)||lensIssue121()))return leaveCab237(o);""")
edit(1580," o.firing=true;drawWorld();o.firing=false;", """ o.firing=true;drawWorld();o.firing=false;
 if(o.ready121&&o.strip237&&!o.series237&&o.seat237?.passenger){
  const sheet=document.createElement('canvas');sheet.width=636;sheet.height=742;
  o.series237={sheet,n:0};
 }""")
edit(1580," const c=$('finder121'),shot=document.createElement('canvas');let photo='';", """ let c=$('finder121');const shot=document.createElement('canvas'),strip=!!o.series237;let photo='';
 if(strip){c=stripFrame237(o,c);if(!c)return}""")
edit(1580,"const at=outside(),when=''+short227(G.day)+' · '+clock(G.h),place=", "const at=outside(),when=dateLabel237(G.day,u)+' · '+deviceTime237(G.h,u),place=")
edit(1580,"base=place+' · '+when+' · '+modes121[o.mode]", "base=place+' · '+when+' · '+(strip?'Trip strip':o.seat237?viewName237(o):modes121[o.mode])")
edit(1580,"n.album.unshift({photo,caption});useCharge(u,o.pro?.62:o.flash?1.72:1.23)","n.album.unshift({photo,caption,shot237:photoInfo237(o,u,strip,place)});useCharge(u,strip?2.58:o.pro?.62:o.flash?1.72:1.23)")
edit(1580,"caption:text(a.caption,'City photo',90)", "caption:text(a.caption,'City photo',90),shot237:readShot237(a.shot237)")
edit(1580,'<figcaption>${esc(item.caption)}</figcaption>', '<figcaption>${caption237(item)}</figcaption>')
edit(1580," if(lensIssue121()){closeAll();return}\n if(o.other)join121(o,dt);", """ if(o.seat237&&(!sameSeat237(o)||lensIssue121()))return leaveCab237(o);
 if(lensIssue121()){closeAll();return}
 if(o.series237){o.series237.wait-=Math.min(.1,dt);if(o.series237.wait<=0)shoot121(o);return}
 if(o.other)join121(o,dt);""")
edit(1580," if(!o.mode){reset121(o,'rear');walkTarget=null}"," if(!o.mode||!!p.ride!==!!o.seat237||o.seat237&&!sameSeat237(o)){reset121(o,'rear');walkTarget=null}\n delete o.series237;")
edit(1580,"const modes=sideTabs.map(k=>", "const modes=o.seat237?cabModes237(o):sideTabs.map(k=>")
edit(1580,"${self&&a.stick121?button(","${!o.seat237&&self&&a.stick121?button(")
edit(1580," $('panel').className='optic121';", " $('panel').className='optic121'+(o.seat237?' mount237':'')+(u.model.os==='droid'?' droid237':'');")
edit(1580,'</b></header><div class="view121"', '</b></header>${o.seat237?cabBar237(o):\'\'}<div class="view121"')
edit(1580,'<footer>${button(\'Camera kit\'', '<footer>${o.seat237?cabTools237(o,button):button(\'Camera kit\'')
edit(1580,"!!pro)}${o.mode==='rear'?button('Selfie poses'", "!!pro)}${o.seat237?'':o.mode==='rear'?button('Selfie poses'")
edit(1580,"${button('Ask someone'", "${o.seat237?'':button('Ask someone'")
edit(1580,'function request121(a,mode,chat=null){',"function request121(a,mode,chat=null){\n if(p.ride)return toast('Step out first.');")
edit(1454,"if(u.id==='cityCamera'&&u.arg.count121)","if(u.id==='cityCamera'&&(u.arg.count121||u.arg.series237))")
edit(1580,"if(o.count121)return cancel121(o);", "if(o.count121||o.series237)return cancel121(o);")
edit(1580,"if(o.count121)cancel121(o);fn()", "if(o.count121||o.series237)cancel121(o);fn()")
# Keep the regular player's seat empty in the windshield view. A selfie uses
# the same headroom, lap belt, scale and facial rig as a seated passenger.
edit(2773,'camMode===1&&v===c','(camMode===1||lens121?.seat237)&&v===c')
edit(2773,'if(c&&camMode===1&&!watching&&!isOpenRide(c))insideCar62(c);','if(c&&(camMode===1||lens121?.seat237)&&!watching&&!isOpenRide(c))insideCar62(c,lens121?.seat237?lens121:null);')
edit(2617,'function insideCar62(c){','function insideCar62(c,lens=null){')
edit(2617,'if((G.rideJob?1:-1)!==side)chair62', "if(lens?.mode==='self'||(G.rideJob?1:-1)!==side)chair62")
edit(2617,'if(!G.rideJob&&abs(ad(c.a,camYaw))>.55)steering62',"if(lens?.mode==='self')occupant62(c,model121(p,lens),G.rideJob?1:-1,cabZ,true);\n if(!G.rideJob&&(lens||abs(ad(c.a,camYaw))>.55))steering62")
edit(2617,'const turn=driver?cl((c.steer||0)*.66,-.39,.39):sin(realTime*.47)*.135;',"const turn=f.photo121?f.photo121.pose==='Profile'?-.39*s:-.15*s:driver?cl((c.steer||0)*.66,-.39,.39):sin(realTime*.47)*.135;")
edit(2617,'const hand=call?[.193,-.049,-.072]:driver?', 'const hand=f.photo121&&i===-s?[i*.17,-.153,-.556]:call?[.193,-.049,-.072]:driver?')
edit(2105,"${roadFocusLink(c)}${low?'':tile('music'", "${roadFocusLink(c)}${stopped&&cabin237()?tile('camera','Camera','From the driver’s seat',()=>show('cityCamera')):''}${low?'':tile('music'")
edit(2425,'${tripPrompts().map(([k,n,fn])=>btn(n,',"${cabin237()?.passenger?tile('camera','Camera','Photos from the passenger seat',()=>show('cityCamera')):''}${tripPrompts().map(([k,n,fn])=>btn(n,")
edit(2188,'${stageLine}${driver}${ride}${note}',"${stageLine}${driver}${ride}${inCar&&cabin237()?.passenger?`<button class=\"note106\" ${action(()=>show('cityCamera'))}>${ic('camera',17)} Passenger camera ${ic('right',14)}</button>`:''}${note}")
edit(1551,'On foot, open your phone → Camera.', 'Open your phone → Camera. In a car, stop before using it as the driver. The lens closes when you start moving. As a passenger, look out the side window or turn on Trip strip to combine three moments into one picture. The trip continues while the viewfinder is open.')
edit(2423,"+' walk':'Parked',arrival,2850)","+' walk':'Parked',arrival+(g.kind==='gps'&&g.walk>7&&G.pin&&dist(g.goal,G.pin)<.5?' · Follow GPS on foot':''),3350)")
edit(286,'</style>',part('cabLens237.css')+'\n</style>')
