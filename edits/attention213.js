// Eye-to-eye occlusion for conversation. Seats and tables are low enough
// to talk across. Partitions work even while cut away for the player.
function roomLine213(a,b){
 const low=q=>1.59*(q.f?.height||1)-(q.seated?.37:0);
 const x=b.x-a.x,z=b.z-a.z;
 for(const f of roomFurniture()){
  const high=['wall','divider','shelf','mirror','fridge','shower','arcade','wardrobe','screen','rack'].includes(f.k)||['model','fit','rack'].includes(f.prop);
  if(!high&&f.k!=='door'&&f.k!=='vanity')continue;
  const q=furnPos(f);if(f.k==='door'&&Math.min(dist(a,q),dist(b,q))<1.68)continue;
  const [w,d]=furnSize(f),slim=['wall','door','divider'].includes(f.k);
  const r=slim&&f.r%2?.118:w*TILE*.5-.044,t=slim&&!(f.r%2)?.118:d*TILE*.5-.044;
  let lo=.016,hi=.984;
  for(const [off,s,v] of [[q.x-a.x,x,r],[q.z-a.z,z,t]]){
   if(abs(s)<.00001){if(abs(off)>v)hi=-1;continue}
   const left=(off-v)/s,right=(off+v)/s;lo=Math.max(lo,Math.min(left,right));hi=Math.min(hi,Math.max(left,right))
  }
  if(lo<=hi&&mix(low(a),low(b),lo)<(high||slim?2.32:1.91))return false
 }
 return true
}
function notice213(a,b){
 const d=dist(a,b),indoor=!!p.lot,dark=!indoor&&(G.h<6||G.h>20),poor=!indoor&&['Rain','Haze'].includes(G.weather);
 const focus=(a.bio?.battery??80)<35||a.bio?.stress>63,approaching=(b.motion||b.moving||0)>.35;
 if(d>(dark?7.4:10.6)*(poor?.79:1)*(focus?.85:1))return false;
 const angleOff=abs(ad(a.a??0,angle(a,b))),arc=(isOnDuty(a)?1.59:1.29)+(approaching?.18:0)+(d<3?.22:0)-(focus?.19:0)-(poor?.12:0);
 if(d>1.14&&angleOff>arc)return false;
 return indoor?roomLine213(a,b):line121(a,b,true)
}
function chatRank213(a){
 if(camMode!==1)return dist(a,p);
 const away=abs(ad(camYaw,angle(p,a))),half=Math.atan(W/H/glassFocal213());return dist(a,p)+(away>half?5:0)+away*1.45
}
