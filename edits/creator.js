function randomProfile(keep={}){
 const g=own(genders,keep.gender)?keep.gender:creatorGender,female=g==='woman',male=g==='man',binary=female||male;
 let pal=Object.fromEntries(Object.keys(swatches).map(k=>[k,pick(swatches[k])]));
 const preferred=wardrobe.flatMap((v,i)=>v[1]===(female?'Female':'Male')?[i]:[]),looks=outfitsFor(g);
 let look=pick(binary&&Math.random()<.68?preferred:looks),hair=female?pick([2,3,6,7,9,2,7]):male?pick([-1,0,1,4,5,8,1,4]):pick([-1,0,1,2,3,4,5,6,7,8,9]);
 if(pal.shirt===pal.accent)pal.accent=swatches.accent.find(c=>c!==pal.shirt);
 return profile({name:pick(firstNames[g]||firstNames.any)+' '+pick(familyNames),age:int(rnd(19,55)),gender:g,customGender:keep.customGender,pronoun:female?'she':male?'he':keep.pronoun||'they',customPron:keep.customPron,orientation:keep.orientation,capacity:female?'carry':male?'contribute':keep.capacity,cycle:female||(!binary&&!!keep.cycle),family:pick(Object.keys(familyPrefs)),chrono:pick(Object.keys(chronos)),metabolism:pick(Object.keys(metabolism)),body:female?1:male?pick([0,0,2]):pick([0,1,2]),height:female?rnd(.9,1.035):male?rnd(.96,1.11):rnd(.94,1.08),hair,look,shoes:[5,7,9,12,13,19,27,29].includes(look)?pick([1,3,5]):[4,6,20,21].includes(look)?1:pick([0,0,2,3,4]),shades:Math.random()<.27,trait:pick(Object.keys(traits)),asp:pick(Object.keys(aspirations)),pal,likes:[...interests].sort(()=>Math.random()-.5).slice(0,3),personality:Array.from({length:5},()=>int(rnd(1,10)))})
}
function lookFields(f,refresh){
 const u=current().arg,sec=u.section||'All',types=['All','Female','Male','Unisex'];
 let filter=k=>Object.fromEntries(wardrobe.flatMap(([n,s,v],i)=>k==='All'||s===k?[[i,`${n} · ${s}${u.cost?' · '+money(v):''}`]]:[]));
 return `<div class="label">Clothing section</div><div class="wardrobe-filter">${types.map(k=>btn(k,()=>{u.section=k;let opts=filter(k);if(!own(opts,f.look))f.look=+Object.keys(opts)[0];refresh()},'small '+(k===sec?'selected':''))).join('')}</div>`+select('Outfit',f.look,filter(sec),v=>{f.look=+v;refresh()})+select('Footwear',f.shoes,choiceMap(['Low-top sneakers','Dress shoes','High-top sneakers','Ankle boots','Running shoes','Ballet flats']),v=>f.shoes=+v)+`<div class="note">All sections fit every body. Use the accent color for trim, stripes and details.</div><hr>`+select('Body shape',f.body,choiceMap(['Classic','Slender','Broad']),v=>f.body=+v)+range('Height',f.height,.88,1.12,.01,v=>f.height=v)+select('Hair style',f.hair,Object.fromEntries(hairNames.map((n,i)=>[i-1,n])),v=>f.hair=+v)+toggle('Sunglasses',f.shades,v=>f.shades=v)+`<hr>${Object.entries(swatches).map(([k,a])=>`<div class="label">${({shirt:'Top / dress',pants:'Bottom / skirt'})[k]||cap(k)}</div>${swatch(a,f.pal[k],c=>{f.pal[k]=c;refresh()})}`).join('')}`
}
function setCreatorGender(v){
 if(!own(genders,v))return;let f=draft,prev=f.gender;creatorGender=v;
 if(prev===v)return;
 let fem=v==='woman',male=v==='man',binary=male||fem;
 f.gender=v;f.pronoun=fem?'she':male?'he':'they';
 if(f.orientation!=='none')f.orientation=fem?'man':male?'woman':'any';
 f.capacity=fem?'carry':male?'contribute':'none';f.cycle=fem;
 const old=f.name.split(' ');
 if(firstNames[prev]?.includes(old[0])||f.name==='Alex Mercer')f.name=[fem?'Sofia':male?'Alex':'Riley',...old.slice(1)].join(' ');
 if(binary){f.body=fem?1:0;f.hair=fem?2:1;f.look=fem?5:0;f.shoes=fem?5:0;f.pal.shirt=fem?'#af3f46':'#29263c';f.shades=male}
 current().arg.section='All';ccAngle=PI+.18;redraw(true)
}