// Thermal properties use the same garment id as the tailoring desk. A
// handmade copy takes its material from the bolt the player chose.
const fibers182={
 cotton:['Cotton',1,1,1,0,'Cool wash · tumble low'],denim:['Denim',.63,1.12,1.06,1.2,'Cold wash · dry inside out'],rayon:['Rayon',.87,1.22,1.01,-.4,'Gentle wash · lay flat'],poly:['Performance knit',1.59,.62,1.32,-.3,'Cool wash · tumble low'],silk:['Silk',1.24,.87,.9,-.5,'Hand wash · air dry'],shell:['Rain shell',1.66,.12,1.08,1.4,'Cold wash · hang dry'],wool:['Wool blend',.57,.76,.71,3.1,'Hand wash · lay flat'],linen:['Linen',1.28,.96,.8,-.92,'Cool wash · air dry'],leather:['Coated jacket',.58,.38,.91,2.2,'Wipe clean · air dry']
};
function layer182(a,id=worn96(a)){
 const t=piece97(a,id),k=t?.model??a.f.look;
 let fabric=['cotton','denim','rayon','poly','silk'][t?.material]||'cotton';
 if(!t?.material&&!t?.label&&t?.source!=='sewn'){
  if([8,17,39,47,63,74].includes(k))fabric='denim';
  else if([9,42,48].includes(k))fabric='silk';
  else if([5,13,22,27,36,55].includes(k))fabric='rayon';
  else if([23,40,62].includes(k))fabric='shell';
  else if([19,35,50,52,68].includes(k))fabric='wool';
  else if([10,18,45].includes(k))fabric='linen';
  else if(k===14)fabric='leather';
  else if(wetClothes({look:k})||[11,24,37,41,51,53,58,60,61,64,66,67,77].includes(k))fabric='poly'
 }
 const [name,speed,uptake,odor,insulation,care]=fibers182[fabric];
 const heavy=[0,2,3,6,8,14,20,21,25,34,35,38,40,41,43,46,47,49,52,74,76].includes(k),beach=wetClothes({look:k});
 return {name,fabric,care,odor,uptake,speed:speed*(heavy?.84:beach?1.31:1),warmth:insulation+(heavy?1.83:beach?-1.34:.18),delicate:['wool','silk','rayon','leather','shell'].includes(fabric)}
}
function dryClothing(a,h,sleep){
 const b=a.bio,q=surroundings182(a),layer=layer182(a),swim=a===p&&!a.ride&&!a.lot&&(swimming()||surf.pool||surf.river126);
 const wind=q.wind||0,work=sleep?0:cl((b.load-24)/48+(a===p&&runAnim>.78?.47:0),0,1.15);
 const felt=q.feel+layer.warmth,hot=cl((felt-26)/7,0,1.93),chill=cl((18-felt)/8,0,1.76);
 const sweat=(hot*.75+work*.89)*(1+cl(q.rh-55,0,45)*.008);
 if(!swim){
  const drying=38*q.evap*layer.speed*(1-q.rain),soak=q.rain*(120+wind*2)*layer.uptake;
  // Sweat alone cannot soak an entire outfit like a plunge in the bay.
  const moisture=soak+Math.max(0,1-b.wet/34)*sweat*32;
  b.wet=cl(b.wet+h*(moisture-drying),0,100)
 }
 const damp=b.wet*.01,wetCold=damp*cl((26-felt)/8,0,1.51);
 b.exposure=cl(b.exposure+h*(hot*9+chill*10+wetCold*13-(hot+chill+wetCold<.38?13:1)),0,100);
 if(!G.flags.motives)return;
 const stress=hot+chill+wetCold;
 changeNeed({water:-h*(sweat*1.4+hot*.46),hygiene:-h*sweat*1.47,comfort:-h*(damp*(wetClothes(a.f)?.81:3.2)+stress*1.23),energy:-h*(stress*.62+work*.76),food:-h*(chill*.88+work*.62)},a);
 if(sleep&&stress>.48)b.debt=cl(b.debt+h*stress*.21,0,20)
}
