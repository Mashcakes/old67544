Object.assign(bagTypes,{sling:{name:'Crossbody sling',space:7,cost:31},mini:{name:'Mini backpack',space:12,cost:42},satchel:{name:'Messenger bag',space:18,cost:62},roller:{name:'Roll-top commuter',space:23,cost:76},duffel:{name:'Gym duffel',space:35,cost:94}});
const newBagArt={sling:'M6 19Q20 11 29 7l6 14-21 11zM9 22l23-11M12 16L9 5M32 25l2 9',mini:'M16 8V5h8v3M10 32V16q0-8 10-8t10 8v16zM13 24h14v8H13zM16 16h8',satchel:'M5 14h30v18H5zM5 15l15 8 15-8M21 21v4M11 13L25 4l6 10',roller:'M10 14h20v21H10zM7 6h26v8H7zM19 13v10h3V13M14 29h12',duffel:'M3 20q0-6 7-6h20q7 0 7 6v10H3zM13 30V13q0-7 7-7t7 7v17M3 22h10M27 22h10'};
const leatherTones=['#222a39','#364766','#4390aa','#4a7366','#bfad87','#90563f','#b7484d','#e47f42','#e0ae49','#dfa2bb','#8369a6','#e8e6dd'];
const toneLabels=['Ink','Navy','Lake','Pine','Sand','Cognac','Cherry','Clay','Ochre','Rose','Iris','Pearl'];
function creatorPack(o){const k=firstKit(o);return k.wear==='auto'?draftMode==='free'&&o.roll?o.roll.wear:'pack':k.wear}
function packColor(wear,c){return isColor(c)?c:({belt:'#90563f',tote:'#9b5042',trail:'#4a7366',sling:'#222a39',roller:'#bfad87',satchel:'#90563f',mini:'#dfa2bb',duffel:'#b7484d'})[wear]||'#364766'}
function faceBag(w){ccAngle=['belt','sling'].includes(w)?PI+.48:['tote','duffel','satchel'].includes(w)?PI-.92:.62}
function colorChoices(c,fn){
 const name=toneLabels[leatherTones.indexOf(c)]||c.toUpperCase();
 return `<div class="fabric-label"><span>Bag color</span><b>${name}</b></div><div class="fabric-picks">${leatherTones.map((v,i)=>`<button style="--inkbag:${v}" aria-label="Bag color: ${toneLabels[i]}" title="${toneLabels[i]}" aria-pressed="${c===v}" ${action(()=>fn(v))}>${c===v?ic('check',14):''}</button>`).join('')}<label class="spectrum" title="Custom color"><input type="color" value="${c}" aria-label="Custom bag color" ${change(v=>{if(isColor(v))fn(v)})}></label></div>`
}
function kitPalette(o,f){
 const w=creatorPack(o);if(w==='none')return `<small>${pocketSize(f)} L in your ${esc(wardrobe[f.look][0].toLowerCase())}.</small>`;
 const c=packColor(w,firstKit(o).color);
 return colorChoices(c,v=>{firstKit(o).color=v;faceBag(w);o.closeUp=false;redraw(true)})+`<div class="pack-preview" style="--swatch:${c}">${bagSymbol(w)}<div><b>${bagLimit(w,f)} L total</b><small>${pocketSize(f)} L pockets + ${bagTypes[w].space} L bag</small></div>${btn('View bag',()=>{o.closeUp=false;faceBag(w);redraw(true);$('preview')?.scrollIntoView({block:'nearest'})},'small')}</div>`
}
function packMark(k){return `<span class="pack-art" style="--swatch:${packColor(k,G.carry.colors[k])}">${bagSymbol(k)}</span>`}
function wearPalette(o,editable){
 const w=G.carry.wear;if(w==='none')return '';
 return editable?colorChoices(packColor(w,G.carry.colors[w]),v=>{G.carry.colors[w]=v;saveTimer=37;redraw(true)}):'<small>Change bag color at home or at a clothing store.</small>'
}
function shapedPack(w,wide,hip,should,sw,fabric,ink,zip){
 if(w==='mini'||w==='roller'){
  const small=w==='mini',bottom=hip+(small?.16:.081),width=(small?.305:.394)*wide,h=small?.29:.38;
  for(const s of [-1,1]){link([s*.157*wide,should-.02,.224],[s*.18*wide,should+.03,-.1],.04,ink,.038,5);link([s*.18*wide,should+.03,-.1],[s*.212*wide,bottom+.03,-.071],.038,ink,.032,5);link([s*.212*wide,bottom+.03,-.071],[s*.133*wide,bottom+.056,.239],.035,ink)}
  tapered(0,bottom,.246,width,h,.197,width*.89,.194,fabric);box(0,bottom+.024,.344,width*.79,.129,.061,ink);box(0,bottom+.126,.374,width*.71,.012,.01,zip);
  if(small)oval(0,bottom+h,.245,width*.437,.057,.097,fabric,9);
  else{box(0,bottom+h-.027,.25,width*1.13,.098,.214,tint(fabric,.82));box(0,bottom+h-.123,.358,.053,.19,.023,ink);box(0,bottom+h-.101,.374,.062,.04,.017,zip)}return
 }
 if(w==='sling'){
  link([.179*wide,should+.018,-.126],[-.219*wide,hip+.182,-.178],.042,ink);link([.179*wide,should+.018,.123],[-.219*wide,hip+.182,.12],.037,ink);link([.179*wide,should+.018,-.126],[.179*wide,should+.018,.123],.039,ink);tapered(-.064,hip+.153,-.207,.292,.192,.1,.231,.103,fabric);box(-.064,hip+.308,-.267,.216,.01,.011,zip);box(.013,hip+.268,-.274,.018,.045,.012,zip);return
 }
 const gym=w==='duffel',x=-(gym?.361:.308)*wide,z=.095+.042*sw,y=hip-(gym?.19:.117),depth=gym?.514:.361;
 for(const s of [-1,1])link([.179*wide,should+.021,s*.109],[x,y+.22,z+s*depth*.38],.034,ink);
 box(x,y,z,gym?.249:.168,.268,depth,fabric);
 if(gym){for(const s of [-1,1]){box(x,y+.002,z+s*.159,.269,.277,.04,ink);oval(x,y+.135,z+s*.261,.126,.129,.053,tint(fabric,.83),7)}box(x,y+.27,z,.019,.016,.36,zip)}
 else{box(x,y+.141,z,.189,.151,.377,tint(fabric,.78));for(const s of [-1,1])box(x-.1,y+.107,z+s*.097,.016,.067,.03,zip)}
}
