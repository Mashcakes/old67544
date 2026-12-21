// The red, amber and white sections share a lens plane. An illuminated
// indicator changes material only; the shape and the depth never change.
function signals62(c,w,l,simple){
 const old=!!CAR[c.type].used,modern=!!CAR[c.type].year&&!old,vert=[4,29,31,40,43,49].includes(c.type),brake=c.braking;
 const tail=brake?'#ff4130':'#ae2431',glow=brake?1:.27,drive=beams(c);
 for(const s of [-1,1]){
  const active=lit62(c,s),amber=active?'#ffbc32':modern?'#996045':'#914526';
  for(const end of [-1,1]){
   const rear=end===1,z=end*(l*.5+.023),x=s*w,strip=rear&&vert;
   const h=modern?.092:old?.136:.125,y=strip?.482:.514;
   if(!simple)box(x*.342,y-.018,z-end*.026,w*.255,h+.038+(strip?.055:0),.042,'#252635');
   const c0=rear?tail:old?'#ffdfa3':'#edf4ff',em=rear?glow:drive?1:.16;
   if(strip){
    box(x*.306,y,z,w*.15,h+.05,.022,tail,glow);
    box(x*.422,y,z,w*.066,h+.05,.022,amber,active?1:.07)
   }else{
    if(rear&&(c.type===30||c.type===34||c.type===48)&&!simple){for(let i=0;i<3;i++)box(x*(.248+.056*i),y,z,w*.044,h,.02,tail,glow)}
    else if(rear||c.type!==39)box(x*.303,y,z,w*.158,h,.022,c0,em);
    box(x*.426,y,z,w*.067,h,.022,amber,active?1:.07)
   }
   if(!simple){
    if(!rear&&modern)box(x*.304,.625,z,w*.156,.022,.022,'#d1eeff',drive?1:.53);
    if(rear)box(x*.268,y-.009,z+end*.015,w*.076,.029,.011,c.s<-.09?'#fffbe7':'#ae9f96',c.s<-.09?1:.16)
   }
  }
 }
}
function hinge71(c,cz,cd){
 const start=cz-cl(cd*.418,.88,1.22),end=cz+.059;
 return {start,end,len:end-start}
}
function taxiFill71(x,z,len){
 const n=Math.max(1,Math.round(len/.229)),w=len/n;
 for(let i=0;i<n;i++)box(x,.634,z+(i+.5)*w,.027,.112,w*.93,i%2?'#f4e6c7':'#232533')
}
function mirror71(c,s,w,l,cz,cd,color){
 const z=hinge71(c,cz,cd).start;
 box(s*w*.512,.818,z+.086,.201,.107,.154,color);box(s*w*.519,.833,z+.17,.163,.074,.018,'#788599');
 box(s*w*.538,.839,z+.003,.103,.027,.019,lit62(c,s)?'#ffcc45':'#837474',lit62(c,s)?1:.07);
 box(s*w*.483,.712,cz-.122,.034,.036,.208,'#d8cbb7')
}
function cutaway71(c,w,l,color,s){
 const {cabZ,cd}=glass62(c),{start,end,len}=hinge71(c,cabZ,cd),mid=(start+end)*.5;
 for(const [a,b,k] of [[-l*.5,start,-1],[end,l*.5,1]]){
  tapered(0,.24,(a+b)/2+k*l*.005,w*.93,.30,b-a-l*.01,w,b-a,color,0,0,-k*l*.005);
  tapered(0,.54,(a+b)/2,w,.31,b-a,w*.95,b-a-l*.02,color,0,0,-k*l*.01)
 }
 // Low sill, center tunnel and a recessed footwell instead of an opaque side.
 tapered(0,.24,mid,w*.93,.102,len,w*.954,len,color);
 box(0,.343,mid,w*.91,.02,len,'#222936');
 tapered(-s*w*.245,.342,mid,w*.484,.508,len,w*.461,len,color);
 box(-s*w*.025,.363,mid,.09,.446,len,'#222632');
 box(s*w*.463,.333,mid,.061,.045,len,'#282735');
 box(s*w*.223,.393,cabZ-.039,w*.244,.271,.398,'#373a47');
 for(const z of [start,end])box(s*w*.39,.377,z,w*.188,.461,.028,'#2c323e');
}
function panel71(c,w,h,col,s){
 const {cabZ,cd}=glass62(c),{start,len}=hinge71(c,cabZ,cd),k=localPoint(c,s*w*.471,-start),m=len*.5;
 tr(k.x,k.z,c.a-s*c.door*1.145,-vehicleDrop(c));
 tapered(0,.352,m,.09,.492,len-.013,.078,len-.014,col);
 box(-s*.049,.397,m,.028,.376,len*.902,'#323643');
 box(-s*.082,.66,m,.082,.071,len*.57,'#515462');
 box(s*.044,.748,len-.167,.028,.033,.183,'#d7d1c5');
 box(0,.829,m,.084,.036,len,'#c9c4bb');
 const old=CAR[c.type].used,trim=old?'#beb7ab':'#212631';
 const a=[-s*.047,h-.047,.17],b=[-s*.046,h-.047,len-.041];
 link([0,.85,.025],a,.035,col,.035,5);link(a,b,.034,col,.034,5);link(b,[0,.847,len-.04],.036,trim,.046,5);
 box(s*.104,.847,.137,.194,.103,.141,col);box(s*.107,.855,.213,.155,.078,.012,'#76869a');
 if(c.type===9)taxiFill71(s*.044,0,len);
 if(old)box(s*.044,.491,m,.03,c.type===41?.22:.04,len,c.type===41?'#804933':trim);
 tr()
}
const swing71=t=>easeBody(portion(t,.025,.303))*(1-easeBody(portion(t,.723,.993)));
const seatProgress71=e=>easeBody(portion(e.kind==='board'?e.time/e.duration:1-e.time/e.duration,.256,.753));
const entered71=e=>seatProgress71(e)>.98;
function boardingSpot71(c,side){
 const {cabZ}=glass62(c),spot=localPoint(c,side*(CAR[c.type].w/2+.62),-cabZ-.319);
 return canStand(spot,.33)?spot:freeFoot(sideSpot(c,side))
}
function rideBody71(f,e){
 if(entered71(e))return;
 const {c,side,target}=e,{cabZ}=glass62(c),seat=sitting62(c,f,side,cabZ),q=localPoint(c,seat.x,-seat.z),t=seatProgress71(e),curve=sin(t*PI);
 const x=mix(target.x,q.x,t),z=mix(target.z,q.z,t),a=c.a-side*(1.62*(1-t)+.376*curve);
 const bend=easeBody(portion(t,0,.75)),pose={kind:'seated',t:e.time,bend,drop:-.386*bend-.118*curve,roll:side*.053*curve,tilt:.487*curve+.052*t};
 const scale=mix(1,(seat.eye-.294)/(1.204*f.height),bend),elev=.294*easeBody(portion(t,.45,.86));
 humanoid(f,x,z,a,e.time*6,.109*curve,elev,scale,'seated',false,pose)
}