# Care supplies use the same shelf stock, bag, order cart and personal kit
# as the existing pharmacy packs. Add IDs, never reassign an existing one.
edit(286,'</style>',part('care582.css')+'\n</style>')
edit(947," nails:['Manicure set'", " oil582:['Bristlecone beard oil',10,'Condition a beard at a mirror · 4 min','face',4,['mirror','vanity','stylist'],{comfort:16}],\n nails:['Manicure set'")
edit(947,'for(const [k,v] of Object.entries(careGoods))ITEMS[k]=v.slice(0,3);',part('packs582.js')+'\nfor(const [k,v] of Object.entries(careGoods))ITEMS[k]=v.slice(0,3);')
edit(947,"for(const [k,label] of Object.entries(foodDefs))ITEMS", "for(const k in packs582)ITEMS['aid_'+k][2]=packs582[k][2]+' · Unpack into kit';\nfor(const [k,label] of Object.entries(foodDefs))ITEMS")
edit(947,"'deodorant','lotion'],bodega:","'deodorant','lotion','aid_twin582','aid_gel582','aid_personal'],bodega:")
edit(947,"'cleanser','deodorant'],clinic:Object.keys(careGoods)","'cleanser','deodorant','aid_twin582'],clinic:[...Object.keys(careGoods),...Object.keys(packs582).map(k=>'aid_'+k)]")
edit(947,"r.gear[key]=(r.gear[key]||0)+n;G.inv[k]--;toast(label+", "r.gear[key]=(r.gear[key]||0)+n;G.inv[k]--;if(own(packs582,key))received582(key);toast(label+")
edit(2423,"'sunblock','barrier','hygiene'])if(c.gear?.[id])", "'sunblock','barrier','hygiene',...Object.keys(packs582)])if(c.gear?.[id])")
edit(2423,'  if(c.lastKind)a.lastKind=', '''  if(c.care582)a.care582=read582(c.care582);
  if(c.lastKind)a.lastKind=''')
edit(2423,"${pharmacyAccess()}<h3>Personal supplies</h3>", "${pharmacyAccess()}${shelfLink582()}<h3>Personal supplies</h3>")
edit(2423,'&&p.f.cycle&&!z.personal&&r.kitDay', '&&p.f.cycle&&!sets582(r)&&r.kitDay')
edit(2423,'const hasCycleCare=a=>recordOf(a)?.aidDay===G.day||!!recordOf(a)?.gear?.personal&&!a.linen79?.manual;', 'const hasCycleCare=a=>recordOf(a)?.aidDay===G.day||sets582(recordOf(a))>0&&!a.linen79?.manual;')
# The head card, body actions and packed supplies share one owner. Don't
# show the old 'groom here for free' or offer an action with a missing tool.
section(1535,'function startGroom(part,trim){',"const sizes110=['XXS'",part('cabinet582.js'))
edit(1535,"btn('Trim regrowth · 10 min',()=>trim241(here),'small grow',blocked||h.grown<.3)","btn(recordOf(p)?.gear.clip582?'Trim regrowth · 10 min':'Get hair clippers',()=>recordOf(p)?.gear.clip582?trim241(here):show('shelf582'), 'small grow',!!recordOf(p)?.gear.clip582&&(blocked||h.grown<.3))")
edit(1535,'if(!fixture||h.grown<.3||p.q.length)return;', 'if(!fixture||h.grown<.3||p.q.length||!recordOf(a)?.gear.clip582)return;')
edit(1535,'   a.f.scalp241=v;a.f.pal.hair=next.pal.hair;', '   if(!recordOf(a)?.gear.clip582)return;\n   a.f.scalp241=v;a.f.pal.hair=next.pal.hair;')
# Wet shaves use an actual basin. The existing meter is the only clock
# for wet work. Dry trimming and applying lotion use neither tap nor blade.
edit(1889," const k=q.kind,cycle=q.option==='use'&&bath123(k)?", " const k=q.wet582?'face':q.kind,cycle=q.option==='use'&&bath123(k)?")
edit(1889,' const on=taps330(k,mode).some(', " const on=taps330(m.wet582?'face':k,mode).some(")
edit(1889,'function groomingLook(f,m,q){', '''function groomingLook(f,m,q){
 m.tool582=q.tool582;m.wet582=q.wet582;
 if(!m.tool582)return;''')
edit(1889," if(prop==='trim'){box(x,py+.033,z,.037,.146,.034,'#63aba8');box(x,py+.107,z,.092,.027,.035,ink)}", " if(prop==='trim'&&m.tool582)tool582(m.tool582,x,py,z)")
edit(1741,'const canUseCare=k=>!!(G.inv[k]&&', "const canUseCare=k=>!!((k!=='oil582'||p.f.beard||p.f.shadow>=24)&&G.inv[k]&&")
edit(1741,"  changeNeed(effects);if(k==='compress'||k==='soak')", """  changeNeed(effects);
  if(k==='balm'&&after582(p)){changeNeed({comfort:9});recordOf(p).care582.until=0}
  if(k==='compress'||k==='soak')""")
edit(1741," if(f.faceRate!=='off'&&f.shadow<21)return ['balm','After shaving','Take a moment at a mirror or sink.'];", """ if(after582(p))return ['balm','After shaving','A little balm gives extra comfort after a close shave.'];
 if(f.beard||f.shadow>48)return ['oil582','Beard care','Condition the hair you’re keeping instead of cutting it.'];""")
edit(1741,"const act=count?ready?btn('Use',()=>useCareGood(id),", "const act=count&&id==='oil582'&&!p.f.beard&&p.f.shadow<24?'<small>Grow facial hair first</small>':count?ready?btn('Use',()=>useCareGood(id),")
# One daily set abstracts several changes, as before. Automatic selection
# honors the character's choice, remaining stock, activity and flow.
section(1741,' if(!a.ward&&!detained(a)){if(!(z.gear.personal>0))return false;', 'const flow79=', ''' const state=cabinet582(a),free=a.ward||detained(a),key=free?'personal':set582(a);
 if(!key)return false;
 if(!free)z.gear[key]--;
 const useful=key===preferred582(a);
 state.used=key;z.aidDay=G.day;linen79(a).exposure=0;changeNeed({hygiene:8,comfort:useful?17:12},a);saveTimer=38;return true
}''')
edit(1741,"z.gear.personal?'Manual care", "sets582(z)?'Manual care")
edit(1741,"if(!periodToday(p)||!z.gear.personal||z.aidDay", "if(!periodToday(p)||!sets582(z)||z.aidDay")
edit(1741,'covered=z.aidDay===G.day,n=z.gear.personal||0;', 'covered=z.aidDay===G.day,n=sets582(z);')
edit(1741,"${n} daily set${n===1?'':'s'} left · ${status}</p>","${n} daily set${n===1?'':'s'} left · ${status}</p>${cycleCard582(covered,short)}")
edit(1889,"function warmBreakButton(f){return btn('Warm pack · 20 min',()=>perform('heatPack','Period comfort break',1/3,0,()=>{advance(1/3);stress(-8);changeNeed({comfort:26,energy:5});moodlet('calm','Rested with a warm pack.',2,36)},f),'small',f.condition<=0,'heart')}", """function warmBreakButton(f){return btn(G.inv.compress?'Warm pack · 20 min':'Get warm compress',()=>G.inv.compress?useCareGood('compress',f):show('health',{tab:'daily'}),'small',f.condition<=0,'heart')}""")
