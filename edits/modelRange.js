// Original shape, capacity, dispatch type and price remain the values for the first 20 entries.
const nameplates=['Toyoda Camara','Hondo Civita','Volkswell Fairway','Chryslerra Voyager','Forde F-160','Chevro Summit','Subaro Trailback','Jeeper Ranger','Forde Sentinel PI','Toyoda Metro Cab','Nishan GT-X','Forde Rescue 350','Mercer Sprinter','Portsche Spyre','Bavaria 740L','Voltra Pebble','Dart Vandal R/T','Chevro Parcel 40','Newflier Metro 42','Mazuno MX-6'];
CAR.forEach((d,i)=>{d.body=d.n;d.n=nameplates[i]});
for(const [n,body,w,h,l,max,acc,pay] of [
 ['Yamato R7S','Sport motorcycle',.82,1.18,2.12,46,26,525],['Hartley Iron 900','Cruiser motorcycle',.98,1.24,2.39,38,20,642],
 ['Trekk Metro 3','City bicycle',.69,1.12,1.84,8.2,8,41],['Giantis Peak','Mountain bike',.76,1.17,1.91,10.2,10,68],['Santa Coast 32','Skateboard',.55,.21,.91,6.65,8,16],
 ['Segwayn Zip','E-scooter',.58,1.15,1.28,7.1,11,99],['VoltVelo S2','Electric bicycle',.72,1.19,1.94,10.65,12,138]
])CAR.push({n,body,w,h,l,max,acc,pay});
const isOpenRide=c=>c?.type>=20,motorCycle=c=>c?.type===20||c?.type===21,footPowered=c=>c?.type>=22&&c.type<=24,lightRide=c=>c?.type>=22;
const speedUnit=()=>G?.modern?.miles===false?'km/h':'mph';
const speedNumber=k=>Math.round(k/(G?.modern?.miles===false?1:1.609344)),speedText=k=>speedNumber(k)+' '+speedUnit();
const colorways=['#b2bac3','#343849','#f2b866','#bde7f5','#e35444'];
function readBuild(d){return {brakes:int(d?.brakes,0,0,3),chassis:int(d?.chassis,0,0,3),trans:int(d?.trans,0,0,3),power:int(d?.power,0,0,3),wheel:int(d?.wheel,0,0,4),decal:!!d?.decal,dust:num(d?.dust,12,0,100),wax:num(d?.wax),lamps:valid(d?.lamps,['auto','on','off'],'auto'),mode:valid(d?.mode,['eco','normal','sport'],'normal')}}
const rig=c=>c.build??=readBuild(),rimColor=c=>colorways[c.build?.wheel||0];
const beams=c=>!c.showroom&&(c===car()||c.ai||c.booking||c.pursuit)&&(c.build?.lamps==='on'||c.build?.lamps!=='off'&&(night>.15||G.weather==='Rain'));
const poweredLabel=c=>footPowered(c)?'Human power':electric(c)?'Battery':'Gasoline';
function isSalesLot(l){return l===L.dealer||!!l?.storefront?.stock}
function floorStock(l){return l?.storefront?.stock||[0,1,2,3,4,5,6,7,10,12,13,14,15,16,17,19]}
function displayType(l,f){const stock=floorStock(l),index=f.i<4?0:1;return stock.includes(f.showType)?f.showType:stock[index]}
const carValue=i=>CAR[i].pay*3;
function bikeRebate(i){return i>=22&&residentCard().card&&G.cool['bikeGrant'+p.id]===1?Math.min(45,Math.floor(carValue(i)*.4)):0}