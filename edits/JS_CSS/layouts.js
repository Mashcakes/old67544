// Interior plans use the original Build & Buy grid. Each fixture shares
// its footprint with a standard object for collision and routing.
const fixtureTypes={
 rack:['table','Clothing rail','Try on a look'],model:['mirror','Display outfit','Browse the collection'],fit:['divider','Fitting room','Try on a look'],
 till:['counter','Checkout','Browse goods'],grocery:['shelf','Grocery aisle','Shop here'],produce:['table','Fresh produce','Buy ingredients'],drinks:['fridge','Cold drinks','Browse goods'],tools:['shelf','Parts & tools','Shop here'],
 faculty:['desk','Lectern','University portal'],lesson:['table','Student desk','Class schedule'],lab:['desk','Computer lab','Study & courses'],
 vault:['shelf','Deposit boxes','Open accounts'],atm:['arcade','ATM','Banking'],seat:['table','Cafe table','Order a meal'],booth:['table','Diner booth','Order a meal'],
 espresso:['coffeemaker','Espresso bar','Order coffee'],bar:['counter','Juice bar','Order refreshments'],
 washer:['washer','Laundry machine','Wash clothes'],stylist:['vanity','Styling station','Book a stylist'],
 bay:['bed','Vehicle lift','Workshop'],demo:['bed','Show car','Browse vehicles'],tire:['shelf','Tire rack','Workshop'],
 cot:['bed','Treatment bed','Medical consultation'],supply:['shelf','Medical cabinet','Clinic services'],kennel:['table','Pet enclosure','Meet the animals'],
 screen:['tv','Cinema screen','Movie listings'],cabinet:['arcade','Game cabinet','Start a game'],stage:['disco','Dance floor','Join in'],
 pallet:['table','Cargo pallet','Work & deliveries'],mail:['shelf','Mail slots','Dispatch desk'],case:['desk','Case desk','Resident file'],hiring:['desk','Placement desk','Available jobs'],
 dispatch:['desk','Dispatcher','Taxi services'],chart:['desk','Race control','Circuit desk'],window:['shelf','Viewing scope','Bay view'],art:['easel','Gallery piece','Study the painting']
};
const roomPlans={
 outfit:'counter@4,0 rack@1,2 rack@8,2 model@0,5 model@10,5 rack@2,5 rack@7,5 fit@1,0 fit@9,0 plant@0,0 plant@10,0',
 college:'faculty@4,1 lesson@1,3 lesson@4,3 lesson@7,3 lesson@1,5 lesson@4,5 lesson@7,5 lab@8,0 shelf@0,0 shelf@1,0 shelf@10,4 plant@0,6',
 clinic:'counter@4,1 cot@0,0 cot@8,0 cot@8,4 supply@3,0 supply@10,2 divider@2,1,1 divider@7,4,1 sofa@1,5 sink@0,3 plant@10,7',
 diner:'fridge@1,0 stove@2,0 sink@3,0 counter@4,1 espresso@7,0 booth@0,3 booth@0,6 booth@8,3 booth@8,6 stereo@10,0',
 cafe:'espresso@0,1 espresso@1,1 counter@2,1 shelf@3,0 sofa@7,0 lamp@10,0 seat@7,2 seat@2,4 seat@7,5 plant@0,6 plant@10,7',
 market:'till@1,1 drinks@7,0 drinks@8,0 drinks@9,0 drinks@10,0 grocery@1,4 grocery@3,4 grocery@5,4 grocery@7,4 grocery@9,4 grocery@1,5 grocery@3,5 grocery@5,5 grocery@7,5 grocery@9,5',
 bodega:'till@6,1 fridge@0,0 drinks@1,0 drinks@2,0 produce@2,3 produce@2,5 grocery@7,4 grocery@8,4 grocery@9,4 grocery@10,6 plant@0,7',
 harbor:'drinks@10,0 drinks@9,0 till@3,1 grocery@0,2 grocery@0,3 grocery@0,4 grocery@8,3 grocery@9,3 produce@2,5 produce@8,6',
 pawn:'till@4,2 tools@0,1 tools@1,1 tools@2,1 tools@8,1 tools@9,1 tools@10,1 bench@1,5 tv@7,5 stereo@10,5',
 laundry:'washer@0,0 washer@1,0 washer@2,0 washer@3,0 washer@6,0 washer@7,0 washer@8,0 washer@9,0 sink@10,0 table@3,3 table@6,3 sofa@0,5 counter@7,6',
 salon:'counter@7,1 stylist@1,0 stylist@4,0 stylist@1,3 stylist@4,3 sofa@8,4 plant@10,0 sink@0,6 lamp@7,4',
 bank:'vault@1,0 vault@2,0 vault@3,0 counter@1,2 counter@6,2 desk@7,0 atm@9,5 atm@10,5 sofa@1,5 plant@0,0 plant@10,0',
 office:'case@1,1 case@4,1 case@7,1 shelf@0,0 shelf@10,0 sofa@1,5 sofa@7,5 lamp@10,4 plant@0,5',
 post:'mail@0,0 mail@1,0 mail@2,0 mail@3,0 mail@4,0 desk@8,0 counter@3,2 pallet@0,4 pallet@0,5 pallet@8,4 pallet@8,5',
 studio:'art@0,0 art@3,0 art@7,0 art@10,0 easel@2,3 easel@8,3 table@4,1 sofa@1,6 counter@7,6 plant@0,5',
 theater:'screen@4,0 sofa@1,2,2 sofa@4,2,2 sofa@7,2,2 sofa@1,4,2 sofa@4,4,2 sofa@7,4,2 counter@7,7 lamp@0,0 lamp@10,0',
 gym:'weights@1,1 weights@5,1 weights@1,4 bike@5,4 bike@8,4 shower@9,0 shower@10,0 yoga@1,6 counter@7,6',
 club:'bar@1,1 speakers@5,0 speakers@8,0 stereo@6,1 stage@4,3 stage@6,3 sofa@0,4 sofa@9,4 disco@1,6 piano@8,7',
 arcade:'cabinet@0,0 cabinet@1,0 cabinet@2,0 cabinet@4,0 cabinet@5,0 cabinet@7,0 cabinet@8,0 cabinet@9,0 cabinet@1,4 cabinet@3,4 cabinet@7,4 cabinet@9,4 counter@0,7',
 shelter:'kennel@0,1 kennel@3,1 kennel@6,1 kennel@9,1 kennel@1,4 kennel@8,4 counter@4,3 sink@10,7 aquarium@0,6 plant@10,6',
 library:'shelf@0,0 shelf@1,0 shelf@2,0 shelf@3,0 shelf@4,0 shelf@6,0 shelf@7,0 shelf@8,0 shelf@9,0 shelf@10,0 shelf@1,3 shelf@2,3 shelf@3,3 shelf@7,3 shelf@8,3 shelf@9,3 desk@2,6 desk@7,6 counter@4,2',
 motel:'bed2@1,0 lamp@0,0 sofa@2,5 tv@6,1 shower@10,0 toilet@9,0 sink@8,0 divider@8,2 divider@9,2 phone@3,0 counter@7,6',
 walt:'desk@1,1 pallet@7,0 pallet@7,1 sofa@3,4 bench@8,5 stereo@0,0 lamp@1,4 chess@4,6',
 depot:'pallet@0,0 pallet@2,0 pallet@0,1 pallet@2,1 counter@6,2 pallet@1,4 pallet@1,5 bench@7,5 shelf@9,0 desk@6,0',
 export:'pallet@1,0 pallet@3,0 pallet@5,0 counter@1,3 demo@7,3 tire@10,0 desk@1,5',
 dealer:'counter@4,0 demo@1,2 demo@7,2 desk@1,6 desk@8,6 plant@10,0 plant@0,0',
 service:'counter@1,1 tools@0,0 tire@6,0 tire@7,0 bay@7,3 bench@1,5 drinks@10,0',
 paint:'bay@1,2 bay@6,2 bench@8,0 tire@3,0 tire@4,0 tire@5,0 tools@0,0 counter@7,6',
 taxi:'dispatch@1,1 dispatch@4,1 counter@7,2 sofa@1,4 coffeemaker@0,4 phone@7,0 desk@7,5',
 race:'chart@0,1 demo@4,2 tire@7,0 tire@8,0 tire@9,0 bench@8,5 stereo@0,0 sofa@1,6',
 union:'hiring@1,1 hiring@7,1 counter@4,3 sofa@1,6 sofa@7,6 plant@0,0 plant@10,0',
 north:'window@1,0 window@5,0 window@9,0 seat@1,3 seat@7,3 sofa@4,1,2 plant@10,7 plant@0,7',
 residence:'bed@0,0 lamp@2,0 fridge@5,0 stove@6,0 sink@7,0 shower@10,0 toilet@9,0 divider@3,1,1 sofa@1,4 tv@0,7 table@7,3 shelf@10,5 plant@8,6',
 loft:'bed2@8,0 vanity@8,3 lamp@10,0 tv@4,0 sofa@3,3,2 stereo@0,5 easel@9,6 stove@0,0 fridge@1,0 shower@0,7 toilet@1,7 table@1,2',
 agency:'counter@4,1 desk@0,0 desk@9,0 desk@1,4 desk@7,4 plant@10,4 sofa@1,6 phone@3,0',
 annex:'desk@0,1 desk@4,1 desk@8,1 shelf@0,0 shelf@1,0 shelf@2,0 shelf@7,0 shelf@8,0 shelf@9,0 desk@2,5 desk@6,5',
 warehouse:'pallet@1,1 pallet@3,1 pallet@7,1 pallet@1,4 pallet@1,5 pallet@7,4 pallet@7,5 shelf@10,0 desk@4,0 bench@9,6'
};
function roomFurniture(lot=p.lot){
 if(lot==='home')return G.room.fs;
 if(publicRooms[lot])return publicRooms[lot];
 const l=L[lot],plan=roomPlans[l?.template]||roomPlans.agency,flip=l?.extra&&l.seq%2;
 let fs=plan.split(' ').map(s=>{let [name,coords]=s.split('@'),[i,j,r=0]=coords.split(',').map(Number),def=fixtureTypes[name],k=def?def[0]:name,prop=def?name:'',w=FURN[k][r%2?3:2];return {k,prop,i:flip?11-i-w:i,j,r:flip&&r%2?mod(-r,4):r,key:k==='counter'||['faculty','case','dispatch','demo','chart','stylist','model','cot'].includes(prop),condition:100,upgrade:0,col:''}});
 return publicRooms[lot]=fs
}
const objectName=f=>f.prop?fixtureTypes[f.prop][1]:FURN[f.k][0];
const objectHeight=f=>['lamp','mirror','fridge','shower','shelf','wall','arcade'].includes(f.k)||['rack','fit','model'].includes(f.prop)?2.16:f.prop==='demo'||f.prop==='bay'?1.76:1.34;
function fixturePanel(f,i){let d=fixtureTypes[f.prop],l=L[p.lot],ok=serviceOpen(l);return panel(d[1],esc(l.n),`<p>${esc(hoursLabel(l))}</p><div class="stack">${btn(d[2],()=>queueFurn(i),'primary fill',!ok,FURN[f.k][7])}${btn(ok?'All services':'Property',()=>show('place',{id:l.id}),'fill')}</div>`,btn('Back',back,'fill'),'narrow',FURN[f.k][7])}
function fixtureUse(f){
 let l=L[p.lot],t=l.template;if(!serviceOpen(l))return show('place',{id:l.id});
 switch(f.prop){
 case 'rack':case 'model':case 'fit':case 'stylist':return openLook(40);
 case 'lab':case 'faculty':case 'lesson':return show('uni',{});
 case 'atm':case 'vault':return show('bank',{});
 case 'till':case 'grocery':case 'drinks':case 'produce':case 'tools':if(shopList(t).length)return show('shop',{id:t,branch:l.id,tab:f.prop==='produce'?'pantry':'buy'});break;
 case 'espresso':if(spend(9,'Espresso')){addItem('coffee');closeAll();useItem('coffee');advance(.1)}return;
 case 'bar':return simpleActivity('Juice at the bar',9,.25,{water:52,social:9,fun:11},'happy');
 case 'seat':case 'booth':return simpleActivity('A quiet meal',24,.75,{food:70,water:40,comfort:20},'happy');
 case 'washer':return simpleActivity('Clean clothes',10,.5,{hygiene:95,comfort:22},'confident','cleaning');
 case 'demo':if(t==='dealer')return show('dealer',{});break;
 case 'art':return simpleActivity('Time in the gallery',0,.5,{fun:18},'inspired','art');
 case 'cabinet':return arcadeGame();
 case 'hiring':return show('work',{tab:'jobs'});
 case 'kennel':return show('adopt',{});
 case 'window':return simpleActivity('Over the bay',0,.5,{fun:19},'calm');
 case 'case':return show('file',{});
 }
 show('place',{id:l.id})
}