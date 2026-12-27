# The body is part of the person. A size label belongs to a specific garment,
# even when two copies have exactly the same color and design.
edit(814,'return{...voiceProfile109(f,gender),', '''return{chest110:int(f.chest110,gender==='woman'?2:gender==='man'?0:1,0,5),...(Number.isInteger(f.wear110)?{wear110:int(f.wear110,3,0,8)}:{}),...voiceProfile109(f,gender),''')
edit(816,"f.careVoice='auto';", "f.careVoice='auto';f.chest110=cl(int(proportions(0,4))+(f.gender==='woman'?1:-1),0,5);")
edit(816,'return {bob,hip:cl(hip+', '''const ease=f.wear110==null?0:cl(f.wear110-targetSize110(f),-1,3);
 return {bob,front110:(f.chest110||0)*.019+ease*.009,ease110:ease*.028,hip:cl(hip+''')
edit(2300,'x*=1+hips*m.hip;z*=1+hips*m.seat+trunk*m.chest;', '''if(z<-.045&&h>.916&&h<1.421){
   const depth=Math.max(0,1-abs(h-1.187)*4.12);
   z-=m.front110*depth*Math.min(1,(-z-.045)*11)*Math.max(0,1-Math.max(0,abs(x)-.28)*9)
  }
  x*=1+hips*m.hip+m.ease110*(hips*.73+trunk);z*=1+hips*m.seat+trunk*m.chest;''')
