const skillTier=(a,k)=>cl(Math.floor((a.skills?.[k]||0)/3),0,3);
const tierName=(a,k)=>['Learning','Practiced','Advanced','Expert'][skillTier(a,k)];
const benefits={body:'Better timing for cargo handling, fishing and sports. Faster running and steadier training.',cooking:'More forgiving kitchen timing and more filling homemade meals.',mechanic:'Quicker repairs and upgrades. More solutions in Engineering.',social:'Stronger introductions, networking and Business answers.',logic:'Longer flashes and sequence replays at Flashback. Supports every university major.',art:'Better studio sales and more answers in Fine Arts.',cleaning:'Each cleaning session makes a bigger difference at home.',drive:'More precise steering and a premium on delivery shifts.',parenting:'More effective care and homework help.'};
function learningRate(k,a){
 const m=mood(a),f=a.f,level=skillTier(a,k);
 return cl(1+(f.curiosity-5)*.024+(f.patience-5)*.011+(m.e==='focused'?.17:m.e==='inspired'&&k==='art'?.15:m.balance*.067)+level*.025,.7,1.5)
}
function shiftMultiplier(k,a=p){return 1+skillTier(a,k)*.045}
function shiftDetails(k){
 return `<div class="skill-boost">${ic('star',15)}<span>${SKILLS[k]} ${p.skills[k].toFixed(1)} · ${tierName(p,k)}${skillTier(p,k)?' · +'+(skillTier(p,k)*4.5)+'% pay':''}${circleActive(p,'work')?' · Mentor +6':''}</span></div>`
}
function skillRows(){return Object.entries(SKILLS).map(([k,n])=>{
 const rank=skillTier(p,k),v=p.skills[k],next=rank*3+3;
 return `<details class="skill-detail"><summary><span>${n}</span><small>${tierName(p,k)}</small><b>${v.toFixed(1)}</b>${ic('right',13)}${meter(v*10,'var(--blue)')}</summary><p>${benefits[k]}</p><small>${rank<3?'Next tier at '+next:'Highest tier'}${Object.values(careers).some(d=>d[1]===k)?' · +'+rank*4.5+'% shift pay':''}</small></details>`
 }).join('')}
// Answers 2 and 3 are always distractors. Higher proficiency supplies other
// valid formulations, never flips the truth of an existing answer.
const extraAnswers={
 'General Studies':[['An original harbor logbook','An eyewitness’s letter'],['Randomly selected households in each district','A representative citywide probability sample'],['They show a positive association','We have not established causation']],
 Business:[['$15 minus $9','600 cents per meal'],['A longer warranty at the same price','Reduced delivery charges'],['300 divided by 10','Three batches of ten sales']],
 'Culinary Arts':[['$48 divided by eight','600 cents'],['A squeeze of lemon','A splash of vinegar'],['One and a half times the flour','0.30 kg']],
 'Health Sciences':[['A percentage of residents','Cases per 10,000 people'],['A Saturday clinic','Appointments before work'],['Two out of five households','0.4 as a proportion']],
 'Fine Arts':[['The tone on a light-to-dark scale','Relative lightness'],['A single saturated shape against muted colors','A sharp edge against a soft background'],['Lining up the color separations','Matching each pass to the same marks']],
 Engineering:[['A requirement the design must satisfy','A boundary such as a fixed budget'],['Flexural stiffness','Resistance to deflection under a given load'],['300 cm','15 cm multiplied by twenty']]
};
function coursePaper(u,topic,i){
 const major=p.skills[u.deptSkill],logic=p.skills.logic,prep=u.prep,focus=mood();
 const effective=Math.max(0,major+logic*(i===0?.26:.13)+prep*.031+(focus.e==='focused'?.6:0));
 const count=effective>=6?3:effective>=3?2:1;
 const order=[1,2,3,...(count>=2?[5]:[]),...(count===3?[6]:[])];
 if(effective>=9)order.splice(1+Math.floor(rnd(0,2)),1);
 for(let j=order.length-1;j>0;j--){const n=Math.floor(rnd(0,j+1));[order[j],order[n]]=[order[n],order[j]]}
 return {order,alternatives:extraAnswers[u.dept][topic],count,major:u.deptSkill,effective}
}
const validResponse=(paper,id)=>id===1||!!(paper?.alternatives&&paper.order?.includes(id)&&(id===5||id===6));
const responseText=(paper,data,id)=>id>4?paper.alternatives[id-5]:data[id];
function paperDetails(v){if(!v?.major)return '';
 return `<div class="paper-info"><div class="between">${tag(SKILLS[v.major]+' '+p.skills[v.major].toFixed(1),'purple')}${tag(v.count+' valid · choose 1','good')}</div><small>Recognition ${v.effective.toFixed(1)} · Subject skill, logic and preparation. ${v.effective<6?'More answers at '+(v.effective<3?'3':'6')+'.':v.effective<9?'At 9, rule out a distractor.':'One distractor ruled out.'}</small></div>`
}
function configureTiming(m){
 const k=m.sport?'body':({'Cargo shift':'body','Kitchen rush':'cooking','Pier fishing':'body'})[m.title];
 if(!k)return;
 const n=p.skills[k],tier=skillTier(p,k),focus=mood();m.training=k;
 m.width=cl(m.width+n*(m.sport?.004:.008)+tier*.008+.018*focus.balance,.112,.46);
 m.pace=cl(1-tier*.043-(p.f.patience-5)*.007-(focus.e==='focused'?.044:0)+(readiness()<35?.07:0),.76,1.13)
}
function timingDetails(m){return m.training?`<div class="skill-boost">${ic('star',16)}<span>${SKILLS[m.training]} ${p.skills[m.training].toFixed(1)} · ${tierName(p,m.training)} · ${Math.round(m.width*100)}% target</span></div>`:''}
