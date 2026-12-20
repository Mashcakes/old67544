// The immutable seats use the same row pitch as the stepped stands. One
// shared buffer per attendance band; only a cheering section moves per play.
const terrace142=[],support142=[],away142=['','#933555','#4b4eae','#872a26'];
let attend142=0;
function buildUnion142(){
 const {x,z}=L.stadium,ink='#192e49',sun='#eba954',rail='#cee0dc',teal='#178985';
 tr(x,z);
 for(const s of [-1,1]){
  flat(s*22.14,.068,0,4.83,74,'#526d60');flat(s*20.4,.071,0,.142,83,'#eeeece');
  for(const h of [-1,1]){
   const a=h*42;
   box(19.55*s,.081,a,.17,.481,.17,'#ff8448');
   for(let j=0;j<5;j++){
    const u=h*(4+j*5.59);box(s*24.638,.086,u,.137,.783,5.51,ink);
    box(s*24.634,.875,u,.151,.074,5.52,rail);
    for(let k=-1;k<=1;k++)box(s*24.553,.298,u+k*1.23,.056,.352,.797,j%2?teal:sun)
   }
   // Entry gates leave the center aisle and the ends open on foot.
   tr(x+s*40,z+h*18,s*PI/2);
   for(const k of [-1,1]){box(k*4.64,0,0,.371,6.24,.449,ink);propBounds(k*4.64,0,.373,.45,6.24)}
   box(0,4.376,0,10.55,1.87,.414,ink);box(0,4.354,0,10.62,.119,.466,sun);
   tr(x+s*40,z+h*18,-s*PI/2);facadeType(0,5.321,.263,'GATE '+(s<0?h<0?'A':'B':h>0?'C':'D'),6.86,.924,'#ffefc9');
   tr(x,z)
  }
  // Inlaid yard numerals read from either sideline.
  for(let i=-4;i<=4;i++){
   const value=5-abs(i);tr(x+s*14.73,z+i*7,s>0?-PI/2:PI/2);
   const nums=[119,36,93,109,46,107];
   for(let k=0;k<=1;k++){
    const bits=nums[k?0:value],u=k?.45:-.45;
    for(let h=0;h<7;h++)if(bits&(1<<h)){
     const r=h%3===0;
     flat(u+(r?0:h%3===1?-.293:.293),.077,r?(h-3)*.207:h<3?-.311:.311,r?.663:.137,r?.126:.591,'#eef0d4')
    }
   }
   if(i){const k=Math.sign(i)*s;polygon([pt(k*.954,.076,-.15),pt(k*.954,.076,.15),pt(k*1.33,.076,0)],'#eef0d4')}
  }
  tr(x,z);
 }
 // Press level and concourse. Short cantilevers above each bank, rather
 // than a solid slab hiding the field on a vertical or sideline camera.
 tr(x+37,z,PI/2);
 for(const n of [-29,-22.4,-5.7,5.7,22.4,29]){
  box(n,.02,-.42,.493,12.331,.453,ink);propBounds(n,-.42,.52,.48,12.36);
  link([n,6,-.42],[n,11.03,5.35],.148,'#8ca0a7',.114,5);
  link([n,11.068,5.38],[n,13.988,-.42],.081,rail,.09,5)
 }
 box(0,7.48,0,61.92,.368,5.63,'#bccaca');box(0,7.856,-.34,61.85,2.877,4.466,ink);
 for(let j=-5;j<=5;j++){
  const u=j*5.537;box(u,8.31,1.92,5.289,2.179,.114,j%2?'#587986':'#486879');box(u,8.461,2,5.273,.099,.032,'#84a5ac');
  box(u,8.27,2.023,.089,2.243,.064,rail);box(u,7.831,2.812,5.483,.439,.073,j%2?sun:teal);
  if(j%2===0){const X=u*.917;box(X,11.25,-.85,.113,3.06,.122,'#becaca');quad(pt(X,14.268,-.82),pt(X+1.163,14.268,-.723),pt(X+2.613,13.785,-.909),pt(X,13.178,-.82),j%4?sun:teal)}
 }
 box(0,10.712,1.64,63.123,.47,8.347,ink);box(0,11.149,1.64,63.3,.174,8.461,rail);
 box(0,10.796,5.847,63.08,.245,.099,sun,.38);
 for(const j of [-1,1]){
  box(21.67*j,5.86,1.73,17.79,1.77,.67,ink);
  facadeType(21.67*j,6.742,2.129,j===1?'UNION':'PALMERA',12.15,.948,rail,.82)
 }
 box(0,5.77,1.773,25.26,1.9,.74,'#163248');
 tr();chunks.push({x,z,m:finishMesh()});
 if(!glReady)return;
 const r=rng(125348);
 for(let side of [-1,1])for(let row=0;row<8;row++)for(let wing of [-1,1])for(let k=-10;k<=10;k++){
  const u=r();if(u>.966)continue;
  const tier=u<.086?0:u<.581?1:u<.784?2:3;
  const tone=pickSeed(r,[sun,teal,'#da4a46','#fff1d6','#4671a9','#9e85b8','#eb9c72']),skin=pickSeed(r,swatches.skin);
  support142.push({x:x+side*(26+row*1.24),z:z+wing*16.2+k*1.3,y:.74+.57*row,a:side*PI/2,tier,tone,skin})
 }
 for(let i=0;i<4;i++){
  for(const q of support142)if(q.tier===i){tr(q.x,q.z,q.a,q.y);box(0,.029,0,.365,.558,.287,q.tone);box(0,.586,0,.217,.251,.239,q.skin);box(0,.779,-.043,.245,.127,.235,'#352835')}
  tr();terrace142.push(finishMesh())
 }
}
function homeEnd142(s){
 const mode=s.f.mode;
 attend142=mode==='trial'||mode==='practice'?1:mode==='pro'?s.f.round141===6?4:3:mode==='public'?3:2;
 if(!s.play.points||!s.done)return;
 for(let j=0;j<support142.length;j+=4){
  const q=support142[j];if(q.tier>=attend142||!visible(q,2))continue;
  const rise=Math.max(0,sin(worldTime*5.73+j))*.26;tr(q.x,q.z,q.a,q.y);
  for(const i of [-1,1])link([i*.141,.487,.03],[i*.313,.826+rise,.089],.052,q.skin,.044,4)
 }
 tr()
}
function ribbon142(s){
 const v=s.f,t=v?.mode==='pro'?v.round141===6?'CHAMPIONSHIP':leagues141[contract141(G.athletes141?.[p.id])?.level||0].toUpperCase():v?.mode==='trial'?'SCOUTING DAY':v?.mode==='varsity'?'WESTGATE':v?.mode==='public'?'COYOTES':'UNION STADIUM';
 tr(L.stadium.x+37,L.stadium.z,PI/2);
 facadeType(0,6.73,2.186,t,21.7,1.086,'#fed07c',.97);
 for(const k of [-1,1])for(let i=0;i<3;i++)box(k*(11.138+i*.464),6.301,2.187,.263,.815,.074,'#43ddbe',.89);
 tr()
}
