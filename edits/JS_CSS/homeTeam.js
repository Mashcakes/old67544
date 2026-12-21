// Details sit just above the garment mesh and follow the character frame.
function hometownKit(f,w,waist,should,shoulder,hip,hem,seated,simple){
 const k=f.look,a=f.pal.accent,base=f.pal.shirt,pants=f.pal.pants,cream='#fff0ce',ink='#222b41';
 const stripe=(y,ht,c,width=.43)=>box(0,y,-.171,width*w,ht,.03,c);
 const zipper=(c=a)=>link([0,hip+.037,-.198],[0,should+.047,-.168],.011,c,.012,5);
 if(k===60||k===61){
  cylinder(0,should+.038,0,.148,.033,a,10,.13);if(k===60)zipper(cream);
  for(let s of [-1,1]){link([s*.11*w,should+.052,-.096],[s*shoulder,should+.042,-.024],.032,a,.035,6);if(k===60)for(let i=1;i<=3;i++)box(s*i*.056*w,hip+.056,-.169,.009,.401,.018,cream)}
  stripe(should-.165,.16,cream,.172);for(let s of [-1,1])box(s*.037*w,should-.135,-.196,.027,.103,.011,ink);
  tapered(0,hip+.021,0,.5*w,.064,.334,.49*w,.331,a)
 }else if(k===62){stripe(should-.123,.105,cream);stripe(should-.165,.044,a);zipper(ink);for(let s of [-1,1])link([s*.23*w,waist+.02,-.147],[s*.119*w,waist-.084,-.182],.016,cream,.012,6)}
 else if(k===63){
  tapered(0,hip+.038,0,.495*w,.167,.362,.424*w,.349,pants);stripe(waist+.061,.19,pants,.34);stripe(waist+.064,.135,a,.214);
  for(let s of [-1,1]){link([s*.142*w,waist+.156,-.2],[s*.135*w,should+.056,-.095],.037,pants,.026,5);oval(s*.135*w,waist+.161,-.209,.025,.02,.012,cream,5)}
 }else if(k===64||k===65||k===68){
  for(let s of [-1,1]){const y=k===68?-.184:-.079;link([s*.126,should+.046,-.096],[0,should+y,-.187],.033,k===65?cream:a,.018,6);if(k===65)link([s*.053,should-.106,-.174],[s*shoulder,should+.015,-.085],.061,cream,.037,6)}
  if(k===64&&!seated){clothBand(hem+.022,hem+.053,.381*w,.248,.364*w,.236,a);clothBand(hem+.062,hem+.072,.362*w,.236,.359*w,.236,cream)}
  if(k===68){stripe(waist+.046,.036,cream);stripe(waist-.017,.035,a)}
  if(k===65&&!simple)for(let i=0;i<4;i++)oval(0,waist+.145-i*.07,-.184,.012,.012,.012,cream,5)
 }else if(k===66||k===67){
  for(const s of [-1,1]){link([s*.176*w,should+.041,-.097],[s*.113*w,hip+.023,-.164],k===66?.045:.027,a,.021,6);if(k===66)for(let i=0;i<3;i++)box(s*.129*w,should-.095-i*.054,-.183,.118,.041,.029,[cream,ink,a][i])}
  if(k===66)zipper();else stripe(waist,.064,ink)
 }else{stripe(should-.155,.208,ink,.302);for(let i=-3;i<4;i++)box(.035*i*w,should-.114,-.194,.024,.039+.044*(1+cos(i*1.31)),.018,i%2?a:cream);box(0,should-.177,-.193,.221*w,.021,.015,base)}
}