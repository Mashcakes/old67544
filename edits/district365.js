// Ready-to-eat items, in game dollars. Label quantity and pack volume are
// deliberately different: fluid ounces on a tag, liters in a resident's bag.
const pantry365={
 oat16:['Meadow Gold oat drink · 16 fl oz',4,8,38,1,16,'fl oz','carton','#4877ac','Oat'],
 juice64:['Brightwell apple juice · 64 fl oz',12,19,66,2,64,'fl oz','bottle','#b14b32','Apple'],
 appleBag:['Crisp orchard apples · 2 lb',7,36,8,2,32,'oz','bag','#b7343a','Crisp'],
 hummus:['Daybreak hummus & pita · 8 oz',6,31,0,1,8,'oz','cup','#cd8229','Pita'],
 crisps:['Home Run kettle chips · 12 oz',5,23,0,2,12,'oz','bag','#ca642a','Chips'],
 sparkle:['Cloudline lime seltzer · 12 fl oz',2,0,39,1,12,'fl oz','can','#247b74','Lime'],
 grainBox:['Big Field oats · 32 oz',9,51,0,2,32,'oz','box','#955635','Oats'],
 pretzel:['Twisties pretzels · 6 oz',3,21,0,1,6,'oz','bag','#345999','Twist'],
 seedBar:['Field Trip trail mix · 10 oz',6,32,0,1,10,'oz','bag','#3a7050','Trail'],
 pico:['Mesa pico & chips · 9 oz',6,26,7,1,9,'oz','cup','#b73325','Pico'],
 islandSoda:['Sol guava soda · 12 fl oz',3,6,26,1,12,'fl oz','can','#cc4e69','Sol'],
 riceRoll:['Teriyaki rice rolls · 6 ct',9,43,0,1,6,'ct','box','#1a666a','Rolls'],
 icedTea:['Jade jasmine tea · 16 fl oz',3,0,38,1,16,'fl oz','bottle','#598543','Jade'],
 cold16:['Jetty cold brew · 16 fl oz',5,4,18,1,16,'fl oz','bottle','#744336','Jetty'],
 muffin:['Blueberry muffin · 4 oz',4,23,0,1,4,'oz','bag','#6e4985','Berry'],
 bagel4:['Stone Mill sesame bagels · 4 ct',7,47,0,2,4,'ct','bag','#ac6429','Bagels'],
 panini:['Market pesto panini · 9 oz',10,43,0,1,9,'oz','box','#347453','Pesto'],
 pieSlice:['Sunbeam apple pie · 5 oz',5,26,0,1,5,'oz','box','#ba4c2e','Pie']
};
const aisles365=['appleBag juice64 hummus sparkle oat16','juice64 grainBox crisps bagel4 appleBag','grainBox pretzel crisps sparkle','seedBar hummus appleBag oat16','islandSoda pico crisps appleBag','riceRoll icedTea sparkle seedBar','cold16 pretzel icedTea crisps','bagel4 muffin cold16 panini pieSlice'];
// A second store in the same neighborhood is often another banner, not #2.
// The old chain and address remain search terms and all owner IDs stay put.
const neighbors365={
 agency:['Parcell Pack|Shipping & print|#643f72','Hearth Realty|Residential sales|#8d4734','Cobalt Copy|Print and mail|#264e87'],
 arcade:['Coin Castle|Retro cabinets|#633569','Bonus Round|Prize games|#8b3b3a'],
 cafe:['Morning Mile|Coffee & breakfast|#235149','Sparrow & Bean|Roaster and reading room|#7b4533','North Star Donuts|Donuts & iced coffee|#a44354'],
 clinic:['Clearpath Health|Same-day care|#126673','CornerCare|Neighborhood clinic|#255687','Kindred Walk-In|Family care|#237764'],
 diner:['Sunbeam Grill|Pie & all-day breakfast|#a73e2c','Elm Street Café|Sandwich counter|#2e6b4b','Twenty Four Plates|Griddle & grill|#2e4b74'],
 gym:['Flex District|Open gym|#3d5176','Orbit Athletics|Weights and cardio|#5a4582','The Yard|Strength training|#843623'],
 laundry:['Suds Express|Coin laundry|#176783','Blue Basket|Wash and fold|#274395','Spin Harbor|Self-service laundry|#316b62'],
 library:['Cypress Branch|Community library|#5b4478','Storyhouse|Neighborhood reading room|#25624f','Westwind Books|Community book exchange|#8d4a31'],
 motel:['Palmstay|Budget rooms|#873f4a','Bluebird Suites|Extended stay|#345b86'],
 outfit:['Fifth & Pine|Everyday basics|#633869','Open Trail|Activewear|#25613c','Loft Lane|Seasonal styles|#86462e'],
 salon:['Clip Corner|Walk-in salon|#813850','Sunday Studio|Cut and style|#614579'],
 studio:['Paper Crane|Print studio|#635189','Storyframe|Portrait studio|#364969','Ink & Ochre|Artist studios|#8a4c26']
};
const banners365={1:['GrandCart|Club warehouse|#174882','BuyMore Depot|Bulk groceries|#265a53'],2:['Saveway|Value market|#ab412f'],6:['Seven Pines|24-hour convenience|#19604f']};
const windows365={cafe:'COFFEE',diner:'TO GO',salon:'STYLING',clinic:'WALK IN',studio:'STUDIO',motel:'OFFICE',outfit:'APPAREL',laundry:'WASH',library:'BOOKS',arcade:'GAMES',gym:'FITNESS',agency:'OFFICE'};
const placards365=['FRESH','BULK','LOW PRICE','LOCAL','DELI','MARKET','24 HRS','BAKERY'];
function branches365(){
 for(const [k,[name,price,food,water]] of Object.entries(pantry365)){
  ITEMS[k]=[name,price,[food?'+'+food+' hunger':'',water?'+'+water+' hydration':''].filter(Boolean).join(' · '),{food,water,comfort:3}]
 }
 for(const k of ['hummus','pico','riceRoll','muffin','panini','pieSlice'])fresh357.add(k);
 const ranks={},names=new Set(blocks.map(l=>l.n));
 for(const l of Object.values(L)){
  const t=l.retail357;if(!t)continue;
  const seed=mix69(365,l.seq,1),n=l.template;
  if(t.basket)t.added.push(...aisles365[t.key].split(' '));
  else if(n==='cafe'||n==='diner')t.added.push(...(n==='cafe'?['cold16','muffin','oat16']:['panini','pieSlice','icedTea']));
  if(!l.extra)continue;
  if(/ #\d+$/.test(l.n)){
   const list=t.basket?banners365[t.key]:neighbors365[n];if(!list)continue;
   const tag=t.basket?'market'+t.key:n,index=ranks[tag]||0;ranks[tag]=index+1;
   const [name,dept,tint]=list[index%list.length].split('|');
   const local=name+' · '+district(l.x,l.z);t.former365=l.n;t.partner365=t.key===1;
   t.name=name;t.department=dept;l.col=t.tint=tint;l.short=name;l.n=local+(names.has(local)?' · '+(t.alias.match(/\d+$/)?.[0]||l.seq):'');
   names.add(l.n);l.desc=dept+' · '+t.alias
  }
  t.layout365=t.basket?'aisle'+t.key:t.former365||seed%3===0?n:'';
  t.book365=['cafe','library'].includes(t.layout365)
 }
}
// Use the same 11 × 8 fixture grid, door, inward facing stations and mirror
// transform as the rest of the city. Player-furnished spaces still take priority.
const plans365={
 aisle0:'drinks@0,0 drinks@1,0 drinks@2,0 till@4,1 till@8,1 produce@0,3 produce@0,5 grocery@4,3 grocery@4,4 grocery@4,5 grocery@7,3 grocery@7,4 grocery@7,5 pack365@10,4 plant@10,6',
 aisle1:'till@0,1 till@7,1 pack365@5,0 drinks@10,3 drinks@10,4 drinks@10,5 grocery@0,3 grocery@0,4 grocery@0,5 produce@3,3 produce@3,5 produce@7,3 produce@7,5',
 aisle2:'till@1,1 drinks@7,0 drinks@8,0 drinks@9,0 pack365@0,4 grocery@2,4 grocery@4,4 grocery@6,4 grocery@8,4 grocery@10,4 produce@8,6',
 aisle3:'plant@0,0 drinks@2,0 drinks@3,0 till@6,1 pack365@10,1 plant@10,3 produce@0,3 produce@4,3 produce@8,4 produce@2,5 grocery@0,6 grocery@7,6 plant@10,7',
 aisle4:'pack365@0,0 grocery@1,0 grocery@2,0 drinks@7,0 drinks@8,0 drinks@9,0 till@3,2 produce@0,4 produce@0,6 produce@8,3 grocery@7,5 grocery@8,5 grocery@9,5 plant@10,6',
 aisle5:'drinks@0,0 drinks@1,0 drinks@2,0 till@7,1 grocery@1,3 grocery@1,4 grocery@1,5 produce@3,3 produce@3,5 grocery@7,3 grocery@7,4 grocery@7,5 pack365@10,5',
 aisle6:'drinks@0,0 drinks@1,0 drinks@2,0 drinks@3,0 till@6,1 pack365@10,1 grocery@2,3 grocery@3,3 grocery@2,5 grocery@3,5 grocery@7,4 grocery@8,4 grocery@9,4',
 aisle7:'stove@0,0 sink@1,0 drinks@3,0 drinks@4,0 pack365@10,0 till@6,1 grocery@0,3 grocery@1,3 grocery@2,3 produce@3,5 produce@8,5 plant@10,3 bench@0,6',
 cafe:'espresso@0,0 espresso@1,0 counter@3,1 leaf365@8,0 leaf365@9,0 lamp@10,1 seat@0,3 seat@3,4 seat@0,6 sofa@7,3 seat@8,5 plant@10,7',
 diner:'fridge@0,0 stove@1,0 sink@2,0 counter@4,1 espresso@9,0 booth@1,3 booth@1,6 booth@4,4 booth@8,3 booth@8,6 plant@10,1',
 library:'shelf@0,0 shelf@1,0 shelf@2,0 shelf@3,0 leaf365@5,0 shelf@7,0 shelf@8,0 shelf@9,0 shelf@10,0 counter@0,3 desk@5,3 desk@8,3 shelf@10,5 shelf@10,6 sofa@1,6 lamp@3,6',
 salon:'stylist@0,0 stylist@3,0 stylist@6,0 sink@9,0 sink@10,0 stylist@0,3 stylist@3,3 sofa@8,3 counter@7,6 plant@0,6 lamp@10,6',
 studio:'art@0,0 art@4,0 art@10,0 counter@7,2 table@1,3 easel@0,6 easel@8,5 sofa@3,5 plant@10,6',
 clinic:'counter@1,1 cot@7,0 supply@10,0 divider@6,1 divider@6,2 sink@10,3 cot@7,4 sofa@0,4 sofa@0,6 plant@3,6',
 outfit:'counter@1,1 fit@7,0 fit@10,0 mirror@8,0 rack@0,3 rack@3,3 rack@7,3 model@10,4 rack@1,5 rack@7,5 plant@0,7',
 gym:'counter@1,1 shower@8,0 shower@9,0 weights@0,3 weights@3,3 weights@0,5 weights@3,5 bike@7,3 bike@7,5 yoga@9,6',
 arcade:'counter@3,1 cabinet@0,0 cabinet@0,1 cabinet@0,2 cabinet@2,4 cabinet@3,4 cabinet@7,0 cabinet@8,0 cabinet@9,0 cabinet@7,4 cabinet@8,4 cabinet@9,4 bench@0,6',
 agency:'desk@0,0 desk@3,0 phone@6,0 desk@9,0 desk@1,3 desk@8,3 counter@7,6 sofa@1,6 plant@0,5',
 laundry:'washer@0,0 washer@1,0 washer@2,0 sink@5,0 washer@8,0 washer@9,0 washer@10,0 washer@0,3 washer@10,3 table@2,3 table@7,3 sofa@1,6 counter@7,6',
 motel:'bed2@0,0 lamp@2,0 shower@8,0 toilet@9,0 sink@10,0 divider@8,2 divider@9,2 phone@5,0 tv@4,3 counter@0,6 sofa@7,5'
};
const plan365=l=>plans365[l?.retail357?.layout365];
function sign365(l,w){
 const t=l.retail357,label=t.basket?placards365[t.key]:t.book365?'BOOKS':windows365[l.template];if(!label||w<12)return;
 const x=-w*.267,wide=Math.min(2.8,w*.202),lit=serviceOpen(l)&&night>.36;
 panel185(x,1.54,.222,wide,.65,t.tint,lit?.29:0);
 panel185(x,1.54,.239,wide,.072,'#ffde96',lit?.53:0);
 facadeType(x,1.89,.255,label,wide-.29,.29,'#fff1cd',lit?.96:.51)
}
function feature365(l){
 const t=l.retail357;if(!t)return '';
 if(!t.basket)return t.book365?' · Books available':'';
 const k=t.added[(G.day+Math.floor(l.seq||0))%t.added.length];
 return '<small>'+esc(ITEMS[k][0])+' · '+(stock(l.id,k)?money(price(k,l.id)):'Sold out')+'</small>'
}
const packs365={
 rotisserie:['box','#b44524','Roast'],rolls:['bag','#bc6625','Rolls',4,'ct'],cereal:['box','#b1383e','Oats'],juice:['bottle','#d17d21','Apple',16,'fl oz'],salad:['bag','#4c803f','Garden'],granola:['box','#923535','Honey'],riceBox:['box','#216c93','Rice',3,'cup'],familyLoaf:['bag','#8b5451','Loaf',24,'oz'],milkJug:['carton','#2963a8','Milk',32,'fl oz'],eggs:['box','#647858','Eggs',2,'ct'],breadTin:['bag','#885434','Wheat'],chili:['cup','#af3626','Chili',12,'oz'],berries:['cup','#703586','Berry',1,'pt'],yogurt:['cup','#26518e','Greek',6,'oz'],plantain:['box','#c17f0b','Sweet'],tortillas:['bag','#267253','Maíz',12,'ct'],mango:['cup','#d05b30','Mango'],flan:['cup','#c0732c','Flan'],dumplings:['box','#ae3623','Deli',6,'ct'],seaweed:['bag','#266e60','Nori'],tofu:['box','#288880','Tofu'],noodles:['cup','#b74040','Broth'],burrito:['box','#ac6731','Wrap'],turkeySub:['box','#8f4a34','Sub'],water:['bottle','#1380ae','Water'],soda:['can','#a92432','Fizz'],coffee:['cup','#69452f','Brew'],snack:['bag','#a42c27','Chips'],tea:['bottle','#557e46','Tea'],groceries:['bag','#ae763d','Fresh'],biscuit:['box','#b8863b','Bake'],petfood:['box','#753877','Paws'],lager:['can','#a57b2f','Lager'],wine:['bottle','#843649','Wine'],whiskey:['bottle','#744627','Malt']
};
const wrap365=k=>{const v=pantry365[k];return v?[v[7],v[8],v[9],v[5],v[6]]:packs365[k]};
function unit365(k,cost){const v=wrap365(k);return v?.[3]?'$'+(cost/v[3]).toFixed(2)+' / '+v[4]:''}
// Small, offline pack art for the same shelf in store and in QuickCart.
const boxArt365={
 box:'M14 8l26-3 7 5v39l-26 4-7-5z',bag:'M11 9l39-2-3 21 3 22-38 2 2-22z',can:'M19 8h22l3 5v34l-3 4H19l-3-4V13z',carton:'M22 4h16l6 10v36l-26 2-4-4V14z',bottle:'M23 6h14v8q9 4 7 15v18q0 5-5 5H21q-5 0-5-5V29q-2-11 7-15z',cup:'M10 15h40l-5 33q-15 5-30 0z'
};
function package365(k){
 const info=wrap365(k);if(!info)return '';
 const [shape,color,brand]=info,bag=shape==='bag',box=shape==='box';
 return `<svg class="pack365" viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="13" fill="#f4efe5"/><ellipse cx="31" cy="51" rx="19" ry="3.4" fill="#392a2421"/><path d="${boxArt365[shape]}" fill="${color}"/>${box?'<path d="M14 8l7 4 26-2-7-5z" fill="#fff5"/><path d="M14 8l7 4v41l-7-5z" fill="#10172841"/>':bag?'<path d="M12 12l37-2M12 49l37-2" stroke="#fff9" stroke-width="2"/>':shape==='bottle'?'<rect x="22" y="5" width="16" height="6" rx="1" fill="#263c54"/>':shape==='cup'?'<rect x="8" y="13" width="44" height="5" rx="2" fill="#e5d9c6"/>':'<path d="M19 8h22M19 50h22" stroke="#fff9" stroke-width="3"/>'}<path d="M19 16l-2 27 3 4 2-27z" fill="#fff2"/><g transform="translate(${box?4:0} 0)"><path d="M19 33q10-5 22-2v10q-12-3-22 2z" fill="#ffe3a3"/><circle cx="30" cy="36" r="5.8" fill="#ef9d35"/><path d="M30 32q0-5 6-5 0 5-6 5" fill="#183e31"/><text x="30" y="26" font-family="Georgia,serif" font-weight="bold" font-size="${brand.length>5?6.1:7.6}" fill="#fff" text-anchor="middle">${brand}</text></g></svg>`
}