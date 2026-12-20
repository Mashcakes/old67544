// An editable, overlapping range of builds. The seed only suggests a build at
// creation. Training, frame, age and conditioning drive the live strength value.
function massSeed(f,gender){
 let h=177;for(let c of (f.name||'Alex Mercer'))h=Math.imul(h^c.charCodeAt(0),16777619);
 const r=rng(h+(f.age||27)*19);return Math.round((gender==='man'?58:gender==='woman'?41:50)+r(-10,10)+r(-4,4))
}
function frameStrength(f,b={},skills={}){
 const spec=trainingLevels[f.training]||trainingLevels.regular;
 const lean=(f.lean??50)-50,frame=([0,-2.1,3.2][f.body]||0)+(f.height-1)*32;
 const age=Math.max(0,f.age-44)*.33+Math.max(0,22-f.age)*.55;
 const base=spec[2]+(b.fitness??spec[1])*.47+(skills.body||0)*2.5+(f.trait==='athlete'?5:0);
 return cl(Math.round(base*(1+lean*.0042)+lean*.21+frame-age),5,100)
}
function armStrength(a=p){return frameStrength(a.f,a.bio,a.skills)}
function strengthPreview(f,refresh){
 return range('Lean build',f.lean,20,80,1,v=>{f.lean=v;const n=$('strength-sample');if(n)n.textContent=frameStrength(f)})+`<div class="physique-note"><strong><span id="strength-sample">${frameStrength(f)}</span>/100</strong><small>Starting strength. Your build, height and training matter. Fitness and practice can change this over time.</small></div>`
}
const biasTypes={
 sexist:['Gender-based harassment','Someone follows you, shouting sexist insults after you ask them to stop.','Set a boundary','End the conversation and ask for space.'],
 pressure:['Gender-based threats','Someone blocks your path and threatens you over how you express your gender.','Ask for space','You don’t have to engage.'],
 stalking:['Stalking','A former or current partner follows you and demands to know who you’ve been seeing.','End contact','State your boundary and leave.']
};
const biasIncident=s=>!!s&&own(biasTypes,s.style);
function incidentWords(s){
 const a=personalTypes[s.style];if(!biasIncident(s)||s.style==='stalking')return a;
 let line=p.f.gender==='woman'?'Someone follows you, insisting that women shouldn’t be here alone.':p.f.gender==='man'?'Someone blocks your path and mocks you for not being “man enough.”':'A stranger follows you, shouting insults about your gender.';
 if(s.style==='pressure')line+=' They threaten you when you ask them to stop.';
 return [a[0],line,a[2],a[3]]
}
function biasedEncounter(actor,v,late,nightlife,area,indoor){
 if(!G.flags.biasStories||!G.flags.streetLife||!v.f)return null;
 const a=recordOf(actor);if(!a||a.grace>now())return null;
 const r=knownActor(actor)&&knownActor(v)?G.rels[[actor.id,v.id].sort().join(':')]:null;
 if(r?.muted)return null;
 const partner=r?.status==='Ex'||r&&couple(r);
 if(partner&&r.tension>27&&(r.limits||r.giveSpace>now())&&a.restraint<.59)return ['stalking',.37+r.tension*.015];
 if(a.prejudice<.59)return null;
 // The bias belongs to the person behaving abusively; it never sets a
 // resident's general crime likelihood or an automatic victim role.
 const focus=['woman','man','nonbinary','custom','any'][Math.floor(a.sense*4.99)];
 const intensity=(a.prejudice-.57)*2.9*(1.22-a.restraint*.48);
 const attention=(v.f.gender===focus?1.6:focus==='any'?1:.63)*(nightlife?1.69:late?1.13:busyHour()?1.04:.74);
 const pressure=a.temper>.66&&(late||r?.tension>36||a.stress>59);
 return [pressure?'pressure':'sexist',intensity*attention*(indoor?.8:1)*(.95+areaWeight(area)*.08)]
}
function markBiasEvent(s){
 const t=incidentWords(s),a=s.actor,source=personKey(a);
 const r=recordOf(p);r.lastConcern=now();
 if(s.style==='stalking'&&knownActor(a)){consentStop(a);relation(a.id).giveSpace=now()+120}
 G.civic.alerts.push({by:source,owner:personalId(),at:now(),where:s.area,line:t[1],kind:s.style==='stalking'?'stalking':'harassment',closed:false,answer:''});
 if(G.civic.alerts.length>24)G.civic.alerts.shift();
 msg('Safety',t[0]+' · '+s.area+'. Support is available in your journal. You can also file a statement in Fines & reports.');
 if(hasBuddy()){const b=G.people[r.trusted];msg(b.f.name,'I’m here if you want company. Let me know when you get home.');stress(-4)}
}
function biasAftermath(s,v){
 if(!v)return;
 v.shout='Leave me alone!';v.react='hands';v.reactUntil=worldTime+2.7;
 if(knownActor(v)){stress(9,v);v.flavor='Looking for company';logMemory(s.kind+' · I asked for support.','worried',v)}
 else v.memory='Someone kept following me. I’d rather not be alone right now.'
}
