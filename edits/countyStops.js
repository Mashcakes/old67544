// The last ring has its own land-use table. Out toward the sea both
// streets end at sand, without intruding on the seafront parking strip.
function countyZone(i,j){
 if(i===8||j===8)return 'B';
 if(j===-9){if(i>=0&&i<=4)return 'K';return [-7,-3,-1,6].includes(i)?'S':'R'}
 if(j===3||j===-3)return 'K';return [-8,-5,0,5,6].includes(j)?'S':'R'
}
Object.assign(areas,{
 'Varsity Park':[.45,1.04,'stadium','Westgate’s north district. Home games, student housing, campus radio and the county pool.'],
 'Citrus Grove':[.29,1.11,'tailgate','Orange groves, sun porches and Main Street bungalows on the north side.'],
 'Canyon Palms':[.69,.95,'routeEight','Midcentury motor courts and red tile along historic Route 8. Stop for a swim at the club.']
});
trips28.push(
 ['stadium','Union Stadium',2,-9,0,0,'W','#ffae65','Join the marching band','Music','dance','art',0,.5,6,23],
 ['tailgate','Varsity Fairgrounds',3,-9,0,-7,'T','#fcb880','Cook at the tailgate','Cooking','parcel','cooking',6,.5,9,22],
 ['aquatics','Palm County Aquatics',4,-9,0,6,'A','#65dada','Stretch on the pool deck','Wellness','stretch','body',0,.25,6,22],
 ['canyonClub','Canyon Swim Club',-9,3,0,6,'C','#5eccdf','Relax in a cabana','Wellness','listen','social',3,.5,8,22],
 ['routeEight','Route 8 Motor Court',-9,-3,0,-7,'8','#ffa488','Restore the roadside sign','Cars','sketch','art',3,.75,9,21]
);
