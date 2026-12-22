// Names and formats are fixed to the address, not to which save opened last.
// Values are Palmera game units. Existing ingredients remain usable at every grocer.
const formats357=[
 ['Hearthgrove','Neighborhood supermarket','#275b43',1,6,22,5,'market','rotisserie rolls cereal juice salad granola','groceries','fruit'],
 ['Stockyard Club','Warehouse club','#33518d',.97,8,21,10,'harbor','riceBox familyLoaf rotisserie milkJug eggs cereal','riceBox','groceries'],
 ['Pennybasket','Discount grocer','#a9402c',.87,7,21,5,'market','cereal breadTin eggs chili juice','cereal','fruit'],
 ['Marigold Co-op','Local produce & organics','#79702b',1.11,8,20,11,'bodega','salad berries juice rolls granola yogurt','berries','ing_veg'],
 ['Isla Grande','Latin American market','#a43930',.99,7,22,5,'harbor','plantain tortillas chili mango flan riceBox','tortillas','ing_spice'],
 ['Eastwater Foods','International grocery','#195a66',1.02,8,22,10,'market','dumplings riceBox seaweed mango tofu noodles','tofu','ing_fish'],
 ['Allstar Stop','Convenience & hot case','#7b4330',1.15,0,24,5,'bodega','rolls burrito chili juice granola noodles','burrito','water'],
 ['Harbor & Rye','Bakery and delicatessen','#844459',1.07,6,20,10,'bodega','rolls turkeySub familyLoaf salad flan yogurt','turkeySub','rolls']
];
const firms357={
 salon:['Fig & Foil|Color and styling','Crown Curl Studio|Curl care','Northline Cuts|Barber appointments','Agave Hairworks|Wash and blowout'],
 cafe:['Drift Coffee|Cold brew bar','Juneberry|Bakery café','Bayside Beans|Espresso and pastry','Kettle House|Tea and breakfast'],
 diner:['Blueplate|All-day breakfast','Pepper Jack’s|Grill and sandwiches','Starlite Grill|Burgers and shakes','Lina’s Kitchen|Homestyle plates'],
 gym:['Anchor Fitness|Strength club','Studio Ten|Group classes','Peak Circuit|Cardio and intervals'],
 outfit:['Dovetail|Workwear','Everblue|Denim and basics','Saltline Goods|Boardwalk styles','Relay Sport|Activewear'],
 laundry:['Wash Station|Self-service laundry','Foldwell|Wash, dry and fold','Lemon Drop|Laundry and linens'],
 studio:['Craftlight|Portrait studio','Bay Ink|Print and design','Parkside Arts|Community studio'],
 agency:['Willow & Co.|Business services','Keyline|Office services','Brass Finch|Client appointments'],
 arcade:['Power Pocket|Retro games','Extra Turn|Prize arcade','Star Caps|Family games'],
 motel:['Sandbar Inn|Roadside rooms','Green Palm Lodge|Extended stays','Riviera Motor Court|Budget rooms'],
 clinic:['Lakeview Care|Neighborhood clinic','Morningstar|Family clinic','Goodway Health|Walk-in care'],
 library:['Oriole Library|Community stacks','Reading Circle|Books and study space','Mariner Library|Reading room']
};
const goodsList357={
 rotisserie:['Lemon rotisserie chicken',23,62,0],rolls:['Bakery rolls · 4 ct',9,31,0],cereal:['Toasted oat cereal',12,34,0],juice:['Apple juice · 16 oz',8,9,38],salad:['Garden salad kit',14,34,8],granola:['Honey oat bar',6,18,0],riceBox:['Ready rice · 3 cups',15,48,0],familyLoaf:['Country loaf · 24 oz',13,46,0],milkJug:['Whole milk · 1 qt',10,19,25],eggs:['Two hard-boiled eggs',7,24,0],breadTin:['Whole wheat bread',9,30,0],chili:['Deli chili · 12 oz',13,42,0],berries:['Local berries · 1 pt',13,19,14],yogurt:['Greek yogurt · 6 oz',7,14,4],plantain:['Sweet fried plantains',10,27,0],tortillas:['Corn tortillas · 12 ct',10,37,0],mango:['Mango cup',8,16,13],flan:['Vanilla flan',8,15,2],dumplings:['Steamed dumplings · 6 ct',18,44,0],seaweed:['Roasted seaweed',6,12,0],tofu:['Sesame tofu',12,33,0],noodles:['Broth noodles',12,38,8],burrito:['Breakfast burrito',13,39,0],turkeySub:['Roast turkey sub',16,45,0]
};
const fresh357=new Set(['rotisserie','salad','berries','mango','rolls','turkeySub','yogurt','burrito','dumplings','flan','chili']);
function brands357(){
 for(const [k,[name,cost,food,water]] of Object.entries(goodsList357))ITEMS[k]=[name,cost,'+'+food+' hunger'+(water?' · +'+water+' hydration':''),{food,water,comfort:3}];
 const ranks={};
 for(const l of [...blocks,...['bodega','mercado','market','harbor','saltMarket'].map(k=>L[k])]){
  if(!l||l.private||l.court67||l.quick||l.agency||l.storefront||l.grid164||l.campus||l.retail357)continue;
  const seed=mix69(357,l.seq,l.i+20,l.j+20),area=district(l.x,l.z),alias=l.n;
  let retail;
  if(['market','bodega','harbor'].includes(l.template)){
   const main=({bodega:6,mercado:4,market:2,harbor:6,saltMarket:3})[l.id];
   let key=main??seed%8;
   if(main==null){
    if(l.bounds.w<20)key=6;
    else if(l.bounds.w>31&&seed%3===1)key=1;
    else if(key===1&&l.bounds.w<27)key=2
   }
   const [name,department,tint,price,start,end,photo,layout,added,feature,bonus]=formats357[key];
   retail={key,name:main==null?name:l.n,alias,department,tint,price:main==null?price:1,photo,layout:main==null?layout:'',added:added.split(' '),feature,bonus,basket:true};
   if(main==null){l.hours=[start,end];l.col=tint;l.symbol='M'}
  }else{
   const set=firms357[l.template];if(!set)continue;
   const [name,department]=set[seed%set.length].split('|');
   retail={alias,name,department,tint:['#335468','#855032','#216457','#72475e'][seed%4],price:1,added:l.template==='diner'?[['burrito','rotisserie','turkeySub','chili'][seed%4]]:l.template==='cafe'?[['granola','rolls','yogurt','juice'][seed%4]]:[]}
  }
  l.retail357=retail;
  if(l.extra){
   const id=retail.name+' · '+area;const n=ranks[id]=(ranks[id]||0)+1;
   l.n=id+(n>1?' #'+n:'');l.desc=retail.department+' · '+alias;l.short=retail.name
  }
 }
}
function window357(l,w,close){
 const t=l.retail357,wide=Math.min(9.3,w*.53),lit=serviceOpen(l)&&night>.28;
 panel185(0,3.04,.261,wide,.94,t.tint,lit?.16:0);
 panel185(0,3.04,.277,wide,.078,'#f8b86d',lit?.52:0);
 facadeType(0,3.55,.287,t.name.toUpperCase(),wide-.61,.48,'#fff6db',lit?.94:.43);
 if(!close||!t.basket)return;
 const side=w*.272;
 panel185(side,1.66,.23,2.18,.51,'#f3ca86');facadeType(side,1.91,.247,'PICKUP',1.68,.26,'#252e36',.32);
 for(let i=0;i<11;i++)panel185((i-5)*wide/11,2.882,.285,wide/11,.155,i%2?t.tint:'#f0d9a8')
}
const stores357=()=>[...new Set([...orderStores,'mercado',...blocks.filter(l=>l.retail357?.basket).map(l=>l.id),...blocks.filter(l=>l.retail357&&['cafe','diner'].includes(l.template)).sort((a,b)=>dist(a,homeLot())-dist(b,homeLot())).slice(0,5).map(l=>l.id)])];
function goods357(l,goods){
 const t=l?.retail357;if(!t)return goods;
 return [...new Set([...t.added,...goods])]
}
const age357=cart=>!Object.keys(cart).some(k=>alcohol341[k])||p.f.age>=21&&!!residentCard().card&&bac341()<.15;
const handoff357=(s,cart)=>age357(cart)&&(!s.delivery||!Object.keys(cart).some(k=>alcohol341[k]));
function supply357(l,k){
 const t=l?.retail357;if(!t?.basket)return 0;
 return (t.key===1?9:t.key===6?-1:1)+(k===t.feature?4:0)+(G.weather==='Rain'&&['water','groceries'].includes(k)?-2:0)
}
function days357(){return Math.max(0,(G?.retail357?.through||0)-G.day+1)}
function deal357(l,k){
 const t=l?.retail357;if(!t?.basket)return '';
 const end=l.hours[1]||24;
 if(fresh357.has(k)&&G.h<end&&end-G.h<=2)return 'Closing deal';
 return k===((G.day+l.seq)%2?t.feature:t.bonus)?'Daily special':''
}
function price357(l,k){
 const t=l?.retail357;if(!t?.basket||alcohol341[k])return 1;
 const d=deal357(l,k);return t.price*(d==='Closing deal'?.69:d?.8:1)*(t.key===1&&days357()?.78:1)
}
const trade357=(l,day)=>{const t=l.retail357;if(!t)return 1;const weekend=mod(day-1,7)>4;return t.key===1?(weekend?1.24:.92):t.key===3?(G.weather==='Rain'?.81:1.14):t.key===2?1.12:t.key===6?1.07:1+((mix69(day,l.seq,357)%13)-6)*.01};
function queue357(l){
 const t=l?.retail357;if(!t?.basket)return 0;
 return Math.min(12,(t.key===1?4:1)+(busyHour()?4:0)+(G.weather==='Rain'?2:0)+(operation352(l)?.team===0?4:0))
}
function read357(v,g){
 const receipts=arr(v?.receipts).filter(e=>e&&own(L,e.id)&&L[e.id].retail357&&own(ITEMS,e.k)).slice(0,28).map(e=>({id:e.id,day:int(e.day,1,1,g.day),k:e.k,cost:int(e.cost,0,0,1e6),order:!!e.order}));
 return {through:int(v?.through,0,0,g.day+6),receipts}
}
const retail357=()=>G.retail357??=read357(null,G);
function sale357(l,k,cost,order=false){
 if(!l?.retail357||!own(ITEMS,k))return;
 const log=retail357().receipts;log.unshift({id:l.id,day:G.day,k,cost,order});if(log.length>28)log.pop();saveTimer=39
}
function errand357(l,r,v){
 if(!l.retail357?.basket){r.cash-=l.template==='laundry'?5:9+v.roll%6;r.stress=Math.max(0,r.stress-1);return}
 const t=l.retail357,options=[t.feature,t.bonus,'groceries','fruit','water'];
 const shelf=k=>Math.max(1,Math.round(ITEMS[k][1]*price357(l,k)/(t.key===1&&days357()?.78:1)));
 const k=options.slice(v.roll%3).find(k=>stock(l.id,k)>0&&shelf(k)<=r.cash);
 if(!k){r.stress=Math.min(100,r.stress+1);return}
 const cost=shelf(k);
 if(cost>r.cash)return;r.cash-=cost;setStock(l.id,k,stock(l.id,k)-1);r.stress=Math.max(0,r.stress-1)
}
function club357(){
 if(days357())return;
 confirmBox('Join Stockyard Club?', 'Pay $15 cash for seven city days. Save 22% on eligible groceries at every Stockyard, in store and in QuickCart. Alcohol, tips and fees excluded. No renewal. Your household can still shop without joining.',()=>{
  if(days357()||!spend(15,'Stockyard Club · 7 days'))return;
  retail357().through=G.day+6;back();saveTimer=39;msg('Stockyard Club','Your card works through '+short227(G.day+6)+'. There is no automatic renewal.')
 },'Join · $15')
}
function special357(l,quick){
 const t=l.retail357;if(!t?.basket)return '';
 const pick=(G.day+l.seq)%2?t.feature:t.bonus,n=stock(l.id,pick),deal=deal357(l,pick);
 const club=t.key===1,why=club?(days357()?'Member prices · '+days357()+' days left':'Members save 22% on groceries'):G.h>=(l.hours[1]||24)-2?'Fresh case markdowns until close':'Restocked each morning';
 const btn=quick?button214('join357','Join for $15',club357):btn352('Join for $15',club357);
 const recent=G.retail357?.receipts.find(e=>e.id===l.id);
 return `<aside class="daily357" style="--shop357:${t.tint}"><div><small>${esc(deal)} · ${esc(t.department)}</small><b>${esc(ITEMS[pick][0])}</b><span>${n?n+' left':'Sold out'} · ${why}</span></div><strong>${money(price(pick,l.id))}</strong>${club&&!days357()?btn:''}${recent?`<small class="recent357">Last ${recent.order?'order':'purchase'} · ${short227(recent.day)} · ${money(recent.cost)}</small>`:''}</aside>`
}
