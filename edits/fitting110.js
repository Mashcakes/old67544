const sizes110=['XXS','XS','S','M','L','XL','2XL','3XL','4XL'],chestNames110=['Minimal','Subtle','Medium','Full','Very full','Extra full'];
// These are Palmera store sizes, not a medical or real-world sizing chart.
function dimensions110(f){
 const scale=frameWidth(f)*(1+((f.height??1)-1)*.31),b=f.chest110||0;
 const chest=scale*(89*frameCut(f,1)+b*4.4+((f.buildDepth??50)-50)*.125),waist=scale*(78*frameCut(f,2)+((f.waist??50)-50)*.12);
 const hips=scale*(93+((f.hipSpan??50)-50)*.24+(buildProfiles48[f.body]?.[0]||0)*41);
 const max=Math.max(chest,waist+16,hips+1);
 return {chest:Math.round(chest),waist:Math.round(waist),hips:Math.round(hips),fit:cl(Math.ceil((max-79)/6.8),0,8)}
}
const targetSize110=f=>dimensions110(f).fit;
const labels110=f=>sizes110.map((s,i)=>s+(i===targetSize110(f)?' · recommended':''));
function fitNote110(f,tag){const delta=tag-targetSize110(f);return delta< -1?'Too small to fasten':delta===-1?'Snug · pulls at the seams':delta===0?'Fits comfortably':delta===1?'Relaxed fit':'Oversized · fabric bunches'}
function fitCost110(a){
 const t=piece97(a);if(!t||t.size110==null||t.model!==a.f.look)return 0;
 const d=t.size110-targetSize110(a.f),sport=a===p&&runAnim>.63;
 if(!d||d===1)return 0;
 return d<0?(sport?1.7:1.04)*(t.material===1?1.39:1)*Math.min(2,-d):sport?1.03:.42
}
function fitSelector110(f,o,refresh){
 const sale=!o.owned,m=dimensions110(f),i=f.wear110??m.fit;
 const size=sale?select('Outfit size',i,labels110(f),v=>{f.wear110=+v;const t=match96(f,'look');if(t)paintItem96(f,'look',t);refresh()}):`<b>Size ${sizes110[i]}</b>`;
 return `<div class="fitting110">${size}<small>Chest ${m.chest} · waist ${m.waist} · hips ${m.hips} cm</small><div class="between"><b>${fitNote110(f,i)}</b>${tag('Best fit · '+sizes110[m.fit])}</div>${i===m.fit?'':`<small>${sale?'A new size is a separate purchase.':'Use Alter at Willow to refit a spare garment.'}</small>`}</div>`
}
function alterPlan110(t,tool,skill){
 const size110=targetSize110(p.f),delta=size110-t.size110;
 return {t,size110,fee:Math.ceil(5+(delta>0?fabric97[t.material][1]*.45:2)*abs(delta)),h:(.59+.19*abs(delta))*(tool?.68:1)*(1-.022*skill),label:delta>0?'Let out seams':'Take in seams'}
}
function alterCard110(t,v){return `<div class="fitting110"><b>Refit · ${sizes110[t.size110]} → ${sizes110[v.size110]}</b><small>${fitNote110(p.f,t.size110)}. ${v.size110===t.size110?'No alterations needed.':(v.size110>t.size110?'Matching insert panels and thread are included.':'Remove excess fabric and resew the seams.')+' Keeps the color, trim and laundry record.'}</small></div>`}
function contour110(){
 const v=rack96(),h=3.75,cost=5100,n=editModel.chest110,why=!mercy96()?'Visit Mercy General.':v.jawAt>now()?'Recovering until '+dayStamp(v.jawAt):p.ward||p.hp<80?'Come back when you feel better.':n===p.f.chest110?'Pick a different contour to preview.':G.cash<cost?'Not enough cash.':!floorReady(L.clinic,h)?'Not enough time before closing.':'';
 const body=`<div class="cols create-cols"><div><h3>Chest contour</h3><p>Current · ${chestNames110[p.f.chest110]}</p>${select('Preview',n,chestNames110,k=>{editModel.chest110=+k;redraw(true)})}<div class="sheen96">${timeFact('Suggested size',sizes110[targetSize110(p.f)]+' → '+sizes110[targetSize110(editModel)])}${timeFact('Appointment',spanLabel(h))}${timeFact('Recovery','14 days')}${timeFact('Procedure',money(cost))}</div><p>${why||'This change is permanent. Your existing clothes keep their sizes. You may need alterations at Willow.'}</p></div><div id="preview"></div></div>`;
 return panel('Plastic surgery','Mercy General · Consultation',body,btn('Cancel',back)+btn('Book · '+money(cost),()=>{
  if(why)return;
  appointment96('Chest contour',h,cost,()=>{p.f.chest110=n;v.jawAt=now()+336;changeNeed({comfort:-27,energy:-26});moodlet('tired','Recovering after a procedure.',18,55);msg('Mercy General','Your clothing fit may have changed. Best fit now: '+sizes110[targetSize110(p.f)]+'. You can have existing garments altered at Willow.')},'Change to '+chestNames110[n]+'. Recovery limits new appointments for two weeks.',['cot','counter'])
 },'primary',!!why),'','care')
}