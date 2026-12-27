// Static, seeded detailing. Geometry below is batched during the county
// survey. No extra objects for the crowd or renderer to tick per frame.
function limit577(q,a){
 tr(q.x,q.z,a);
 box(0,-.16,0,.086,2.84,.082,'#817d74');propBounds(0,0,.11,.11,2.71);
 box(0,1.47,.062,.98,1.463,.074,'#e1ded1');panel185(0,1.495,.108,.927,1.411,'#32333b');
 panel185(0,1.528,.118,.868,1.343,'#f6f1df',.32);
 const ink='#262832';facadeType(0,2.658,.134,'SPEED',.773,.181,ink,.25);facadeType(0,2.437,.134,'LIMIT',.719,.174,ink,.25);
 facadeType(0,1.961,.14,String(Math.round(localLimit(q)/1.609344)),.718,.544,ink,.25);tr()
}
// Keep the horizontal bedding of the cut even where heights vary.
function bluff577(q,w,h,d,c,end=false){
 const z=q.z,inside=cl(COURT553.z,z-d*.5,z+d*.5);
 const x=end?q.x:Math.min(q.x,westLimit553(inside)-w*.5-1);
 const shelf=h*(.58+.086*sin(x*.15-z*.12)),a=w*.65,b=d*.69;
 tapered(x,-.38,z,w,shelf,d,a,b,c);
 tapered(x,shelf-.39,z,a+.07,h-shelf,b+.07,w*.34,d*.37,tint(c,1.163));
 if(h>20)tapered(x,h-.415,z,w*.348,.61,d*.379,w*.29,d*.34,'#bb885b')
}
function grass577(d,z){
 if(d>494)return;
 const r=rng(141577+d*103+z*7919);
 for(let i=0;i<22;i++){
  const q=local553(d+r(1,95),z+r(1,95));
  if(!valley553(q)||court576(q)||frame576(q).along)continue;
  const shade=pickSeed(r,['#8d8e5e','#818754','#969366','#998e5d']);
  const size=r(.72,3.9);disc(q.x,-.119,q.z,size,size*.578,shade,6);
  if(i%3!==0)continue;
  const h=r(.2,.57);
  tapered(q.x,-.14,q.z,h*2.96,h,h*1.75,h*1.69,h*1.23,i%2?'#6d743f':'#788348',0,h*.3);
  if(i%2)tapered(q.x+h,-.14,q.z+.21,h*1.81,h*.657,h*1.58,h,h*.92,'#b19465')
 }
}
function rim577(i,north){
 const v=north?-32:560,Z=NORTH553+v,end=road(EDGE)-westLimit553(Z);
 // The gate fence carries around the two short ends of the cut. Posts
 // and actual terrain limits meet. No obstacle is added on the roadway.
 const point=(n,y,dx=0)=>[WORLD_MIN-(end-14)*n/80,y,Z+dx];
 for(let j=i*20;j<(i+1)*20;j++){
  const [x]=point(j,0);box(x,-.155,Z,.133,1.152,.159,'#725437');
  for(const y of [.276,.731]){
   const a=point(j,y),b=point(j+1,y);quad(a,b,point(j+1,y+.15),point(j,y+.15),'#bc976c');
   quad(point(j,y+.15,-.058),point(j+1,y+.15,-.058),point(j+1,y+.15,.058),point(j,y+.15,.058),'#cda87c')
  }
 }
 // Follow the actual western margin in four metre intervals. A narrow
 // band of scree closes gaps between the larger, more distant bluffs.
 const ridge=(j,k)=>{
  const z=NORTH553+(north?-32+j*3.7:560-j*3.7),t=.5+.27*sin(z*.078)+.18*cos(z*.181)+.05*sin(z*.622);
  return [westLimit553(z)-[0,.89+t,1.95+t,6+t*2][k],[-.181,.513+t*1.17,.69+t*1.31,1.48+t*6.05][k],z]
 };
 for(let j=i*20;j<(i+1)*20;j++)for(let k=0;k<3;k++){
  const a=ridge(j,k),b=ridge(j+1,k),c=ridge(j+1,k+1),d=ridge(j,k+1);
  quad(a,b,c,d,['#8d6850','#c69765','#b27c54'][k],.94+sin(j*.8)*.064)
 }
}
function apron577(x,z){
 tr(x,z);flat(34.97,-.014,0,14.62,14,'#565461');
 for(const s of [-1,1]){
  quad(pt(37,-.011,s*6.98),pt(42.13,-.011,s*6.98),pt(42.13,-.011,s*9.59),pt(39.657,-.011,s*8.13),'#565461');
  paintArrow104((u,t)=>pt(29+t*s,.013,s*3.44+u),.945,'#dfd9c5',.117);
  // Drainage channels just inside the approach.
  flat(35,.009,s*3.46,.315,6.61,'#2d303b');
  for(let i=0;i<21;i++)flat(35,.017,s*(.28+i*.314),.335,.11,'#837f7b')
 }
 flat(32.5,.014,0,14.2,.133,'#e4ab56');
 for(let i=0;i<6;i++)polygon([pt(40.08,.021,.38+i*1.066),pt(40.08,.021,1.243+i*1.066),pt(39.14,.021,.811+i*1.066)],'#eee9db',1,.124);
 tr(x+39.811,z+7.487,PI/2);box(0,-.141,0,.091,2.28,.088,'#7c7871');propBounds(0,0,.1,.1,2.74);
 for(const [r,c,d] of [[.791,'#fff2dd',.086],[.748,'#bc332e',.106],[.557,'#fbecd8',.126]])polygon([pt(-r,2.105+r*.57,d),pt(r,2.105+r*.57,d),pt(0,2.105-1.13*r,d)],c,1,.44);
 facadeType(0,2.219,.149,'YIELD',.63,.157,'#a22e25',.28);tr();limit577({x:x+33,z:z-7.82},-PI/2)
}
function space577(x,z,s,n){
 tr(x,z+22*s,s>0?PI:0);
 flat(0,-.019,0,3.77,6.29,n%3?'#52515d':'#53535f');
 box(0,-.038,-2.84,2.14,.142,.29,'#bdafa4');
 for(const k of [-1,1])box(.72*k,.102,-2.84,.14,.011,.22,'#efd67d',.16);
 // Block stencils face the aisle; the dashboard uses the same N/S row.
 const seg=[[0,-.36,.389,.087],[.18,-.18,.08,.35],[.18,.18,.08,.35],[0,.36,.389,.087],[-.18,.18,.08,.35],[-.18,-.18,.08,.35],[0,0,.389,.083]];
 const digit=(v,x)=>{for(const j of ['012345','12','01643','01623','5612','05623','056234','012','0123456','05612'][v]){const [u,w,a,b]=seg[+j];flat(x+u,.011,2.56+w,a,b,'#d5c7ae')}};
 digit(n%10,n===10?.224:0);if(n===10)digit(1,-.388);tr()
}
function bay577(x,i){
 const jamb='#37404b',steel='#71818a';
 box(x,3.867,4.64,7.75,.182,.275,jamb);box(x,3.897,4.791,6.54,.073,.061,'#ffdd9b',.96);
 for(const k of [-1,1]){
  box(x+k*3.817,-.033,4.598,.176,3.924,.228,steel);
  panel185(x+k*3.822,.34,4.719,.18,.176,'#f1bf52',.46);
  box(x+k*2.695,.473,4.664,.376,.075,.071,jamb)
 }
 for(let j=-2;j<=2;j++){
  const u=x+j*1.297;panel185(u,2.116,4.63,1.207,.51,steel);panel185(u,2.165,4.655,1.093,.413,'#202c3e');
  panel185(u,2.403,4.667,1.089,.17,'#647381');panel185(u,2.322,4.68,.94,.027,'#a7c4c2',.227)
 }
 box(x,.007,4.556,7.51,.154,.185,jamb);panel185(x,1.032,4.634,1.243,.685,'#303745');
 facadeType(x,1.359,4.659,'0'+(i+2),.936,.437,'#f1cd83',.28);
 flat(x,-.021,7.754,8.563,6.426,'#897f79');flat(x,-.01,10.877,8.56,.105,'#e0aa50');
 for(const t of [5.117,7.82])flat(x,-.012,t,8.545,.049,'#67606a')
}
function front577(){
 box(0,4.139,4.61,27.64,1.424,.228,'#1d3942');
 for(const h of [4.19,5.477])box(0,h,4.749,27.54,.068,.062,'#ed9b56',.43);
 for(const k of [-1,1])for(let n=0;n<3;n++){
  const x=k*(10.8+n*.739);
  quad(pt(x,4.53,4.78),pt(x+.364*k,4.53,4.78),pt(x+.719*k,5.21,4.78),pt(x+.355*k,5.21,4.78),n?'#f3b84f':'#e57247',1,.47)
 }
 // Keep the tops of the letters below the roof cap, even from the road.
 facadeType(0,4.86,4.798,'JUNIPER   MOTOR   COURT',20,.879,'#ffdfa1',.76)
}
