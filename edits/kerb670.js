// 670 · What stands on the sidewalk keeps out of driveways. A bus stop takes
// up its shelter and, where there is one, the subway lift beside it. A garage
// is put on the side of the house that is clear of both, checked on both
// sides, and a street lamp moves along the curb until it is out of the way.
function stopSpan670(l){
 const s=l.z>center(l.j)?1:-1,rail=platform134(hubId134(l)),a=l.x-s*(rail?6.6:2.45),b=l.x+s*2.75;return [Math.min(a,b),Math.max(a,b)]
}
const atStop670=(x,half,curb)=>places.some(l=>{if(!l.id.startsWith('bus')||abs(l.z-curb)>=13)return false;const [a,b]=stopSpan670(l);return x+half>a&&x-half<b});
let lamps670=[];
function flushLamps670(i,j){
 const run=run94(i,j,false),list=lamps670;lamps670=[];
 for(const {x,z,a} of list){
  const base=z-shift94(run,x-road(i)),bad=X=>{const Z=base+shift94(run,X-road(i));return aprons.some(b=>abs(b.curb-Z)<7&&abs(b.x-X)<b.width216*.5+.7)||places.some(l=>l.id.startsWith('bus')&&abs(l.z-Z)<5&&X>stopSpan670(l)[0]-.7&&X<stopSpan670(l)[1]+.7)||solid(X,Z,.4)};
  let X=x;for(const d of [0,-3,3,-5,5,-7,7,-9,9,-12,12])if(!bad(x+d)){X=x+d;break}
  lamp3(X,base+shift94(run,X-road(i)),a)
 }
}
// A car saved in one of the driveways that moved comes along with it.
function follow670(g){
 for(const b of aprons)if(b.was670!=null)for(const c of g.cars)if(c.own&&!c.removed&&!c.stored&&abs(c.x-b.was670)<b.width216*.5+.2&&abs(c.z-b.z)<4.6)c.x+=b.x-b.was670
}
