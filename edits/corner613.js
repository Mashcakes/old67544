// 613 · Where the county road turns inland the two ridges simply ended, with
// a wall and open sky between them. They now meet in one hill. Both edges
// follow the neighbouring slopes, so there is no seam and no flat backdrop.
function corner613(){
 const profile=(d,west)=>{
  const k=WORLD_MIN-6;if(d<=99)return rise326(k,Math.max(d,.01),west);
  const x=k+(west?0:581),u=.5+.22*sin(x*.031)+.17*cos(x*.053)+.079*sin(x*.161)+.03*cos(.301*x),h=rise326(k,99,west);
  const at=[99,122,159,211,265],y=[h,h*.82+8+7*sin(x*.022),16+31*u,25+19*cos(x*.021)+34*u,-2];
  let j=0;while(j<3&&d>at[j+1])j++;return mix(y[j],y[j+1],cl((d-at[j])/(at[j+1]-at[j]),0,1))
 };
 const steps=[-9,3,11,22,38,60,88,122,162,210,265],r=rng(613441);
 const high=(u,v)=>{
  const a=Math.max(u,0),b=Math.max(v,0),k=a+b?b/(a+b):.5;
  return mix(profile(a,true),profile(b,false),k)*(1-.12*sin(PI*k))+7*sin(PI*k)*easeBody(portion(Math.min(a,b),6,70))*(1-easeBody(portion(Math.max(a,b),180,262)))-.16
 };
 const V=(u,v)=>pt(WORLD_MIN-u,high(u,v),WORLD_MIN-v);
 tr();
 for(let i=1;i<steps.length;i++)for(let j=1;j<steps.length;j++){
  const u=steps[i-1],U=steps[i],v=steps[j-1],w=steps[j],far=Math.max(U,w);
  const A=V(u,v),B=V(U,v),C=V(U,w),D=V(u,w),col=far<23?'#8a8a59':far<89?'#758550':far<123?'#607c59':far<163?'#637765':far<211?'#6a7b78':'#77798b';
  polygon([A,B,C],col,r(.92,1.034));polygon([A,C,D],col,r(.89,1.03))
 }
 for(let n=0;n<46;n++){
  const u=r(9,118),v=r(9,118),h=r(4.6,12),x=WORLD_MIN-u,z=WORLD_MIN-v,y=high(u,v)-.35;if(Math.min(u,v)<14&&n%3)continue;
  cylinder(x,y-1.4,z,.17,h*.69+1.4,'#65503d',5,.122);
  if(n%4===1){tapered(x,y+h*.56,z,h*.68,h*.376,h*.73,h*.84,h*.84,'#466a4d');tapered(x,y+h*.935,z,h*.84,h*.21,h*.84,h*.379,h*.51,'#708e56')}
  else for(let k=0;k<3;k++)cylinder(x,y+h*(.24+.19*k),z,h*(.24-.043*k),h*.424,['#2c5746','#37654e','#487858'][k],7,.144)
 }
 // The county says goodbye the way it says everything else.
 const q=WORLD_MIN-8.5;tr(q,q,-PI*.25,2.7);
 for(const s of [-1,1])box(s*3.1,-4.2,0,.2,8.4,.2,'#765f4c');
 box(0,1.75,.04,7.3,2.4,.16,'#f3ead6');box(0,1.84,.06,7.1,2.22,.17,'#285e52');
 facadeType(0,3.42,.17,'LEAVING PALMERA COUNTY',6.4,.52,'#fff6df',.3);
 facadeType(0,2.62,.17,'UNPAID TICKETS TRAVEL WITH YOU',6.2,.36,'#ffd58f',.3);
 tr()
}
