# A decision belongs to the resident, not a crime menu. Keep quiet approaches,
# the player's live response window, eyewitnesses and dispatch on one timeline.
before(2423,part('situations745.js'))
unique690("if(impulse<.32||energy<9||r.grace>now()", "if(minor662(a)||!willing745(a,r,impulse)||impulse<.32||energy<9||r.grace>now()")
unique690("const add=(spec,w)=>{if(w>0)rows.push([{...spec,indoor:interior?p.lot:'',area},w])};", """const person745=profile745(a,area,near);
 const add=(spec,w)=>{w*=weight745(person745,spec);if(w>0)rows.push([{...spec,indoor:interior?p.lot:'',area},w])};""")
unique690("if(b===a||!candidate(b)||!canReach(b))continue;", "if(b===a||minor662(b)||!candidate(b)||!canReach(b))continue;")
unique690('scene={...opt,actor,age:0,started:now(),stage:\'approach\',event:null};return true', "scene={...opt,actor,age:0,started:now(),stage:'approach',event:null};plan745(scene,pool);return true")
unique690('if(scene){if(scene.indoor)indoorTheftStep(dt);else stepScene(dt)}', 'if(scene&&!consider745(scene,dt)){if(scene.indoor)indoorTheftStep(dt);else stepScene(dt)}')
unique690("if(atStore){G.cool['storeEvent'+s.store.id]=G.day;if(kind!=='Trespass'&&!localStock52(s,e))", "if(atStore){G.cool['storeEvent'+s.store.id]=G.day;if(kind==='Store robbery')counter745(s,e);else if(kind!=='Trespass'&&!localStock52(s,e))")
unique690("else if(!householdKey(k)){e.loss=civilSpend(k,int(rnd(12,29)));civilEarn(e.actorKey,e.loss)}", "else if(!householdKey(k))loss745(s,e,victim,k)")
unique690("if(v&&!biasIncident(s)){v.pause=worldTime+6;v.shout=/Attack|Assault/.test(kind)?'Help!':'Hey! That’s mine!';", "if(v&&!biasIncident(s)){v.pause=worldTime+6;v.shout=/Attack|Assault/.test(kind)?'Help!':s.resisted745?'Back off!':'Hey! That’s mine!';")
unique690("const staff=guests.find(a=>!a.gone&&!a.down&&a.role==='Staff'),agrees=staff&&Math.random()<.41;", "const staff=guests.find(a=>!a.gone&&!a.down&&a.role==='Staff'),agrees=staff&&till745(staff,p,l);")
unique690('const v={counter112:true,category:', 'const v={counter112:true,staff,category:')
unique690("if(v.answer!==1||p.lot!==l.id||G.cool[key]===G.day)return;", "if(v.answer!==1||p.lot!==l.id||G.cool[key]===G.day)return;\n  remember745(staff,p,'Store robbery');")
unique690("const take=staff&&!staff.down&&!staff.gone&&agrees?Math.max(1,Math.round(amount*rnd(.27,.89))):0;", "const take=staff&&!staff.down&&!staff.gone&&guests.includes(staff)&&agrees?draw745(l,amount):0;")
unique690("if(a.prejudice<.59)return null;", "if(!r?.muted&&partner&&r.tension>45&&r.status==='Ex'&&a.temper>.58)return ['resent745',.52];\n if(a.prejudice<.59)return null;")
unique690("return [pressure?'pressure':'sexist',intensity*attention", "return [pressure?'pressure':a.sense>.68?'follow745':'sexist',intensity*attention")
unique690("const biasTypes={", """const biasTypes={
 follow745:['Unwanted attention','Someone keeps following you after you asked for space.','End contact','You can move away or ask for support.'],
 resent745:['Retaliation','An ex is confronting you about a breakup.','End contact','You can leave without responding.'],""")
