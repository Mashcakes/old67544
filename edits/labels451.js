let mask451=null;
function clear451(x,y,w,h){
 if(w>W-6||y+h+5>H)return;
 if(!mask451){
  mask451=[];
  for(const id of ['status','tr','rate','state443','radar-btn','maneuver389','trip389','speed','mood','shortcuts','helpbar','nav','incoming','street-caption','dialogue','touch-buttons','stick']){
   const el=$(id);if(!el||el.hidden)continue;
   const b=el.getBoundingClientRect();
   if(b.width&&b.height&&getComputedStyle(el).visibility!=='hidden')mask451.push(b)
  }
 }
 const half=w/2+7;
 const open=k=>!mask451.some(b=>y-6<b.bottom&&y+h+10>b.top&&k-half<b.right&&k+half>b.left);
 if(open(x))return x;
 // Only slide as far as the pointer can still point to the same subject.
 let nearest=null,gap=Math.min(48,w/2-7);
 for(const b of mask451){
  for(const k of [b.left-half,b.right+half]){
   if(k<w/2+3||k>W-w/2-3||abs(k-x)>gap||!open(k))continue;
   nearest=k;gap=abs(k-x)
  }
 }
 return nearest
}