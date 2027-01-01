// Compose a view, never a new outfit record. The privacy, treatment,
// uniform and sports rigs still get first choice of the body and helmet.
function outfit727(f,act,pose,hidden){
 if(!playing||!p||hidden||sportRig68||f.pulse128||f.private123||f.onScreen56||act==='swim'||act==='dive86'||act==='surf86')return null;
 const preview=act==='preview',u=preview&&current(),sale=u?.id==='look'&&shopping727(u.arg);
 const a=preview?p:f===p.f?p:faceActors.get(f);
 if(!a||!G.house.includes(a.id)||!preview&&(f.look!==a.f.look&&!(a.base706&&f.look===67)||courtFor(a)?.stage==='prison'))return null;
 if(preview&&!sale&&u?.id!=='bag'&&!(u?.id==='look'&&u.arg.motion709))return null;
 const worn=equipped727(a),v={...worn};let separate=!!a.base706;
 if(sale){
  const q=sample727(u.arg),s=cuts727[q.k].slot;
  if(u.arg.solo727){for(const slot in v)delete v[slot];separate=true}
  if(s==='top'||s==='bottom')separate=true;
  v[s]=q
 }
 if(!separate&&!Object.keys(v).length)return null;
 // Keep the fitting-room lining for isolated samples. Out in the city a
 // missing last layer uses the existing privacy pass, never a free item.
 const privacy=separate&&a.f.age>=18&&!sale;
 const coverTop=privacy&&!v.coat&&!v.mid&&!v.top&&!v.baseTop,coverBottom=privacy&&!v.bottom&&!v.tights&&!v.underwear;
 const base=separate?(v.top||v.baseTop||{k:'tank',c:coverTop?'#756e78':'#c1cac9'}):null;
 const upper=v.coat||v.mid||base,inner=v.coat?v.mid||base:base,style=upper?.k;
 const sleeve=v.coat?.k==='puffer'?inner:v.mid?.k==='vest'&&!v.coat?base:upper;
 const sleeves=!sleeve?2:['tank','cami','jersey','sport','bralette','vest'].includes(sleeve.k)?0:['polo','camp','tee','raglan','rib','undershirt'].includes(sleeve.k)?1:2;
 const lower=separate?v.bottom?.k||v.tights?.k||'base':'',short=['run','bermuda','base','bike'].includes(lower);
 const length=lower==='base'?({trunks:.55,briefs:.43,highrise:.47,seamless:.43,shortie:.53,boxers:.68}[v.underwear?.k]||.68):lower==='run'?.64:lower==='bike'?.79:.91;
 return {...v,upper,inner,style,separate,lower,short,length,coverTop,coverBottom,shirt:separate?base.c:f.pal.shirt,pants:separate?v.bottom?.c||v.tights?.c||v.underwear?.c||'#333d4c':f.pal.pants,sleeves,
  sleeve:sleeve?.k==='raglan'?'#e0d9cb':sleeve?.c||(upper?f.pal.shirt:null),width:['cargo','barrel','trouser'].includes(lower)?1.13:separate&&!v.bottom&&v.tights?.88:1}
}
function legs727(v,side,x,hip,knee,foot,w,bare,high,shorts,skirt,simple){
 const k=v.lower,mid=(a,b,t)=>a.slice(0,3).map((n,i)=>mix(n,b[i],t)),thigh=[x,hip+.033,0];
 if(bare&&v.tights&&k!=='bike'){
  const c=v.tights.c;
  if(!skirt||k==='pleats')link(thigh,knee,.103*w,c,.082*w,7);
  if(v.tights.k!=='bike'){link(knee,foot,.088*w,c,.059*w,7);oval(...knee,.084*w,.084,.084*w,c,6)}
 }
 if(bare&&v.socks){
  const s=v.socks.k,at={lin:.05,ankle:.21,crew:.48,wool:.62,high:.89}[s];
  if(!high||at>.43){
   const c=v.socks.c,r=.064+.042*at;
   link(foot,mid(foot,knee,at),.069*w,c,r*w,7);
   if(s==='crew'||s==='high')for(const n of [.06,.14])link(mid(foot,knee,at-n),mid(foot,knee,at-n+.037),r*w+.003,'#38546e',r*w+.003,7)
  }
 }
 if(simple||!v.separate||skirt)return;
 const c=v.pants,shine=blend(c,'#eadfd4',.26),dark=tint(c,.64);
 if(k==='cargo'){
  const [a,b,d]=mid(thigh,knee,.59);box(a+side*.113*w,b-.06,d,.058,.141,.151,tint(c,.85));box(a+side*.131*w,b+.038,d,.042,.041,.158,shine)
 }
 if(k==='track'||k==='run'){
  const seam=(a,d)=>link([a[0]+side*.114*w,a[1],a[2]],[d[0]+side*.1*w,d[1],d[2]],.017,'#e3ddcb',.016,5);
  seam(thigh,mid(thigh,knee,shorts?v.length:1));if(!shorts)seam(knee,foot)
 }
 if(k==='barrel')link(knee,mid(knee,foot,.78),.119*w,c,.112*w,8);
 if(k==='straight'||k==='barrel'||k==='chino')link(mid(foot,knee,.07),mid(foot,knee,.18),.097*w,shine,.101*w,8);
 if(['straight','barrel','chino','trouser'].includes(k))link([x*1.65,hip+.094,-.082],[x,hip-.049,-.136],.012,dark,.009,4);
 if(v.short&&!v.coverBottom)link(mid(thigh,knee,v.length-.05),mid(thigh,knee,v.length),.117*w,k==='base'?shine:dark,.117*w,7)
}
function torso727(v,w,hip,waist,waistW,h,shoulder,seated,simple){
 const k=v.style,c=v.upper.c,trim=tint(c,.68),stitch=blend(c,'#f4e7d2',.36),cream='#eee6d6';
 const open=['barn','blazer','truckerJ','moto','cardigan','check'].includes(k),coat=!!v.coat;
 const inner=v.inner?.c||v.shirt,lo=waist-(coat?.105:.029);
 const band=(y,t,col)=>clothBand(y,y+t,shoulder*.977,.176,shoulder*.977,.176,col);
 if(coat||v.mid){
  tapered(0,lo,0,waistW*2.22,.286,.333,shoulder*1.93,.358,c);
  tapered(0,lo+.286,0,shoulder*1.93,h-lo-.245,.358,shoulder*1.93,.309,c);
  if(k==='parka'&&!seated)tapered(0,hip-.103,.003,.552*w,.19,.41,waistW*2.29,.347,c);
  clothBand(lo-.008,lo+.023,waistW*1.14,.182,waistW*1.14,.182,trim)
 }
 if(simple)return;
 if(open){
  const span=k==='blazer'?.037:.095;
  quad(pt(-span,lo,-.185),pt(span,lo,-.185),pt(.116,h+.026,-.185),pt(-.116,h+.026,-.185),inner);
  for(const s of [-1,1]){
   link([s*span,lo,-.191],[s*.116,h+.022,-.191],.012,trim,k==='blazer'?.045:.019,5);
   if(coat)box(s*shoulder*.615,lo+.079,-.18,.092,.074,.022,trim);
   if(k==='barn'||k==='truckerJ'||k==='check')box(s*shoulder*.61,h-.128,-.18,.097,.058,.023,stitch)
  }
 }
 if(['polo','camp','oxford','snap','rugby','barn','truckerJ','blazer','check'].includes(k)){
  for(const s of [-1,1])polygon([pt(s*.033,h+.041,-.165),pt(s*.131,h+.021,-.168),pt(s*.101,h-.068,-.202)],k==='rugby'?cream:k==='barn'?'#725740':stitch);
  if(!open)for(let i=0;i<(k==='polo'||k==='rugby'?2:5);i++)box(0,h-.062-i*.074,-.185,.018,.016,.012,cream)
 }
 if(k==='zip'||k==='puffer'||k==='parka'||k==='bomber'||k==='shell'){
  if(k==='puffer')for(let i=0;i<5;i++)band(lo+.065+i*.086,.013,trim);
  cylinder(0,h+.021,0,.131,.062,trim,9,.123);stripe148(0,k==='zip'?h-.175:lo,h+.033,.018,.192,trim);box(.004,h-.021,-.2,.026,.043,.014,'#c0c5cb')
 }
 if(k==='hood'||k==='shell'||k==='parka'){
  oval(0,h-.013,.138,.2,.127,.13,trim,8);
  for(const s of [-1,1])link([s*.077,h+.043,-.14],[s*.064,h-.173,-.201],.008,cream,.01,5);
  if(k==='hood')box(0,waist+.011,-.181,.265,.107,.036,trim)
 }
 if(k==='rugby')for(const n of [0,1,2])band(waist+.047+.122*n,.052,n===1?cream:'#273949');
 if(k==='vest'||k==='jersey'){
  for(const s of [-1,1])link([s*.119,h+.02,-.14],[0,h-.075,-.178],.02,cream,.014,5);
  if(k==='vest')for(let i=-1;i<2;i++)for(let j=0;j<2;j++){
   const x=i*.113,y=waist+.077+j*.131;
   quad(pt(x-.054,y,-.18),pt(x,y-.064,-.18),pt(x+.054,y,-.18),pt(x,y+.064,-.18),j%2===abs(i)?stitch:trim)
  }else{stripe148(-.041,waist+.075,h-.127,.039,.18,cream);stripe148(.048,waist+.075,h-.127,.039,.18,cream);band(waist,.023,cream)}
 }
 if(k==='tee'||k==='oxford')box(-.106*w,h-.166,-.159,.088,.09,.026,trim);
 if(k==='snap')for(const s of [-1,1])link([s*.19*w,h,-.157],[0,h-.137,-.185],.016,cream,.012,5);
 if(k==='check')for(const s of [-1,1])for(let i=0;i<4;i++){stripe148(.15*w*s,lo,h-.026,.017,.188,trim);box(.151*w*s,lo+.067+i*.1,-.184,.087,.022,.012,trim)}
 if(['tank','sport','bralette','cami','undershirt','rib','heat'].includes(k)){
  cylinder(0,h+.026,0,.121,.026,trim,9,.116);
  if(k==='sport'||k==='bralette')band(waist+.135,.036,trim)
 }
}
function trim727(v,waist,h,width,w,simple){
 if(v.belt&&!v.coat){
  const c=v.belt.c,k=v.belt.k;
  clothBand(waist,waist+.046,width*1.18,.192,width*1.17,.195,c);
  box(0,waist-.004,-.193,k==='concho'?.109:.069,.052,.032,k==='web'?'#2a343b':'#dbb572');
  if(k==='braid'&&!simple)for(let i=-4;i<=4;i++)box(i*.052*w,waist+.011,-.194,.01,.026,.014,tint(c,1.35))
 }
 if(v.scarf&&!bodyEye108){
  const k=v.scarf.k,c=v.scarf.c;
  if(k==='tie'){box(0,h-.036,-.198,.049,.051,.033,c);stripe148(0,waist+.059,h-.027,.054,.216,c)}
  else{
   cylinder(0,h-.015,0,.154,.092,c,10,.136);
   if(k==='scarf'){box(.077,h-.327,-.192,.108,.377,.057,c);box(.076,h-.312,-.192,.11,.023,.063,tint(c,.68))}
   else polygon([pt(-.129,h+.027,-.195),pt(.129,h+.027,-.195),pt(0,h-(k==='kerchief'?.137:.078),-.211)],c)
  }
 }
 if(v.lower==='base'&&!v.coverBottom&&!v.belt&&!v.coat)clothBand(waist-.012,waist+.021,width*1.12,.17,width*1.12,.17,tint(v.pants,.65))
}
function arm727(v,top,elbow,hand,w,sw){
 const c=v.sleeve;
 if(v.sleeves===2&&c){const t=hand.map((n,i)=>mix(n,elbow[i],.18));link(t,hand,.074*sw,tint(c,.73),.067*sw,7)}
 if(v.style==='rugby'||v.style==='jersey')link(top.map((n,i)=>mix(n,elbow[i],.34)),top.map((n,i)=>mix(n,elbow[i],.54)),.101*sw,'#eee9d9',.095*sw,7);
 if(v.gloves){const c=v.gloves.c;link(hand,hand.map((n,i)=>mix(n,elbow[i],.14)),.064*w,c,.069*w,7)}
}
function cap727(q,f,y,pose,simple){
 const k=q.k,c=q.c,band=tint(c,.74),roof=pose?.cab275;
 if(k==='visor'&&f.hair!==5)hair3(f,y,0,simple);
 if(f.hair>=0){
  tapered(0,y-.068,.094,.314,.207,.158,.341,.17,f.pal.hair);
  for(const s of [-1,1])box(s*.155,y+.019,.032,.035,.136,.196,f.pal.hair);
  if(k==='visor')tapered(0,y+.111,0,.331,.099,.322,.305,.304,f.pal.hair)
 }
 if(k!=='visor'){
  cylinder(0,y+.081,0,.212,roof?.109:.139,c,12,k==='beanie'?.194:.173);
  oval(0,y+.19,0,.18,roof?.046:.072,.18,c,10)
 }
 cylinder(0,y+.078,0,.218,k==='beanie'?.081:.046,band,12,.211);
 if(k==='ranch'||k==='bucket')cylinder(0,y+.059,0,k==='ranch'?.303:.258,.038,c,13,.218);
 else if(k!=='beanie')oval(0,y+.086,-.192,.174,.024,.144,c,10);
 if(!simple&&k!=='visor')box(0,y+.117,-.201,k==='trucker'?.13:.065,.043,.021,k==='trucker'?'#eedcc0':tint(c,1.44))
}
function folded727(q,y){
 const v=cuts727[q.k],c=q.c,d=v.space>1?.317:.195;
 if(v.slot==='head'){oval(0,y+.068,0,.114,.08,.117,c,8);if(q.k!=='beanie')box(0,y+.024,-.105,.163,.017,.093,c);return}
 const h=.027*v.space;box(0,y,0,d,h,d*.73,c);box(-d*.28,y+h,0,d*.32,.018,d*.73,tint(c,.8));box(d*.32,y+h,0,d*.31,.017,d*.73,c)
}