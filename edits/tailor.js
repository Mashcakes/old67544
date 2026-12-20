// Append styles so older saves keep their numeric hair and wardrobe IDs.
hairNames.push('Taper fade','Chin-length bob','High puff','Long braids','Top knot','Swept waves');
wardrobe.push(['Sunset bowling shirt','Male',39],['Pinstripe suit','Male',124],['Ribbed crewneck','Male',42],['Daisy tea dress','Female',57],['Tennis polo & skirt','Female',48],['Scarf & fitted blazer','Female',85],['Trail vest & jeans','Unisex',55],['Rain shell & cargos','Unisex',69],['Racing coveralls','Unisex',78]);
Object.assign(historySkills,{courier:['Courier · Driving +1','drive'],maker:['Art school · Creativity +1','art'],carer:['Care work · Parenting +1','parenting'],housekeeping:['Housekeeping · Cleaning +1','cleaning']});
const styleDetails=f=>({jewel:int(f.jewel,0,0,4),beard:int(f.beard,f.hair===4?2:0,0,3),frames:int(f.frames,0,0,2),freckles:!!f.freckles});
const harmonies=[['Marina','#4b92ad','#222b47','#f6dda4','#f0e8d8'],['Citrus','#eba347','#665a42','#f8edcf','#342935'],['Hibiscus','#ad4163','#401f48','#f5ad8f','#fff2db'],['Dune','#e7cd9a','#77543c','#31565a','#77543c'],['Verdant','#357763','#26343a','#f5c35b','#e3dfd4'],['Asphalt','#262b39','#3d4553','#e36836','#1e222e']];
function previewZoom(o){return btn(o.closeUp?'Full body':'Face',()=>{o.closeUp=!o.closeUp;redraw(true)},'small',false,'search')}
function styleFields(f,o,sec,sections,filter,refresh){
 const choice=(n,k,list)=>select(n,f[k],choiceMap(list),v=>{f[k]=+v});
 const section=o.styleTab||'clothes';
 let html=`<div class="style-tabs">${tabs({clothes:'Outfit',head:'Hair & face',shape:'Body',color:'Colors'},section,v=>{o.styleTab=v;o.closeUp=v==='head';redraw()})}</div>`;
 if(section==='clothes'){
  html+=`<div class="wardrobe-filter">${sections.map(k=>btn(k,()=>{o.section=k;let opts=filter(k);if(!own(opts,f.look))f.look=+Object.keys(opts)[0];refresh()},'small '+(k===sec?'selected':''))).join('')}</div>`;
  html+=select('Outfit',f.look,filter(sec),v=>{f.look=+v;refresh()})+choice('Footwear','shoes',['Low-top sneakers','Dress shoes','High-top sneakers','Ankle boots','Running shoes','Ballet flats']);
  html+=choice('Accessory','jewel',['None','Studs','Gold hoops','Pendant','Headphones']);
  html+=`<div class="label">Coordinated colors</div><div class="harmony">${harmonies.map(([name,...colors])=>`<button ${action(()=>{[f.pal.shirt,f.pal.pants,f.pal.accent,f.pal.shoes]=colors;refresh()})} aria-label="${name} palette" title="${name}">${colors.slice(0,3).map(c=>`<i style="background:${c}"></i>`).join('')}</button>`).join('')}</div>`;
  html+=btn('Shuffle outfit',()=>{const list=Object.keys(filter(sec)).map(Number);f.look=pick(list.filter(i=>i!==f.look))??f.look;f.shoes=pick([0,1,2,3,4,5]);let [,shirt,pants,accent,shoes]=pick(harmonies);Object.assign(f.pal,{shirt,pants,accent,shoes});refresh()},'small fill',false,'shuffle');
  html+=`<p class="style-copy">${wetClothes(f)?'Swimwear · easier movement in water.':f.look===40?'Rain shell · better protection from wet weather.':[0,2,3,6,8,14,20,21,25,34,35,38,41].includes(f.look)?'Warm layers · less comfortable in hot weather.':'Lightweight · comfortable in warm weather.'} All styles fit every body.</p>`
 }else if(section==='head'){
  html+=select('Hair style',f.hair,Object.fromEntries(hairNames.map((n,i)=>[i-1,n])),v=>{f.hair=+v;refresh()});
  html+=choice('Facial hair','beard',['None','Mustache','Short beard','Goatee']);
  html+=select('Eyewear',f.shades?1:f.frames===1?2:f.frames===2?3:0,choiceMap(['None','Sunglasses','Round glasses','Square glasses']),v=>{f.shades=+v===1;f.frames=+v>1?+v-1:0});
  html+=toggle('Freckles',f.freckles,v=>f.freckles=v)+colorRows(f,['hair','eyes'],refresh)
 }else if(section==='shape'){
  html+=choice('Body shape','body',['Classic','Slender','Broad'])+range('Height · cm',Math.round(f.height*175),154,196,1,v=>f.height=v/175)+colorRows(f,['skin'],refresh)+`<p class="style-copy">${current().id==='create'?'Life & family sets training history, fitness and body composition.':'Exercise and recovery shape your fitness.'}</p>`
 }else html+=colorRows(f,['shirt','pants','accent','shoes','hair','eyes','skin'],refresh);
 return html
}
function colorRows(f,keys,refresh){return keys.map(k=>`<div class="color-label"><div class="label">${({shirt:'Top / dress',pants:'Bottom / skirt'})[k]||cap(k)}</div><input aria-label="Custom ${k} color" type="color" value="${f.pal[k]}" ${change(v=>{if(isColor(v))f.pal[k]=v})}></div>${swatch(swatches[k],f.pal[k],c=>{f.pal[k]=c;refresh()})}`).join('')}
function tailor3(f,wide,hip,waist,should,shoulder,simple){
 const k=f.look,{accent:a,shirt:s,pants:t}=f.pal;
 if(k===33){
  for(let side of [-1,1]){box(side*.112*wide,waist+.018,-.159,.091*wide,.405,.021,a);link([side*.138,should+.031,-.14],[side*.062,should-.078,-.18],.038,t,.023,5)}
  for(let i=0;i<4;i++)box(0,should-.08-i*.086,-.169,.021,.021,.019,t)
 }else if(k===34||k===38){
  tapered(0,hip-.008,0,.51*wide,.192,.341,.454*wide,.312,s);
  polygon([pt(-.153,should+.035,-.164),pt(.153,should+.035,-.164),pt(0,waist+.063,-.187)],'#efe9d6');
  for(let side of [-1,1]){
   link([side*.146,should+.01,-.179],[0,waist+.061,-.202],.031,k===38?a:tint(s,.68),.019,4);
   if(k===34&&!simple)for(let i=1;i<=3;i++)box(side*i*.062*wide,waist+.052,-.155,.006,.365,.022,tint(s,1.45))
  }
  if(k===34)tapered(0,should-.238,-.189,.071,.269,.021,.043,.015,a);
  else{cylinder(0,should-.012,0,.172,.096,a,10,.151);box(.118,waist-.041,-.194,.091,.444,.039,a)}
 }else if(k===35){
  for(let i=0;i<4;i++)box(0,should-.129-.058*i,0,shoulder*(1.88-i*.073),.033,.331,i%2?a:t);
  cylinder(0,should+.013,0,.147,.081,s,9,.134)
 }else if(k===36||k===37){
  tapered(0,waist-.034,0,.495*wide,.063,.361,.466*wide,.347,a);
  for(let side of [-1,1])link([side*.139,should+.032,-.122],[0,should-.077,-.191],.029,a,.019,4);
  if(k===36&&!simple){for(let i=0;i<4;i++)for(let j=0;j<7;j++){let ang=j*TAU/7+i*.47;oval(sin(ang)*(.34-.019*i)*wide,hip-.451+i*.116,cos(ang)*(.224-.005*i),.024,.027,.024,a,4)}}
  if(k===37){box(0,should-.168,-.161,shoulder*1.85,.05,.037,a);box(-.13*wide,should-.102,-.173,.056,.054,.021,t)}
 }else if(k===39){
  for(let side of [-1,1]){box(side*.126*wide,waist+.012,-.153,.209*wide,.406,.066,t);for(let j=0;j<2;j++)box(side*.13*wide,waist+.042+.19*j,-.203,.154*wide,.125,.05,tint(t,1.26))}
  box(0,waist,-.184,.029,.398,.019,a)
 }else if(k===40){
  cylinder(0,should-.028,.062,.24,.128,tint(s,.83),9,.193);tapered(0,hip-.095,0,.534*wide,.296,.375,.485*wide,.347,s);
  box(0,hip-.028,-.188,.026,.577,.028,a);box(0,should-.131,0,shoulder*1.98,.059,.343,a)
 }else if(k===41){
  for(let side of [-1,1]){box(side*.169*wide,waist,-.151,.038,.416,.035,a);box(side*.104*wide,should-.123,-.177,.096,.073,.017,'#eee3c7')}
  box(0,waist-.008,0,.483*wide,.078,.366,t);box(0,waist,-.185,.073,.059,.02,a)
 }
}
// Heights relative to the face pivot, shared by the fitting room and car seats.
const hairRise=f=>[.195,.267,.248,.334,.264,.271,.291,.248,.353,.261,.248,.25,.428,.235,.336,.306][f.hair]||.18;
function hair3(f,y,sw,simple){
 const h=f.hair,c=f.pal.hair;if(h<0)return;
 // Match the taper and center of the head. The two layers meet behind the
 // temples, never right on the forehead or coplanar with the scalp.
 const close=h===0||h===8||h===10,shade=close?tint(c,1.28):tint(c,.88);
 tapered(0,y-.064,.093,.305,.188,.147,.332,.154,shade);
 for(const s of [-1,1]){
  tapered(.147*s,y+.038,-.007,.028,.084,.188,.049,.25,shade);
  tapered(.149*s,y-.021,.073,.02,.097,.115,.035,.163,shade);
 }
 tapered(0,y+.103,-.011,.325,close?.092:.119,.321,.285,.289,c);
 if(h===1||h===2||h===3||h===7){
  tapered(-.058,y+.114,-.13,.213,.118,.092,.173,.185,c,0,.035,.055);
  tapered(.101,y+.118,-.121,.112,.108,.09,.108,.172,c,0,-.006,.05);
  if(h===1)for(let i=0;i<4;i++)link([-.146+i*.058,y+.16,-.157],[-.076+i*.047,y+.239,.047],.03,tint(c,1.09),.024,5)
 }
 if(h===2||h===11||h===9){
  const fall=h===2?.372:h===11?.164:.104,back=h===2?.232+sw*.025:.147;
  tapered(0,y-fall,back,.368,fall+.158,.108,.324,.111,c,0,0,.106-back);
  for(let s of [-1,1])tapered(.163*s,y-Math.min(fall,.188),h===2?.074:.001,.077,Math.min(fall,.188)+.158,.256,.053,.221,c,0,-.008*s,h===2?-.064:0);
  if(h!==2)for(let s of [-1,1])tapered(.084*s,y+(s===1?.097:.108),-.15,.163,.116,.055,.161,.116,c,0,-.019,.05);
  if(h===9)for(let i=-2;i<=2;i++)link([i*.068,y+.118,-.16],[i*.046+.031,y+.221,.025],.028,c,.038,5)
 }
 if(h===3)for(let s of [-1,1])oval(s*.151,y+.224,.048,.108,.106,.108,c,7);
 if(h===4)for(let i=-2;i<=2;i++)link([i*.062,y+.161,-.144],[i*.051,y+.224,.094],.039,c,.035,6);
 if(h===5){tapered(0,y+.113,-.012,.361,.145,.358,.306,.317,f.pal.shirt);box(0,y+.106,-.212,.335,.029,.175,f.pal.shirt);cylinder(0,y+.254,0,.024,.015,c,7)}
 if(h===6)for(let i=0;i<8;i++)oval(.117*cos(i*PI/4),y+.186,.115*sin(i*PI/4),.091,.101,.088,c,6);
 if(h===7){oval(0,y+.131,.167,.083,.087,.073,f.pal.accent,7);link([0,y+.142,.183],[0,y-.188,.294+sw*.049],.073,c,.085,7)}
 if(h===8)tapered(0,y+.164,0,.075,.185,.319,.104,.258,c,0,0,.036);
 if(h===10)tapered(0,y+.152,-.01,.321,.092,.315,.265,.261,c);
 if(h===12){oval(0,y+.266,.037,.201,.156,.172,c,8);if(!simple)for(let i=0;i<8;i++)oval(cos(i*PI/4)*.147,y+.275,sin(i*PI/4)*.136+.042,.086,.102,.083,c,6)}
 if(h===13)for(let i=-3;i<=3;i++){
  const x=.052*i,z=.155-.012*abs(i),root=[x,y+.157,z],bend=[x*1.09,y-.107,.202-.006*abs(i)],tip=[x*1.13,y-.346+abs(i)*.02,.263+sw*.022];
  link(root,bend,.034,c,.033,6);link(bend,tip,.033,c,.024,6);if(!simple)cylinder(tip[0],tip[1]+.026,tip[2]-.011,.029,.025,'#d1ab6c',8)
 }
 if(h===14){oval(0,y+.222,.099,.113,.103,.111,c,7);box(0,y+.182,.157,.182,.032,.083,f.pal.accent)}
 if(h===15)for(let i=-2;i<=2;i++)link([i*.064,y+.159,-.13],[i*.051+.044,y+.233,.043],.053,c,.069,7)
}
function faceDetails3(f,y){
 const c=f.pal.hair,gold='#e6b373';
 for(let s of [-1,1]){
  if(!f.shades&&f.frames){const ink='#312737',x=s*.076;
   if(f.frames===1){for(let j=0;j<9;j++){let a=j*TAU/9,b=(j+1)*TAU/9;link([x+.057*cos(a),y+.036+.053*sin(a),-.189],[x+.057*cos(b),y+.036+.053*sin(b),-.189],.006,ink,.006,4)}}
   else{for(let t of [-1,1]){box(x,y+.031+.037*t,-.189,.122,.008,.009,ink);box(x+t*.056,y-.001,-.189,.009,.074,.009,ink)}}
   box(0,y+.043,-.188,.04,.01,.009,ink);box(.141*s,y+.052,-.096,.013,.013,.195,ink)
  }
  if(f.jewel===1)oval(.16*s,y-.023,-.041,.015,.016,.014,gold,6);
  if(f.jewel===2)for(let j=0;j<8;j++){let a=j*PI/4,b=(j+1)*PI/4;link([s*(.166+.035*cos(a)),y-.06+.043*sin(a),-.041],[s*(.166+.035*cos(b)),y-.06+.043*sin(b),-.041],.007,gold,.007,4)}
  if(f.jewel===3){link([.125*s,y-.187,-.131],[0,y-.334,-.199],.008,gold,.008,4);if(s>0)oval(0,y-.343,-.201,.028,.032,.013,gold,6)}
  if(f.jewel===4){
   const swept=f.hair===3||f.hair===14;
   const x=[2,9,11,13].includes(f.hair)?.21:.183,top=swept?.244:hairRise(f)+.011;
   oval(x*s,y+.022,0,.043,.101,.091,'#212635',8);oval((x+.035)*s,y+.022,0,.017,.067,.071,f.pal.accent,7);
   const puff=f.hair===12,z=swept?-.087:0;
   const edge=[s*(puff?.236:f.hair===6?.22:Math.max(x,.194)),y+.17,z],crown=[s*.108,y+top,z];
   const band=[[x*s,y+.084,0],edge];if(puff)band.push([s*.239,y+.342,z]);band.push(crown,[0,y+top,z]);
   for(let i=1;i<band.length;i++)link(band[i-1],band[i],.021,'#232635')
  }
  if(f.freckles)for(let i=0;i<3;i++)box(s*(.063+i*.019),y-.017-i%2*.014,-.158,.009,.008,.012,tint(f.pal.skin,.56));
  if(f.beard){link([s*.009,y-.048,-.172],[s*.057,y-.059,-.164],.016,c,.012,6);if(f.beard===2)box(.119*s,y-.127,-.06,.036,.105,.126,c)}
 }
 if(f.beard>=2)tapered(0,y-.175,-.069,f.beard===2?.186:.075,.063,.169,f.beard===2?.249:.105,.19,c)
}
function outfitRemark(a,r){if(!(p.freshLookUntil>now())||r.trust<12||!a.f.likes.includes('Fashion')||r.lastFashion===p.freshLookUntil)return '';r.lastFashion=p.freshLookUntil;return 'Is that a new look? I love those colors together.'}
