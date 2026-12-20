// Local streets keep their curb and collision datum, but have narrower
// painted lanes, edged planting strips and different paving than arterials.
function roadDressing89(i,j,v){
 const type=streetType89(i,j,v);if(type==='cross'||type==='front')return;
 const block=mod(i*13+j*17+(v?19:11),9),avenue=type==='avenue',tree=type==='green',local=type==='local';
 tr(v?road(i):center(i),v?center(j):road(j),v?0:PI/2);
 if(avenue){
  for(const s of [-1,1]){
   for(let t=-39;t<44;t+=8.33)flat(s*4.67,-.022,t,.117,2.85,'#e0dabe',.145);
   flat(s*2.62,-.019,s*29,.168,4.1,'#dfddcc');
   const h=s*26.91;for(const n of [-1,1])link([s*2.62,-.013,h],[s*2.62+n*.767,-.013,h+s*1.15],.094,'#e7dfca',.074,4)
  }
 }else if(local||tree){
  const street=tree?'#474e53':['#4d4e57','#52515a','#484851'][block%3];
  flat(0,-.032,0,13.48,SPAN-23,street);
  for(const side of [-1,1]){
   flat(side*5.84,-.027,0,2.5,SPAN-26,tree?'#335851':'#686466');
   if(tree){flat(side*4.58,-.02,0,.135,SPAN-26,'#e0debd');for(const a of [-25,22])for(const u of [-1,1])ring(side*5.87,-.017,a+.59*u,.393,.091,'#dbdfc9',8,.18)}
   else for(let a=-4;a<=4;a++)flat(side*5.84,-.019,a*9.308,1.76,.084,'#b9b6af');
  }
  if(block===3||block===6)for(let x of [-2.45,1.07])flat(x,-.026,block===3?-28:7,2.08,8.07,'#45454e')
 }else{
  for(const s of [-1,1])for(let k=0;k<4;k++)flat(s*5.43,-.019,s*(21+k*.73),1.895,.28,'#c99d54')
 }
 tr()
}
function island89(i,j){
 const {x,z,id}=circle89(i,j),hue=id%3===1?'#a46041':id%3===2?'#736376':'#93684e';tr(x,z);
 disc(0,-.032,0,7.41,7.41,'#474755',32);ring(0,-.014,0,7.06,.153,'#a6a19b',34,.14);
 cylinder(0,-.061,0,2.73,.242,'#a29d95',22,2.58);ring(0,.202,0,2.59,.25,'#f1dc9e',24,.16);disc(0,.21,0,2.34,2.34,id%2?'#927359':'#638954',20);
 propBounds(0,0,4.28,3.51,1.25);propBounds(0,0,2.83,4.72,1.25);
 if(id%3===1){
  cylinder(0,.221,0,1.45,.332,'#d5b88d',17);disc(0,.561,0,1.26,1.26,'#579fa9',18,.23);cylinder(0,.556,0,.37,.81,hue,10,.23);cylinder(0,1.365,0,.34,.274,'#c2b195',12,.79);disc(0,1.642,0,.713,.713,'#81d6db',17,.35);
  for(let n=0;n<7;n++){const a=n*TAU/7;link([.72*cos(a),1.637,.72*sin(a)],[1.03*cos(a),.556,1.03*sin(a)],.047,'#74bac4',.062,4)}
 }else if(id%3===2){
  box(0,.22,0,1.96,.413,1.96,'#857972');for(let k=0;k<6;k++){tr(x,z,k*.387);box(0,.63+.421*k,0,1.84,.39,.719,k%2?'#c98753':'#985844')}tr(x,z)
 }else{
  cylinder(0,.183,0,.188,2.485,'#674f43',7,.108);for(let j=0;j<4;j++)oval(.317*cos(j),2.233+.362*j,.32*sin(j),1.456-.16*j,.712,1.087,'#467252',6)
 }
 for(let k=0;k<13;k++){const a=k*TAU/13;oval(1.93*cos(a),.341,1.93*sin(a),.397,.337,.38,k%2?'#5d8139':'#648942',5);if(k%3)oval(1.963*cos(a),.682,1.952*sin(a),.158,.112,.16,id%2?'#ffae61':'#ef9984',5)}
 for(let direction=0;direction<4;direction++){
  tr(x,z,PI*direction/2);for(let k=0;k<5;k++)polygon([pt(1.06+1.04*k,-.01,11.43),pt(1.92+1.04*k,-.01,11.43),pt(1.49+1.04*k,-.01,12.49)],'#edece1',1,.122);
  const Y=1.68,U=7.99,Z=14.07;box(U,0,Z,.082,2.254,.085,'#565752');propBounds(U,Z,.11,.11,2.41);
  for(const [r,col,d] of [[.773,'#fff3d2',.092],[.714,'#bb373b',.129],[.506,'#fff6da',.166]])polygon([pt(U-r,Y+r*.67,Z+d),pt(U+r,Y+r*.67,Z+d),pt(U,Y-r,Z+d)],col,1,.39);
  flat(5.58,-.009,0,.18,1.69,'#f4ebdb');for(const s of [-1,1])link([5.58,-.006,-.905],[5.58+s*.47,-.006,-.293],.097,'#eee6d1',.083,4)
 }
 tr();chunks.push({x,z,m:finishMesh()})
}
function streetBlocks89(){
 for(let i=-8;i<=8;i++){
  for(let j=-8;j<=8;j++){
   roadDressing89(i,j,false);roadDressing89(i,j,true);
   if((mod(j,4)===3||j===8)&&verts.length)chunks.push({x:center(i),z:center(j),m:finishMesh()})
  }
 }
 for(const pair of circles89)island89(...pair);tr()
}
function roof89(l,x,z,w,d,h,col){
 const n=mod(l.seq*19+idx(z)*3,6);
 if(!l.extra||l.countyStyle||l.i===-9||l.j===-9||n<2){tapered(x,h+.35,z,w+1,2.15,d+1,w*.76,d*.36,col);return}
 if(n===2||n===4){
  const high=n===4?3.45:2.67;tapered(x,h+.346,z,w+.97,high,d+.98,n===2?.23:w+.97,n===2?d+.98:.24,col);box(x,h+high+.33,z,n===2?.375:w+1.13,.178,n===2?d+1.08:.375,tint(col,.71))
 }else{
  const u=w*.455,sign=l.seq%2?1:-1;box(x-sign*w*.204,h+.357,z,u*1.213,.718,d*.954,col);box(x+sign*w*.271,h+.36,z,w*.39,.237,d*.954,tint(col,.854));
  if(n===3)for(let j=0;j<3;j++){const X=x-sign*w*.239+(j-1)*2.07;box(X,h+1.079,z,2.038,.106,3.81,'#395067');box(X,h+1.189,z,.035,.014,3.82,'#a0b0b0')}
 }
}
function sideWall89(l,x,z,w,d,h,k,c){
 if(!l.extra||l.quick||l.court67||l.forecourt||k==='D'||k==='I'||l.villa||d<8)return;
 const s=x>center(l.i)?1:-1,rows=Math.min(4,Math.floor((h-1.12)/3.1)),n=Math.min(6,Math.max(2,Math.floor(d/4.9))),pane=l.seq%3===0?'#3a5761':l.seq%3===1?'#405465':'#505a68';
 const tone=tint(c,.762),framed=k==='R'&&l.seq%3===0;
 for(let i=0;i<rows;i++)for(let j=0;j<n;j++){
  if(mod(i+j+l.seq,7)===0)continue;
  const Z=z+((j+.5)/n-.5)*d*.878,Y=1.07+3.09*i,r=Math.min(1.315,.292*d/n),u=x+s*(w*.5+.091);
  quad(pt(u,Y,Z-r),pt(u,Y,Z+r),pt(u,Y+1.61,Z+r),pt(u,Y+1.61,Z-r),pane,1,mod(19*i+5*j+l.seq,7)===2?2:0);
  if(!i||framed){box(u+s*.012,Y-.131,Z,.325,.126,2*r+.254,tone);if(framed)box(u+s*.041,Y,Z,.092,1.622,.078,'#d8c7ad')}
 }
}
