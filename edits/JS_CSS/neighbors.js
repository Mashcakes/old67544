// The new districts have year-round residents, not just random pedestrians.
const townies=[
 ['anika','Anika Ross','Barista','vista','ridge','north',7,15,'woman','any',29,'Nature','I’m off early today. I might take my sketchbook up to the ridge.'],
 ['hugoh','Hugo Herrera','Night clerk','nightmart','foundry','vista',14,23,'man','woman',38,'Cars','My shift runs late. I love the quiet on the bus home.'],
 ['grace','Grace Lin','Swim coach','bluffs','tidal','vista',9,16,'woman','woman',32,'Sports','Watch the tide at the bluffs. We wrap up by four.'],
 ['rory','Rory Medina','DJ','sol','cantina','tidal',17,23,'nonbinary','any',25,'Music','Tonight’s set is mostly local artists. Got a request?'],
 ['nina','Nina Brooks','Line cook','cantina','sol','vista',9,17,'woman','man',26,'Cooking','I’ve been testing a new menu all week. I could use an honest opinion.'],
 ['cass','Cass Romero','Freight coordinator','cannery','tin','home',6,16,'man','any',41,'Travel','We had two late shipments today. The whole crew stayed a little longer.'],
 ['miles','Miles Porter','Team captain','fieldhouse','court','mariner',8,16,'man','man',23,'Sports','I’m working on my free throws. Come by the court later.'],
 ['kira','Kira Patel','Library assistant','stacks','commons','juniper',9,17,'woman','any',24,'Books','Everyone ends up at the Union after class. Come sit with us.'],
 ['nolan','Nolan Price','Line cook','diner','cafe','home',6,15,'man','woman',29,'Art','Once the kitchen closes, I work on my murals. Have you seen the one at the Union?'],
 ['robin','Robin Cole','Production assistant','theater','club','home',10,17,'woman','any',27,'Music','I got off work early. A few friends might join me here later.']
];
for(let [k,[id,n,role,work,hang,home,start,end,gender,orientation,age,like,line]] of townies.entries()){
 let r=rng((k+1)*8812),shirt=swatches.shirt[(k+2)%swatches.shirt.length],hair=(gender==='woman'?[2,7,9,3]:[0,1,5,6])[k%4],look=[17,16,11,23,27,28,24,7,8,19][k];
 let model=profile({name:n,gender,orientation,age,hair,look,body:gender==='woman'?1:k%2?0:2,shades:false,asp:k%2?'people':'knowledge',trait:['artist','neat','athlete','night','smooth','resilient','athlete','scholar','artist','smooth'][k],personality:[int(r(2,9)),[6,3,6,8,9,4,7,8,8,9][k],int(r(4,10)),int(r(3,10)),int(r(4,10))],likes:[...new Set([like,interests[k],interests[(k+3)%10],'Travel'])].slice(0,3),pal:{shirt,skin:swatches.skin[k%7],pants:swatches.pants[k%5],hair:swatches.hair[k%4]}});
 residentDefs.push({id,n,role,work,hang,home,start,end,trust:7,hair,shirt,fav:k%2?'coffee':'tea',line,tip:'Stop by '+L[hang].n+' after '+clock(end)+' and say hi.',i:residentDefs.length,model})
}
// Lifeguards are residents with time off, friends, needs and wages, not scenery.
for(let [i,[work,n,gender,hang,home,line]] of [
 ['beach','Isabel Soto','woman','cafe','home','The last yellow buoy is the end of the swim area. If you’re tired, come back in.'],
 ['bluffs','Owen Reed','man','vista','tidal','Grace does swim lessons here until four. Have you met her yet?'],
 ['breakers','Erin Blake','woman','pier','north','South Break has a strong current past the floats. Keep an eye on the weather.']
].entries()){
 const id='guard'+work,hair=[7,1,3][i],shirt=['#dd694c','#437a9f','#239f9c'][i];
 const model=profile({name:n,gender,body:i===1?2:1,age:26+3*i,hair,look:[26,10,19][i],orientation:['man','any','woman'][i],background:'lifeguard',shades:false,trait:'athlete',asp:'people',likes:['Sports','Nature',['Art','Games','Travel'][i]],personality:[8,7-i,8,5,8],pal:{shirt,skin:swatches.skin[4-i],pants:'#264364'}});
 residentDefs.push({id,n,role:'Lifeguard',guard:true,work,hang,home,start:8,end:18,trust:5,hair,shirt,fav:'fruit',line,tip:'I often head to '+L[hang].n+' after my shift.',i:residentDefs.length,model})
}
const regularCount=residentDefs.length;
