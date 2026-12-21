function estateMesh67(l,height){
 const {gate:g,pool:t,rural,i}=l.villa,{x,z,w,d}=l.bounds,s=l.v,face=z+s*d*.5;
 const cream=rural?'#f5e4c8':'#ecc094',trim=rural?'#414b51':'#784538',metal=rural?'#2a4246':'#604542',pane=rural?'#557886':'#765961';
 const block=(x,z,w,h,d,c)=>{box(x,.014,z,w,h,d,c);propBounds(x,z,w,d,h)};
 tr();const top=Math.max(height+.42,8.53);
 if(height<7){box(x,height+.32,z,w-.22,top-height-.34,d-.22,cream);box(x,top,z,w+.64,.34,d+.77,trim)}
 if(height<11&&rural)tapered(x,top+.32,z,w+.65,2.29,d+.72,w*.62,.84,trim);
 if(!rural){box(x,top+.23,z,w+.88,.29,d+.81,cream);for(let j of [-1,1])box(x+j*(w/2-.67),top+.3,z,1.01,.71,d+.29,cream)}
 for(const side of [-1,1]){
  const a=z+side*d*.5;
  if(height<7)for(let j=-2;j<=2;j++){
   box(x+4.4*j,5.69,a-side*.073,2.49,1.9,.08,metal);box(x+4.4*j,5.79,a,2.34,1.66,.062,pane,j===i-2?2:0);
   box(x+4.4*j,5.79,a+side*.04,.083,1.66,.075,cream);box(x+4.4*j,5.62,a+side*.14,2.75,.114,.43,cream)
  }
  for(let j of [-1,1]){
   const px=x+(w*.5-.73)*j;
   box(px,.051,a,.88,top,.92,cream);box(px,.21,a+side*.21,.53,top-.38,.82,trim);
   for(let y of [2,5.86])box(px,y,a+side*.68,.23,.74,.14,'#ffecb5',.87)
  }
 }
 box(x,3.91,face+s,9.05,.29,3.36,cream);box(x,4.15,face+s*2.55,9.08,.071,.27,trim);
 for(let j=-7;j<8;j++)box(x+j*.61,4.19,face+s*2.57,.057,.92,.057,metal);
 box(x,5.09,face+s*2.57,9.08,.085,.09,metal);
 box(g.x,.08,face+s*.26,4.91,2.86,.27,metal);for(let j=0;j<9;j++)box(g.x,.16+j*.305,face+s*.42,4.6,.252,.08,j===7?pane:trim);
 for(const j of [-1,1]){
  block(x+j*18.23,(g.z+center(l.j)+s*.5)/2,.29,1.56,45.65,cream);
  block(g.x+j*3.18,g.z,.54,2.42,.55,cream);box(g.x+j*3.18,2.4,g.z,.49,.33,.49,'#ffe4a6',.77);
  block(x+j*1.61,g.z,.38,1.57,.36,cream)
 }
 const fill=(a,b)=>{if(b-a<.3)return;const X=(a+b)/2;block(X,g.z,b-a,1.35,.31,cream);box(X,1.36,g.z,b-a,.081,.42,metal);box(X,.23,g.z-s*.43,b-a,.81,.69,rural?'#497158':'#75674c')};
 fill(x-18.17,g.x<x?g.x-3.37:x-1.62);fill(g.x<x?g.x+3.37:x+1.6,g.x<x?x-1.6:g.x-3.37);fill(g.x<x?x+1.6:g.x+3.37,x+18.17);
 const pX=x+(g.x>x?-1:1)*8.36;
 tr(pX,g.z+s*.2,s<0?PI:0);box(0,.52,0,8.34,.72,.16,trim);facadeType(0,.894,.092,l.villa.group.toUpperCase(),7.81,.48,'#ffe1ab',.65);
 tr();block(x,center(l.j)+.35*s,36.27,1.66,.19,cream);
 flat(x,.051,t.z,29.3,6.5,rural?'#d9b692':'#d7b198');flat(x,.058,t.z,t.w*2+.94,t.d*2+.92,'#fff3d8');flat(x,.064,t.z,t.w*2,t.d*2,'#29969e');
 for(let j=0;j<6;j++)flat(x,.069,t.z+(j-2.5)*.755,t.w*2-.23,.049,'#26838e');
 for(const j of [-1,1]){
  block(x-12.5,t.z+j*1.61,2.7,.32,1.13,trim);box(x-12.5,.33,t.z+j*1.61,2.68,.17,1.06,'#fff1d0');
  box(x-13.52,.46,t.z+j*1.61,.64,.22,1.05,l.col)
 }
 block(x-13.5,t.z,.12,2.48,.13,metal);cylinder(x-13.5,2.47,t.z,2.02,.62,i%2?'#ed8945':'#009990',10,.18);
 for(let j of [-1,1]){flat(x+j*14.13,.039,z,2.26,d+9,'#c3a984');for(let a=-2;a<=2;a++)flat(x+j*14.13,.045,z+2.15*a,1.64,1.86,'#e0ceae')}
 tr()
}
function yardsLive67(){
 if(p.x>-1410&&p.z>-1410)return;tr();
 for(const l of estates67){const t=l.villa.pool,g=l.villa.gate,c=car();
  if(dist(l,p)>92)continue;
  const up=c&&opens67(l,c)?cl((14-dist(g,c))*.144,0,1):0,rad=up*1.47,k=Math.sign(g.x-l.x);
  for(let j=0;j<8;j++){const end=n=>[g.x+k*(-2.96+n*.74*cos(rad)),.98+n*.74*sin(rad),g.z];link(end(j),end(j+1),.079,j%2?'#e0bd6a':'#274241',.079,5)}
  if(visible(t,9))for(let i=0;i<17;i++)flat(t.x+sin(i*1.73+worldTime*.66)*5.6,.08,t.z+cos(i*5.12+worldTime*.63)*2.15,.66+.42*cos(i+worldTime),.05,'#83e1dc');
  if(yardParty67(l))for(let j=-6;j<=6;j++){const z=t.z-l.v*3.06;box(t.x+j*1.71,2.77,z,1.78,.03,.04,'#473633');box(t.x+j*1.71,2.61,z,.11,.19,.14,j%2?'#eca4ed':'#ffe59e',1)}
 }
}
function landing67(l){
 if(!l.up67&&!l.parent67)return;tr();const x=l.parent67?-.03:.01,z=door.z+.43;
 for(let i=0;i<4;i++)box(x,.043+i*.054,z+.1*i,1.17,.064,.115,i%2?'#986b49':'#c49260');
 if(camMode!==1&&camMode!==0)return;
 for(let j of [-1,1])box(x+j*.602,0,z+.11,.055,1.02,.061,'#c19465');
 if(CAM.eye[2]<z){tr(x,z+.14,PI);box(0,2.23,0,1.55,.451,.15,'#30383c');facadeType(0,2.45,.091,l.up67?'STAIRS • 2F':'STAIRS • 1F',1.36,.19,'#ffde9b',.59);tr()}
}
function estateMap67(ctx,s,x,z,rad){
 if(s<.78)return;
 for(const l of estates67){if(abs(x-l.x)>rad+55||abs(z-l.z)>rad+55)continue;const t=l.villa.pool;
  ctx.fillStyle='#96d6c4';ctx.fillRect(t.x-6.87,t.z-2.83,13.74,5.66);ctx.fillStyle='#19828d';ctx.fillRect(t.x-6.48,t.z-2.39,12.96,4.78);
  ctx.strokeStyle='#cfb17a';ctx.lineWidth=.6;ctx.strokeRect(t.x-18.23,center(l.j)+l.v*.36,36.46,l.v*45.84)
 }
}