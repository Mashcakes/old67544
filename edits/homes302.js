// 11 × 8 occupied tiles, with a reserved entry at column 6. Bedrooms have
// genuine doors; the workstations and laundry equipment are ordinary items.
const homes302=[
 {name:'Lakeview co-op',room:'Two equal bedrooms with their own desks, a shared galley, laundry and a common lounge.',tone:[4,4],zones:[[0,5,3,7,5],[4,0,6,1,2],[0,0,3,3,3],[7,0,10,3,3]],spec:[
  'bed@0,0 mirror@2,0 desk@0,3,2 lamp@2,3 wall@3,0,1 wall@3,1,1 door@3,2,1 wall@3,3,1 wall@0,4 wall@1,4 wall@2,4 wall@3,4',
  'bed@9,0 mirror@8,0 desk@9,3,2 lamp@8,3 wall@7,0,1 wall@7,1,1 door@7,2,1 wall@7,3,1 wall@7,4 wall@8,4 wall@9,4 wall@10,4',
  'fridge@4,0 stove@5,0 sink@6,0 table@4,4 washer@0,5 wall@3,5,1 door@3,6,1 wall@3,7,1 toilet@0,7,2 shower@1,7,2 sink@2,7,2',
  'tv@10,5,1 sofa@7,5,3 rug@8,5 plant@10,7 shelf@4,7,2'].join(' ')},
 {name:'Cedar craftsman',room:'A private bedroom off the garden side, a workbench, space to paint and a separate writing desk.',tone:[3,1],zones:[[0,0,3,2,2],[4,0,7,1,4],[7,3,10,7,0]],spec:[
  'shower@0,0 toilet@1,0 sink@2,0 wall@3,0,1 wall@3,1,1 wall@0,2 wall@1,2 door@2,2 wall@3,2',
  'fridge@4,0 stove@5,0 sink@6,0 washer@7,0 table@4,2 plant@8,0 shelf@10,0 yoga@9,2',
  'wall@7,3 wall@8,3 wall@9,3 wall@10,3 wall@7,4,1 door@7,5,1 wall@7,6,1 wall@7,7,1 bed2@9,6,2 mirror@10,4,1 lamp@8,7',
  'bench@0,3 easel@0,5,3 desk@0,7,2 tv@3,4 rug@3,5 sofa@3,7,2 lamp@2,7'].join(' ')},
 {name:'Mesa ranch',room:'A family bedroom and nursery face a quiet reading room. The eat-in kitchen opens to a wide living area.',tone:[1,4],zones:[[7,0,10,2,5],[0,5,2,7,2],[0,0,3,3,1]],spec:[
  'bed2@0,0 lamp@2,0 mirror@0,2,3 crib@0,3,2 wall@3,0,1 wall@3,1,1 wall@3,2,1 door@3,3,1 wall@0,4 wall@1,4 wall@2,4 wall@3,4',
  'desk@4,0 shelf@6,0 wall@4,2 wall@5,2 door@6,2 wall@7,2 wall@7,0,1 wall@7,1,1 wall@8,2 door@9,2 wall@10,2 shower@10,0 toilet@9,0 sink@8,0',
  'fridge@0,7,2 stove@1,7,2 sink@2,7,2 washer@3,7,2 table@1,5 tv@7,4 rug@7,5 sofa@7,7,2 plant@10,7 lamp@9,7 stereo@6,7,2'].join(' ')},
 {name:'Citrus casita',room:'A compact one-bedroom with a tiled wet room, a corner workstation and an open dining area.',tone:[0,1],zones:[[8,0,10,3,2],[4,0,7,1,4],[0,0,3,3,0]],spec:[
  'bed@0,0 lamp@2,0 mirror@0,2,3 wall@3,0,1 wall@3,1,1 door@3,2,1 wall@3,3 wall@2,3 wall@1,3 wall@0,3',
  'fridge@4,0 stove@5,0 sink@6,0 washer@7,0 table@5,2 wall@8,0,1 wall@8,1,1 wall@8,2,1 wall@8,3 door@9,3 wall@10,3 shower@10,0 toilet@9,0 sink@10,2,1',
  'sofa@0,5,3 rug@1,5 tv@3,5,1 desk@8,7,2 shelf@10,7,2 plant@10,4 lamp@0,4'].join(' ')}
];
