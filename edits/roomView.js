const perspectives=['3rd person','1st person','Top down','Interior'];
let returnView=0,roomViewLot='';
function syncPerspective(){
 if(!playing||watching||!p)return;
 const id=p.lot||'';if(roomViewLot===id){if(!id&&camMode===3)camMode=0;return}
 if(id){if(!roomViewLot)returnView=camMode===3?0:camMode;camMode=3}
 else camMode=returnView;
 roomViewLot=id;camZoom=1;camPitch=.224;camHold=0;hudTimer=0
}
function changePerspective(){
 syncPerspective();camMode=(camMode+1)%(p.lot?4:3);camZoom=1;camHold=0;
 camYaw=p.lot&&camMode>=2?0:car()?.a??p.a;camPitch=p.lot&&camMode===0?.36:.24;
 toast(perspectives[camMode]+' camera');hudTimer=0
}
function roomEye(q){
 const m=q?.elapsed?routinePoseAt(p,q):null;
 const y=m?.kind==='rest'?1.08:cl(1.59*p.f.height+heelGain(p.f)*.01+(m?(m.y||0)+(m.drop||0)-.14*abs(m.tilt||0):0),.66,2.24);
 const focus=m&&!q.manualCam&&camHold<=0&&!lookOn()&&opt.autocam&&q.station;
 if(m&&camHold>0)q.manualCam=true;
 const pos=m||p,at=focus&&furnPos(q.station),yaw=at?camYaw+ad(camYaw,angle(pos,at))*m.ease:camYaw;
 const bob=runAnim&&!m&&opt.shake?.017*sin(walkPhase*2)*runAnim:0;
 camera({x:pos.x,y:y+bob,z:pos.z},yaw,cl(camPitch-.21+(at?.15*m.ease:0),-.49,.78),.012,1.5*cl(1/camZoom,.8,1.43))
}
function interiorView(){
 const q=p.q[0];if(camMode===1)return roomEye(q);
 if(camMode===0){
  const a=q?.elapsed?routinePoseAt(p,q):p;
  const pitch=cl(camPitch,.08,.81),y=1.25+Math.min(0,a.drop||0)*.67,dx=-sin(camYaw)*cos(pitch),dz=cos(camYaw)*cos(pitch);
  let len=4.5*camZoom,up=pitch;
  // Keep the follow camera out of tall furniture. Outer walls are cut away.
  for(const item of roomFurniture()){
   const h=objectHeight(item);if(h<1.23||item.k==='rug')continue;
   const f=furnPos(item),[w,d]=furnSize(item);
   for(let r=.61;r<len;r+=.2){
    if(y+sin(pitch)*r>h+.19)break;
    if(abs(a.x+dx*r-f.x)<w*TILE*.5+.09&&abs(a.z+dz*r-f.z)<d*TILE*.5+.09){
     if(r>2.4)len=r-.27;else up=Math.max(up,.77);break
    }
   }
  }
  return camera({x:a.x,y,z:a.z},camYaw,up,len,1.7)
 }
 if(camMode===3&&focusRoutine())return;
 const wide=cl(1.4/Math.max(.6,W/H),1,1.72);
 camera({x:p.x*.2,y:.45,z:p.z*.18},camYaw,camMode===2?1.42:lookOn()?cl(camPitch+.59,.38,1.18):.79,12.8*wide*camZoom,1.78)
}
function insideCeiling(w,d,col,theme){
 const club=theme==='club';box(0,3.035,0,w,.12,d,club?'#392d4e':'#e4ddcc');
 for(let x of [-w*.235,w*.235])for(let z of [-d*.24,d*.24]){
  box(x,2.987,z,1.43,.05,.5,tint(col,.75));box(x,2.97,z,1.3,.026,.39,club?'#dc82ed':'#fff5d7',.92)
 }
 for(const s of [-1,1]){box(s*(w*.5-.08),0,0,.09,.15,d,tint(col,.61));box(0,0,s*(d*.5-.08),w,.15,.09,tint(col,.61))}
 tr(0,d*.5-.15,PI);box(0,0,0,1.41,2.48,.128,tint(col,.42));box(0,.022,.078,1.26,2.35,.08,'#726052');box(.49,1.05,.156,.18,.062,.111,'#f0c97d');box(0,2.56,.04,.74,.25,.1,'#28725c');facadeType(0,2.74,.109,'EXIT',.58,.146,'#ecffe8',.7);tr()
}
