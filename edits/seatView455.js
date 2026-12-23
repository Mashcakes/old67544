function rise455(c,q){
 if(!c.deck88)return 0;
 const v=slope88(c);return (q.x-v.x)*v.dx+(q.z-v.z)*v.dz
}
function look455(c,yaw,v){
 const side=rear454(c),{cabZ}=glass62(c),s=anchor454(c,p.f,1,cabZ),at=localPoint(c,s.x,-s.z);
 const k=v?easeBody(portion(v.progress,.807,1)):1;
 const gap=abs(ad(c.a,yaw)),straight=1-easeBody(portion(gap,.26,1.39));
 const lean=side*(.024+.239*straight+easeBody(portion(gap,1.94,2.86))*.338);
 const head=localPoint(c,s.x-lean,.105-s.z);
 const travel=v?.travel??1,ground=(1-travel)*(v?walkHeight126(v.x,v.z):0);
 const base=ground+(v?.eye??s.eye)+.021+straight*.045*k-travel*vehicleDrop(c);
 const q={x:(v||at).x+.105*sin(yaw)-k*lean*cos(c.a),z:(v||at).z-.105*cos(yaw)-k*lean*sin(c.a)};
 q.y=base+rise455(c,head)*travel;
 camera(q,yaw,cl(camPitch-.223,-.407,.618)+.139*(v?.fold||0),.014,cl(W/H*1.22,.98,1.42))
}
// Seat backs, door pulls and a rear vent bank. The front row and dashboard
// stay put when a passenger looks through either side window.
function details455(c,side,cz,w,y,trim,edge){
 const x=side*CAR[c.type].w*.213,hip=sitting62(c,{height:1},side,cz).hip,z=cz+.193;
 const ink=tint(trim,.54),silver='#9ca6a8';
 tapered(x,hip+.06,z,.413,.28,.029,.426,.036,ink,0,0,.03);
 box(x,hip+.328,z+.049,.423,.024,.038,trim);
 box(x,hip+.333,z+.07,.399,.003,.003,edge);
 for(const k of [-1,1])link([x+k*.192,hip+.361,z+.039],[x+k*.18,hip+.52,z+.054],.004,edge,.004,4);
 if(c.type===9&&side===1){
  box(x,hip+.459,z+.054,.238,.133,.019,'#252930');
  box(x,hip+.48,z+.067,.214,.054,.007,'#d5dbcc');
  for(let i=-4;i<=4;i++)box(x+.022*i,hip+.427,z+.064,.021,.022,.005,i%2?'#efb52d':'#161d26');
  for(const [j,n] of [...String(c.id).padStart(3,'0').slice(-3)].entries()){
   for(const [k,m] of [63,6,91,79,102,109,125,7,127,111][n].toString(2).split('').reverse().entries()){
    if(m!=='1')continue;
    const col=[0,1,1,0,-1,-1,0][k],row=[2,1,-1,-2,-1,1,0][k];
    box(x+(j-1)*.039+col*.009,hip+.479+row*.01,z+.073,col?.003:.018,col?.018:.003,.004,ink)
   }
  }
 }
 const door=side*w,d=cz+rearZ454(glass62(c).cd)-.297;
 box(door*.902,y-.231,d,.176,.065,.45,trim);
 box(door*.895,y-.193,d,.069,.01,.14,ink);
 box(door*.903,y-.087,d-.142,.046,.055,.191,ink);
 box(door*.874,y-.086,d-.151,.025,.014,.123,silver);
 if(side===1){
  box(0,hip+.049,cz+.14,.207,.163,.113,ink);
  for(let j=0;j<4;j++)box(0,hip+.141-.019*j,cz+.2,.171,.006,.012,edge)
 }
}
