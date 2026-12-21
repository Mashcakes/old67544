function coach136(q,simple=false,close=false,session=null){
 const b={...q,floor:.375-.065*q.door,y:lift126(q.x,q.z)},r=lines134[b.key],c=r.color;
 const old=grade88,roadY=b.y;
 if(roadY)grade88={x:q.x,z:q.z,dx:0,dz:(lift126(q.x,q.z+1)-lift126(q.x,q.z-1))*.5};
 try{
  const l=leg134(q),tone='#e5ecdf',dark='#102936',edge='#284653',blue='#2c5b6e',front=-4.644,roof=b.floor+2.323;
  tr(b.x,b.z,b.a,b.y);flat(0,.022,0,2.641,9.471,'#353848');
  box(0,.173,0,2.292,b.floor-.168,9.132,dark);box(0,roof,0,2.37,.321,9.164,tone);
  tapered(0,roof+.321,.244,1.992,.222,5.887,1.822,5.487,'#a2b1b4');
  box(0,.315,4.483,2.379,2.503,.188,edge);box(0,.462,4.614,2.367,.923,.138,blue);
  box(0,1.026,4.691,2.371,.181,.034,c);box(0,1.564,4.593,2.135,.741,.038,'#304553');
  for(const a of [-1,1]){
   const end=a>0?4.638:front;
   box(0,.229,end,2.318,.161,.106,dark);box(0,roof-.44,end,2.36,.396,.092,dark);
   box(0,.465,end,1.947,.077,.16,c);box(0,.25,end+.064*a,.418,.102,.038,'#ffc86b');
   if(!simple){
    // The destination board faces outwards at both ends of the coach.
    tr(b.x,b.z,b.a+(a<0?PI:0),b.y);facadeType(0,roof-.259,4.713,r.id+'  '+(a<0?place134(l.to).toUpperCase():'PALMERA'),2.205,.211,'#ffca6d',1);tr(b.x,b.z,b.a,b.y)
   }
   for(const s of [-1,1]){
    box(s*1.121,.334,end,.116,2.484,.109,tone);box(s*.92,.575,end+a*.087,.397,.137,.071,a<0?'#fffadc':'#f14236',a<0?.82:b.speed<1?1:.36);
    box(s*1.141,.73,end+a*.082,.127,.091,.054,'#ed9740',.64)
   }
  }
  box(0,.375,front,2.35,.705,.101,blue);box(0,.829,front-.056,2.305,.071,.041,c);
  if(simple)box(0,1.079,front,2.26,1.278,.064,'#365467');
  else{
   for(const s of [-1,1]){
    link([s*.99,2.39,-4.632],[s*1.395,2.295,-4.784],.033,dark,.033,5);box(s*1.381,1.93,-4.75,.073,.38,.164,edge);
    link([s*.795,1.078,-4.711],[s*.243,1.236,-4.722],.018,dark,.018,4)
   }
   for(let j=0;j<5;j++)box(0,.536+.087*j,4.698,1.19,.047,.056,'#162d3a');
   const a=Math.min(.72,Math.max(.01,Math.abs(b.speed)/14));b.steer=cl(ad(b.a,roadSample(l.path,Math.min(l.length,b.metres+2.25)).a)*1.65,-a,a)
  }
  for(const s of [-1,1]){
   const x=s*1.174,windows=s>0?[[-4.531,-4.284],[-2.91,.915],[2.246,4.536]]:[[-4.531,4.534]];
   box(x,roof-.364,0,.105,.448,9.191,edge);box(x+s*.053,roof+.034,0,.046,.143,9.182,c);
   for(const [u,v] of windows){
    const z=(u+v)*.5,d=v-u-.012;
    box(x,.306,z,.049,.752,d,blue);box(x+s*.026,.919,z,.026,.158,d,c);box(x+s*.021,.849,z,.031,.042,d,tone);
    if(simple)box(x,1.047,z,.067,1.346,d,'#30495c');else{
     const count=Math.max(1,Math.round(d/1.238));for(let j=0;j<=count;j++)box(x,1.027,u+(v-u)*j/count,.081,1.341,.076,dark);
     box(x,1.051,z,.062,.062,d,dark);box(x,2.047,z,.082,.041,d,dark)
    }
   }
   for(const z of [-2.312,2.859]){
    box(x,.337,z,.126,.304,1.2,dark);link([s*1.049,.442,z],[s*1.263,.442,z],.45,'#191e29',.45,simple?8:15);
    link([s*1.264,.442,z],[s*1.289,.442,z],.264,'#a5b2b9',.24,simple?7:12);
    if(!simple){link([s*1.29,.442,z],[s*1.308,.442,z],.135,edge,.128,9);for(let j=0;j<6;j++){const u=b.metres/.449+j*PI/3;box(s*1.296,.427+.185*sin(u),z+.185*cos(u),.024,.036,.036,'#485463')}}
   }
  }
  for(const z of [-3.597,1.574])doors136(1,1.231,z,b.door,b.floor,c,false);
  if(!simple){
   const pt=point136(b,1.243,-.942);tr(pt.x,pt.z,b.a-PI/2,b.y);facadeType(0,.71,0,'PALMERA  TRANSIT',2.086,.209,tone,.22);
   tr(b.x,b.z,b.a,b.y);saloon136(b,false,session);boarder136(b,false,session)
  }
 }finally{grade88=old;tr()}
}