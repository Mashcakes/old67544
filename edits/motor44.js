// Fleet additions start at 29. Prices and road distances follow the game's
// compressed economy and world scale, not a real-world model comparison.
for(const [n,body,w,h,l,max,acc,pay] of [
 ['Chevro Plains 1500','Crew-cab pickup',2.01,1.91,5.62,31,13,1195],
 ['Forde Prairie GT','Pony coupe',1.92,1.38,4.76,43,24,1425],
 ['Jeeper Mesa 4x4','Trail utility',1.93,1.89,4.54,29,12,1020],
 ['Toyoda Aura H','Hybrid sedan',1.82,1.48,4.6,31,14,780],
 ['Volven North 90','Touring wagon',1.91,1.59,4.94,35,16,1210],
 ['Cadella Monarch','Luxury sedan',1.94,1.52,5.16,38,20,1540],
 ['Chevro Comet ZR','Mid-engine coupe',1.99,1.28,4.47,47,27,2140],
 ['Edison Metro E','Electric hatchback',1.77,1.58,4.13,33,18,854]
])CAR.push({n,body,w,h,l,max,acc,pay});
function usClock44(h){const t=mod(h,24),hour=Math.floor(t);return (hour%12||12)+':'+String(Math.floor((t-hour)*60+.00001)).padStart(2,'0')+(t<12?' AM':' PM')}
const usTemp44=()=>G?.modern?.miles===false?Math.round(tempNow())+'°C':Math.round(tempNow()*1.8+32)+'°F';
const usDistance44=d=>G?.modern?.miles===false?d>999?(d/1000).toFixed(1)+' km':d+' m':d<160?Math.round(d*3.28084)+' ft':(d/1609.344).toFixed(2)+' mi';
const trail44=c=>[4,5,7,29,31].includes(c.type);
const sport44=c=>[10,13,16,19,30,35].includes(c.type);
const axle44=c=>[7,29,31].includes(c.type)?'4×4':[5,6,8,10,27,28,33].includes(c.type)?'AWD':[4,11,12,13,14,16,17,18,19,30,34,35].includes(c.type)?'RWD':'FWD';
const roof44=c=>[3,5,6,7,28,31,33,36].includes(c.type);
const tires44={touring:['Touring','Balanced road grip and range',65],summer:['Sport','Sharper on dry pavement · less grip in rain',159],rain:['Wet weather','Better traction in rain · modest dry grip',115],trail:['All-terrain','More traction on sand · added drag on pavement',148]};
function openDriveSpec44(c){if(isOpenRide(c))return '';return `<div class="vin44">${tag(axle44(c))}${tag(electric(c)?tankSize(c)+' kWh':c.type===32?'Hybrid':trail44(c)?'Heavy duty':sport44(c)?'Sport':'Touring')}${tag((CAR[c.type].l*3.28084).toFixed(1)+' ft')}</div>`}
function fitments44(c,allowed){if(isOpenRide(c))return '';const a=rig(c);
 return tile('car','Tires, steering & trim',tires44[a.compound][0]+' · '+(a.sportRack?'Quick ratio':'Factory steering'),()=>show('runningGear44',{id:c.id}),tag(axle44(c)))
}
V.runningGear44=o=>{
 const c=G.cars.find(v=>v.id===o.id);if(!c)return V.vehicles({});const a=rig(c),d=CAR[c.type],allowed=atWorkshop(c);
 const part=(name,note,price,run,off=false)=>tile('tool',name,note,()=>fitPart(c,name,price,run),off?tag('Fitted','good'):tag(price?money(price):'Free','gold'),!allowed||off||price>G.cash);
 const style=roof44(c)?'Roof rails':c.type===29?'Bed cover':'Chin splitter';
 let b=rideArt(c.type,c.col)+openDriveSpec44(c)+`<p>${allowed?'Fitting takes 20 minutes per item. Stand near your parked car.':'Park, get out and stand near the vehicle or use your home garage.'}</p><h3>Tire compound</h3><div class="stack">`;
 b+=Object.entries(tires44).map(([k,[n,t,v]])=>part(n,t,v,()=>a.compound=k,a.compound===k)).join('');
 b+=`</div><h3>Handling & body</h3><div class="stack">${part(a.sportRack?'Restore factory steering':'Quick steering rack','More response at low speed · reduced assist at speed',a.sportRack?0:138,()=>a.sportRack=!a.sportRack)}${part((a.rack?'Remove ':'Fit ')+style,roof44(c)?'Visible roof rails · small range penalty':c.type===29?'Sealed cargo bed · slightly less drag':'Front aero trim · steadier at speed',a.rack?0:96,()=>a.rack=!a.rack)}</div>`;
 return panel('Running gear',d.n+' · '+money(G.cash),b,btn('Back',back,'fill'),'narrow','tool')
};
function loadFactor44(c){
 if(isOpenRide(c))return 1;const a=rig(c);
 return (c.type===32?.7:trail44(c)?1.2:sport44(c)?1.11:1)*(a.compound==='trail'?1.09:a.compound==='summer'?1.04:1)*(a.rack?(roof44(c)?1.035:c.type===29?.963:1):1)
}
function chassis44(c,lr,v,fw){
 if(isOpenRide(c))return {grip:1,steer:1,pull:1,stop:1};
 const u=rig(c),awd=['AWD','4×4'].includes(axle44(c)),sport=sport44(c),heavy=trail44(c)||[11,12,17,18,28].includes(c.type),wet=G.weather==='Rain',sand=seaward(c)>sandLine&&!onPier(c),stress=cl(v/28,0,1),corner=abs(lr)*stress;
 let grip=u.compound==='rain'?(wet?1.19:.984):u.compound==='summer'?(wet?.84:1.099):u.compound==='trail'?(sand?1.21:.944):1;
 const pull=(sand?(trail44(c)?1.34:1)*(u.compound==='trail'?1.11:1):wet&&awd?1.1:1)*(v<8&&electric(c)?1.11:1);
 const steer=(sport?1.042:heavy?.923:1)*(u.sportRack?1.16-.12*stress:1)*(1-(awd?.03:axle44(c)==='FWD'?.108:.045)*corner*abs(fw));
 if(u.rack&&!roof44(c)&&c.type!==29)grip*=1+stress*.042;
 return {grip:grip*(1-(heavy?.108:.03)*corner),steer,pull,stop:heavy?.907:sport?1.066:1}
}
function coachwork44(c,w,l,h,cabZ,cd,col,low,pickup,tall,van){
 const u=c.build||{},black='#242b37',chrome='#aab8c4',z=l*.505,tail=c.braking?'#fc5945':'#a7373b',dark=tint(col,.72),trail=trail44(c);
 if(!van){
  for(let side of [-1,1]){
   box(side*w*.429,.838,cabZ,.046,.048,cd*.94,chrome);
   box(side*w*.48,.672,cabZ+.53,.055,.029,.176,chrome);
   if(!low||c.type===27)box(side*w*.474,.804,cabZ+.285,.054,.022,cd*.642,dark);
   if(trail)box(side*w*.502,.221,0,.166,.064,.526*l,black);
   if(c.type===34||c.type===30)for(let i=0;i<3;i++)box(side*(.48+.108*i),.521,z+.008,.067,.216,.038,tail,c.braking?.87:.35);
   if(c.type===35){box(side*w*.302,.79,l*.282,.36,.137,.83,dark);for(let j=0;j<5;j++)box(side*w*.323,.929,l*(.238+j*.028),.249,.021,.059,black)}
   if(c.type===29||c.type===31){box(side*w*.33,.43,z,.177,.36,.056,tail,c.braking?.9:.35);box(side*w*.33,.54,z+.033,.18,.094,.034,'#cbb997')}
   if(c.type===32||c.type===36)box(side*w*.31,.486,-z,.204,.03,.055,'#73b8df',.35)
  }
  if(u.rack&&roof44(c))for(const side of [-1,1]){box(side*w*.34,h+.047,cabZ+.082,.063,.076,cd*.68,black);box(0,h+.13,cabZ+.08+side*cd*.223,w*.733,.045,.085,chrome)}
  if(c.type===29&&u.rack)box(0,.97,l*.326,w*.846,.058,.276*l,black);
  if(u.rack&&!roof44(c)&&c.type!==29)box(0,.211,-l*.489,w*.985,.067,.212,black);
  if(c.type===31){link([0,.976,l*.495],[0,.976,l*.529],.338,black,.338,13);link([0,.976,l*.528],[0,.976,l*.538],.211,chrome,.203,10)}
  if(!electric(c)){
   box(0,.48,-z,w*(trail?.425:.374),trail?.32:.24,.047,black);
   for(let i=-2;i<=2;i++)if(trail)box(i*.147,.493,-z-.029,.057,.255,.021,chrome);else box(0,.606+i*.047,-z-.027,w*.332,.013,.015,i?dark:chrome);
   for(let s of (low?[-1,1]:[-1]))link([s*w*.322,.298,z-.118],[s*w*.322,.298,z+.063],.054,chrome,.062,8)
  }else box(0,.464,-z,w*.419,.21,.051,col);
  if(c.type===33||c.type===36)box(0,h-.043,cabZ+cd*.385,w*.81,.069,.246,dark)
 }
 box(0,.636,z+.041,.473,.026,.021,'#4172ae');box(0,.553,z+.042,.349,.047,.012,'#394463');for(const x of [-.114,-.054,.019,.118])box(x,.545,z+.051,.012,.078,.012,'#f0dda9');
 if(c.showroom||c.id===p.ride||dist(p,c)<13){
  for(const side of [-1,1])for(const z0 of [-l*.325,l*.328]){
   for(let j=0;j<5;j++){
    const v=j*TAU/5+(c.spin44||0),X=side*w*.548;
    link([X,.35+.061*cos(v),z0+.061*sin(v)],[X,.35+.192*cos(v),z0+.192*sin(v)],.021,'#cbd4df',.017,4)
   }
  }
 }
}
