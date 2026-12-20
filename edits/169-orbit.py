# The direct-look mouse is an orbit control, not a body-facing or strafing
# command. Holding a movement chord preserves the current world bearing until
# it is released or changed. A new chord uses the view the player chose.
before(3105,'''let orbit169=null;
function heading169(x,z){
 const relative=Math.atan2(x,z);
 if(!freeLook||walkTarget||camMode!==0||inSurf()||p.armed){orbit169=null;return camYaw+relative}
 if(!orbit169||orbit169.who!==p||orbit169.room!==p.lot||abs(ad(orbit169.relative,relative))>.08)
  orbit169={who:p,room:p.lot,relative,yaw:camYaw+relative};
 return orbit169.yaw
}''')
edit(2975,'let target=camYaw+Math.atan2(ax,az);if(!p.armed)p.a+=ad(p.a,freeLook&&!walkTarget&&camMode<2?camYaw:target)', 'let target=heading169(ax,az);if(!p.armed)p.a+=ad(p.a,target)')
edit(2981,'}else{pace113(0,0,dt,false);','}else{orbit169=null;pace113(0,0,dt,false);')
edit(1432,'function resetKeys(){key=', 'function resetKeys(){orbit169=null;key=')
edit(3105,' freeLook=!freeLook;drag=walkTarget=null;', ' orbit169=null;freeLook=!freeLook;drag=walkTarget=null;')
edit(3105,' freeLook=closeLook=false;', ' orbit169=null;freeLook=closeLook=false;')
edit(2743,'function changePerspective(){','function changePerspective(){\n orbit169=null;')
edit(3031,'Mouse look · Middle click to release', 'Free orbit · Middle click to release')
edit(3105,"toast(freeLook?'Mouse look · Middle click to release'", "toast(freeLook?'Free orbit · Middle click to release'")
edit(2743,',look=freeLook&&lookOn();', ';')
edit(2743,'dot.style.display=(armed||look)&&!lookBusy()', 'dot.style.display=armed&&!lookBusy()')
edit(2743,"dot.classList.toggle('look-dot',!armed);",'')
edit(286,'#crosshair.look-dot{opacity:.79}','')
edit(286,'#crosshair:not(.look-dot)::after','#crosshair::after')
edit(1547,'With direct mouse look, move the mouse without holding a button.', 'Move the mouse to orbit without turning your character. In third person hold a movement key to keep your heading while looking around. Release and press again to walk relative to the new view.')
edit(2419,'if(opt.autocam&&camMode!==2&&abs(c.s)>.45&&camHold<=0)', 'if(!freeLook&&opt.autocam&&camMode!==2&&abs(c.s)>.45&&camHold<=0)')
edit(2423,'if(camHold<=0&&opt.autocam', 'if(!freeLook&&camHold<=0&&opt.autocam')
edit(2744,'opt.cuts145&&bayCamera()', '!freeLook&&opt.cuts145&&bayCamera()')
edit(2744,'opt.cuts145&&roadCamera()', '!freeLook&&opt.cuts145&&roadCamera()')
edit(2745,'if(exchange&&camMode===0&&opt.cuts145', 'if(!freeLook&&exchange&&camMode===0&&opt.cuts145')