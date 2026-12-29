def swap667(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert sum(src[n].count(old) for n in hit)==count,(hit,old[:90])
    for n in hit:src[n]=src[n].replace(old,new)
before(2423,part('lives667.js'))
swap667("g.scenes661=read661(raw.scenes661,g);return g;","g.scenes661=read661(raw.scenes661,g);if(raw.kin661)g.kin661=read666(raw.kin661,g);if(raw.debt666&&own(debts666,raw.debt666.k)&&raw.debt666.left>0)g.debt666={k:raw.debt666.k,left:int(raw.debt666.left,0,0,1e6),due:int(raw.debt666.due,g.day+7,1,1e6)};if(raw.lives667)g.lives667=read667(raw.lives667,g);return g;")
swap667("let r=G.parole,old=G.day;\nif(!r.free){","debt666();let r=G.parole,old=G.day;\nif(!r.free){") if any("let r=G.parole,old=G.day;\nif(!r.free){" in r for r in src) else swap667("let r=G.parole,old=G.day;","debt666();let r=G.parole,old=G.day;")
swap667("draftMode='parole'","draftMode='free'",2)
# --- the creator: a life first, a record as one possible past
import re
hit=[n for n,row in enumerate(src) if "else if(tab==='world')left=`<h3>Choose your story</h3>" in row];assert len(hit)==1
row=src[hit[0]];a=row.index("<h3>Choose your story</h3>");b=row.index("<hr><h3>Simulation rules</h3>",a)
src[hit[0]]=row[:a]+"<h3>${o.join667?'A new life in the same city':'The life you step into'}</h3>${o.join667?`<div class=\"note\">${esc(o.join667.name)} stays in Palmera and lives on. You can switch between them later.</div>`:''}${rollReveal(o,f)}"+row[b:]
swap667("let g=applyStartKit(newState(profile(base),draftMode,draftFlags,false,seed),o);g.lives551={mortal:mortal551(o),history:[],ended:false};startWorld(g)};if(lastAuto())","let g=life666(applyStartKit(newState(profile(base),draftMode,draftFlags,false,seed),o),o);g.lives551={mortal:mortal551(o),history:[],ended:false};if(o.join667)return join667(o,g);startWorld(g)};if(o.join667)fn();else if(lastAuto())")
swap667("const mortal551=o=>o.mortal551??(draftMode==='hard');","const mortal551=o=>o.mortal551??(o.kin666?.record==='hard');")
swap667(":'Game mode'}",":'Your life'}")
swap667("draftMode==='free'?'Free life':draftMode==='hard'?'Hard time':'On parole'","o.join667?'New in town':o.kin666&&o.kin666.record!=='free'?records666[o.kin666.record][0]:'New resident'")
swap667("Free life · your roll","Your life")
swap667("${timeFact('Cash / savings',money(r.cash)+' / '+money(r.bank))}","${timeFact('Cash / savings',money(r.cash)+' / '+money(r.bank))}${kinFacts666(o,f)}")
swap667(" const r=rollSummary(o);\n return `<div class=\"reveal\">"," rolled666(o,f);const r=purse666(o,rollSummary(o));\n return `<div class=\"reveal\">")
swap667("${btn('Reset to this roll',()=>{delete o.edits;delete o.kit;redraw(true)},'small fill')}","${kinEdit666(o,f)}${btn('Reset to this roll',()=>{delete o.edits;delete o.kit;delete o.kin666;redraw(true)},'small fill')}")
# --- pronoun explanations belong with the pronoun settings
swap667("+identityOptions(f,refresh)+`</div></details>`","+identityOptions(f,refresh)+`<div class=\"note\">${identityNote(f)}</div></div></details>`")
swap667("+select('Aspiration',f.asp,aspirations,v=>{f.asp=v;refresh()})+`<div class=\"note\">${identityNote(f)}</div>`;","+select('Aspiration',f.asp,aspirations,v=>{f.asp=v;refresh()});")
swap667("${esc(genderOf(f))} · ${esc(pronOf(f))} · <span id=\"identity-age\">","${esc(genderOf(f))} · <span id=\"identity-age\">")
# --- ways in
swap667("${tile('people','New life in this city','Create a new character in the household of '+esc(b?.name||'this save')+'.',()=>create551(b),'',!b)}","${b?.ended?'':tile('people','Move to this city as someone new',esc(b?.name||'The resident')+' stays and lives on. Your new character has their own home, job, family and money.',()=>create667(b.raw,b.name),'',!b)}${tile('home',b?.ended?'New life in this city':'Take over the household','A new character replaces '+esc(b?.name||'the resident')+' at home.',()=>create551(b),'',!b)}")
swap667("${list}${b?history551(b):'<p>This city could not be read.</p>'}","${list}${b?'':'<p>This city could not be read.</p>'}")
swap667("['home','Household','house','Family and home'],","['home','Household','house','Family and home'],['people','Family','family666','Relatives, history and debts'],['user','Lives in this city','lives667','Switch, or bring someone new'],")
swap667("tabs({members:'Members',home:'Home',family:'Family',pets:'Pets'},tab,v=>{o.tab=v;redraw()})+body","tabs({members:'Members',home:'Home',family:'Family',pets:'Pets'},tab,v=>{o.tab=v;redraw()})+(tab==='members'||tab==='family'?`<div class=\"stack\">${tile('people','Family','Parents, brothers, sisters and debts',()=>show('family666'))}${tile('user','Lives in this city',lives667().length?lives667().length+' more · switch':'Bring someone new to town',()=>show('lives667'))}</div>`:'')+body")
swap667("${here&&r.met?beside322(a):''}","${a!==p&&r.met?kinLine666(a):''}${here&&r.met?beside322(a):''}")
swap667("['cards','Wallet',()=>show('wallet659')],","['cards','Wallet',()=>show('wallet659')],['people','Family',()=>show('family666')],")
# --- the speeding line
swap667(" if(c.s>0&&abs(c.s)*3.6>localLimit(c)+2)return 'Slow down · posted limit '+speedText(localLimit(c));","")
swap667("tick661();tick662(dt);due663();","tick661();tick662(dt);due663();tick668(dt);")
# --- Gulf coast weather: summer afternoons build up to a storm
swap667(" const v=sample(slot)*.64+sample(slot-1)*.27+sample(slot+1)*.09;"," const v=sample(slot)*.64+sample(slot-1)*.27+sample(slot+1)*.09+(mod(slot,6)===3||mod(slot,6)===4?.085:-.04);")
swap667("'California bungalows and a citrus cooperative'","'Old bungalows and a citrus cooperative'")
swap667("draftMode==='free'&&tab!=='world'?()=>{o.tab='world'","draftMode==='free'&&!o.branch551&&tab!=='world'?()=>{o.tab='world'")
