// Period-specific body styles, each with its own profile and used history.
for(const [n,year,body,w,h,l,max,acc,pay,used,service,trim] of [
 ['Forde Regent LX',1996,'Full-size sedan',1.96,1.48,5.35,31,13,392,148800,73,'Rear bench · V8 · wire wheel covers'],
 ['Subaro Trailback XT',2005,'All-road wagon',1.77,1.61,4.75,34,18,523,131700,76,'Boxer turbo · raised suspension · luggage rails'],
 ['Bavaria 325 Sport',1989,'Two-door coupe',1.68,1.37,4.33,36,21,831,105140,79,'Straight six · close-ratio manual · sport seats'],
 ['Nishan Summit SL',2025,'Crossover',1.88,1.71,4.78,34,21,1295,0,100,'Split lamps · panoramic roof · AWD']
])CAR.push({n,year,body,w,h,l,max,acc,pay,used,service,trim});
function series71(c,w,l,h,z,cd,col){
 const dark='#242736',rail='#b8b8b0',m=c.type;
 if(m===46){
  box(0,.444,-l*.5-.063,.739,.278,.052,rail);
  for(let i=-6;i<=6;i++)box(i*.052,.464,-l*.5-.094,.028,.234,.016,dark);
  box(0,.854,l*.344,w*.906,.081,.861,col);box(0,h+.051,z+.712,w*.804,.026,cd*.268,tint(col,.49));
  for(const s of [-1,1])for(const q of [-l*.325,l*.328])link([s*w*.543,.35,q],[s*w*.548,.35,q],.143,rail,.143,10)
 }else if(m===47||m===49){
  box(0,h+.048,z+.04,w*.724,.019,cd*.503,'#243149');box(0,h-.029,z+cd*.41,w*.861,.069,.308,col);
  for(const s of [-1,1]){
   box(s*w*.362,h+.052,z,.049,.079,cd*.627,m===49?rail:dark);
   if(!c.door||c.doorSide!==s)box(s*w*.492,.309,.017,.063,.131,l*.506,dark);
   if(m===49)box(s*w*.386,.762,-l*.485,w*.183,.043,.071,'#bce7ed',.69)
  }
  if(m===47)box(0,.852,-l*.346,.476,.066,.448,dark)
 }else if(m===48){
  for(const s of [-1,1]){box(s*.133,.489,-l*.5-.066,.25,.218,.033,rail);box(s*.133,.504,-l*.5-.086,.212,.189,.017,dark)}
  box(0,.842,l*.445,w*.894,.085,.134,dark);box(0,.733,-l*.478,w*.946,.047,.118,dark)
 }
}