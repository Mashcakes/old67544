// Town outfits reuse the same cloth cuts and warmth model as the inventory.
// Only people without a player wardrobe use these weather choices.
const outer743=new WeakMap();let forecast743={};
function layers743(a){
 if(!a?.f||a.f.age<18||a.ward||a.unit||a.field||a.role==='Staff'||!playing)return {};
 if(forecast743.city!==G||forecast743.weather!==G.weather||forecast743.h!==Math.floor(now()*4))forecast743={city:G,weather:G.weather,h:Math.floor(now()*4),air:outdoor182()};
 const outside=!a.lot&&!a.ride,prev=outer743.get(a);if(prev?.f===forecast743&&prev.outside===outside)return prev.v;
 const v={},h=hash652(personKey(a)||a.f.name),air=forecast743.air,temp=air.temp-(h%5-2),rain=G.weather==='Rain',tone=colors727[(h>>>6)%colors727.length],put=(k,c)=>{const d=cuts727[k];if(d)v[d.slot]={k,c:c||d.c}};
 if(outside){
  if(rain)put('shell',tone);else if(temp<15)put(h%3?'barn':'bomber',tone);
  if(temp<11)put('zip');if(temp<9)put('scarf',colors727[h%8]);
  if(temp<8)put('beanie');else if(!rain&&temp>25&&h%3===0)put('cap',tone);
  if(temp<6)put('glove');if(h%6===2&&!v.coat&&temp<20)put('check',tone)
 }else if(temp<12&&h%3===1)put('zip',tone);
 outer743.set(a,{v,outside,f:forecast743});return v
}
function wearGuide743(v){
 const air=outdoor182(),layers=Object.values(v),fog=G.weather==='Rain',shell=v.coat&&cuts727[v.coat.k].fiber==='shell';
 const warmth=layers.reduce((sum,q)=>sum+cuts727[q.k].warmth,0),warm=layer182(p).warmth;
 const note=p.bio.wet>45?'Wet fabric · change into dry layers':fog?shell?'Rain shell on':'A shell keeps rain off':warm+air.temp>30?'Warm out · lighter layers may help':warm+air.temp<13?'Cold out · add a mid layer or coat':'Dressed for mild weather';
 return `<div class="wear743"><div>${ic(fog?'water':'sun',15)} <b>${usTemp44()}</b><span>${note}</span></div><div><span>Layer warmth +${warmth.toFixed(1)}</span><span>${pocketCount651()} L pockets</span></div></div>`
}
