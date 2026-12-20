function visit231(f){
 if(!G.room.fs.includes(f)||p.lot!==homeId()||outage114()===1||f.condition<=0||!canWaitHere())return;
 livedStep('play','Start Playbay',1/60,0,f,{category:'solo',title:'Arcade cabinet',seconds:1.68,parts:['Walk over','Switch on'],motions:['reach','play']},()=>{
  if(atPaper228(f))show('cabinet231',{f})
 })
}
V.cabinet231=o=>panel('Playbay','Flashback Arcade · Home cabinet',playbay231({pc:true,cabinet:o.f},o),btn('Switch off',back,'fill'),'narrow','play');
function playbay231(u,o){
 const profile=p.play231??=readPlay231(),index=o.game231,b=profile.games[index]?.[o.mode231],problem=ready231(u);
 const intro=()=>{delete o.mode231;delete o.game231;delete o.peek231;redraw()};
 if(b&&!problem)return game231(b,o,intro);
 const menu=profile.games.map((g,i)=>{
  const old=g.daily,today=old?.day===G.day;
  const main=today?old.won?'Daily result':'Resume daily':'Daily · 8 min';
  const resume=g.quick&&!g.quick.won;
  const status=g.last===G.day?'Complete':g.streak&&g.last===G.day-1?g.streak+' day streak':short227(G.day);
  const button=(label,mode)=>`<button ${action(()=>start231(u,o,i,mode))} ${problem?'disabled':''} aria-label="${games231[i]} · ${label}">${icon190(mode==='daily'?'calendar':'play',14)}${label}</button>`;
  return `<article class="cart231 ${i?'peach231':''}"><div class="vista231">${vista231(i)}<div><small>${i?'Memory':'Puzzle'} · ${status}</small><strong>${games231[i]}</strong><span>${i?'Match the souvenirs.':'Light up every block.'}</span></div></div><div class="launch231">${button(main,'daily')}${button(resume?'Resume quick':'Quick · 5 min','quick')}</div>${continue236(u,o,g,i,problem)}</article>`
 }).join('');
 const records=o.history231?profile.games.map(record236).join(''):'';
 return `<section class="bay231"><div class="badges231"><span>${esc(shortName(p))} · ${short227(G.day)}</span><button aria-label="Game sounds" aria-pressed="${!profile.silent}" ${action(()=>{profile.silent=!profile.silent;saveTimer=38;redraw(true)})}>${ic(profile.silent?'mute':'sound',17)}</button><button ${action(()=>{o.history231=!o.history231;redraw()})}>${ic(o.history231?'play':'trophy',15)}${o.history231?'Games':'Records'}</button></div>${o.history231?records:`${problem?`<p>${problem}</p>`:''}<div class="games231">${menu}</div>`}<p>${o.history231?'Fewer turns or tries wins. Solve boards with consecutive dates to build a streak, even if you finish them out of order.':'New dailies at midnight. Starting a round takes city time. Resuming a saved board is free.'}</p></section>`
}
function game231(b,o,intro){
 const game=b.game,title=games231[game],width=b.width;
 const grid=b.tiles.map((v,i)=>`<button type="button" data-square231="${i}" data-quiet221 ${action(()=>move231(b,i,o))}>${game?face231(v):path231(v,i===b.power)}</button>`).join('');
 const save=()=>editor228(null,0,{title,body:short227(b.day,true)+' · '+(b.daily?'Daily':'Quick')+'\n'+count236(b)+' · '+shortName(p)+'\nPlaybay · Flashback Arcade',color:game?2:3});
 const leave=()=>confirmBox('Abandon this round?',b.daily&&b.day!==G.day?'The '+short227(b.day,true)+' board will be lost.':'This board will reset. A new round costs game time.',()=>{delete p.play231.games[game][o.mode231];saveTimer=38;back();intro()},'Abandon');
 const hint=()=>{
  if(b.won||game)return;
  const i=b.tiles.findIndex((v,j)=>turn231(v,b.turns[j])!==v);
  if(i<0)return;b.moves+=4;b.turns[i]=0;
  if(line231(b).size===b.tiles.length)win231(b);else sound231('light');saveTimer=38;paint231(b,o)
 };
 const tools=`<div id="help231" ${b.won?'hidden':''}>${game?'Flip two cards. Find all the matching pairs.':'Rotate the tracks to connect every block to the yellow power station.'}<div class="tools231">${btn('Abandon',leave,'small',false,'close')}${!game?btn('Fix one · +4 turns',hint,'small',false,'spark'):''}</div></div>`;
 const finish=`<div id="win231" ${!b.won?'hidden':''}><strong>${ic('trophy',21)} ${game?'Set complete!':'The lights are on!'}</strong><div class="tools231">${btn('Save to Jotpad',save,'small',false,'file')}${btn('Games',intro,'primary small',false,'play')}</div></div>`;
 return `<section class="bay231 playing231"><div class="badges231"><button ${action(intro)} aria-label="Back to games">${ic('back',16)} Games</button><span>${b.daily?'Daily':'Quick'} · ${short227(b.day)}</span></div><h2>${title}</h2><div class="score231" aria-live="polite"><strong id="points231">${progress231(b)}</strong><span id="tries231">${count236(b)}</span></div><div id="grid231" class="${game?'pairs231':'line231'}" data-width="${width}" style="--n231:${width}">${grid}</div>${tools}${finish}</section>`
}
function progress231(b){return b.game?b.turns.filter(Boolean).length/2+' / '+b.tiles.length/2+' pairs':line231(b).size+' / '+b.tiles.length+' lit'}
function paint231(b,o){
 const root=$('grid231');if(!root)return;
 const lit=b.game?null:line231(b);root.classList.toggle('solved231',b.won);
 for(let i=0;i<b.tiles.length;i++){
  const btn=root.children[i],spot='Row '+(Math.floor(i/b.width)+1)+', column '+(i%b.width+1),v=b.tiles[i];
  if(b.game){
   const match=b.turns[i]===1,on=match||i===b.first||!!o.peek231?.includes(i);
   btn.className=match?'pair231 flipped231':on?'flipped231':'';
   btn.setAttribute('aria-label',spot+' · '+(on?prints231[v][0]+(match?' matched':''):'Face down'));
   btn.setAttribute('aria-disabled',match?'true':'false')
  }else{
   const mask=turn231(v,b.turns[i]);
   const directions=['north','east','south','west'].filter((_,d)=>mask&(1<<d)).join(', ');
   btn.className=lit.has(i)?'lit231':'';btn.firstElementChild.style.transform=`rotate(${b.turns[i]*90}deg)`;
   btn.setAttribute('aria-label',spot+(i===b.power?' · Power station':'')+' · '+(lit.has(i)?'Lit':'Off')+' · '+directions);
   btn.setAttribute('aria-disabled',b.won||mask===15?'true':'false')
  }
 }
 $('points231').textContent=progress231(b);$('tries231').textContent=count236(b);
 $('help231').hidden=b.won;$('win231').hidden=!b.won
}