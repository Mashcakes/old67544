// Seat and eye coordinates are in vehicle space. Keep a normal head and
// move the cushion instead of posing a standing body through the floor.
function sitting62(c,f,side,cz){
 const d=CAR[c.type],body=cl(f.height||1,.85,1.14),h=cl(d.h,1.24,1.84);
 const scale=Math.min(.94+(body-1)*.49,(h-.414)/.988),cap=h-.082-.233*scale;
 const hip=cl(.459+(h-1.45)*.56+(1-body)*.074,.33,cap-.696*scale);
 return {hip,eye:hip+.696*scale,scale,x:side*d.w*.213,z:cz-.18+(body-1)*.189}
}
// A fitted crown, temple pieces and tucked lengths keep the silhouette
// inside the headrest. Hair outside the car uses the full salon mesh.
function seatHair145(f,near){
 const h=f.hair;if(h<0)return;
 const base=f.pal.hair,c=h===5?f.pal.accent:base,edge=tint(base,.79);
 const crop=h===0||h===10||h===21,coil=[3,6,12,14,18,26,29].includes(h),length=[2,7,11,13,16,19,20,23,24,25,27].includes(h);
 const height=crop?.073:coil?.125:.103;
 tapered(0,.097,-.007,.327,height,.314,coil?.337:crop?.267:.292,coil?.311:.262,c);
 tapered(0,-.062,.101,.312,.208,.139,.325,.147,edge);
 for(const k of [-1,1]){
  tapered(k*.15,.028,.004,.023,.101,.155,.049,.2,base);
  if(length)tapered(k*.153,-.246,.073,.078,.342,.165,.063,.163,base,0,0,-.039)
 }
 if(h===5)box(0,.119,-.202,.283,.025,.165,c);
 else if(coil){for(const s of [-1,1])oval(s*.104,.148,.038,.097,.075,.128,base,near?7:4)}
 else if(h===8)tapered(0,.154,0,.063,.072,.26,.034,.22,base);
 else if(!crop&&near)tapered(-.054,.108,-.14,.198,.071,.089,.149,.115,tint(base,1.09),0,.046,.036);
 if(f.streak&&near)link([-.125,.128,-.16],[-.033,.204,-.074],.012,['', '#d6b068','#bbb6ab','#b3533b',f.pal.accent][f.streak],.01,4)
}
// Both closed doors are thin outer skins. Opening one only rotates that
// panel. The cabin floor, tunnel and opposite door do not switch meshes.
function tub145(c,w,l,h,col,opened,cz,cd,van,pickup){
 const {start,end,len}=hinge71(c,cz,cd),tail=van?cz+.274:Math.min(l*.5-.43,cz+cd*(pickup?.32:.397));
 const dark='#252934',liner=upholstery[c.cargo?.trim||0]||dark;
 for(const [lo,hi,dir] of [[-l*.5,start,-1],[tail,l*.5,1]]){
  const span=hi-lo;
  tapered(0,.24,(lo+hi)*.5+dir*l*.005,w*.93,.30,span-l*.01,w,span,col,0,0,-dir*l*.005);
  tapered(0,.54,(lo+hi)*.5,w,.308,span,w*.95,span-l*.02,col,0,0,-dir*l*.01)
 }
 const depth=tail-start,mid=start+depth*.5;
 box(0,.239,mid,w*.934,.071,depth,dark);box(0,.309,mid,w*.889,.013,depth,'#181e28');
 box(0,.323,start+.034,w*.863,.518,.076,dark);
 for(const k of [-1,1]){
  const skin=(a,b)=>{
   const wide=b-a;if(wide<.027)return;
   const z=(a+b)*.5;
   tapered(k*w*.466,.342,z,.061*w,.499,wide,.057*w,wide-.008,col,0,-k*w*.022,0);
   box(k*w*.422,.422,z,.042,.381,wide*.98,liner);
   box(k*w*.449,.836,z,w*.062,.028,wide-.007,dark)
  };
  box(k*w*.461,.244,mid,w*.044,.113,depth,col);
  box(k*w*.434,.326,mid,.061,.043,depth,dark);
  if(k!==opened)skin(start,end);
  skin(end,tail)
 }
 if(van){
  const back=l*.489;
  box(0,.846,(back+tail)*.5,w*.952,h-.862,back-tail,c.type===11?'#ece5d9':col);
  box(0,.336,tail-.021,w*.841,h-.41,.048,liner)
 }
}
function trousers145(c,f,s,cz,y,scale){
 // Local to the occupant's eye; short footwell follows the firewall.
 const depth=Math.min(.634,(cz-.32-hinge71(c,cz,glass62(c).cd).start)/scale);
 const floor=(.411-y)/scale,up=Math.max(floor+.021,-.671),col=f.pal.pants;
 for(const k of [-1,1]){
  const a=[k*.112,up,0],b=[k*.137,Math.max(-.594,floor+.116),-depth*.604],t=[k*.128,floor,-depth*.815];
  link(a,b,.106,col,.089,6);link(b,t,.087,col,.059,6);
  box(t[0],floor-.065,-depth*.845,.133,.099,.179,f.pal.shoes||'#252738')
 }
}
