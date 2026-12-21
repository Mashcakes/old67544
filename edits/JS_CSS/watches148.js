function wristMesh(f,e,h,wide){
 const t=u=>h.map((v,i)=>mix(v,e[i],u)),kind=f.wrist,band=['','#674532','#202837','#efbd65',f.pal.accent,'#b8c6d9','#a9afb6'][kind];
 const r=.07*wide;
 if(kind===5||kind===3){
  for(let i=0;i<3;i++)link(t(.11+i*.071),t(.157+i*.071),r+.002*i,kind===5&&i===1?'#80c3bd':band,r+.002*i,8);return
 }
 link(t(.103),t(.235),r,band,r+.004,8);
 if(kind===4)return;
 const [x,y,z]=t(.169),dx=e[0]-h[0],dy=e[1]-h[1],dz=e[2]-h[2],k=Math.max(.0001,Math.sqrt(dy*dy+dz*dz));
 const norm=Math.sqrt(k*k+dx*dx),n=[-k/norm,dx*dy/(norm*k),dx*dz/(norm*k)];
 const on=d=>[x+d*n[0],y+d*n[1],z+d*n[2]];
 link(on(r-.013),on(r+.013),.041,kind===1?'#efcf95':'#b1c4cb',.039,kind===2?4:9);
 link(on(r+.012),on(r+.017),.032,kind===6?'#d1d4ce':'#283042',.032,kind===2?4:9);
 if(kind===2)oval(...on(r+.019),.005,.015,.007,'#69dfd7',5)
}