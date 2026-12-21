// Foot pursuit. Officers used to jog at one speed and could only detain a
// suspect who stood still, so anyone who kept running was never caught.
// They now sprint in bursts and try to tackle a suspect who runs.
let down339=null,roll339=null;
// A tackle from another session, a finished pursuit or a stale one never holds the player.
function held339(){if(down339&&(down339.g!==G||!G.heat||worldTime<down339.at||worldTime-down339.at>9))down339=null;return !!down339}
function chase339(o,d,dt){
 if(o.lot)return 2.75;
 const running=runAnim>.55&&!G.surrender&&d>1.6&&d<32;
 o.wind339??=1;
 // About ten seconds of sprint, then a jog while the officer gets their breath back.
 if(running&&o.wind339>.06){o.wind339=Math.max(0,o.wind339-dt/10);return cl(6.95-((o.f.age||30)-25)*.03,5.9,7.1)}
 o.wind339=Math.min(1,o.wind339+dt/22);return 4.14
}
// 0 nothing · 1 officer is busy (lunging or getting up) · 2 suspect is on the ground
function tackle339(o,d){
 if(held339()){if(down339.officer===o||d<3){o.motion=0;o.a=angle(o,p)}return down339.officer===o?2:0}
 if(o.fall339>worldTime){o.motion=0;return 1}
 if(G.surrender||car()||exchange||o.lot||p.lot||swimming()||d>2.7||d<.35||o.lunge339>worldTime)return 0;
 if(!(runAnim>.55)||abs(ad(angle(o,p),p.a))>1.95||!footSegment(o,p,o.lot,.22))return 0;
 o.lunge339=worldTime+3.6;
 const tired=1-cl(p.bio.stamina,0,100)/100;
 const chance=cl(.5+(2.7-d)*.16+tired*.32-(runAnim>.85?.2:0)-(trait('athlete')?.08:0)-p.skills.body*.006+p.bio.injury*.004+(needsCrutches(p)?.3:0),.12,.93);
 o.react='reach';o.a=angle(o,p);
 if((roll339??Math.random())<chance){takedown339(o);return 2}
 o.fall339=worldTime+1.7;o.react='stumble';toast('An officer lunges and misses.','var(--gold)');Sound.play('alert');return 1
}
function takedown339(o){
 resetKeys();walkTarget=null;p.q=[];runAnim=0;down339={officer:o,at:worldTime,g:G};
 p.bio.injury=cl(p.bio.injury+2+Math.random()*3,0,100);stress(9);
 const e=logDispatch('Resisting arrest',p,{level:1,player:p.id,statements:[{id:'unit'+o.unit,name:o.f.name,call:true,person:true,unit:true,vehicle:false,radio:o.unit}]});
 e.tackle339=true;queueReport(e);
 toast('Tackled. “Stop resisting. Hands behind your back.”','var(--red)');Sound.play('alert');hudTimer=0
}
