"""Scouting, scheduled and live fixtures, household and student eligibility."""
from filmChecks import city,browser,pl,errors

def programs():
 a,q=city((389,844),True)
 try:
  prep=q('''G.flags.biology=G.flags.motives=G.flags.rent=G.flags.traffic=false;
   window.place141=(id,indoor=false)=>{closeAll();if(p.lot)exitLot();visitAt(L[id]);if(indoor)enterLot(id);closeAll()};
   const tests=[['gameDay'],['sports'],['place',{id:'stadium'}],['place',{id:'court'}]].map(([id,o])=>{place141(o?.id||'stadium');show(id,o);return !/Cheerleading|Palmera Pulse|Westgate Spirit/.test($('panel').innerText)});
   closeAll();let b=select140(true);b.learned=true;register140(b,dates140(b)[0]);let deny=!b.trial140&&!!hold140(b);
   enrollUni('Business',false);closeAll();b.learned=false;
   window.score140=k=>{closeAll();if(reason128(k))throw Error(reason128(k));start128(k);if(current()?.id==='confirm')current().arg.fn();const m=live128();if(!m)throw Error('No routine');let j=0;while(live128()&&!ui.length&&j++<750){const n=m.notes[m.index];if(n&&Math.abs(n.t-m.t)<.064)input128(''+(n.k+1));worldTime+=.05;queueTick(.05)}return [m.hits===m.notes.length,!live128(),frame54(),current()?.id]};
   let r=score140('learn');open140(true);[tests.every(Boolean),deny,...r,$('panel').scrollWidth-$('panel').clientWidth]''');assert prep==[True,True,True,True,0,'review128',0],prep
  a.get_by_role('button',name='Register for audition').first.tap()
  trial=q('''let b=book128(),t=trial140(b),n=dailySlots(t.day).filter(x=>x.key==='trial140').length;closeAll();reload54();advance(t.at-now(),p);place141('gym',true);let deny=!!reason128('try');place141(t.site,true);let r=score140('try');closeAll();reload54();open140(true);[deny,n,...r,!!book128().offer140]''');assert trial==[True,1,True,True,0,'review128',True],trial
  a.get_by_role('button',name='Accept roster spot').first.tap()
  pay=q('''let b=book128();if(!b.signed||!unlocked128(b,'court'))throw Error('alternate');score140('train');open140(true);let c=week128(G.day+1,b)[0];bookCall128(c);closeAll();if(p.lot)exitLot();advance(c.at-now()-.18,p);place141(c.site);b.chant140=readCrowd140(phaseAt(c.f,.5).score);let r=score140(c.kind);closeAll();reload54();b=book128();let a=[b.signed,b.shows,b.earned,b.boost140,!!hold140(teamBook140(false))];
    G.uni.grades=[{score:32}];G.uni.prep=22;let hold=!!hold140(b);G.uni.grades=[];open140(true);c=week128(G.day+2,b)[0];bookCall128(c);closeAll();advance(c.at-now()+.3,p);let missed=b.missed;G.uni.grad=true;endWest140(p.id,true);reload54();[...a,hold,missed,G.west140.me.alum140,!G.west140.me.signed,teamBook140(false).learned,frame54()]''');assert pay==[True,1,0,4,True,True,1,True,True,True,0],pay
  print('PASS · no spectator applications; student trial, alternate, game, academics, missed call and graduation',flush=True)
 finally:a.close()

def careers():
 a,q=city((920,664))
 try:
  foundation=q('''G.flags.biology=G.flags.motives=G.flags.rent=G.flags.traffic=false;G.cash=52000;
    window.ready141=(id='court')=>{closeAll();if(p.lot)exitLot();visitAt(L[id]);p.need.water=p.need.energy=91;closeAll()};
    window.resolve141=()=>{if(current()?.id==='confirm')current().arg.fn()};
    ready141();G.h=15.14;enrollUni('Business',false);closeAll();G.uni.team='court';startPersonal('court','varsity',true);resolve141();let c=athlete141(),d=c.files.court;
    closeAll();show('clubs141',{id:'court'});submit141(c);let h=next141(c);closeAll();let test=[d.varsity,d.tapes,!!h,reload54()];c=athlete141();advance(h.open-now(),p);ready141();play141(c,next141(c),false);resolve141();handleKey('r');test.push(!!liveMatch(),frame54());handleKey(' ');let offer=c.offer;closeAll();show('clubs141');signing141(c,false);resolve141();test.push(!!offer,!!c.tour,G.uni.team,enrolled(),reload54(),underContract141());test''');assert foundation==[1,1,True,0,True,0,True,True,'',True,0,True],foundation
  games=q('''window.roundTest141=(fast=true,quit=false)=>{let c=athlete141(),h=next141(c),t=c.tour,i=t.rows.length;closeAll();advance(h.open-now()+.08,p);ready141(c.id);const before=G.cash,pub=boxScore(dayFixture(c.id)).score.join();if(eligible141(c,h))throw Error(eligible141(c,h));play141(c,h,fast);resolve141();if(!fast){matchInput('e');if(frame54())throw Error('GL');matchInput(quit?'x':' ')}if(!t.rows[i]||t.rows.length!==i+1||t.rows[i].cash!==G.cash-before||pub!==boxScore(dayFixture(c.id)).score.join())throw Error('Settlement '+c.id+': '+[G.cash,before,i,t.rows[i]?.cash]);closeAll();return t.rows[i].cash};
    let fixed=roundTest141(false),a=reload54(),left=roundTest141(false,true),miss=athlete141().files.court.missed;let t=athlete141().tour;advance(next141(athlete141()).at-now()+.35,p);[fixed,a,left,miss,t.rows.length,t.rows[2].miss,t.rows[2].cash,reload54()]''');assert games==[94,0,0,1,3,True,0,0],games
  print('PASS · one varsity result, trial, release, public independence, appearance fee, abandonment and substitute',flush=True)
  all_sports=q('''closeAll();let rows=[];for(let id of leagueIds){let c=athlete141();c.id=id;c.tour=null;c.offer=G.day+2;let d=entered141(c,id);d.form=95;d.trust=78;d.level=0;show('clubs141');signing141(c,true);resolve141();let t=c.tour,earned=d.earned;let n=0;
    while(!t.done&&n++<8)roundTest141(n!==1);let table=ladder141(t),sum=t.rows.reduce((n,x)=>n+x.cash,0);if(sum<=0||d.earned-earned!==sum||table.some(r=>r.w+r.t+r.l!==6)||!t.done)throw Error('season '+id);show('clubs141',{page:'table'});let fits=$('panel').scrollWidth===$('panel').clientWidth;closeAll();reload54();const restored=athlete141().tour,results=v=>v.rows.map(r=>[...r.score,...r.other,r.grade,r.cash,r.miss,r.tb]);if(!fits||JSON.stringify(results(restored))!==JSON.stringify(results(t))||t.summary!==restored.summary)throw Error('save '+id);rows.push([id,n,sum,table.findIndex(r=>!r.i)+1,d.level])}rows''');print('PASS · complete seasons / game fees / rank / next division',all_sports,flush=True)
 finally:a.close()

if __name__=='__main__':
 try:programs();careers();assert not errors,errors
 finally:browser.close();pl.stop()
