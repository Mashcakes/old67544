// Each street follows the same chainage as the existing city survey. The
// fourth argument, when present, is the opposite bend of a dogleg street.
for(const [name,v,axis,segments] of [
 ['Ashdown Ave',1,-8,[[-5,3.72,.42],[-4,-2.92,.29,2.68],[-3,3.86,.64]]],
 ['Weller Way',1,-6,[[-1,-3.67,.53],[1,2.85,.32,-2.51]]],
 ['Willow Rise',1,-5,[[3,-3.49,.38]]],
 ['Valley Drive',1,-4,[[-3,3.1,.3,-2.64],[-1,3.97,.51]]],
 ['Wharf Lane',1,-1,[[-8,-4.3,.56],[-7,3.68,.39],[-6,-3.37,.32,2.85]]],
 ['Sycamore St',1,1,[[4,-3.66,.53],[5,2.96,.29,-2.61],[6,-3.98,.38]]],
 ['Acorn Way',1,3,[[1,4.18,.64],[2,-3.86,.49]]],
 ['Starlight Dr',1,7,[[4,3.94,.61],[5,-4.02,.38],[6,3.06,.3,-2.87]]],
 // West of the freight depot. Leave the straight median under the SR piers alone.
 ['Banyan Row',0,3,[[-8,-3.74,.36],[-7,-3.63,.51]]],
 ['Merchant Street',0,6,[[-5,3.75,.56],[-4,-3.3,.32,2.3],[-3,3.66,.51]]],
 ['Laurel Street',0,-4,[[-3,-3.78,.42]]],['Sage Street',0,-3,[[-2,4.32,.54]]]
])for(const [k,offset,apex,return152] of segments){
 const i=v?axis:k,j=v?k:axis;
 runs94.set(key94(i,j,v),{i,j,x:road(i),z:road(j),v,name,offset,apex,return152,main:false,renewed152:true})
}
// Keep one vehicle throat, not a back door through the park. A pedestrian
// can continue down either sidewalk. The two junctions are not connected
// in the through graph, so patrols and trips don't plan through bollards.
for(const [i,j,name,end152] of [[-8,-7,'Mulberry Ct',1],[-2,-7,'Herring Ct',-1],[-5,-1,'Lilac Terrace',1],[3,7,'Finch Ct',-1],[7,7,'Pelican Pl',1]]){
 malls94.set(i*32+j,{i,j,x:road(i),z:center(j),name,end152})
}
function bulb152(c){
 const r=malls94.get(street(c.x)*32+idx(c.z));
 if(!r?.end152)return null;
 const x=c.x-r.x,z=(c.z-r.z)*r.end152;
 return z>-SPAN*.5+10&&(z<=-11.6&&abs(x)<4.8||x*x+(z+11.6)**2<7.46**2)?r:null
}
function approach152(i,j,d){
 if(d%2)return true;
 const l=malls94.get(i*32+j-Number(d===2));
 return !l||l.end152===(d===0?1:-1)
}
// The priority crossings of Civic, Grand and the neighborhood markets
// carry a posted restriction. A timing offset creates waves along the
// corridors instead of every signal in the city flipping in one frame.
const postedSet152=new Set([[3,4],[4,5],[5,5],[5,6],[6,5],[6,4],[3,2],[2,2],[2,3],[2,4],[2,5],[-2,-5],[-2,2],[-5,5]].map(([i,j])=>i*64+j));
const posted152=(i,j)=>postedSet152.has(i*64+j);
const phase152=(i,j,time=worldTime)=>time+mod(1.24*i-1.6*j,14);
function brakeLamp152(c,d,dist){
 const lamp=signalColor(c.ix,c.iz,d%2);
 return lamp===0||lamp===1&&dist-11.8-CAR[c.type].l*.5>c.s*c.s*.076+.27
}
const painted152=new Set();
function cycleZone152(q){
 const i=street(q.x),j=street(q.z),x=abs(q.x-road(i)),z=abs(q.z-road(j)),v=x<z;
 const w=v?x:z;if(w<4.58||w>7.08||Math.max(x,z)<13.07)return false;
 return painted152.has(key94(v?i:idx(q.x),v?idx(q.z):j,v))
}
function projection152(c,v){
 const model=CAR[c.type];if(!model||!Number.isFinite(c.a))return 1.84;
 const x=abs(sin(c.a)),z=abs(cos(c.a));return .5*(model.l*(v?z:x)+model.w*(v?x:z))
}