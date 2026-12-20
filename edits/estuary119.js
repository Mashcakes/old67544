function inlet119(){
 const x=road(9),z=riverZ87(x),half=14.31,paint='#efeadb',teal='#31545a';tr();
 // Level approaches exactly match the north and south street. The old bay
 // shoulder becomes a striped buffer and two accessible promenade spans.
 flat(x+1.49,-.019,z,17.99,half*2,'#4e5260');
 for(const side of [-1,1]){
  flat(x+.18*side,-.006,z,.105,half*2,'#edba65');flat(x+side*6.65,-.007,z,.126,half*2,paint);
  const a=side<0?x-10.72:x+13.902,walk=side<0?3.29:3.58,mid=side<0?x-9.145:x+12.28;
  flat(mid,.024,z,walk,half*2,'#c6b6a5');
  for(let i=0;i<=9;i++)flat(mid,.029,z-half+i*half*2/9,walk,.04,'#877f79');
  box(a,.012,z,.29,.39,half*2,'#a09888');
  for(const y of [.5,1.13])box(a,y,z,.123,.098,half*2,teal);
  for(let i=-20;i<=20;i++){
   const t=z+half*i/20;box(a,.36,t,.078,.8,.087,teal);
   if(i%10===0){box(a,.039,t,.394,1.26,.48,'#d4bf9d');box(a,1.289,t,.44,.09,.55,'#736252');box(a,1.39,t,.24,.207,.29,'#ffe4a9',.86)}
  }
  propBounds(a,z,.306,half*2,1.34);
  for(const k of [-1,1]){
   const t=z+k*half;flat(x,-.004,t,14.87,.14,'#333b47');
   if(k===side){
    tr(a,t-k*1.69,k===1?0:PI);box(0,.21,0,.114,2.842,.114,teal);box(0,2.46,.034,2.215,.649,.13,teal);
    facadeType(0,2.947,.109,'RIO PALMA',1.965,.314,'#fffced',.34);tr()
   }
  }
 }
 flat(x+9,-.009,z,2.87,half*2,'#424855');
 for(let k=-6;k<=6;k++){
  const a=z+k*2.04;quad(pt(x+7.865,-.001,a-.56),pt(x+10.165,-.001,a+.53),pt(x+10.165,-.001,a+.78),pt(x+7.865,-.001,a-.31),paint)
 }
 // Let the shared sandy contour and the channel meet along the same curve.
 // The banks die away BEFORE the waterline, rather than extending into the bay.
 const bank=x+13.997;
 for(const s of [-1,1]){
  const edge=(t,k,y)=>{const X=bank+t*14.19,Z=riverZ87(X)+s*(riverWidth87(X)+2.6*t*t)*k;
   return [mix(bank,shoreAt(Z)+.49,t),y,Z]};
  for(let i=0;i<12;i++){
   const u=i/12,v=(i+1)/12,band=(a,b,col,y)=>quad(edge(u,a,y),edge(u,b,y),edge(v,b,y),edge(v,a,y),col,1,.21);
   band(0,.65,blend('#267783','#95dbc4',v),.039);band(.65,.91,blend('#388f91','#96dcca',v),.038);
   band(.91,1,blend('#84afa1','#a4dabb',v),.038);if(i<9)band(1,1.043,blend('#b3a068','#d59d74',v),.029);
   if(s<0&&i<11){const a=edge(u,0,0),b=edge(v,0,0);propBounds((a[0]+b[0])/2,(a[2]+b[2])/2,b[0]-a[0]+.055,2*(riverWidth87(a[0])+2.6*u*u),.68)}
   if(i<8){const [X,,Z]=edge(u+.054,1.04+.057*sin(i),0);oval(X,.059,Z,.67-i*.049,.23+.135*cos(i),.51,'#8b8171',6);
    if(i%3===1)for(let j=0;j<5;j++)tapered(X+.15*cos(j),.081,Z+s*(.42+.13*sin(j)),.087,.45+.141*sin(12*j),.094,.012,.012,j%2?'#9eae66':'#677952')}
  }
 }
 tr()
}
function inletFlow119(time,tide){
 const x=road(9)+14.27,z=riverZ87(x);if(abs(p.x-x)>105||abs(p.z-z)>113)return;
 tr();const speed=1.02-.43*tide.level;
 for(let i=0;i<36;i++){
  const t=mod(time*speed+hash86(i,213)*13.34,13.34),X=x+t,Z=riverZ87(X)+(.5-hash86(i,214))*riverWidth87(X)*1.87;
  const len=(.38+.211*sin(time*1.72+i))*Math.min(1,t,13.34-t);
  flat(X,.066,Z,len,.039,i%3?'#8bcebf':'#def3dd',.23)
 }
}
function mapInlet119(g,s){
 const x=road(9),z=riverZ87(x);
 g.fillStyle='#bdb5ab';g.fillRect(x-10.9,z-14.8,24.99,29.6);g.fillStyle='#626172';g.fillRect(x-7.5,z-14.8,18.05,29.6);
 if(s>1.04){g.fillStyle='#f1c57f';g.fillRect(x-.17,z-14.7,.34,29.4);g.fillStyle='#f7eee0';for(const l of [-1,1])g.fillRect(x+l*6.67,z-14.7,.17,29.4)}
}