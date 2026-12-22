function crossing388(x,z,i,j,m){
 // The original generated only the east and south arms. Don't draw an
 // extra crosswalk across a diagonal, pedestrian plaza or outside the grid.
 if(circle89(i,j)||meet143.has(i*64+j))return;
 const side=(m-3)*1.96;
 for(let d=0;d<4;d++){
  const [dx,dz]=roadAxes[d];
  if(i+dx<EDGE||j+dz<EDGE||!dx&&malls94.has(i*32+Math.min(j,j+dz)))continue;
  const u=x+9.4*dx+side*dz,w=z+9.4*dz+side*dx;
  flat(u,-.024,w,dx?2.52:1.08,dx?1.08:2.52,'#e5dfcd');
  if(m===0||m===6){
   const sign=m===0?-1:1;
   flat(u+sign*1.98*dz,.014,w+sign*1.98*dx,dx?2.48:.55,dx?.55:2.48,'#d5a153')
  }
 }
}