 // The seat is 47 cm above the floor, independent of character height.
 // Legs stay between this cushion and the back of the preceding seat.
 const h=cl(.96+(height-1)*.5,.894,1.038),eye=base+.47+.733*h;
 const wide=cl(frameWidth(f),.89,1.09),shirt=f.pal.shirt,skin=f.pal.skin,pants=f.pal.pants;
 const close=f===p.f||!!live134()&&Math.hypot(pt.x-CAM.eye[0],pt.z-CAM.eye[2])<4.6;
 const dir=b.a+side,floor=(base-eye)/h,front=driver?-.324:-.413;
 tr(pt.x,pt.z,dir,eye,h);
 tapered(0,-.676,-.016,.392*wide,.447,.278,.456*wide,.26,shirt);
 tapered(0,-.235,-.016,.454*wide,.055,.254,.222,.204,shirt);
 box(0,-.201,0,.134,.139,.135,skin);
 if(driver)box(-.107,-.34,-.158,.078,.047,.014,'#edf5ed');
 for(const sign of [-1,1]){
  const x=.108*sign,elbow=[.215*sign,driver?-.46:-.5,driver?-.176:-.09];
  const grip=driver?[.144*sign,(base+.94-eye)/h,-.428/h]:[x,-.521,-.32];
  const knee=[x,-.64,front],ankle=[x,floor+.134,front-.004];
  link([x,-.65,-.02],knee,.096,pants,.082,5);
  link(knee,ankle,.082,pants,.058,5);
  box(x,floor+.023,ankle[2]-.058,.133,.113,.221,f.pal.shoes||'#262834');
  link([.177*wide*sign,-.264,-.006],elbow,.084,shirt,.058,5);
  link(elbow,grip,.057,shirt,.045,5);
  if(close)oval(...grip,.054,.057,.063,skin,5);else box(grip[0],grip[1]-.04,grip[2]-.021,.088,.084,.087,skin)
 }
 if(!driver)tr(pt.x,pt.z,dir+.122*sin(.71*realTime+z*3),eye,h);
 portrait150(f,skin,close,false);tr()
}