# Same run, rise and click targets. Assemble the joinery in coordinates of
# the LOWER floor, so even the light fittings match at the origin change.
edit(1411,'function flight527('+part('landing527.js').split('function flight527(',1)[1],part('joinery575.js'))
edit(2493,'box(0,-.097,z-.106,1.467,.139,1.36,oak);', '''box(0,-.17,z-.106,1.46,.158,1.36,tint(oak,.74));
 for(let i=-2;i<=2;i++)box(0,-.021,z-.107+i*.272,1.456,.043,.27,tint(oak,i%2?.97:1.03));
 box(0,-.144,z+.57,1.47,.159,.045,trim);
 box(0,.023,z-.647,1.46,.016,.054,'#cda975');''')
edit(2493,"  tr(0,z-.681,PI);facadeType(0,2.683",'''  for(const i of [-1,1]){
   box(.53*i,.121,.13,.048,2.14,.051,tint(oak,.77));
   box(.258*i,.22,.131,.434,.559,.02,tint(oak,.89))
  }
  if(l.parent67){
   box(0,1.12,.128,.74,.48,.048,trim);facadeType(0,1.358,.163,String(l.level246+1)+'F',.426,.233,l.front185.sash,.25)
  }
  tr(0,z-.681,PI);facadeType(0,2.683''')
# A reverse view can put the entire south wall or the floor slab in the
# sight line. Section only the room behind the flight in that view. The
# original camera still supplies the lens, projection and player zoom.
before(2435,'''function sectional575(){
 if(camMode!==0||!p?.lot||watching)return false;
 const v=p.q[0]?.live;
 return !!v?.manual484&&!v.enter527&&(v.seg!=='in'||v.t>.46)&&CAM.eye[2]<door.z+hall484-.098&&!finder121()&&current()?.id!=='glass207'
}''')
edit(2435,'const wall104=s=>camMode===1||CAM.eye[2]*s<', 'const wall104=s=>camMode===1||!(s===1&&sectional575())&&CAM.eye[2]*s<')
line(2697,'let high=wall104(s);')
edit(2493,"rail='#3a3e48',near=wall104(1);", "rail='#3a3e48',near=wall104(1)||!!p.q[0]?.live?.manual484&&camMode===0&&CAM.eye[2]<z+.43;")
edit(2493,'  box(0,2.404,z-.557,1.66,.619,.16,trim);', '  if(!sectional575())box(0,2.404,z-.557,1.66,.619,.16,trim);')
edit(2493,'  for(const s of [-1,1])box(s*.777,.012,z-.571,', '  if(!sectional575())for(const s of [-1,1])box(s*.777,.012,z-.571,')
edit(2493,'tr(0,z-.681,PI);facadeType(0,2.683','tr(0,z-.681,PI);if(!sectional575())facadeType(0,2.683')
edit(2705,'landing67(L[p.lot]);','if(!sectional575())landing67(L[p.lot]);')
before(2795,'''if(sectional575()){
 if(glReady)CAM.layer575=(stream68?write68:verts.length)/7;
 else for(const f of faces)f[0].depth207=10000+(f[0].depth207??dist({x:CAM.eye[0],z:CAM.eye[2]},{x:f[0][0][0],z:f[0][0][2]}));
 landing67(L[p.lot])
}''')
edit(2357,'  }else gl.drawArrays(gl.TRIANGLES,0,m.count)', '''  }else if(m.buf===dynamicBuffer&&CAM.layer575>0&&CAM.layer575<m.count){
   const split=CAM.layer575;CAM.layer575=0;
   gl.drawArrays(gl.TRIANGLES,0,split);gl.clear(gl.DEPTH_BUFFER_BIT);
   gl.drawArrays(gl.TRIANGLES,split,m.count-split)
  }else gl.drawArrays(gl.TRIANGLES,0,m.count)''')
