function paintLot729(s,h,ink,stripe,rib,hit){
 const x=s*15.21,white='#ecead9',warn='#ffca53';
 flat(x,.024,17.72,6.74,10.52,'#465058');
 for(let i=0;i<=3;i++)flat(x,.041,12.5+i*3.48,6.7,.097,white);
 // Park perpendicular to the approach, with a continuous access aisle.
 for(let i=0;i<3;i++){
  const z=14.24+i*3.48;
  box(s*18.26,.029,z,.158,.107,1.64,'#cabfae');
  for(let j=-1;j<2;j+=2)box(s*18.26,.037,z+.59*j,.17,.11,.255,warn);
  for(let k=0;k<=i;k++)flat(x-s*2.99,.043,z+(k-i*.5)*.277,.47,.128,white)
 }
 flat(s*18.64,.042,17.73,.091,10.58,white);
 // Reception footpath, stop line and keep-clear shoulder, not a seventh bay.
 for(let i=0;i<7;i++)flat(s*(2.04+i*1.45),.038,11.19,.78,1.22,white);
 flat(s*8.74,.041,12.24,5.31,.118,warn);
 for(let i=0;i<2;i++)flat(s*(2.02+i*2.01),.042,17.76,.099,10.07,warn);
 for(let j=0;j<8;j++){
  const z=12.86+j*1.23;
  quad(pt(s*2.02,.047,z),pt(s*4.03,.047,z+.93),pt(s*4.03,.047,z+1.066),pt(s*2.02,.047,z+.136),warn)
 }
 const pole=(x,z,col,msg,sub,w)=>{
  for(const side of [-1,1]){
   const px=x+side*w*.346;
   cylinder(px,.018,z,.071,1.81,'#77848a',7);hit(px,z,.15,.15,1.83)
  }
  box(x,1.42,z,w,1.148,.122,col);box(x,1.415,z+.078,w,.085,.038,stripe);
  facadeType(x,2.19,z+.098,msg,w-.34,.381,white,.54);
  facadeType(x,1.756,z+.105,sub,w-.3,.204,'#ffe7b2',.39)
 };
 pole(x,10.87,ink,s<0?'PICKUP A':'PICKUP B','7 DAYS   /   TOW',4.07);
 pole(s*3.04,13.18,'#9d3c36','NO PARKING','TOW AWAY',1.8)
}
function curb741(c){
 if(!c||c.deck88||c.bay710||lightRide(c))return;
 for(const id of shops646){
  const b=L[id]?.bay701;if(!b)continue;
  const x=abs(c.x-b.x),z=(c.z-b.z)*b.face;if(x>18.92||z<9.58||z>26.28)continue;
  if(c.apron729?.id===id&&still729(c))return {};
  if(x<1.94)return {reason:'Reception walkway · keep clear'};
  if(x>=11.86&&z>12.36&&z<23.06)return {reason:'Reserved · workshop pickup only'};
  return {reason:'Tow away · keep shop access clear'}
 }
}
