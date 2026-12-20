// Tile coordinates, pocket doors and purchase costs all use Build & Buy.
const suites329=[
 {name:'Laurel suite',room:'A deep tub, separate shower and mirrored basin share a tiled bathroom. The laundry sits outside by the desk.',tone:[4,1],zones:[[7,0,10,4,5],[4,0,6,2,4],[0,0,3,3,3]],spec:[
  'bed2@0,0 lamp@2,0 mirror@0,2,3 wall@3,0,1 wall@3,1,1 wall@3,2,1 wall@3,3 wall@0,3 wall@1,3 door@2,3',
  'fridge@4,0 stove@5,0 sink@6,0 table@4,2 wall@7,0,1 door@7,1,1 wall@7,2,1 wall@7,3,1 wall@7,4 wall@8,4 wall@9,4 wall@10,4',
  'toilet@8,0 shower2@9,0 shower@8,3,2 sink@10,2,1 plant@10,3',
  'tv@0,4 rug@0,5 sofa@0,7,2 lamp@2,7 shelf@3,7,2 washer@6,7,2 desk@8,7,2 lamp@10,7'].join(' ')},
 {name:'Willow share',room:'Two bedrooms with wardrobes, a shared desk and two private shower rooms. Both bathrooms open onto the hall.',tone:[1,0],zones:[[0,5,3,7,2],[7,5,10,7,5],[0,0,3,3,3],[7,0,10,3,3],[4,0,6,1,4]],spec:[
  'bed@0,0 lamp@2,0 mirror@0,2,3 wall@3,0,1 door@3,1,1 wall@3,2,1 wall@0,3 wall@1,3 wall@2,3 wall@3,3',
  'bed@9,0 lamp@8,0 mirror@10,2,1 wall@7,0,1 door@7,1,1 wall@7,2,1 wall@7,3 wall@8,3 wall@9,3 wall@10,3',
  'fridge@4,0 stove@5,0 sink@6,0 desk@6,2,1 tv@4,5,3 sofa@6,5,1 washer@4,2,3 plant@6,7',
  'wall@0,5 door@1,5 wall@2,5 wall@3,5 wall@3,6,1 wall@3,7,1 shower@0,7,2 toilet@1,7,2 sink@2,7,2',
  'wall@7,5 wall@8,5 door@9,5 wall@10,5 wall@7,6,1 wall@7,7,1 sink@8,7,2 toilet@9,7,2 shower@10,7,2'].join(' ')}
];
function wet329(f){return !!f&&!f.prop&&['shower','shower2','sink','toilet','washer'].includes(f.k)}
function face329(fs,f){
 const [w,h]=furnSize(f),r=f.r;
 for(let n=0;n<(r%2?h:w);n++){
  const x=f.i+(r===1?-1:r===3?w:n),z=f.j+(r===0?h:r===2?-1:n);
  if(x<0||x>=COLS||z<0||z>=ROWS)continue;
  const other=ref262(fs,x+z*COLS);if(!other||floorPass(other))return true
 }
 return false
}
function washZone329(f,fs=roomFurniture()){
 if(!f||!fs.includes(f))return;
 const zone=room263(fs,tile262(f));
 if(zone?.name==='Bathroom'&&zone.cells.size<=24)return zone.cells
}
function basin329(f){return f?.k==='sink'&&backed217(f)&&!!p?.lot&&!!washZone329(f)}
function glass329(f){return f?.k==='sink'&&!f.bare217&&basin329(f)}
