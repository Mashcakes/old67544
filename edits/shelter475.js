// What rain sounds like indoors depends on what is overhead and how much
// glass faces the street. Sheet-metal sheds drum, shopfronts patter at the
// front, halls built to be quiet let almost nothing through, and at home it
// is the windows. The sound comes from the street side of the room: it is
// placed by where the door is from where the player stands and looks, and
// it is louder close to that wall. [level, pitch of the bed, drop pitch scale]
const roofs475={
 shed:[1.5,540,.42,'warehouse depot workshop export harbor boathouse fieldhouse service forecourt race taxi north outpost orchard garden'],
 front:[1,1211,1,'diner cafe market bodega salon outfit laundry dealer arcade pawn bank agency commons post paint gym office union chapter terrace annex'],
 quiet:[.2,760,.6,'theater library stacks broadcast studio club benchHall county station clinic labs exhibit beacon arts college'],
 rooms:[.78,1211,1,'home residence loft motel suite dorm shelter walt']
};
const roofOf475=new Map(Object.entries(roofs475).flatMap(([kind,row])=>row[3].split(' ').map(name=>[name,kind])));
function shelter475(e,glass){
 const l=e.loc,kind=roofOf475.get(l.template)||'front',[level,pitch,drop]=roofs475[kind];
 // Home keeps its own figures: an open window changes them and is already modelled.
 const base=e.home?glass:glass*level;
 const door=roomFurniture().find(f=>f.k==='door'),at=door&&furnPos(door);
 if(!at)return {kind,level:base,pitch,drop,pan:-.14,near:.5};
 const near=cl(1-dist(at,p)/11,0,1),turn=sin(angle(p,at)-camYaw);
 // A shed roof is overhead everywhere; glass is on one wall.
 const spread=kind==='shed'?.35:1;
 return {kind,pitch,drop,near,level:base*(kind==='shed'?.8+.2*near:.45+.55*near),pan:cl(turn*(.25+.6*near)*spread,-.9,.9)}
}
