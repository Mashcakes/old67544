let grade88=null;
function markRamp88(e,at,exit=false){
 const q=expressPoint88(e,at),h=rise88(nearEnd88(e,at)),steel='#8a9a9f';
 tr(q.x,q.z,e.a,h);
 const y=5.51,sign=exit?'#286a59':'#146053',w=6.28;
 box(-2.22,-.08,0,.147,y+1.4,.141,steel);box(0,y+1.49,0,w,.16,.127,steel);
 box(0,y-.33,.08,w,1.966,.16,'#667677');box(0,y-.33,.164,w,1.966,.056,'#dfebd9');box(0,y-.266,.203,w-.136,1.836,.021,sign);
 box(-2.19,y+.051,.202,1.28,1.18,.052,'#ebebd5');box(-2.19,y+1.011,.234,1.28,.234,.04,'#e4533c');facadeType(-2.19,y+.544,.272,String(e.sr),.89,.56,'#15305d',.38);
 facadeType(.65,y+.986,.224,e.end.toUpperCase(),4.12,.468,'#faffee',.8);
 facadeType(1.01,y+.186,.232,exit?'EXIT   30':'EXPRESS',3.17,.418,'#fff1bf',.89);
 link([-1.12,y-.14,.224],[-1.12,y+.451,.224],.04,'#fffeea',.038,4);for(const side of [-1,1])link([-1.12,y+.46,.224],[-1.12+.22*side,y+.229,.224],.047,'#fffeea',.04,4);
 tr()
}
function skySpan88(e){
 const L=e.span88,steps=Math.ceil((L-24)/3.12),n=steps%2?steps+1:steps;
 const cross=(t,k,h=0)=>{const r=k+bend88(e,t);return [e.x+t*e.dx-r*e.dz,rise88(nearEnd88(e,t))-.063+h,e.z+t*e.dz+r*e.dx]};
 const roadPoint=(x,a)=>[e.x+x*e.dx-a*e.dz,e.z+x*e.dz+a*e.dx];
 // Disjoint, short chunks let the overhead camera cut the roof away without
 // also cutting away the surface street and pillars seen from below.
 for(let i=0;i<n;i++){
  const s=12+i*(L-24)/n,t=12+(i+1)*(L-24)/n,m=nearEnd88(e,(s+t)/2),u=width88(nearEnd88(e,s)),v=width88(nearEnd88(e,t));
  const face=(r,q,y,h,c,g=0,j=r,k=q)=>quad(cross(s,r,y),cross(s,q,h),cross(t,k,h),cross(t,j,y),c,1,g);
  face(-u,u,0,0,'#414351',0,-v,v);face(-u,u,-.58,-.58,'#535564',0,-v,v);
  for(const side of [-1,1]){
   const a=side*u,b=side*v;
   face(a,a,-.62,.62,'#9c9791',0,b,b);face(a,a-side*.19,.62,.62,'#c2bbb0',0,b,b-side*.19);
   face(a-side*.19,a-side*.19,0,.62,'#9d9894',0,b-side*.19,b-side*.19);
   face(a-side*.49,a-side*.6,.035,.035,'#e6e1d1',.23,b-side*.49,b-side*.6);
   face(side*.428,side*.554,.03,.03,'#efbf66',.22);
   if(m>142&&i%3===0)face(3.932*side,4.08*side,.044,.044,'#e7e3cf',.25);
   if(m>16){face(side*.186,side*.186,.01,.739,'#89878b');if(i%5===1){const p=cross(s,a-side*.13,.597);tr();box(...p,.126,.082,.17,'#ffc872',.79)}}
   if(m>118&&i%7===1)face(a-side*.203,a-side*.203,.18,.614,'#afada1',0,b-side*.203,b-side*.203);
   if(m>139&&i%9===3){
    const spot=cross(s,a-side*.118,.52);tr(spot[0],spot[2],e.a,spot[1]);
    box(0,0,0,.108,4.98,.114,'#4d5961');link([0,4.9,0],[-1.34*side,5.53,0],.073,'#626668',.068,5);
    box(-1.57*side,5.46,0,.916,.11,.36,'#51575b');box(-1.57*side,5.422,0,.784,.041,.285,'#ffeab9',1);tr()
   }
  }
  if(m>16)face(-.186,.186,.741,.741,'#c7beb0');
  if(i%27===26||i===n-1){const [x,z]=roadPoint(s,0);tr();chunks.push({x,z,sky:e.deck88,m:finishMesh()})}
 }
 for(const l of [e,edges88[e.deck88*2-1]]){
  for(const [at,label] of [[14.72,''],[64,'40'],[134,'50'],[L-118,''],[L-82,'40']]){
   const pt=expressPoint88(l,at),d=nearEnd88(e,at),right=width88(d)-lane88(d)-.084;
   if(!label)markRamp88(l,at,at>L/2);
   else{
    tr(pt.x,pt.z,l.a,rise88(d));box(right,.28,0,.083,2.65,.083,'#969b9c');box(right,1.8,0,.953,1.17,.137,'#849093');box(right,1.8,.068,.953,1.17,.02,'#f1e8dd');facadeType(right,2.71,.098,'LIMIT',.701,.182,'#302d32',.21);facadeType(right,2.191,.098,label,.686,.55,'#302d32',.12)
   }
   tr();chunks.push({x:pt.x,z:pt.z,sky:e.deck88,placard:true,m:finishMesh()})
  }
 }
 for(const t of [57,L-57]){
  const [x,z]=roadPoint(t,0);addSolid(x,z,e.dx?83:8.55,e.dx?8.55:83,4.54,'scenery');
  for(let k=-40;k<=40;k+=2){const [X,Z]=roadPoint(t+k,0),h=rise88(nearEnd88(e,t+k));tr(X,Z,e.a);box(0,-.086,0,8.65,Math.max(.1,h-.57),2.012,'#888281')}
 }
 for(let k=1;k*SPAN<L-SPAN-1;k++)for(const j of [23,57,91]){
  const [x,z]=roadPoint(k*SPAN+j,0);tr(x,z,e.a);tapered(0,-.071,0,1.17,5.67,2.16,.984,1.84,'#817f80');tapered(0,5.53,0,1,1.346,1.89,10.67,1.87,'#9a9290');box(0,6.85,0,12.88,.418,1.922,'#93918e');propBounds(0,0,1.16,2.14,5.62);
  flat(0,-.012,0,1.359,4.69,'#b7a491');box(0,.071,0,1.24,.412,2.27,'#b0a59c');box(0,.91,0,1.145,.248,2.17,'#e2b85d',.4)
 }
 tr();chunks.push({x:e.x,z:e.z,m:finishMesh()})
}
function cutDeck88(f,c){
 if(f.placard&&!watching&&dist(f,p)>170)return true;
 if(!f.sky||watching||c?.deck88||CAM.eye[1]<5.83)return false;
 const e=belt88[f.sky];return abs(acrossLeg(e,p))<11.7&&nearEnd88(e,at88(e,p.x,p.z))>0
}
function buildBelt88(){
 for(const e of belt88.slice(1))skySpan88(e);
 for(const row of beltStops88){const [id,n,i,j,sr,via]=row;
  spot(id,'SR '+sr+' · '+n,i,j,-47.83,-43.72,'life',String(sr),via+' ramps',true);
  const l=L[id],t=freeMarker88(l);Object.assign(l,t,{belt88:row,col:'#6ddab2',short:via})
 }
}
function freeMarker88(l){
 for(const k of [0,2,4,6,9,11])if(!solid(l.x,l.z+k,.765))return {x:l.x,z:l.z+k};return coords(l)
}
function mapBelt88(ctx,s,big,cx,cz,w){
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 for(const e of belt88.slice(1)){
  if(abs((cx-e.x)*e.dz-(cz-e.z)*e.dx)>w*.78+13)continue;
  ctx.beginPath();ctx.moveTo(e.x,e.z);ctx.lineTo(road(e.I),road(e.J));
  for(const [r,col] of [[18,'#352f39'],[13,'#e5b057'],[1.35,'#916a4b']]){if(!big&&r<2)continue;ctx.lineWidth=r===1.35?r:Math.max(r,(r>14?9:6)/s);ctx.strokeStyle=col;ctx.stroke()}
  if(big&&s>.36){const x=e.x+e.dx*e.span88*.566,z=e.z+e.dz*e.span88*.566;
   ctx.save();ctx.translate(x,z);ctx.scale(1/s,1/s);ctx.fillStyle='#f6e9c4';ctx.beginPath();ctx.roundRect(-15,-14,30,27,[3,3,10,10]);ctx.fill();ctx.fillStyle=e.sr===26?'#356894':'#287665';ctx.beginPath();ctx.roundRect(-13,-12,26,23,[2,2,9,9]);ctx.fill();ctx.fillStyle='#f7f4ed';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='800 16px Arial';ctx.fillText(e.sr,0,0);ctx.restore()
  }
 }
 ctx.restore()
}