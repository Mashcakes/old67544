const radar139={base:document.createElement('canvas'),next:0};
function radarBase139(ctx,s,cx,cz,w){
 const t=radar139,pad=w*.22/s;
 if(t.owner!==p||t.scale!==s||t.group!==mapGroup||abs(t.x-cx)>pad||abs(t.z-cz)>pad||t.version!==solids.length||t.day!==G.day){
  const width=Math.ceil(w*1.94),g=t.base.getContext('2d');
  if(t.base.width!==width)t.base.width=t.base.height=width;
  g.setTransform(s,0,0,s,width/2-cx*s,width/2-cz*s);
  g.fillStyle='#16394a';g.fillRect(cx-width/(2*s),cz-width/(2*s),width/s,width/s);
  g.save();baseMap139(g,s,false,cx,cz,width);g.restore();
  Object.assign(t,{owner:p,x:cx,z:cz,scale:s,group:mapGroup,version:solids.length,day:G.day})
 }
 const v=t.base.width/s;ctx.drawImage(t.base,t.x-v/2,t.z-v/2,v,v)
}
