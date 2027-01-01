// Ride height in tenths of an inch; alignment in tenths of a degree. The
// wheel package trades sidewall for rim without changing rolling diameter.
let lift717=0;
const rims717=['Factory','Club five','Rally dish','Split Y','Turbofan','Honeycomb','Classic mesh','Six spoke','Steel slots','Aero disc','Cross lace','Bead ring','Touring ten','Deep four','Directional'];
const patterns717=['Solid','Twin bands','Sunset fade','Club number','Checkered','Offset stripe','Two-tone roof','Speed blocks','Rally chevron','Coastline','Heritage panel','Outline','Hood blackout','Peak stripe'];
const finishes717=['Factory gloss','Satin','Pearl','Deep candy','Matte'];
const colors717=['#faefda','#212530','#ef7346','#be223f','#643f7c','#245687','#007772','#89a68a','#f3b536','#b4cad2','#63392a','#45505f'];
const styles717={skin717:['Paint studio','Paint, finishes & graphics','star'],rim717:['Wheel studio','Design, finish & diameter','gear'],stance717:['Ride height & camber','Springs, alignment & fitment','tool']};
function limits717(c){
 const k=c.type,truck=[4,5,7,28,29,31,40,43].includes(k),sport=sport44(c)||[13,19,30,35,44,45].includes(k),legacy=CAR[k].used;
 const heavy=truck||[3,11,12,17,18].includes(k),ev=electric(c),lug=heavy?'HD':sport?'Sport':legacy?'Heritage':'Street';
 const catalog=[0,1,3,5,7,12,14,...(heavy?[2,8,11]:[4,6,10]),...(ev||!legacy?[9]:[]),...(legacy||k===19||k===1?[8,13]:[]),...(!heavy&&[2,6,44,47].includes(k)?[2]:[])];
 const stock=([16,16,17,17,18,20,17,17,18,16,20,17,16,20,20,15,20,19,22,17][k]||({27:19,28:20,29:18,30:19,31:18,32:17,33:19,34:20,35:20,36:17,37:14,38:15,39:15,40:15,41:15,42:19,43:20,44:19,45:20,46:16,47:17,48:15,49:19})[k]||17);
 return {stock,heavy,sport,lug,truck,cam:heavy?20:sport?40:35,drop:ev?12:truck?22:heavy?12:sport?16:20,raise:truck?26:k===6||k===47?14:0,plus:Math.max(1,Math.min(legacy?3:2,22-stock)),catalog:[...new Set(catalog)]}
}
const valid717=v=>!!v&&typeof v==='object'&&['drop','front','rear','plus','wheel','design','finish','rim'].every(k=>Number.isInteger(v[k]))&&['base','accent'].every(k=>typeof v[k]==='string'&&isColor(v[k]));
function read717(c,v={}){
 const t=limits717(c);
 return {drop:int(v.drop,0,-t.raise,t.drop),front:int(v.front,0,-t.cam,5),rear:int(v.rear,0,-t.cam,5),wheel:valid(v.wheel,t.catalog,0),plus:int(v.plus,0,-1,t.plus),design:int(v.design,0,0,patterns717.length-1),finish:int(v.finish,0,0,finishes717.length-1),accent:isColor(v.accent)?v.accent:'#faefda',base:isColor(c.col)?c.col:'#314f6a',rim:int(c.build?.wheel,0,0,4)}
}
const groups717={skin717:['base','accent','design','finish'],rim717:['wheel','plus','rim'],stance717:['drop','front','rear']};
function install717(c,group,v){
 if(!valid717(v)||!own(styles717,group))return;
 const b=rig(c),next=read717(c,b.look717);
 for(const k of groups717[group])next[k]=v[k];
 if(group==='skin717'){c.col=v.base;if(v.design)b.decal=false}
 if(group==='rim717')b.wheel=int(v.rim,0,0,4);
 b.look717=read717(c,next);saveTimer=39;hudTimer=0
}
const coat717=c=>{const finish=c.build?.look717?.finish;if(!finish)return c.col;return blend(c.col,['','#747d88','#faf4ed','#130b24','#48494f'][finish],[0,.14,.19,.23,.26][finish])};
function sheet717(c){
 const v=c.build?.look717,rows=[];if(!v)return rows;
 if(v.design||v.finish)rows.push({k:'paint',name:patterns717[v.design],brand:finishes717[v.finish]});
 if(v.wheel||v.plus)rows.push({k:'wheels',name:rims717[v.wheel],brand:(limits717(c).stock+v.plus)+' in'});
 if(v.drop||v.front||v.rear)rows.push({k:'chassis',name:height717(v.drop),brand:'Camber '+angle717(v.front)+' / '+angle717(v.rear)});
 return rows
}
const height717=x=>!x?'Stock height':(x<0?'Lift ':'Drop ')+(abs(x)/10).toFixed(1)+' in';
const angle717=x=>(x/10).toFixed(1)+'°';
function grip717(c,v){
 const a=c.build?.look717;if(!a)return 1;
 const cam=(abs(a.front)+abs(a.rear))*.05,bend=cl(abs(c.steer||0)*v*1.3,0,1);
 return 1+cl(a.drop*.0008,-.03,.013)+Math.min(cam,2)*.011*bend-Math.max(0,cam-1.4)*.021-(a.plus>0&&G.weather==='Rain'?a.plus*.006:0)
}
function scrub717(c,i){const a=c.build?.look717;return a?1+Math.max(0,abs(i<2?a.front:a.rear)-8)*.014+Math.max(a.plus,0)*.04:1}
function wheel717(v,h,at,metal,w,y,rim,band){
 const design=v.wheel,count=[5,5,8,5,11,6,14,6,8,5,10,8,10,4,9][design],s=h.side;
 const disk=[2,4,8,9,11].includes(design),split=[3,5,10].includes(design),offset=[4,14].includes(design)?.26:design===6?.16:0;
 const V=(r,a,z=.012)=>at(s*(w+z),y+rim*r*cos(a),-rim*r*sin(a));
 if(disk)polygon(band(w+.004,rim*.915),metal,.98);
 const width=PI/count*(disk?.51:split?.17:design===1?.42:.31);
 for(let j=0;j<count;j++){
  const a=h.theta+j*TAU/count;
  for(const q of split?[-1,1]:[0]){
   const start=design===9?.71:disk?.44:.172,end=disk?.827:.965,theta=a+offset+q*PI/count*(design===5?.93:design===10?1.32:.42);
   const pt1=V(start,a-width,.018),pt2=V(start,a+width,.018),pt3=V(end,theta+width*.59),pt4=V(end,theta-width*.59);
   quad(pt1,pt2,pt3,pt4,disk?'#202835':metal,disk?.89:1.12);
   if(!disk)quad(pt1,pt4,V(end,theta-width*.59,-.003),V(start,a-width,0),metal,.67)
  }
  if(design===11||design===6||design===13){const r=design===13?.74:.884;quad(V(r-.04,a-.045,.02),V(r+.04,a-.045,.02),V(r+.04,a+.045,.02),V(r-.04,a+.045,.02),'#efce96')}
 }
}
function paint717(c,w,l,h,z,d,low,van){
 const a=c.build.look717,k=a.design,b=a.accent,roof=w*(low?.72:.79),len=d*(van?.89:.68),dark='#202837',light='#f0dfbc';
 if(!k)return;
 const hood=l*.47+z-d*.51,mid=-l*.47+hood*.5;
 const stripe=(x,width,color)=>{flat(x,.861,mid,width,hood,color);flat(x,h+.055,z+.08,width,len,color)};
 if(k===1||k===5||k===11){for(const s of [-1,1])stripe(k===5?w*(-.21+s*.065):s*w*.088,w*(k===5&&s===1?.027:k===11?.025:.122),b)}
 if(k===6||k===10)box(0,h+.017,z+.08,roof,.038,len,b);
 if(k===12||k===8)flat(0,.861,mid,w*(k===8?.36:.81),hood,k===8?b:dark);
 if(k===4)for(let i=0;i<6;i++)for(let j=0;j<5;j++)flat((i-2.5)*.078,h+.056,z+.08+(j-2)*len/5,.079,len/5,(i+j)%2?b:dark);
 if(k===13)stripe(0,w*.19,b);
 if(c.door>.05)return;
 for(const s of [-1,1]){
  const x=s*w*.506;
  const line=(y,dz,hh,len,color=b)=>box(x,y,dz,.007,hh,len,color);
  if(k===3){line(.451,.013,.344,.39);tr(c.x,c.z,c.a,c.showroom?.12:-vehicleDrop(c),c.showroom?c.displaySize||.53:1);for(const n of [-1,1])box(s*w*.511,.49,.013+.058*n,.009,.252,.047,dark)}
  if(k===1||k===5||k===11){line(.411,.01,.051,l*.378);line(.481,.01,.015,l*.378)}
  if(k===2||k===9)for(let i=0;i<18;i++){const t=i/17;line(.52+(k===9?.081*sin(i*.46):.11*t),(t-.5)*l*.39,.109,l*.024,blend(k===2?'#df6436':'#206b7d',b,t))}
  if(k===4)for(let i=-5;i<=5;i++)for(const j of [0,1])line(.456+j*.11,i*.11,.11,.11,(i+j)%2?b:dark);
  if(k===7||k===8||k===13)for(let j=0;j<5;j++)line(.389+j*.06,.37+(k===8?abs(j-2):j)*.045,.06,l*(.17+j*.026),j===0?light:b);
  if(k===10){line(.438,.054,.242,l*.39);line(.707,.054,.026,l*.39,light)}
 }
}
