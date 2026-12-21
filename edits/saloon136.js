// Vehicles point down their local -Z axis. All passenger marks and camera
// positions use these same coordinates, irrespective of turn or bridge grade.
const point136=(b,x,z)=>localPoint(b,x,-z);
function extra136(index){
 index=mod(index,38);if(!cast136.has(index)){
  const d=residentDefs[mod(11+index*7,residentDefs.length)],base=G.people[d.id].f;
  const f={...base,pal:{...base.pal},height:cl(base.height,.91,1.074),shades:false};
  if(!index){f.look=8;f.pal.shirt='#285063';f.pal.pants='#243446'}else f.pal.shirt=['#ec8d50','#bb595c','#4b8990','#668890','#9a83a2','#70a169','#ecbc76'][index%7];
  cast136.set(index,f)
 }return cast136.get(index)
}
function rider136(b,f,x,z,side,seat=false,driver=false,moving=0){
 const pt=point136(b,x,z),height=cl(f.height,.85,1.14),base=b.y+b.floor;
 if(!seat){humanoid(f,pt.x,pt.z,b.a+side,worldTime*7,moving,base,1,moving?'':'listen',f!==p.f);return}
 const pose={seat130:true,side:x<0?-1:1,driver,c:{steer:b.steer||0},scale:height,fade:1,floor:0,rise:0,kind:'seated',t:worldTime,bend:1,drop:-.361,tilt:-.019,roll:.009*sin(realTime*2.8),headroom:.54,belt130:false,reach:0};
 humanoid(f,pt.x,pt.z,b.a+side,0,0,base,height/f.height,'seated',f!==p.f&&!driver,pose)
}
function cushion136(x,z,y,col,side=0){
 const dark='#193546';
 if(!side){
  box(x,y,z,.092,.386,.101,'#798797');box(x,y+.35,z-.069,.525,.089,.463,dark);box(x,y+.418,z-.07,.499,.056,.426,col);
  tapered(x,y+.378,z+.129,.523,.64,.118,.481,.084,dark,0,0,.092);box(x,y+.562,z+.125,.47,.423,.048,col);
  box(x,y+.959,z+.215,.459,.068,.079,'#f0b347')
 }else{
  box(x,y+.03,z,.277,.349,.49,'#2e505e');box(x+side*.056,y+.366,z,.483,.106,.585,col);
  box(x+side*.245,y+.424,z,.074,.503,.585,col);box(x+side*.245,y+.894,z,.095,.044,.565,dark)
 }
}
function handrail136(x,z,y,roof,col='#f4b74d'){
 box(x,y,z,.043,roof-y,.043,col);for(const h of [y+.11,roof-.093])box(x,h,z,.072,.095,.072,'#657887')
}
function doors136(side,x,z,d,y,paint,rail){
 for(const end of [-1,1]){
  const a=x*side,b=z+end*(.318+d*.617),w=.621,trim=rail?'#b5bfbd':'#1a2e3d';
  box(a,y,b,.068,.673,w,trim);box(a,y+1.986,b,.068,.156,w,trim);
  for(const s of [-1,1])box(a,y+.641,b+s*.291,.063,1.37,.047,'#2a4352');
  box(a,y+.733,b,.047,.047,w,paint);box(a+side*.022,y+.169,b,.032,.093,w,paint);
  if(d<.87)box(a-side*.043,y+.966,b-end*.202,.055,.387,.052,'#efbd55')
 }
 for(const k of [-1,1])box(side*(x-.069),y,z+k*.672,.117,2.18,.096,'#203348');
 box(side*(x-.056),y-.06,z,.25,.073,1.28,'#f5b24d');box(side*(x-.017),y+2.154,z,.123,.067,.333,d>.12?'#ffb349':'#95d6b3',.75)
}
function saloon136(b,rail,session){
 const route=lines134[b.key],y=b.floor,day=G.h>6&&G.h<19,roof=y+2.23,sea=route.color;
 const ceiling=rail?'#bccacb':'#ced9d6',half=rail?1.416:1.15,length=rail?13.87:9.06;
 // Floor, service strips, light diffusers, straps and sign above the aisle.
 box(0,y-.098,0,half*2,.095,length,rail?'#687476':'#51646c');
 box(0,roof,0,half*2+.095,.09,length,ceiling);
 for(const s of [-1,1]){
  box(s*.377,y+.003,0,.049,.01,length-.09,'#e5b053');box(s*.78,roof-.061,0,.268,.067,length-.59,'#788795');
  box(s*.78,roof-.086,0,.197,.035,length-.81,'#f9f8da',.91);
  box(s*.523,roof-.257,0,.046,.048,length-.96,'#c9ced2');
  for(let j=0;j<9;j++){
   const z=3.2-.84*j,x=s*.523;box(x,roof-.395,z,.033,.143,.034,'#666c76');
   for(const u of [-1,1])link([x,roof-.374,z],[x,roof-.538,z+u*.092],.014,'#f3ad43',.014,4);
   box(x,roof-.551,z,.029,.033,.2,'#f3ad43')
  }
  const forward=rail?-5.56:-2.21;
  for(const z of [forward,rail?-1.06:1.198,rail?3.3:3.618])handrail136(s*.53,z,y,roof);
  for(let j=0;j<(rail?5:4);j++){
   const z=-1.55+j*.894;
   if(!rail&&s>0&&j>2)continue;
   if(rail)continue;
   cushion136(s*.856,z,y,j<1?'#ba6357':'#3b8291')
  }
  if(rail){for(const start of [-5.947,-3.1,1.124])for(let k=0;k<(start<-5?2:4);k++)cushion136(s*1.086,start+.619*k,y,k===0&&start>0?'#c57456':'#318597',s)}
  else for(const z of [2.615,3.517])cushion136(s*.862,z,y,'#438694')
 }
 const z=rail?-4.725:-3.058,label=place134(leg134(b).to).toUpperCase();box(0,roof-.464,z,1.318,.317,.109,'#132537');
 facadeType(0,roof-.319,z+.061,route.id+'  '+label,1.195,.133,'#ffcb73',.98);
 if(rail){box(0,roof-.471,z+.058,1.309,.023,.015,sea,.8)}
 if(!rail){
  cushion136(-.648,-3.398,y,'#557582');box(-.557,y+.376,-4.179,1.27,.549,.5,'#193444');
  box(-.637,y+.936,-4.037,.725,.105,.204,'#324557');box(-.609,y+.765,-3.904,.483,.224,.073,'#1d2b37');
  for(let j=-2;j<=2;j++)box(-.626+.067*j,y+.803,-3.863,.048,.096-.011*j,.014,j===2?'#faa358':'#84d7d9',.74);
  steering62(b,-.635,y+.935,-3.842,'#293944',true);
  box(.086,y,-2.994,.118,.885,.149,'#2c404b');box(.086,y+.85,-2.995,.354,.193,.258,'#354553');box(.086,y+1.046,-2.955,.232,.021,.112,'#56efd5',.91);
  handrail136(-.234,-3.259,y,roof);box(-.678,y+.037,-2.886,1.011,1.178,.073,'#334c5c');box(-.69,y+1.187,-2.883,.992,.071,.071,'#ffc361')
 }
 const players=!!session&&!session.platform&&!session.work&&(b.age>=-3.08||session.hops[session.i-1]?.key===b.key);
 const rider=players&&(b.age<leg134(b).seconds+.459||!session.exit&&session.hops[session.i+1]?.key===b.key);
 if(!rail&&!(session?.work&&session.view===1))rider136(b,session?.work?p.f:extra136(0),-.648,-3.398,0,true,true);
 if(session?.work&&rail&&session.view!==1)rider136(b,p.f,-.53,-6.12,0,true,true);
 if(rider)rider136(b,p.f,rail?1.072:.855,rail?-1.862:-.657,rail?-PI/2:0,true);
 const spots=rail?[[-1,-2.49],[-1,1.14],[1,2.36],[1,-5.94],[-1,2.98],[-1,-5.33]]:[[-1,-1.55],[1,2.61],[-1,.24],[1,3.51],[-1,3.51]];
 const count=Math.min(spots.length,(day?3:2)+Number(busyHour())*2+(b.unit%2));
 for(let i=0;i<count;i++){
  const [a,z0]=spots[i],f=b.riders?.[i]?.f||extra136(1+mod(i*3+b.unit*4+b.key.charCodeAt(0),36));
  rider136(b,f,a*(rail?1.072:.851),z0,rail?-a*PI/2:0,true)
 }
}
function boarder136(b,rail,session){
 const r=lines134[b.key],l=leg134(b),t=b.age,u=t-l.seconds,going=t<0;
 if(b.door<.13)return;
 const board=going?portion(t,-4.53,-3.08):portion(u,.459,2.154);
 if(board<=0||board>=1)return;
 const end=rail?2.991:2.65,x=mix(.51,end,going?1-board:board),z=rail?-4.14:going?-3.59:1.576;
 const main=session&&!session.platform&&!session.work&&(going?!session.i||session.hops[session.i-1].key!==b.key:session.i===session.hops.length-1||session.exit);
 const actor=main?p.f:extra136(1+mod(b.unit+7*b.index,36));
 const q=point136(b,x,z),y=rail?b.floor:b.y+mix(b.floor,.052,portion(x,.91,1.59));
 humanoid(actor,q.x,q.z,b.a+(going?-PI/2:PI/2),worldTime*7.5,.526,y,1,'',!main)
}