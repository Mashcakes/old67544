// Fictional dollar prices, not a live quotation. Both delivery and the
// physical counter use price() and the same store's stock record.
for(const [key,value] of Object.entries({snack:7,meal:15,coffee:4,water:2,soda:2,gift:25,med:19,kit:74,fish:11,canvas:16,groceries:17,petfood:14,seed:3,fruit:4,detergent:11,tea:3,toy:19,pass:63,ing_grain:2,ing_veg:3,ing_protein:6,ing_dairy:3,ing_fruit:3,ing_fish:8,ing_spice:2,wrapMeal:9,bowlMeal:12,smoothie:6,biscuit:2}))ITEMS[key][1]=value;
function resale91(c){
 const model=CAR[c.type],extra=Math.max(0,(c.km||0)-(model.used||0)),wear=cl(1-extra/344000,.42,1);
 return carValue(c.type)*wear*(model.used?.804:.702)*(.16+.58*c.hp/100+.26*(c.service??100)/100)
}
function supply91(k){
 if(k==='ing_fish'||k==='fish')return cl(1+(.73-bay86().fish)*.79+(G.weather==='Rain'?.068:0),.81,1.56);
 if(!['ing_veg','ing_fruit','fruit','groceries','ing_grain'].includes(k))return 1;
 const field=green87(),dry=cl((.32-field.moisture)*1.34,0,.32),flood=Math.max(0,field.moisture-.79);
 return 1+(dry+flood+(field.canopy<.44?.086:0))*(k==='groceries'?.48:1)-.054*solar85().season
}
function marketDay91(){
 const change=daySeed(G.day,925)(-.012,.012)+(G.weather==='Rain'?.003:0);
 return Math.round(cl(1+(G.market-1)*.951+change,.92,1.11)*1000)/1000
}
const savings91=()=>G.bank*.0001+(G.saveCents91||0);
const interest91=q=>q?.rate91?q.owed*.00015+(q.remainder||0):0;
const debt91=l=>G.town.loan?.id===l.id?G.town.loan.owed:0;
const netSale91=l=>Math.round(marketValue(l)*.94)-debt91(l);
function houseCost91(){
 const base=homeRate(),residents=G.house.length+G.children.length,water=1+residents+G.pets.length;
 const fixtures=G.room.fs.reduce((s,f)=>s+(f.condition>0&&['fridge','washer','stove','tv','game','aquarium','computer','stereo'].includes(f.k)?.49:0),0);
 const outside=temperature72(Math.floor(now()/24)*24+14,G.weather);
 const power=Math.round(1.8+fixtures+.49*residents+Math.max(0,abs(outside-21)-3)*.46),credit=ordinance('housing')?12:0;
 return {base,water,power,credit,total:Math.max(0,base+water+power-credit)}
}