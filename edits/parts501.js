// The parts behind each level, named as a parts counter would name them and
// branded with this city's stand-ins for the makers an American enthusiast
// would know. Three steps per system, each a real kind of part in the order
// people really fit them. Effects are the existing ones; this is what was
// bought. Electric cars get the parts that exist for them.
const parts501={
 engine:[['Cold-air intake','K&M Airworks'],['Cat-back exhaust','Borlano'],['Long-tube headers and high-flow cats','Kooker Speed']],
 engineEV:[['Motor cooling kit','Unplugt Performance'],['High-output inverter','Ampere Dynamics'],['Rear drive unit upgrade','Ingenix']],
 tune:[['Stage 1 ECU flash','Cobble Accessport'],['Stage 2 map with downpipe','APX Tuned'],['Stage 3 turbo and fuel kit','Garret-Lee Motion']],
 tuneEV:[['Throttle and regen map','Ingenix'],['Battery thermal software','Ampere Dynamics'],['Track pack calibration','Unplugt Performance']],
 tires:[['All-season touring tires','Goodmile Assure'],['Ultra-high-performance summer tires','Michelet Pilot S'],['200-treadwear track tires','Yokomoto AD9']],
 armor:[['Skid plate and door beams','Ridgeline Fab'],['Steel bumper inserts','Ranchero Hand'],['Tubular crash bars','Iron Bull Offroad']],
 audio:[['Head unit and door speakers','Pioneera'],['Amplifier and component set','Rockfjord'],['Sealed 12-inch subwoofer','JLX Audio']],
 brakes:[['Performance pads and fluid','Hawke HPS'],['Slotted rotors and braided lines','Stoptek'],['Six-piston big brake kit','Brembeau']],
 chassis:[['Lowering springs','Eibrook'],['Adjustable coilovers','KV Variant'],['Sway bars and end links','Whitelane']],
 trans:[['Short-throw shifter and bushings','Hurstwood'],['Stage 2 clutch and flywheel','Exeter Racing'],['Limited-slip differential','Quaif & Sons']],
 transEV:[['Shorter final drive','Ingenix'],['Half-shaft upgrade','Driveshaft Depot'],['Limited-slip differential','Quaif & Sons']],
 power:[['Low-rolling-resistance alignment','Goodmile'],['Economy map and grille shutters','Cobble Accessport'],['Lightweight wheels','Enkai']],
 powerEV:[['Aero wheel covers','Unplugt Performance'],['Heat pump retrofit','Ampere Dynamics'],['Extended-range battery module','Ingenix']],
 spoiler:[['Rear spoiler','Voltic Aero']]
};
function shelf501(c,k){return parts501[electric(c)&&parts501[k+'EV']?k+'EV':k]||null}
function part501(c,k,level){const row=shelf501(c,k)?.[level-1];return row?{name:row[0],brand:row[1]}:null}
function levelOf501(c,k){return k==='tune'?c.tune||0:k==='spoiler'?Number(!!c.mods?.spoiler):['engine','tires','armor','audio'].includes(k)?c.mods?.[k]||0:c.build?.[k]||0}
function fitted501(c){
 if(!c||isOpenRide(c))return [];
 const out=[];
 for(const k of ['tune','engine','trans','brakes','chassis','tires','power','armor','audio','spoiler'])for(let i=1;i<=levelOf501(c,k);i++){const v=part501(c,k,i);if(v)out.push({...v,k})}
 return out
}
function next501(c,k){const v=part501(c,k,levelOf501(c,k)+1);return v?v.name+' · '+v.brand:''}
function sheet501(c){
 const list=fitted501(c);
 return `<section class="sheet479" aria-label="Build sheet"><header><b>Build sheet</b><span>${list.length?list.length+(list.length===1?' part':' parts'):'Stock'}</span></header>${list.map(v=>`<div class="row479 lv0"><i class="lv0" aria-hidden="true"></i><div><b>${esc(v.name)}</b><small>${esc(v.brand)}</small></div><em></em></div>`).join('')||'<div class="row479"><i></i><div><small>Nothing fitted. As it left the factory.</small></div><em></em></div>'}</section>`
}
