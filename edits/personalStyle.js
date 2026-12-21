// Add only at the end: numeric indexes are shared by saved outfits and the renderer.
hairNames.push('Wavy lob','Side-swept pixie','Halo curls','Twin braids','High ponytail','Cornrows','Textured quiff','Locs with cuffs');
wardrobe.push(['Cross-back cocktail dress','Female',98],['Boxy blazer & wide trousers','Female',96],['Pleated skater dress','Female',62],['Retro resort shirt','Male',39],['Shawl-collar tuxedo','Male',145],['Canvas chore jacket','Unisex',72],['Gold-trim column gown','Female',155],['Two-tone bomber','Unisex',75],['Turtleneck & plaid skirt','Female',58],['Trail utility suit','Unisex',84],['Wool peacoat & scarf','Male',118],['Racerback sport set','Unisex',36]);
const footwear=[['Low-top sneakers',30,0,0],['Dress shoes',58,0,0],['High-top sneakers',42,0,0],['Ankle boots',70,0,0],['Running shoes',52,0,0],['Ballet flats',28,0,0],['Kitten heels',52,3,2.3],['Block heels',66,5,3.9],['Slingback pumps',79,7,5.4],['Stilettos',96,9,6.9],['Platform heels',108,10,8.2]];
const adornments=[['None',0],['Studs',12],['Gold hoops',26],['Pendant',33],['Headphones',59],['Pearl drops',38],['Layered chains',42],['Septum ring',24],['Ear cuffs',19]];
const wristItems=[['None',0],['Leather watch',35],['Smartwatch',85],['Gold bangles',24],['Woven bracelet',14]];
const optics=[['None',0],['Sunglasses',30],['Round glasses',42],['Square glasses',42]];
const styleGoods={look:wardrobe.map(v=>[v[0],v[2]]),shoes:footwear,jewel:adornments,wrist:wristItems,glasses:optics};
const frameNames=['Classic','Slender','Broad','Athletic','Rounded','Pear','Full','Narrow'];
const framesOfBody=[[1,1,1],[.9,1,1],[1.15,1,1],[1.065,1.14,.93],[1.08,.99,1.22],[1.14,.9,.92],[1.21,.98,1.18],[.88,.94,.96]];
const walkStyles={easy:['Easy',1,1,1,1,1,0,.015],purpose:['Purposeful',1.09,1.07,.89,1.17,.68,.006,.064],poised:['Poised',1.03,.93,.72,.76,1.32,-.041,-.018],spring:['Bouncy',1.13,.99,1.5,1.24,1.45,.007,.037],quiet:['Reserved',.93,.88,.65,.65,.76,-.015,.052],grounded:['Grounded',.94,1.02,.75,.89,1.27,.044,.023]};
const gestureNames={auto:'Automatic',open:'Open & animated',subtle:'Small & quiet',steady:'Measured',quick:'Quick & playful'};
const expressionNames=['Natural','Warm','Serious','Curious','Relaxed','Wry'];
const growthNames={off:'None',light:'Light',steady:'Regular',fast:'Fast'};
const growthDaily={off:0,light:6.5,steady:11,fast:17};
const priorityNames={auto:'From personality',peace:'Trust & emotional safety',spark:'Chemistry & excitement',grow:'Passion for a craft',common:'Shared interests & plans'};
const tasteNames={auto:'From personality',none:'No preference',casual:'Everyday & relaxed',formal:'Tailored & elegant',active:'Sporty & outdoorsy',bold:'Bold & creative'};
const stanceNames={auto:'Automatic',neutral:'No preference',similar:'Similar height',taller:'A little taller',shorter:'A little shorter'};
const frameTastes={neutral:'No preference',sleek:'Slender builds',solid:'Broad builds',round:'Rounded builds',trained:'Athletic builds'};
const heelGain=f=>footwear[f?.shoes]?.[3]||0;
const standingCm=f=>Math.round(f.height*175+heelGain(f));
const frameWidth=f=>framesOfBody[f.body][0]*(1+((f.lean??50)-50)*.002)*(1+((f.size??50)-50)*.0031);
const frameCut=(f,k)=>framesOfBody[f.body][k]*(1+((f[k===1?'shoulders':'waist']??50)-50)*.0027);
const sensitivityOf=f=>f?.sensitivity??5;
function individualFields(f,g){
 const key=(k,options,d='auto')=>own(options,f[k])?f[k]:d;
 return {size:int(f.size,50,15,90),waist:int(f.waist,50,20,80),shoulders:int(f.shoulders,50,20,80),wrist:int(f.wrist,0,0,wristItems.length-1),jaw:int(f.jaw,0,0,4),brows:int(f.brows,0,0,3),makeup:int(f.makeup,0,0,4),lip:int(f.lip,0,0,5),streak:int(f.streak,0,0,4),expression:int(f.expression,0,0,5),walk:key('walk',{auto:1,...walkStyles}),gesture:key('gesture',gestureNames),sensitivity:int(f.sensitivity,5,0,10),curiosity:int(f.curiosity,5,0,10),patience:int(f.patience,5,0,10),assertive:int(f.assertive,5,0,10),priority:key('priority',priorityNames),styleTaste:key('styleTaste',tasteNames),stature:key('stature',stanceNames),buildTaste:key('buildTaste',frameTastes,'neutral'),bodyRate:key('bodyRate',growthNames,'steady'),faceRate:key('faceRate',growthNames,f.beard||g==='man'?'steady':'off'),forearms:num(f.forearms,19,0,100),calves:num(f.calves,16,0,100),shadow:num(f.shadow,f.beard?100:0,0,100),growthCare:valid(f.growthCare,['natural','trim','smooth'],'natural')}
}
function varyAppearance(f,r,allowOutfit,uniform=false){
 const choose=v=>v[Math.floor(r(0,v.length))],roller=()=>Math.round(r(1,9));
 f.size=int(r(25,80));f.shoulders=int(r(26,74));f.waist=int(r(25,75));f.brows=choose([0,0,1,2,3]);f.jaw=choose([0,0,1,2,3,4]);f.expression=choose([0,0,1,2,3,4,5]);f.patience=roller();f.curiosity=roller();f.assertive=roller();f.sensitivity=roller();
 f.bodyRate=choose(['light','steady','steady','fast']);f.forearms=int(r(0,75));f.calves=int(r(0,78));f.shadow=f.faceRate==='off'?0:int(r(0,64));f.growthCare=choose(['natural','trim','smooth']);
 if(r()<.39)f.body=choose([0,1,2,3,4,5,6,7]);
 if(r()<.48)f.hair=choose([10,11,12,13,14,15,16,17,18,19,20,21,22,23]);
 if(r()<.21)f.streak=choose([1,2,3,4]);if(!f.beard&&f.faceRate!=='off'&&r()<.26)f.beard=choose([1,2,3]);
 if(uniform)return f;
 f.wrist=choose([0,0,0,1,2,3,4]);if(r()<.41)f.jewel=choose([1,2,3,4,5,6,7,8]);
 if(r()<(f.gender==='woman'?.48:.08)){f.lip=choose([1,2,3,4,5]);f.makeup=choose([1,2,3,4])}
 if(!allowOutfit&&r()<.21&&f.look!==20){const choices=outfitsFor(f.gender).filter(i=>i>=42);if(choices.length)f.look=choose(choices)}
 if([5,7,9,12,13,19,27,29,34,36,38,42,43,44,48,50].includes(f.look)&&r()<.48)f.shoes=choose([6,7,8,9,10]);
 f.buildTaste=choose(['neutral','neutral','neutral','sleek','solid','round','trained']);return f
}
function naturalWalk(f){
 const [,out,active,playful]=f.personality;
 if(active>=8||f.assertive>7||f.trait==='athlete')return 'purpose';
 if(playful>=7&&out>4)return 'spring';if(out<=3||f.assertive<3)return 'quiet';
 if(f.personality[0]>=8||f.likes.includes('Fashion'))return 'poised';
 if(f.age>63||f.body===2||f.body===6)return 'grounded';
 // Overlapping starting suggestions, not restrictions. An explicit choice always wins.
 return f.gender==='woman'?'poised':f.gender==='man'?'grounded':'easy'
}
function walkProfile(f){return !f?.personality?walkStyles.easy:walkStyles[f.walk]||walkStyles[naturalWalk(f)]}
function gestureStyle(f){return f.gesture&&f.gesture!=='auto'?f.gesture:f.personality[1]<4?'subtle':f.personality[3]>7?'quick':f.personality[1]>6||f.assertive>6?'open':f.patience>6?'steady':f.gender==='woman'?'open':f.gender==='man'?'steady':'subtle'}
const strideTempo=f=>walkProfile(f)[1]*(1+heelGain(f)*.008);
function walkRate(f,run=false){return (run?1:1+(walkProfile(f)[1]-1)*.6)*(1-heelGain(f)*(run?.035:.017))}
function shoeComfort(a,seconds,run){
 const h=heelGain(a.f);if(!h||!seconds||inSurf()||!G.flags.biology)return;
 const effort=seconds*h*(run?2.4:1)*([7,10].includes(a.f.shoes)?.72:1);
 a.bio.load=cl(a.bio.load+effort*.013,0,100);if(G.flags.motives)a.need.comfort=cl(a.need.comfort-effort*.011,0,100);
 if(run)a.bio.stamina=cl(a.bio.stamina-effort*.071,0,100)
}
function personalDay(){
 if(!G.flags.biology)return;
 for(const a of people()){
  if(a.dead)continue;
  const f=a.f,body=growthDaily[f.bodyRate],face=growthDaily[f.faceRate];
  f.forearms=cl(f.forearms+body*.83,0,100);f.calves=cl(f.calves+body,0,100);f.shadow=cl(f.shadow+face,0,100);
  if(!G.house.includes(a.id)&&f.growthCare!=='natural'&&!a.ward&&!detained(a)){
   const limit=f.growthCare==='trim'?59:25;
   for(const k of ['forearms','calves','shadow'])if(f[k]>=limit)f[k]=limit===25?0:20
  }
  if(!f.beard&&face&&f.shadow>=97)f.beard=2
 }
}
const glassChoice=f=>f.shades?1:f.frames?f.frames+1:0;
const wearingPiece=(f,k)=>k==='glasses'?glassChoice(f):f[k]||0;
function readCloset(a,value){
 const sets={};for(const k in styleGoods){
  const base=k==='look'?[1]:[0];
  const bought=arr(value?.[k]).filter(i=>Number.isInteger(i)&&i>=0&&i<styleGoods[k].length);
  sets[k]=[...new Set([...base,wearingPiece(a.f,k),...bought,...(value?[]:arr(a.outfits).map(s=>wearingPiece(s,k)))])]
 }return sets
}
const ownPieces=()=>p.closet??=readCloset(p);
const wearingOwned=(k,i)=>ownPieces()[k].includes(i);
function styleQuote(f){
 const newItems=[];
 for(const k in styleGoods){const i=wearingPiece(f,k);if(!wearingOwned(k,i))newItems.push({k,i,name:styleGoods[k][i][0],price:styleGoods[k][i][1]})}
 const hair=f.hair!==p.f.hair||f.streak!==p.f.streak||f.pal.hair!==p.f.pal.hair;
 const cut=hair?40:0;return {newItems,hair,cut,total:newItems.reduce((s,v)=>s+v.price,cut)}
}
