# Use the garment's cut and the wearer's actual sliders, not the wearer's
# gender as an admission test. Keep the existing copy IDs and alpha tags.
edit(286,'</style>',part('tape583.css')+'\n</style>')
section(1535,'// These are Palmera store sizes, not a medical or real-world sizing chart.', 'function dimensions110(f){',part('tape583.js'))
edit(1535,'function dimensions110(f){','function dimensions110(f,model=f.look){')
section(1535,' const max=Math.max(chest,waist+16,hips+1);','function fitNote110(f,tag){', ''' const chart=chart583(model),c=inch583(chest),w=inch583(waist),h=inch583(hips);
 const top=band583(chart[0],c),lower=Math.max(band583(chart[1],w),band583(chart[2],h));
 const inseam=inch583(175*(f.height??1)*(.455+.39*legBias48(f)));
 return {chest:Math.round(chest),waist:Math.round(waist),hips:Math.round(hips),c,w,h,inseam,top,lower,fit:Math.max(top,lower)}
}
const targetSize110=(f,model)=>dimensions110(f,model).fit;
function labels110(f,model=f.look){
 const n=targetSize110(f,model);
 return sizes110.map((s,i)=>label583(model,i)+(i===n?' · recommended':''))
}''')
edit(1535,'function fitNote110(f,tag){const delta=tag-targetSize110(f);', '''function fitNote110(f,tag,model){
 const m=dimensions110(f,model),delta=tag-m.fit;
 if(delta===0&&abs(m.top-m.lower)>=2)return m.top>m.lower?'Roomy through the hips':'Roomy through the chest';
 ''')
edit(1535,'<small>Chest ${m.chest} · waist ${m.waist} · hips ${m.hips} cm</small>','${tape583(f,m)}')
edit(816,'function size549(f){const m=dimensions110(f);return `Chest ${m.chest} · waist ${m.waist} · hips ${m.hips} cm · ${sizes110[m.fit]}`}','function size549(f){return tape583(f,dimensions110(f),true)}')
edit(816,"if($('size549'))$('size549').textContent=size549(f)","if($('size549'))$('size549').innerHTML=size549(f)")
edit(816,'<b id="size549">${size549(f)}</b><small>Estimated fit at Coast Threads</small>', '<div id="size549">${size549(f)}</div>')
edit(1535,'${standingCm(f)} CM','${stature583(standingCm(f))}')
edit(1535,'${standingCm(f)} cm standing','${stature583(standingCm(f))} standing')
edit(1535,"pair[2]+' cm heel · +'+rise+' cm lift'", "inch583(pair[2])+'″ heel · +'+inch583(rise)+'″ lift'")
section(1535,"+range('Height · cm',Math.round(f.height*175)","+range('Overall size',f.size",'+height583(f)')
edit(1535,'Use a sink or mirror to groom.', 'Use clippers at a mirror or a razor at a sink.')
edit(1535,'(editModel.wear110??targetSize110(p.f))<targetSize110(p.f)-1','(editModel.wear110??targetSize110(p.f,editModel.look))<targetSize110(p.f,editModel.look)-1')
edit(1535,'const size110=targetSize110(p.f),delta=size110-t.size110;', 'const size110=targetSize110(p.f,t.model),delta=size110-t.size110;')
edit(1535,'${fitNote110(p.f,t.size110)}.', '${fitNote110(p.f,t.size110,t.model)}.')
edit(1535,'size110:int(x.size110,targetSize110(a.f),','size110:int(x.size110,targetSize110(a.f,x.model),')
edit(1535,"t.size110===targetSize110(p.f)?'This matches", "t.size110===targetSize110(p.f,t.model)?'This matches")
edit(1535,"if(o.tab==='alter110')f.wear110=targetSize110(p.f);", "if(o.tab==='alter110')f.wear110=targetSize110(p.f,f.look);")
edit(1535,'o.size110??targetSize110(p.f);Object.assign(f.pal', 'o.size110??targetSize110(p.f,o.model);Object.assign(f.pal')
edit(1535,"select('Cut size',o.size110??targetSize110(p.f),labels110(p.f)","select('Cut size',o.size110??targetSize110(p.f,o.model),labels110(p.f,o.model)")
edit(1741,'t.size110>=targetSize110(p.f)-1','t.size110>=targetSize110(p.f,t.model)-1')
edit(1741,'t.size110<targetSize110(p.f)-1','t.size110<targetSize110(p.f,t.model)-1')
edit(1741,'model:robe245,size110:targetSize110(p.f),','model:robe245,size110:targetSize110(p.f,robe245),')