unique690("if(!biasIncident(s)||s.style==='stalking')return a;", "if(!biasIncident(s)||['stalking','follow745','resent745'].includes(s.style))return a;")
unique690("if(s.style==='stalking'&&knownActor(a)){consentStop(a);", "if(['stalking','resent745'].includes(s.style)&&knownActor(a)){consentStop(a);")
unique690("s.style==='stalking'?'stalking':'harassment'", "['stalking','resent745'].includes(s.style)?'stalking':'harassment'")
unique690("const a=r.friend||(p.lot?guests:walkers).find(b=>b!==s.actor", "const a=r.friend||ally745(s)||(p.lot?guests:walkers).find(b=>b!==s.actor")
unique690("rows.splice(1,0,['e','Defend yourself',", "rows.splice(1,0,['e',opening745(s)?'Break away now':'Defend yourself',")
unique690("const rows=choices112(s),stamp=rows.map(t=>t[0]+t[1]).join('/');", "const rows=choices112(s),stamp=rows.map(t=>t[0]+t[1]).join('/');\n box.classList.toggle('gap745',opening745(s));")
unique690("box.className='glass in-danger exchange112';", "box.className='glass in-danger exchange112'+(opening745(s)?' gap745':'');")
unique690("const loss=biasIncident(s)?false:reply==='give'", "const clean745=!!guard530&&opening745(s);\n const loss=biasIncident(s)||clean745?false:reply==='give'")
unique690("const safe=reply==='talk'&&!loss||Math.random()<.13", "const safe=clean745||reply==='talk'&&!loss||Math.random()<.13")
unique690("if(guard530)guardStep530(guard530)\n }\n personalFallout(a,p);if(biasIncident(s)", """if(guard530){guardStep530(guard530);if(clean745){practice51(p,0,.78);s.space745=true}}
 }
 if(reply==='leave'&&!car()&&!p.down)distance745(s.actor);
 personalFallout(a,p);if(biasIncident(s)""")
unique690("const s=scene;s.contact530=false;s.event.defended530=true;ending536(s);", "const s=scene;s.contact530=false;s.event.defended530=true;ending536(s);if(s.space745)distance745(a);")
unique690("function licenseBlock(t){", "function licenseBlock(t){\n const review=review745(t);if(review)return review;")
unique690("if(buy){if(validTier()<d.tier||f.stock[k]||!spend(cost,d.name))", "if(buy){const check=review745(d.tier);if(check)return toast(check);if(validTier()<d.tier||f.stock[k]||!spend(cost,d.name))")
unique690("<h3>Licensed gear</h3>", "<h3>Licensed gear</h3>${review745(2)?'<p>'+esc(review745(2))+'</p>':''}")
unique690("!store||!owned&&(purse607()<fee||t<d.tier)", "!store||!owned&&(purse607()<fee||t<d.tier||!!review745(d.tier))")
unique690("b+=kitList()+`<p>H to equip", "b+=kitList()+condition745()+`<p>H to equip")
unique690("if(t.wear<2){toast('Needs service at an outfitter.')", "if(!steady745())return toast('Unable to focus. Holster and recover.'),false;\n if(t.wear<2){toast('Needs service at an outfitter.')")
unique690("t.left--;t.wear=cl(t.wear-(d.long?.82:.52)", "stress(1.6);p.bio.stamina=cl(p.bio.stamina-1.15,0,100);t.left--;t.wear=cl(t.wear-(d.long?.82:.52)")
unique690("p.skills.body*.01,.2,.97)", "p.skills.body*.01-shake745(k),.2,.97)")
unique690("const carries662=a=>!!a?.f&&(a.unit?true:", "const carries662=a=>!!a?.f&&!((recordOf(a)?.lost744||0)&4)&&(a.unit?true:")
unique690("const how=respond662(a,gun),e=changeHeat", "remember745(a,p,'Robbery');const how=respond662(a,gun),e=changeHeat")
unique690("if(a.down||a.dead||a.gone||dist(a,p)>6||sceneLot(a)!==p.lot)return;const w=wallet662(a);", "if(a.down||a.dead||a.gone||dist(a,p)>6||sceneLot(a)!==p.lot||p.down||p.ward||G.surrender||!p.armed||!inReach550(a,6))return;const w=wallet662(a);")
unique690("if(a.bio)a.bio.stress=cl(a.bio.stress+9,0,100)", "if(a.bio)a.bio.stress=cl(a.bio.stress+9,0,100);else if(recordOf(a))recordOf(a).stress=cl(recordOf(a).stress+9,0,100)")
unique690("let body=group371('City permits','Changes are personal", "let body=debug745(quick)+group371('City permits','Changes are personal")
unique690("'firearm ammunition ammo gun", "'self defense robbery contact alert stalking firearm ammunition ammo gun")
edit(286,'</style>', '''#incoming.gap745 .answers112 button[data-key="e"]{background:#bcf4d8;color:#102620;border-color:#dbfff1;box-shadow:0 0 12px #69dca539;text-shadow:none}
#incoming.gap745 .answers112 button[data-key="e"] kbd{color:#112f27;text-shadow:none}
</style>''')