edit(1580,"...styleKeys,'height','body','jaw'", "...styleKeys,'height','body','chest110','jaw'")
edit(1535,"+bodySliders48(f)+colorRows", "+bodySliders48(f)+choice('Bust / chest fullness','chest110',chestNames110)+colorRows")
edit(1535,"'brows','copy96','pair96'", "'brows','copy96','pair96','wear110'")
edit(1535,'const colorSlots96=',part('fitting110.js')+'\nconst colorSlots96=')
edit(1535,"return t.model===f[k]&&t.colors.every", "return t.model===f[k]&&(k!=='look'||f.wear110==null||f.wear110===t.size110)&&t.colors.every")
edit(1535,"return {model:f[k],id,colors:colors96(f,k)", "return {model:f[k],id,...(k==='look'?{size110:f.wear110??targetSize110(f)}:{}),colors:colors96(f,k)")
edit(1535,'list.push({model:x.model,id:x.id,colors:', "list.push({model:x.model,id:x.id,...(k==='look'?{size110:int(x.size110,targetSize110(a.f),0,8)}:{}),colors:")
edit(1535,'if(!t)return;f[k]=t.model;',"if(!t)return;if(k==='look')f.wear110=t.size110;f[k]=t.model;")
edit(1535,'else f[itemSlot96[k]]=f[k]', "else{f[itemSlot96[k]]=f[k];if(k==='look')f.wear110=targetSize110(f)}")
edit(816,"+(wearingOwned(k,i)?' · new color':'')", "+(k==='look'?' · '+sizes110[f.wear110??targetSize110(f)]:'')+(wearingOwned(k,i)?' · new copy':'')")
edit(1535,"if(!creation)html+=closetChips96(o,f,refresh);", "if(!creation)html+=fitSelector110(f,o,refresh)+closetChips96(o,f,refresh);")
edit(1535,"${chips96(x.colors)}${esc(x.label", "${chips96(x.colors)}${k==='look'?'<span'+(x.label?' aria-hidden=\"true\"':'')+'>'+sizes110[x.size110]+' · </span>':''}${esc(x.label")
edit(1535,"<span>${k==='look'?'Outfit':'Shoe'} colors</span>","<span>${k==='look'?'Outfit copies':'Shoe colors'}</span>")
edit(1535,"' · new color'", "' · new copy'") if "' · new color'" in src[1534] else None
edit(1535,"+(variants.length>1?' · '+(variants.indexOf(t)+1):'')", "+' · '+sizes110[t.size110]+(variants.length>1?' · '+(variants.indexOf(t)+1):'')")
edit(1535,"const chosen=match96(editModel,'look');", "const chosen=match96(editModel,'look');if(chosen?.id!==worn96(p)&&(editModel.wear110??targetSize110(p.f))<targetSize110(p.f)-1)return toast('This size won’t fasten. Try a larger size or alter it at Willow.');\n ")
edit(1535,"if(t.condition<53||t.quality<35)", "if(fitCost110(a)){changeNeed({comfort:-5},a);moodlet('uncomfortable',fitNote110(a.f,t.size110)+'. Try an alteration at Willow.',2.5,27,a)}\n else if(t.condition<53||t.quality<35)")
edit(1741,"if(Math.floor(item.use/8)>Math.floor(was/8))wearDown97(a,1);", "const fit=fitCost110(a);if(fit)changeNeed({comfort:-dt*fit},a);if(Math.floor(item.use/8)>Math.floor(was/8))wearDown97(a,1+Number(fit>1));")
edit(1654,"const presentation=(loves?6:0)","const polish=fashion&&who.f.age>=18&&g.age>=18&&g.wear110!=null?g.wear110===targetSize110(g)?1.3:abs(g.wear110-targetSize110(g))>1?-.83:0:0;\n const presentation=polish+(loves?6:0)")
# Use the shop preview, existing stations, timed work, supplies and rolls.
edit(1535,"f.look=o.model;Object.assign(f.pal,o.pal)", "f.look=o.model;f.wear110=o.size110??targetSize110(p.f);Object.assign(f.pal,o.pal)")
edit(1535,"if(o.tab==='dye'||o.tab==='mend'){", "if(o.tab==='dye'||o.tab==='mend'||o.tab==='alter110'){")
edit(1535,"paintItem96(f,'look',v);o.finish97=v;", "paintItem96(f,'look',v);o.finish97=v;if(o.tab==='alter110')f.wear110=targetSize110(p.f);")
edit(1535,"if(!job)html+=select('Pattern'", "if(!job)html+=select('Cut size',o.size110??targetSize110(p.f),labels110(p.f),v=>set('size110',+v));\n  if(!job)html+=select('Pattern'")
edit(1535,"if(!dye)return html+bar('Quality'", "if(o.tab==='alter110')return html+alterCard110(t,v);\n  if(!dye)return html+bar('Quality'")
edit(1535,"mend:'Mend',orders:'Orders',tools:'Tools'", "mend:'Mend',alter110:'Alter',orders:'Orders',tools:'Tools'")
edit(1535,'const plan=dye?dyePlan97(o):sew||job?', "const plan=o.tab==='alter110'?alterPlan110(t,tool,skill):dye?dyePlan97(o):sew||job?")
edit(1535,"dye&&t.condition<30?'Mend the fabric first.'", "o.tab==='alter110'&&t.size110===targetSize110(p.f)?'This matches your measurements.':(dye||o.tab==='alter110')&&t.condition<30?'Mend the fabric first.'")
edit(1535,"const desc=o.tab==='dye'?", "const desc=o.tab==='alter110'?'Refit this copy from '+sizes110[v.t.size110]+' to '+sizes110[v.size110]+'. Saved outfits will follow this piece.':o.tab==='dye'?")
edit(1535,"if(o.tab==='dye'){\n     const fail=roll()", """if(o.tab==='alter110'){
     t.size110=v.size110;t.quality=int(t.quality+1+Math.floor(b.skill*.39),65,1,100);
     for(const f of a.outfits)if(f.copy96===t.id)paintItem96(f,'look',t);
     line='Adjusted to '+sizes110[t.size110]+' · '+linenName96(t.id)
    }else if(o.tab==='dye'){
     const fail=roll()""")
# This reuses Mercy's cost, time, station, preview and recovery checks.
edit(1535,'b+=`<h3 style="margin-top:20px">${clinic?', '''if(clinic)b+=tile('care','Chest contour','In-person consultation · sizing & recovery',()=>{editModel=clone(p.f);ccAngle=PI*1.33;show('consult96',{body110:true})});
 b+=`<h3 style="margin-top:20px">${clinic?''')
edit(1535,'V.consult96=()=>{','V.consult96=o=>{\n if(o?.body110)return contour110();')
edit(286,'</style>', '''.fitting110{background:#14162099;border-radius:10px;border:1px solid #ffffff11;margin:12px 0;padding:12px 13px}.fitting110 .field{margin:0}.fitting110 small{font-size:12px;line-height:1.48;display:block;margin:5px 0;color:#c9c5d3}.fitting110 b{font-size:13px;color:#ffd19d}.fitting110 .between{gap:8px;flex-wrap:wrap}.fitting110 .field select{width:100%}
</style>''')