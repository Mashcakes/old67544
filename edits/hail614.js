// 614 · People you have played with know you on the street. They remember the
// last game, and a friend who sees you passing says so first.
const wid614=a=>a?.wid??DEF[a?.id]?.wid;
function hail614(a){
 const wid=wid614(a);if(wid==null||wid<0||!G.mates612)return '';
 const v=bond612(wid),raw=G.mates612.you[p.id+':'+wid];if(!v.g||!raw)return '';
 const gap=G.day-raw.last,n=shortName(p),seed=mod(wid*7+G.day,3);
 const g=G.league.games.findLast(g=>g.owner===p.id&&g.day===raw.last&&g.mode!=='practice'),won=g&&g.score[0]>g.score[1],tie=g&&g.score[0]===g.score[1],line=g?g.score[0]+'–'+g.score[1]:'';
 if(v.b<-4)return 'Oh. Hey.';
 if(p.bio.injury>5&&v.b>=6)return 'You’re walking like it hurts. Sit the next one out, okay?';
 if(gap>=10&&v.b>=6)return n+'! Where have you been? We’ve been short a player for '+(gap>20?'weeks':'days')+'.';
 if(gap<=1&&g)return won?[line+'. I’ve told three people and only one of them asked.','My legs are gone, but '+line+'? Worth it.','Hey, winner. Same time next week?'][seed]:tie?'A draw. I don’t even know who to be mad at.':['We don’t talk about '+line+'.','I watched the clip. We were not where we thought we were.','Next one’s ours. I’m stretching this time.'][seed];
 if(v.b>=34)return ['There you are. I was about to text you.','You eaten? I’m not asking to be polite.','Good. I needed to see somebody normal today.'][seed];
 if(v.b>=18)return ['Hey, '+n+'! You coming out this week?','I keep telling people at work about you. Mostly the good parts.','Tell me you still have my water bottle.'][seed];
 return v.b>=6?['Hey, teammate. You playing again soon?','I know you! You owe me an assist.','Off the '+(g?.id==='court'?'court':'field')+' and everything. Hi.'][seed]:'Hey, didn’t we play on the same side?'
}
let look614=0;
function notice614(){
 if(worldTime<look614||watching||p.lot||p.ride||p.down||!G.mates612||G.heat||dialogue||ui.length||scene)return;look614=worldTime+.8;
 for(const a of walkers){
  if(a.gone||a.lot||a.down||a.ride||a.inCare||a.inCustody||a.hail614===G.day||a.flee>worldTime||a.reactUntil>worldTime||callerBusy(a)||speakingWith(a))continue;
  const d=dist(a,p);if(d>9||d<1.6||bond612(a.wid).b<18||!clearLine(a,p,.2))continue;
  a.hail614=G.day;a.react='wave';a.reactUntil=worldTime+1.7;a.pause=worldTime+1.5;a.shout='Hey, '+shortName(p)+'!';changeNeed({social:3});return
 }
}
