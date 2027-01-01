function plan624(canvas){
 const g=canvas.getContext('2d'),w=canvas.width,l=L[p.lot],W=COLS*TILE,D=ROWS*TILE,s=(w-14)/W,ox=7,oz=(canvas.height-D*s)/2;
 const X=x=>ox+(x+W/2)*s,Z=z=>oz+(z+D/2)*s,night=opt.glass689?tint703():0;
 const tint=(a,b)=>'rgb('+blend(a,b,night).map(x=>Math.round(x*255)).join(',')+')';
 const wall=tint('#bed7df','#99ecff'),doorInk=tint('#efb360','#ffcf57'),ink='#0a1829',mint=tint('#7ce0c6','#32ffba');
 g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,canvas.height);
 // The one contour follows the room. No fill, padding or shadow outside it.
 g.beginPath();g.roundRect(ox,oz,W*s,D*s,10);g.save();g.clip();
 g.fillStyle='rgba(14,31,46,.28)';g.fill();
 for(const f of roomFurniture()){
  const [i,j]=furnSize(f),c=furnPos(f),x=X(c.x-i*TILE/2),z=Z(c.z-j*TILE/2),fw=i*TILE*s,fd=j*TILE*s;
  if(structure257(f)){
   const side=f.r%2;g.fillStyle=ink;g.fillRect(side?x+fw/2-3:x,side?z:z+fd/2-3,side?6:fw,side?fd:6);
   g.fillStyle=f.k==='door'?doorInk:wall;g.fillRect(side?x+fw/2-1.9:x,side?z:z+fd/2-1.9,side?3.8:fw,side?fd:3.8);continue
  }
  const wet=['sink','toilet','shower','shower2','bath','washer','tub'].includes(f.k),soft=['bed','bed2','sofa'].includes(f.k),rug=f.k==='rug';
  g.fillStyle=rug?'#d8eaf11c':wet?'#50b4daa8':soft?'#6bcbb69c':'#a2bac999';
  g.strokeStyle=rug?'#cfebff3b':wet?'#a1e6ff':soft?'#abe5d6':'#daecf3aa';g.lineWidth=1.7;
  g.beginPath();g.roundRect(x+3,z+3,fw-6,fd-6,3);g.fill();g.stroke()
 }
 if(inShop710())for(let n=1;n<=2;n++){
  const c=occupant710(p.lot,n);if(!c)continue;const a=CAR[c.type],x=X(c.x),z=Z(c.z),b=a.w*s,d=a.l*s;
  g.fillStyle='#132d43c4';g.strokeStyle=c.order702?doorInk:mint;g.lineWidth=2.7;
  g.beginPath();g.roundRect(x-b/2,z-d/2,b,d,8);g.fill();g.stroke();g.fillStyle=g.strokeStyle;g.fillRect(x-b*.34,z-d*.2,b*.68,4)
 }
 // Keep the fine light rim legible when the 360px image is scaled to a phone.
 const rim=cl(w/(canvas.clientWidth||160)*1.24,3,5.6);
 g.restore();g.lineJoin='round';g.beginPath();g.roundRect(ox,oz,W*s,D*s,10);g.strokeStyle='#091728cb';g.lineWidth=rim+3.4;g.stroke();g.strokeStyle=wall;g.lineWidth=rim;g.stroke();
 g.shadowColor=doorInk;g.shadowBlur=night*6;g.fillStyle=doorInk;g.fillRect(X(door.x)-TILE*s*.42,oz+D*s-4,TILE*s*.84,8);
 if(l?.floors246?.length>1){
  g.font='800 21px Drive,Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';
  const y=oz+D*s-17,side=l.wing246||1;if(l.up67)g.fillText('▲',X(door.x)-side*TILE*s*.95,y);if(l.down246)g.fillText('▼',X(door.x)+side*TILE*s*.95,y)
 }
 g.shadowBlur=0;
 for(const a of new Set(guests.concat(people())))if(a!==p&&a.lot===p.lot&&!a.gone&&!a.ride){
  g.beginPath();g.arc(cl(X(a.x),ox+8,ox+W*s-8),cl(Z(a.z),oz+8,oz+D*s-8),7.5,0,TAU);
  g.fillStyle=G.house.includes(a.id)?'#78dfff':a.role==='Staff'?doorInk:'#e1cdfc';g.fill();g.lineWidth=2.5;g.strokeStyle=ink;g.stroke()
 }
 const live=p.q[0]?.live,q=live?.manual484?door:p;
 g.translate(cl(X(q.x),ox+12,ox+W*s-12),cl(Z(q.z),oz+12,oz+D*s-12));g.rotate(live?.manual484?live.face:p.a);
 g.beginPath();g.moveTo(0,-16);g.lineTo(11,12);g.lineTo(0,7);g.lineTo(-11,12);g.closePath();
 g.shadowBlur=night*8;g.shadowColor=mint;g.lineWidth=6;g.strokeStyle=ink;g.stroke();g.fillStyle='#f4fffb';g.fill();g.lineWidth=3;g.strokeStyle=mint;g.stroke();g.restore()
}
