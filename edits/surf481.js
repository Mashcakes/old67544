// Surf by distance, direction and what is in the way. Before, the sea was
// silent 18 m from the water and silent in every building, including the
// ones on the sand. Now:
//  · it carries inland, falling with distance and losing its hiss first, so
//    two blocks back it is a low wash and by about 260 m it is gone;
//  · a building between the listener and the water takes most of it away;
//  · it comes from where the water is. Near the south-east corner the east
//    and south shores are weighed against each other;
//  · inside a seafront building a little comes through the street door,
//    from the door's side, louder close to it. Elsewhere indoors: nothing.
const cover481={x:1e9,z:1e9,t:-9,v:1};
function shore481(at,east){
 const gap=shoreAt(alongCoast(at),east)-(east?at.x:at.z);
 if(gap>260)return {gap,level:0};
 const near=easeBody(cl((18-gap)/16,0,1)),carry=.55/(1+(Math.max(0,gap)/38)**2)*cl((260-gap)/60,0,1);
 return {gap,level:Math.max(near,carry)}
}
function surf481(loc,room){
 const out={level:0,hiss:0,pan:0,tone:1};
 const lot=room&&L[room],at=lot?entry214(lot):loc;
 if(!at||room&&!lot)return out;
 const e=shore481(at,true),s=shore481(at,false),sum=e.level+s.level;
 if(sum<.004)return out;
 const main=e.level>=s.level?e:s,east=main===e,gap=Math.max(0,main.gap);
 let level=Math.max(e.level,s.level),hiss=cl(1-gap/70,0,1)**2,tone=mix(1,.56,cl(gap/200,0,1));
 let pan=(cos(camYaw)*e.level+sin(camYaw)*s.level)/sum*mix(.71,.9,cl(gap/90,0,1));
 if(room){
  // Through the street door only, and only if the building faces the water.
  if(gap>90)return out;
  const door=roomFurniture().find(f=>f.k==='door'),d=door&&furnPos(door),near=d?cl(1-dist(d,p)/11,0,1):.4;
  level*=.2*(.35+.65*near);hiss=0;tone*=.62;pan=d?cl(sin(angle(p,d)-camYaw)*(.25+.6*near),-.9,.9):0
 }else if(gap>6){
  // Is there a wall between here and the water? Checked a few times a second.
  const m=cover481;
  if(worldTime<m.t||worldTime-m.t>.4||abs(at.x-m.x)+abs(at.z-m.z)>2){
   const reach=Math.min(gap,48),to=east?{x:at.x+reach,z:at.z}:{x:at.x,z:at.z+reach};
   m.v=clearLine(at,to,.35)?1:.38;m.x=at.x;m.z=at.z;m.t=worldTime
  }
  if(m.v<1){level*=m.v;hiss*=.2;tone*=.72}
 }
 out.level=level;out.hiss=hiss;out.pan=pan;out.tone=tone;return out
}
