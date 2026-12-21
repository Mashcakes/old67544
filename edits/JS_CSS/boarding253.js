function operator253(b){
 const key='driver'+token134(b);
 if(!cast136.has(key)){
  const f=extra136(1+(Number(b.key[1])*7+b.unit)%36);
  cast136.set(key,{...f,look:8,pal:{...f.pal,shirt:'#285063',pants:'#243446'}})
 }return cast136.get(key)
}
function load253(b){
 const seated=(manifests253.get(token134(b))||[]).filter(Boolean).length;
 const base=background254(b);
 return seated>=seats253.length||base+seated>=9?'Busy':base+seated>=6?'Some seats':'Many seats'
}
// The boarding fare changes hands once. Only the transition through the
// doorway is interpolated; stop time and seat occupancy use service time.
function neighbors253(b){
 const seats=manifests253.get(token134(b));if(!seats)return;
 for(let i=0;i<seats.length;i++){
  const a=seats[i];if(!a)continue;
  const v=a.local250,t=v.onboard,[x,z]=seats253[i],elapsed=sec134()-departed134(t)+t.gate,arr=sec134()-arrival134(v.lastHop253)-t.alight254*.88;
  const walk=(px,pz,yaw)=>{
   const q=point136(b,px,pz),ground=b.y+mix(b.floor,.04,portion(px,.94,1.71));
   humanoid(a.f,q.x,q.z,b.a+yaw,worldTime*7.5,.63,ground,1,'',true)
  };
  const side=x<0?-1:1,duration=1.63+(z+3.59)/1.59;
  if(arr>-1.43){
   if(arr<.58){const u=portion(arr,-1.43,.58);walk(mix(x,.126,portion(u,0,.34)),mix(z,1.57,portion(u,.24,1)),u<.26?-side*PI/2:z>1.57?0:PI)}
   else walk(mix(.126,2.75,portion(arr,.58,2.82)),1.57,PI/2)
  }else if(elapsed<1.45){
   const u=portion(elapsed,0,1.45);walk(mix(2.62+a.wid%3*.27,.095,u),-3.59+(a.wid%5-2)*.38*(1-u),-PI/2)
  }else if(elapsed<duration){
   const u=portion(elapsed,1.45,duration);walk(mix(.095,x,portion(u,.79,1)),mix(-3.59,z,portion(u,0,.84)),u<.8?PI:side*PI/2)
  }else rider136(b,a.f,x,z,0,true)
 }
}
