function shoulderCamera48(){
 const indoor=!!p.lot,blend=camMode===3?1:shoulderBlend,near=focusBlend;
 const pitch=mix(Math.max(.05,camPitch),cl(camPitch-.142,-.4,.78),blend);
 let len=mix(indoor?4.5:5.2,3.74-near*.97,blend)*camZoom;
 const shift=blend*Math.min(.73,len*.235,W/H*.87),side={x:p.x+cos(camYaw)*shift,z:p.z+sin(camYaw)*shift};
 // The room renderer removes the near wall. Allow the lens through that
 // cutaway rather than folding the lens into the avatar at the entrance.
 const clear=(x,z,y)=>indoor?abs(x)>=COLS*TILE/2-.17||abs(z)>=ROWS*TILE/2-.17||!indoorBlocked(x,z,.16):!solid(x,z,.14,y);
 const y=mix(1.21,1.46*p.f.height+heelGain(p.f)*.01,blend)+jump;
 const offset=clear(side.x,side.z,y)?shift:0;
 const target={x:p.x+cos(camYaw)*offset,y,z:p.z+sin(camYaw)*offset};
 const yaw=camYaw-Math.atan2(offset,3.82);
 for(let d=.31;d<len;d+=.19){
  const y=target.y+sin(pitch)*d;
  if(y<.26||!clear(target.x-sin(yaw)*d*cos(pitch),target.z+cos(yaw)*d*cos(pitch),y)){
   len=Math.max(.19,d-.2);break
  }
 }
 camera(target,yaw,pitch,len,1.77+.072*blend+.215*near)
}
function reticle48(){
 const dot=$('crosshair'),armed=p.armed&&!exchange&&!G.surrender,look=freeLook&&lookOn();
 dot.style.display=(armed||look)&&!lookBusy()?'block':'none';
 if(dot.style.display==='none')return;
 dot.classList.toggle('look-dot',!armed);
 dot.classList.toggle('focused',!!armed&&!!focusInView(armedWeapon()==='fists'&&!car()?2.4:14,null,true));
 dot.classList.toggle('zoom-look',!!closeLook);
 dot.classList.toggle('recover-look',!!armed&&(worldTime-(p.lastMove??-2)<.62||p.bio.stamina<5))
}
