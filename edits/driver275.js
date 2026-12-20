function driver275(c,f,at,eye,cz,scale,phone){
 const floor=.433,down=vehicleDrop(c),glass=glass62(c);
 const pose={cab275:c,bend:1,roll:0,tilt:0,drop:-.39,t:realTime,ease:1,scale,phone,
  floor:1.2+(floor-eye)/scale,depth:cl((cz-.36-hinge71(c,cz,glass.cd).start)/scale,.42,.644),
  room:Math.max(.205,(CAR[c.type].h-.114-eye)/scale),photo:f.photo121};
 humanoid(f,at.x,at.z,c.a,0,0,eye-down-1.2*scale,scale/f.height,'seat',false,pose);
 tr(c.x,c.z,c.a,-down)
}
function pedals275(m,knee,foot,hip){
 knee[1]=Math.max(hip+.143,m.floor+.143);knee[2]=-.58*m.depth;
 foot[1]=m.floor;foot[2]=-.806*m.depth
}
function grip275(m,s,e,h,bob,w){
 const t=(m.cab275.steer||0)*1.87+(s===1?.29:PI-.29),y=1.59+bob;
 e.splice(0,3,s*.27*w,y-.47,-.214);
 if(s===1&&m.photo)h.splice(0,3,.17,y-.156,-.554);
 else if(s===1&&m.phone){h.splice(0,3,.197,y-.063,-.074);box(.196,y-.12,-.048,.029,.161,.083,handUnit().data.shell||'#304760')}
 else h.splice(0,3,.164*cos(t)/m.scale,y+(-.301+.163*sin(t))/m.scale,(-.48-.03*sin(t))/m.scale)
}
function belt275(m,Y,w,x,z,a,y){
 if(beltOn(m.cab275)){
  const clip=[.206*w,Y-.67,-.145],chest=[-.023,Y-.404,-.221];
  link([-.223*w,Y-.19,-.109],chest,.027,'#23232c',.027,5);link(chest,clip,.027,'#23232c',.027,5)
 }
 const turn=m.photo?m.photo.pose==='Profile'?.39:.15:cl((m.cab275.steer||0)*.66,-.39,.39);
 tr(x,z,a+turn,y,m.scale)
}
