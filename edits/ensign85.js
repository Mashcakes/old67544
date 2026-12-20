// The Federation's nine bands, gold rising sun and two turquoise currents.
// Sample the fabric and its emblem on the same wind field to avoid z-fights.
function countyBreeze(){
 const wind=cl(wind85()/23,.22,1.48);
 for(const f of countyFlags){
  if(!visible(f,11)||dist(p,f)>128)continue;
  const phi=worldTime*(2.25+wind*.18)+f.z*.66;
  const vertex=(u,v)=>[f.x+u*.412,f.h-.18-v*.209-u*(.078-.037*wind)+sin(phi-u*.83)*u*.008,f.z+sin(u*1.05-phi)*.034*u*wind];
  const bands=['#cc493e','#fff3d8','#cc493e','#fff3d8','#cc493e','#fff3d8','#1a9e9e','#ffefce','#148786'];
  for(let j=0;j<9;j++)for(let i=0;i<9;i++)quad(vertex(i,j),vertex(i+1,j),vertex(i+1,j+1),vertex(i,j+1),i<4&&j<5?'#193961':bands[j],.914+.078*cos(i*1.05-phi),.1);
  // Draw both faces of the canton. One large sun rather than a star field.
  for(const side of [-1,1]){
   const mark=(u,v)=>{const q=vertex(u,v);q[2]+=side*.043;return q};
   for(let j=0;j<16;j++){
    const edge=k=>{const t=k*TAU/16,r=k%2?.603:1;return mark(2+cos(t)*r*.897,2.36+sin(t)*r*1.71)};
    polygon([mark(2,2.36),edge(j),edge(j+1)],'#ffce58',1,.56)
   }
   for(let k=0;k<3;k++)quad(mark(k+.5,4),mark(k+1.5,4),mark(k+1.5,4.37),mark(k+.5,4.37),'#82e7cb',1,.3)
  }
 }tr()
}