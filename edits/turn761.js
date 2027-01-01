const xRow=column761(foot761,true),zRow=column761(foot761,false),r=rng(613441);
 const height=(row,d)=>{
  let i=1;while(i<row.length-1&&row[i][0]<d)i++;
  const [a,y]=row[i-1],[b,h]=row[i];return mix(y,h,cl((d-a)/(b-a),0,1))
 };
 const high=(u,v)=>{
  const k=u+v?v/(u+v):.5;
  return mix(height(xRow,u),height(zRow,v),k)*(1-.12*sin(PI*k))+7*sin(PI*k)*easeBody(portion(Math.min(u,v),6,70))*(1-easeBody(portion(Math.max(u,v),180,262)))
 };
 const V=(u,v)=>pt(foot761-u,high(u,v),foot761-v);
 tr();
 for(let i=1;i<xRow.length;i++)for(let j=1;j<zRow.length;j++){
  const u=xRow[i-1][0],U=xRow[i][0],v=zRow[j-1][0],w=zRow[j][0],far=Math.max(U,w);
  const A=V(u,v),B=V(U,v),C=V(U,w),D=V(u,w),col=far<23?'#8a8a59':far<89?'#758550':far<123?'#607c59':far<163?'#637765':far<211?'#6a7b78':'#77798b';
  polygon([A,B,C],col,r(.92,1.034));polygon([A,C,D],col,r(.89,1.03))
 }
