// Facing is the normal opposite the back rail in the local frame.
function seatPose370(x,z,s,k){
 const u=8.16*s,v=5.09*k;
 return {x:x+u,z:z+v,yaw:Math.atan2(-u,v)}
}
function fountainSeat370(x,z,s,k){
 const q=seatPose370(x,z,s,k);
 tr(q.x,q.z,q.yaw);
 flat(0,.029,0,3.32,1.12,'#a9a48a');
 streetBench(0,0,3,.72,1);
 for(const t of [-1,1]){
  box(t*1.31,.516,0,.076,.17,.08,'#514940');
  box(t*1.31,.683,-.012,.082,.067,.59,'#514940')
 }
 tr()
}
function platePlan370(l,w,h,word){
 const retail=l.retail357;
 const bottom=3.324,high=Math.min(retail?1.06:1.257,h-bottom-.34);
 if(!word||high<.46)return;
 // Municipal columns frame (rather than cover) the name; tall letters and the
 // cap strip stay entirely between the lintel and the stone entablature.
 const span=l.agency?w*.29-1.02:retail?w*.63:w*.78;
 const wide=Math.min(span,Math.max(7.93,word.length*(retail?.71:.94))),front=.474;
 if(wide<1.4)return;
 return {wide,high,bottom,front}
}
function fascia370(l,w,h,title,col){
 // The retail directory is populated once all street addresses exist.
 if(['market','bodega','harbor','mercado','saltMarket'].includes(l.id))return;
 const plate=l.plate370=platePlan370(l,w,h,title);if(!plate)return;
 const {bottom,high,wide,front}=plate;
 box(0,bottom,.254,wide,high,.44,col);
 box(0,bottom+high,.278,wide+.072,.065,.449,l.col,.37);
 facadeType(0,bottom+high*.503,front+.023,title,wide-.41,Math.min(high*.629,wide*.17),'#fff4db',.76)
}
function placeRetail370(){
 for(const row of FACE87.values())for(const {l,w,h} of row)if(l.retail357)l.plate370=platePlan370(l,w*2,h,l.retail357.name)
}