function surface161(i,j,vertical){
 const edge=roadLeg(i,j,vertical?2:1),l=junctions88.has(64*i+j)?edge:roadLeg(edge.I,edge.J,mod(edge.d+2,4));
 if(!l)return;
 tr(l.x,l.z,l.a);
 const road=(t,r,h)=>pt(r,h,-t);
 for(const s of [-1,1]){
  for(let n=0;n<24;n++){
   const a=11.82+n*3.79,b=a+3.79,x=relief161(a),y=relief161(b);
   const patch=(left,right,h,color)=>quad(road(a,(x+left)*s,h),road(b,(y+left)*s,h),road(b,(y+right)*s,h),road(a,(x+right)*s,h),color);
   patch(-1.81,1.838,.008,n>18?'#484d52':'#4a4d51');
   patch(1.53,1.647,.021,'#eee7d7');
   if(n<19||n%2===0)patch(-1.585,-1.48,.022,n<17?'#efdcac':'#d4cebb')
  }
  for(const at of [30,63])paintArrow104((u,t)=>road(at+s*t,6.83*s+u,.024),.84);
  for(let j=0;j<4;j++){
   const dist=76.5+j*3.1,x=relief161(dist)-1.71;
   quad(road(dist,x*s,.016),road(dist+.22,x*s,.016),road(dist+1.8,(x-1.42)*s,.016),road(dist+1.57,(x-1.42)*s,.016),'#f4dda1')
  }
 }
 tr()
}