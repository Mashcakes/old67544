function coverage285(q,m,a=p){
 if(bath123(q.kind))return m.u>.081&&m.u<.946?2:0;
 if(q.kind==='toilet')return m.u>.038&&m.u<.951?1:0;
 const changed=q.kind==='styleUp'&&q.changing&&(q.changing.copy96??q.changing.look)!==worn96(a);
 return changed&&m.u>.091&&m.u<.902?2:0
}
// Sample the clothing palette, not the framebuffer. The bands follow the
// pose, appear in mirrors and are occluded by doors and shower partitions.
function mosaic285(f,m,hip,should,w){
 const sit=cl(m.bend||0,0,1),top=m.cover285===2?should+.014:hip+.228;
 const bottom=hip-mix(.329,.164,sit),rows=Math.ceil((top-bottom)/.089),steps=22;
 const tonal=[f.pal.pants,f.pal.shirt].map(v=>[.64,.74,.86,.97,1.06,1.14].map(l=>tint(blend(v,'#94a3b1',.44),l)));
 let last;
 for(let j=0;j<=rows;j++){
  const y=mix(bottom,top,j/rows),row=[],h=y-hip,leg=1-easeBody(portion(h,.046,.248));
  const r=w*(.285+leg*.072+.037*easeBody(portion(h,.306,.493)));
  const width=.25+.021*leg+sit*leg*.146,front=-.025-sit*leg*.165;
  for(let i=0;i<=steps;i++){
   const a=i*TAU/steps;
   row.push(pt(r*cos(a),y,front+width*sin(a)));
   if(j&&i){
    const value=mod(i*37+j*31+(j^i)*17+i*j*7,23),color=tonal[Number(h>.131)][Math.floor(value*6/23)];
    quad(last[i-1],last[i],row[i],row[i-1],color,.93)
   }
  }
  last=row
 }
}
