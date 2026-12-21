// Low-cost horizontal geometry only: neither drains nor inspection covers
// occupy road space in the steering, curb or collision grids.
function drain114(block,tree){
 const side=block%2?-1:1;
 if(block%3!==0){const x=side*1.021,z=13+block*1.57;disc(x,-.016,z,.443,.443,'#2b3037',12);disc(x,-.011,z,.362,.362,'#56565a',12);for(const n of [-1,1])flat(x+.183*n,-.006,z,.057,.212,'#282b31')}
 if(tree||block===1)return;
 for(const s of [-1,1]){
  const x=6.753*s,z=-32.65*s;flat(x,-.014,z,.67,1.164,'#777774');for(let j=-2;j<3;j++)flat(x,-.009,z+j*.203,.503,.104,'#2c3036')
 }
}
const worksPlots114=[];
function works114(){
 const grid=(x,z,w,d)=>{
  for(let dx=-w/2;dx<=w/2;dx+=.5)for(let dz=-d/2;dz<=d/2;dz+=.5)if(solid(x+dx,z+dz,.42))return false;
  return !entrances.some(l=>abs(x-l.entry.x)<w*.5+3.5&&abs(z-l.entry.z)<d*.5+4||l.apron&&abs(x-l.apron.x)<w*.5+3.3&&abs(z-l.apron.z)<d*.5+10)&&!publicLots.some(l=>abs(x-l.x)<w*.5+l.parking.half+2&&abs(z-l.z)<d*.5+14)
 };
 const yard=(i,j,dx,dz,water)=>{
  const x=center(i)+dx,z=center(j)+dz;if(!grid(x,z,12,7))return;
  const face=Math.sign(dz),a=water?'#387785':'#6a7a72',trim=water?'#aee0db':'#ffd488';
  tr(x,z,face>0?0:PI);propBounds(0,0,11.92,6.66,3.2);box(0,.013,0,11.92,.22,6.66,'#aca698');
  for(const k of [-1,1]){box(k*5.844,.204,0,.128,1.62,6.58,'#776c60');box(0,.203,k*3.22,11.75,.561,.17,'#897f72');box(0,1.657,k*3.22,11.65,.081,.108,'#544f51');for(let n=-9;n<=9;n++)box(n*.62,.76,k*3.22,.066,.971,.08,'#615f5d')}
  if(water){
   for(const s of [-1,1]){cylinder(s*2.81,.229,-.41,1.958,2.36,a,16);cylinder(s*2.81,2.48,-.41,2.037,.23,'#d5d1c2',16);disc(s*2.81,2.722,-.41,1.881,1.881,'#528799',16);link([s*2.81,1.16,1.21],[s*2.81,1.16,2.56],.229,'#6f9194',.229,8);cylinder(s*2.81,.22,2.56,.23,.92,'#768689',8);oval(s*2.81,1.169,2.56,.235,.241,.236,'#99b5b3',7)}
   link([-2,1.69,-.79],[2,1.69,-.79],.213,'#b5c5c1',.213,7)
  }else for(const s of [-1,1]){
   box(2.935*s,.216,-.09,3.77,2.21,3.09,a);box(2.935*s,2.376,-.09,3.876,.182,3.16,'#91a393');
   for(let n=-4;n<=4;n++)box(2.935*s+.361*n,.36,1.454,.134,1.987,.344,'#485960');
   for(let n=-1;n<=1;n++){const xx=2.935*s+n*.914;cylinder(xx,2.53,0,.104,1.039,'#9e9576',6);for(let q=0;q<3;q++)cylinder(xx,2.68+q*.27,0,.218,.102,'#d6cebb',7)}
  }
  box(0,1.09,3.337,4.6,.96,.091,a);facadeType(0,1.853,3.402,water?'PALM WATER':'PALM POWER',4.23,.507,trim,.37);tr();
  worksPlots114.push({x,z,water});chunks.push({x,z,m:finishMesh()})
 };
 yard(0,7,-24,40,false);yard(-2,5,23,-40,true);yard(-3,4,23,40,false);yard(2,8,20,40,true);
 for(const [i,j,side] of [[0,7,1],[1,7,1],[-3,4,1],[-2,5,-1],[1,4,1],[1,4,-1],[0,4,1],[1,3,-1],[-4,5,-1],[2,8,1],[-3,7,1]]){
  const x=center(i),z=center(j)+side*46.26,run=run94(i,j+Number(side>0),false),points=[];
  if(run||j+Number(side>0)>8||streetType89(i,j+Number(side>0),false)==='front')continue;
  for(const local of [-39,-12,13,39]){
   const q=[0,2,-2,4,-4].map(k=>x+local+k).find(u=>grid(u,z,.6,.6));if(q!=null)points.push(q)
  }
  if(points.length<2)continue;
  for(const [n,u] of points.entries()){
   tr(u,z);propBounds(0,0,.27,.27,7.69);cylinder(0,.006,0,.148,7.62,'#77624f',6,.095);box(0,7.15,0,.147,.126,2.07,'#746558');
   if(!n){cylinder(0,5.34,.281,.227,.918,'#969b9a',7);cylinder(0,6.26,.28,.263,.093,'#4a4e52',7)}
   for(const t of [-.79,.79]){
    cylinder(0,7.24,t,.084,.219,'#ded7c0',6);if(!n)continue;
    for(let k=0;k<6;k++){
     const pt=j=>[(points[n-1]-u)*(1-j/6),7.48-.643*sin(PI*j/6),t];link(pt(k),pt(k+1),.029,'#373742',.029,4)
    }
   }
  }
  tr();chunks.push({x,z,m:finishMesh()})
 }
}