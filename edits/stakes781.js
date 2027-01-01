const goods781=['snack','water','fruit','coffee','soda','tea','meal','biscuit','granola','gift'];
Object.assign(personalTypes,{
 pocket781:['Pickpocketing','Someone brushes past your jacket and reaches into a pocket.','Check your pockets'],
 snatch781:['Distraction theft','Someone distracts you and reaches for your belongings.','Pull back'],
 fee781:['Extortion','A stranger threatens trouble if you do not pay.','Refuse calmly'],
 wallet781:['Wallet theft','A stranger grabs at your wallet.','Hold on to it']
});
const grip781=s=>['grab','cargo','pocket781','snatch781'].includes(s.style);
const urgent781=s=>grip781(s)||['armed771','bill','rival','fee781','wallet781'].includes(s.style);
function common781(a,b,late,night,indoor,peak,offer){
 if(minor662(a)||minor662(b)||b.ride||a.unit||a.role==='Staff')return;
 const isPlayer=b===p;
 if(isPlayer){offer('pocket781',peak?.95:.35);offer('snatch781',peak?.8:.36);if(G.cash>0)offer('wallet781',late?.63:.28)}
 if((!indoor&&late)||night||recordOf(a)?.temper>.68)offer('fee781',late?.8:.27);
 if(isPlayer)return;
 if(!late||night){offer('short',.5);offer('scam',.5)}
 if(!indoor){
  if(lotAround(b,4))offer('meter52',.91);
  if(!late){offer('hustle',.43);if(G.flags.socialEvents)offer('charity52',.49)}
  if(leagueIds.some(id=>dist(b,L[id])<56&&abs(now()-dayFixture(id).start)<2))offer('pass52',1.15)
 }
 if(recordOf(b)?.life743?.crew)offer('rival',.44);
 if(stockTotal(memberFile(b)))offer('cargo',.5)
}
// The timer and the 'move away' button used to be unconditional escapes
// even in reach. Being out of reach, safe behind cover, or a successful
// intervention still prevents a loss. Calling for help still files a report.
function stakes781(s,r,reply,odds,clean,guard,grab,fraud){
 const safe={loss:false,hit:false},a=s.actor;
 if(biasIncident(s)||s.style==='hold771'||clean||s.back771||cheats.safe||!a||a.down||a.dead)return safe;
 const give=reply==='give',armed=s.style==='armed771',reach=armed?4.2:grab?1.63:2.28,d=dist(a,p);
 if(!s.driverCar&&(d>reach||!aware(a,p,p.lot,reach)||grab&&!clear530(a,p)))return safe;
 if(give)return {loss:true,hit:false};
 if(fraud||!urgent781(s))return {loss:(reply==='talk'||!!guard)&&Math.random()>odds,hit:false};
 const plan=s.plan745||{},q=recordOf(a),force=cl(plan.impulse??(.26+(q?.temper??.4)*.48),0,1);
 const tired=G.flags.biology?(100-p.bio.stamina)*.0023:0;
 const assist=(s.near771?.14:0)+(r.friend?.14:0)+(plan.alerted?.24:0);
 const care=grab?r.presence:r.awareness,escape=cl((d-1.12)*.22,0,.36)+(runAnim>.3?.19:0);
 const pressure=(armed?.62:grab?.53:.4)+force*.27+tired+Math.min(.24,s.age*.02)-care*.0038-assist;
 const defense=guard?.25:reply==='report'?.16:reply==='talk'?odds*.32:0;
 const loss=Math.random()<cl(pressure-defense-escape*(armed?.4:1),.045,.93);
 const hit=!grab&&(armed||s.style==='fee781'||s.style==='rival')&&d<2.07&&Math.random()<cl((loss?.3:.14)+force*.21-assist,.035,.6);
 return {loss,hit}
}
function lift781(a){
 const bin=pockets550(a);if(!bin||bin.home)return '';
 const load=bin.keys?bin.keys.reduce((n,k)=>n+(bin.bin[k]||0)*liters(k),0):usedSpace(bin.bin);
 const goods=goods781.filter(k=>G.inv[k]>0&&(!bin.keys||bin.keys.includes(k))&&load+liters(k)<=bin.cap&&(!bin.limit||!(bin.bin[k]>=bin.limit)));
 if(!goods.length)return '';
 const k=pick(goods);if(!take(k))return '';
 bin.bin[k]=(bin.bin[k]||0)+1;kit651();a.memory='I took '+ITEMS[k][0].toLowerCase()+'.';return k
}
function retrieve781(e){
 const k=e.lift781;if(!k||!goods781.includes(k))return;
 const a=actorFor(e.actorKey),m=a&&pockets550(a);if(!m||!(m.bin[k]>0))return;
 m.bin[k]--;if(spaceFor(k))giveItem(k);else G.carry.shelf[k]=(G.carry.shelf[k]||0)+1;
 e.status+=' · '+ITEMS[k][0]+' recovered';saveTimer=39
}
function response781(s,b,e){
 const how=s.plan745?.reaction781;
 if(!b?.f||!how)return;
 if(s.resisted745){
  if(how==='flee'){b.flee=worldTime+5;b.shout='I’m getting out of here!'}
  else if((how==='fight'||how==='draw')&&dist(b,s.actor)<1.64){
   const a=s.actor;a.motion=0;a.react='boundary';a.reactUntil=worldTime+1.6;
   if(Math.random()>.48){hurtCivilian(a,7);a.flee=worldTime+3}else hurtCivilian(b,5)
  }
 }else if(s.style==='armed771'||s.style==='fee781'){
  b.react='hands';b.reactUntil=worldTime+2;
  if(dist(b,s.actor)<1.7&&how!=='comply'&&Math.random()<.24)hurtCivilian(b,9)
 }
 if(e.loss>0||s.resisted745){const r=recordOf(b);if(r)r.stress=cl(r.stress+7,0,100);b.memory=s.resisted745?'Someone tried to rob me.':'I lost '+money(e.loss)+' near '+s.area+'.'}
}
