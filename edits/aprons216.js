// The house's available frontage is measured from its existing driveway
// centerline. Never move an old garage across the footpath or a bus stop.
function plan216(l,x){
 const b=l.bounds,a=l.front185,k=a?.v||0,offset=abs(x-b.x),room=2*Math.min(offset-2.49,b.w*.5-offset-.25);
 const shared=l.id==='home';
 let count=room>=9.06&&b.w>=28.95&&b.d>17?3:room>=6.39&&(b.d>=16.3||shared)?2:1;
 if(places.some(s=>s.id.startsWith('bus')&&abs(s.z-road(street(l.entry.z)))<13&&abs(s.x-x)<7))count=1;
 const split=count===3||count===2&&!shared&&room>6.98&&k%3!==0;
 const doors=split?count:1,pitch=count===3?2.99:count===2?split?3.415:3.075:0;
 const width=count===1?Math.min(cl(room,3.43,4.73),3.83+(k%5)*.211):count*pitch+.073;
 const slab=Math.min(Math.max(4.24,width+.21),offset*2-4.61,b.w-offset*2-.21);
 const deep=cl(4.12+(b.d-15)*.043+(count-1)*.153,4.19,5.12);
 const half=count===1?2.61+(k%5)*.09:Math.min(6.95,width*.5+.835+(shared?.51:0));
 return {count,doors,half,deep,width,slab,pitch,shared,paint:a?.door||'#545e65',trim:a?.sash||'#ebe1ca',name:shared?'Resident garage':count===1?'Single garage':count===3?'Three-car garage':split?'Twin garage':'Double garage'}
}
function unit216(l=homeLot()){
 return l.apron?.room216||{count:1,doors:1,half:3.23,deep:4.62,pitch:0,width:4.57,slab:4.74,paint:'#516978',trim:'#dfdbc4',shared:true,name:'Shared parking'}
}
function doorSection216(a,inward){
 const wide=a.width/a.doors,opening=wide-.285,shade=tint(a.paint,.68),metal='#34424b';
 box(0,.052,.222,a.width,3.199,.386,shade);
 for(let i=0;i<a.doors;i++){
  const x=wide*(i-(a.doors-1)*.5),n=opening>4.6?7:opening<3.18?3:4;
  box(x,.061,.465,opening,3.021,.097,inward?'#6e787d':a.paint);
  for(let j=0;j<6;j++)box(x,.091+.479*j,.526,opening-.046,.031,.03,j?shade:metal);
  for(let j=0;j<n;j++){
   const u=opening/n,v=x+(j-(n-1)*.5)*u;
   box(v,2.147,.541,u-.097,.294,.043,metal);box(v,2.175,.571,u-.16,.237,.017,inward?'#a7c8ce':'#476378',inward?.68:.17)
  }
  for(let m of [-1,1])box(x+opening*m*.5,.05,.47,.111,3.12,.194,a.trim);
  box(x,.716,.553,.342,.063,.078,metal)
 }
 box(0,3.068,.385,a.width+.09,.195,.314,a.trim)
}
function driveway216(l,bay,r,side){
 const {x,front,curb,room216:a}=bay,w=a.slab*.5,edge=dx=>curb+shift94(r,x+dx-road(l.i))-shift94(r,x-road(l.i));
 // The last joint and curb follow the same curve as the sidewalk.
 const joint=(lo,hi,t,h,c)=>{
  const v=(k,p)=>[x+k,h,mix(front,edge(k),p)];
  quad(v(lo,0),v(hi,0),v(hi,t),v(lo,t),c)
 };
 tr();joint(-w,w,1,.049,'#afa89e');
 for(const s of [-1,1])joint(s*(w-.146),s*(w-.031),1,.056,'#dbd4bf');
 const gaps=Math.ceil(bay.len/3.21);
 for(let j=1;j<gaps;j++){
  const v=(k,t)=>[x+k,.055,mix(front,edge(k),j/gaps)+t];
  quad(v(.14-w,0),v(w-.14,0),v(w-.14,.026),v(.14-w,.026),'#887f76')
 }
 driveMouth(x,curb,true,'Blocked driveway',a.slab+.12);
 tr(x,front,side<0?PI:0);doorSection216(a,false);tr()
}
