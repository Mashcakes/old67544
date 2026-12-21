// Satellite businesses have independent locations and prices, using the same services.
for(const [id,n,i,j,u,v,kind,symbol,desc,template] of [
 ['vista','Vista Roasters',-1,1,-1,-1,'shop','C','Hilltop coffee & breakfast','cafe'],
 ['ridge','Ridge Gardens',-1,-2,0,0,'life','P','Walk the botanical trail'],
 ['foundry','Foundry Exchange',4,-2,-1,1,'work','J','Temp work & careers','agency'],
 ['nightmart','Northgate Market',3,-2,1,-1,'shop','M','Late-night groceries','market'],
 ['courtyard','Northgate Courts',2,-1,0,0,'life','P','Outdoor training'],
 ['bluffs','Coral Bluffs Beach',8,-1,0,0,'life','B','Waterfront · swimming'],
 ['tidal','Tidal Suites',6,-1,1,-1,'home','H','Rest near the coast','motel'],
 ['sol','Sol Social Club',-1,3,1,-1,'life','V','Dancing · live music','club'],
 ['cantina','Solana Kitchen',-2,2,-1,1,'shop','D','Diner · kitchen shifts','diner'],
 ['mercado','Mercado Sol',-1,4,1,1,'shop','M','Pantry & gifts','bodega'],
 ['cannery','Cannery Freight',-2,6,1,-1,'work','J','Paid warehouse shifts','warehouse'],
 ['tin','Tin Roof Market',-1,5,-1,1,'shop','M','Groceries · local discounts','market'],
 ['freight','Pier 8 Storage',-2,8,0,36,'work','F','Restricted freight storage','warehouse']
]){
 spot(id,n,i,j,u,v,kind,symbol,desc,!u);
 Object.assign(L[id],{outer:true,template,private:id==='freight'})
}
for(let [k,i,j,n] of [[5,-1,0,'Vista Heights'],[6,3,-1,'Northgate'],[7,7,-1,'Coral Bluffs'],[8,-1,3,'Little Sol'],[9,-1,6,'Cannery Point']]){
 spot('bus'+k,'Bus Stop · '+n,i,j,14,46.8,'life','b','City bus · choose your stop',true);L['bus'+k].outer=true
}
shopHours.warehouse=[5,23];L.nightmart.hours=[10,2];
