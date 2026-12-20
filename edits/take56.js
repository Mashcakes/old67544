// A production has three exchanges. Each line has a direction, a different
// reading and an expression. Both endings already live in the Beacon scripts.
const sides56=[
 [['Check the ticket','Ask for proof','If it’s your suitcase, tell me what’s inside.','focused','worried'],['Open up','Offer a way home','You don’t need a ticket to come home, {name}.','sad','happy'],['Climb aboard','Walk away','','happy','calm']],
 [['Follow the light','Sound the alarm','Three flashes over {place}. Did you see that?','focused','tense'],['Read the lights','Break the silence','{name}, it’s signaling us. We need to answer.','worried','confident'],['Listen in','Take a photo','','worried','focused']],
 [['Play it straight','Be sarcastic','Define “a few people” before I look outside.','focused','happy'],['Count the minutes','Panic a little','One pie. One spoon. Is it too late to quit?','calm','worried'],['Serve samples','Go for spectacle','','happy','confident']],
 [['Assess the damage','Blame the map','We’re a tire short and the map just flew away.','worried','tense'],['Propose a trade','Take charge','You drive. I’ll read the turns.','focused','confident'],['Race together','Turn back','','confident','calm']],
 [['Reminisce','Admit it','I went back to {place} just to hear our song.','calm','sad'],['Speak softly','Be honest','I can’t finish this song without you.','worried','affectionate'],['Sing together','Ask for tomorrow','','happy','affectionate']],
 [['Read the clock','Show some grit','One last drive. That’s all we need, Coach.','focused','confident'],['Own the miss','Push back','You really think I can make that throw?','sad','worried'],['Take the snap','Back the rookie','','happy','confident']]
];
function programKey56(k){
 const v=/^b(0|[1-9]\d{0,8})_(\d)_([0-3])$/.exec(k);
 return !!v&&!!channels43[v[2]]&&(v[3]==='0'||channels43[v[2]][2]==='Series')
}
function readPicks56(v){return Array.isArray(v)&&v.length===3&&v.every(n=>n===0||n===1)?v.slice():null}
function ending56(f,resume){
 if(resume&&typeof web43().endings[f.key]==='boolean')return web43().endings[f.key];
 return !!(production54(f.key)?.picks?.[2]??(f.seed%2))
}
function performance55(f){
 const faces=printCast54(G,f.key,p.id);
 const beacon={...f,faces,actors:cast54(f,faces),owner:p.id,day:G.day,filming:true,at:0,angle:false,alternate:false,waiting:true,picks:[]};
 return {category:'solo',outdoors:true,seconds:21,title:f.title,beacon}
}
function validTake56(m){
 return m.owner===p.id&&m.day===G.day&&sightHere(L.backlot)&&!dayWorked55(G,p.id,G.day)&&!p.ward&&!G.over&&!G.accident&&!G.surrender&&!scene?.target&&p.hp>0
}
function direct56(m,n){
 if(m.picks.length>=3)return;
 m.picks.push(n);m.waiting=false;if(m.picks.length===3)m.alternate=!!n;hudTimer=0
}
function roll56(q){
 const v=q.live,m=v.beacon;
 if(!validTake56(m)){
  stopScreen56();toast('Filming interrupted · no credit or fee');return
 }
 // Simulate only the unplayed lines. Never pay or edit the reel here: the
 // normal queue completion is the single commit point for both paths.
 if(q.elapsed>=q.total){
  while(m.picks.length<3)direct56(m,(m.seed>>[4,8,0][m.picks.length])&1)
 }
 const gate=m.picks.length/3;
 m.at=Math.min(gate,q.elapsed/q.total);
 if(gate<1&&m.at>=gate){
  if(!m.waiting){hudTimer=0;resetKeys()}
  m.waiting=true;q.elapsed=Math.max(.00001,gate*q.total)
 }
 const passed=m.at*q.duration,dt=passed-(v.passed||0);
 if(dt>.04||dt>0&&(m.waiting||m.at===1)){v.passed=passed;advance(dt);hudTimer=0}
}
function leaveSet56(m){
 const exit=()=>{
  if(isBroadcast43()!==m)return;
  closeAll();stopScreen56();
  if(!G.over&&!G.heat&&!p.ward)show('roles43')
 };
 if(!m.picks.length)return exit();
 confirmBox('Stop filming?','Leaving now keeps the time spent, but the scene won’t be released. No fee or credit will be awarded.',exit,'Leave set')
}
function wrapSlip56(t){
 return `<div class="wrap56">${ic('check',20)}<div><b>That’s a wrap</b><small>1 screen credit · 1 hour on set</small></div><strong>+${money(t.paid)}</strong></div>`
}
function filmography56(device){
 const roles=G.studio.reel.filter(t=>t.owner===p.id);
 if(!roles.length)return '';
 return `<h3>My performances</h3><div class="stack roles56">${roles.map(t=>{
  const f=program43(t.key),info=(t.day?'Day '+t.day+' · '+money(t.paid):'Earlier save')+(f.premium?' · Beacon+':'');
  return tile('play',f.title,info,()=>show('program43',{key:f.key,device}))
 }).join('')}</div>`
}