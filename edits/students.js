// Students are full residents: schedules, social ties, needs, work and
// household membership persist outside of university activities.
const cohort=[
 ['mina','Mina Patel','woman',21,'Engineering','Robotics','library','studio','coffee',6,2,14,'#426c96','I’m redesigning the lab project. Want to compare notes?','Theo and I used to work well together. Lately I do all the work.'],
 ['dante','Dante Cruz','man',23,'Business','Radio','arcade','cafe','soda',12,1,10,'#a45746','You caught me between shows. The campus station needs a producer.','Zuri and I met doing a late shift on the radio.'],
 ['zuri','Zuri James','woman',25,'Fine Arts','Radio','studio','pier','canvas',8,6,19,'#9a5579','I’m turning the stories of Harbor Row into a print series.','I’d love to see my work at Afterglow someday.'],
 ['theo','Theo Brooks','man',20,'Culinary Arts','Community','gym','diner','snack',5,5,11,'#3f8570','I’m juggling my classes and night shifts. It adds up.','Mina doesn’t understand why I missed the last group meeting.'],
 ['remy','Remy Silva','nonbinary',26,'Health Sciences','Community','park','library','tea',11,9,8,'#3e6c86','We’re putting together a neighborhood food drive.','I care more about who shows up than who gets credit.']
];
for(let [i,data] of cohort.entries()){
 let [id,n,gender,age,major,club,hang,home,fav,trust,hair,look,shirt,line,tip]=data;
 let model=profile({name:n,age,gender,body:gender==='woman'?1:i===3?2:0,orientation:i===4?'none':'any',hair,look,shades:false,shoes:i===1?1:0,asp:['knowledge','people','fortune','family','knowledge'][i],trait:['scholar','smooth','artist','athlete','empathetic'][i],personality:[[9,3,6,4,5],[4,9,8,9,5],[5,7,5,6,6],[3,8,9,7,7],[7,6,5,5,10]][i],likes:[['Cars','Games','Books'],['Music','Fashion','Travel'],['Art','Books','Music'],['Sports','Games','Cooking'],['Nature','Books','Cooking']][i],height:[.97,1.037,.93,1.07,.992][i],pal:{skin:swatches.skin[[2,1,4,3,7][i]],shirt,pants:swatches.pants[(i+1)%6],hair:swatches.hair[[0,1,0,1,3][i]]}});
 residentDefs.push({id,n,role:major+' student',work:'college',hang,home,start:8.25,end:19.5,trust,hair,shirt,fav,line,tip,i:i+16,student:true,major,club,model})
}
for(let [i,d] of residentDefs.slice(0,16).entries())d.model.look=[20,14,8,25,12,4,22,6,9,11,19,21,18,6,7,25][i];
function seedSocialCircle(){
 let out={};
 for(let [a,b,v] of [['dante','zuri',62],['mina','theo',-27],['mina','remy',42],['remy','theo',53],['zuri','mina',23],['dante','theo',-13],['tessa','kai',44],['ivy','remy',31],['vance','sam',42],['mateo','eli',34]])out[[a,b].sort().join(':')]={trust:v,daily:12,love:0,status:'',met:true,last:0,lastType:'',repeat:0,dates:0,favor:0,known:[],gifts:0,respect:48,attraction:0,tension:v<0?32:0,memories:3,romanceDay:-99};
 return out
}