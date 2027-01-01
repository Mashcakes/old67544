Object.assign(PERKS,{
 sip782:['Water habit',35,'Hydration lasts 4% longer between drinks.'],
 tidy782:['Early routine',60,'Hygiene drains 5% slower.'],
 card782:['Store card',95,'An extra 4% off everyday shop prices.'],
 chat782:['Small talk',145,'Build positive relationships 5% faster.'],
 play782:['Good company',210,'Fun drains 7% slower.'],
 pace782:['Steady pace',290,'Daily energy drain drops 8%.'],
 apprentice782:['Study group',400,'Skill practice earns 9% more.'],
 road782:['Weekend driver',850,'18% more time and distance in Driver focus.'],
 tour782:['Long hauler',7300,'Double your normal Driver focus reserve.'],
 cruise782:['Easy living',13500,'Daily needs drain at just over half the usual rate.'],
 endless782:['Infinite driver focus',28000,'GPS focus never runs out. No focus fatigue or required breaks. Road rules, fuel and weather still apply.']
});
// Perk, lifetime score needed, points, prior unlocks, optional prerequisite.
const ladder782=[
 ['sip782',0,35],['tidy782',100,60],['card782',240,95],['chat782',440,145],['play782',690,210],['pace782',1000,290],['apprentice782',1400,400],
 ['mindful',1900,520,2],['social',2600,665,2],['road782',3450,850,3],['navigator',4600,1080,3],['parent',6100,1390,4],['deal',8000,1750,4],['income',10400,2200,5],
 ['sleep',14000,2800,6],['focus',18750,3500,6],['slow',24500,4500,7],['recovery',32000,5900,8],['tour782',43000,7300,9,'road782'],['cruise782',72000,13500,11],['endless782',125000,28000,14,'tour782']
];
for(const [k,,cost] of ladder782)PERKS[k][1]=cost;
function lock782(k){
 if(perk(k))return '';
 const row=ladder782.find(x=>x[0]===k);if(!row)return 'Unavailable';
 const [,score,,prior=0,key]=row,n=ladder782.filter(x=>perk(x[0])).length;
 const terms=[];if(G.score<score)terms.push(numbers677(score)+' score');
 if(prior>n)terms.push(n+'/'+prior+' perks');if(key&&!perk(key))terms.push(PERKS[key][0]);return terms.join(' · ')
}
function cards782(o){
 const owned=ladder782.filter(([k])=>perk(k)).length;
 const groups={0:'Everyday habits',7:'Life skills',14:'Big advantages',18:'Arcade rewards'};
 return `<div class="track782"><div><b>${owned} of ${ladder782.length} earned</b><span>${numbers677(G.score)} score</span></div><i><s style="width:${100*owned/ladder782.length}%"></s></i></div>`+ladder782.map(([k],i)=>{
  const [name,cost,copy]=PERKS[k],has=perk(k),lock=lock782(k),ready=!has&&!lock&&p.xp>=cost;
  return (groups[i]?`<h4 class="group782">${groups[i]}</h4>`:'')+`<button class="line677 step782${has?' done782':''}" ${ready?action(()=>{o.buy=k;redraw()}):'disabled'}><span><b>${esc(name)}</b><small>${esc(copy)}</small>${lock?`<small class="locks782">${ic('lock',12)} ${esc(lock)}</small>`:''}</span><em>${has?'Owned':numbers677(cost)+' pts'}</em></button>`
 }).join('')
}
