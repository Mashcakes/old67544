Object.assign(handsetModels,{
 mini:['FruitPhone Mini','FruitOS','fruit',32,1.34,219,'#e9b9cd','5.4″ OLED · compact dual camera'],
 pro17:['FruitPhone 17 Pro','FruitOS','fruit',144,2.87,965,'#fc8f46','6.4″ OLED · triple lens · 6× zoom'],
 air:['FruitPhone Air','FruitOS','fruit',88,2.35,725,'#91d1ef','6.5″ OLED · thin frame · portrait lens'],
 moto:['ClonePhone Road G','Droid · Motora','droid',32,1.22,162,'#a0c5eb','6.6″ IPS · high capacity battery'],
 salt:['ClonePhone Poco L','Droid · Shaomi','droid',48,1.52,264,'#f5c167','6.5″ AMOLED · fast charging'],
 plus:['ClonePhone One 12','Droid · WonPlus','droid',80,2.17,505,'#5ac1a4','6.7″ OLED · fast charging · 3× zoom'],
 dot:['ClonePhone Dot 10 Pro','Droid · Gooble','droid',128,2.65,828,'#bed4e5','6.4″ OLED · night portraits · 5× zoom'],
 note:['ClonePhone Nova Ultra','Droid · Sumsong','droid',160,3,1085,'#ddcca7','6.9″ AMOLED · pen · 10× zoom'],
 book:['ClonePhone Open 2','Droid · WonPlus','droid',192,3.1,1320,'#60b8b6','7.9″ inner display · folding phone']
});
const starterPhones=()=>Object.fromEntries(['leaf','cove','moto','mini'].map(k=>[k,handsetModels[k][0]+' · '+handsetModels[k][1]]));
const orchardLogo=a=>a.line==='Orchard Desktop'?'fruit':'desktop';