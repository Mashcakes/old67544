function next128(b){
 if(!b.learned)return 'Score 50 in guided practice to submit your application.';
 if(b.offer140)return 'Reply to your coach by the end of Day '+b.offer140+'.';
 if(!b.signed)return 'Audition cutoff · '+cut140(b)+' points. In person at '+L[hall140(b)].n+'.';
 if(!b.roster140)return 'Score 50 at rehearsal for the active roster.';
 return rank128(b)===1?'Section lead · 2 games and 55% team sync.':rank128(b)===2?'Captain · 4 games, 72% sync and a Cup podium.':b.school140?'Captain · mentor the next group. Graduating seniors earn a Pulse referral.':'Captain · lead halftime shows and run paid clinics.'
}
// Varsity plays its own Monday / Wednesday / Friday fixture. Read-only
// generated box scores for the rally cannot alter spectator bets.
function westCall140(day,kind){
 const sports=kind==='court'||kind==='stadium',site=sports?kind:'fieldhouse',hour=sports?16:kind==='meet'?13:10;
 const at=24*(day-1)+hour;
 const f=sports?{id:site,day,names:['Westgate',pickSeed(rng(day*673438+G.seed),['Northgate','Harbor City','Coral Bluffs','Orchard Hill'])],hours:1.5,mode:'varsity',power:0,actions:{},seed:mix69(G.seed,day,140)}:null;
 return {day,kind,site,hour,at,f,school140:true,title:({court:'Varsity sideline',stadium:'Westgate halftime',meet:'Varsity Cup',clinic:'Youth outreach'})[kind],note:f?f.names.join(' vs '):kind==='meet'?'Intercollegiate final · six squads':'Lead a free youth class'}
}
function weekWest140(day){
 const k=mod(day-1,7),id=['court',null,'court',null,'stadium','meet','clinic'][k];return id?[westCall140(day,id)]:[]
}
function credit140(b,m,score,worked){
 const u=G.uni,rivals=[];let rank=0,note='Review the counts';
 if(!enrolled()||!varsityEligible(u))return {rivals,rank,note:'Academic hold'};
 if(m.kind==='meet'){
  const r=rng(mix69(G.seed,G.day,140));for(const school of ['Harbor U','Summit State','Coral College','Ridge Tech','Bay State'])rivals.push([school,Math.round(r(65,95))]);
  rivals.push(['Westgate',score]);rivals.sort((a,b)=>b[1]-a[1]);rank=rivals.findIndex(t=>t[0]==='Westgate')+1;
  note='Varsity Cup · '+['','1st','2nd','3rd','4th','5th','6th'][rank]+' place';if(rank<=3){b.podiums++;badge('Varsity Cup podium')}
 }else if(worked){
  if(m.kind==='clinic'){b.clinics++;note='Outreach class complete'}else{b.shows++;note='Home crowd on its feet'}
 }
 if(worked){
  const gain=rank>0&&rank<=3?7:m.kind==='clinic'?5:score>=88?4:2;b.boost140+=gain;u.standing=cl(u.standing+gain,0,100);
  campusLog(u,m.call.title+' · '+score+' points');if(u.society.chapter)housePoints66(u,u.society.chapter,2);
  const mate=studentList()[b.partner];if(mate&&mate!==p&&!unavailable(mate))changeRel(mate,3)
 }else b.sync=Math.max(0,b.sync-4);
 return {rivals,rank,note}
}
const chants140=[{name:'Rally',line:'Bring it back! One, two, fight!'},{name:'Echo',line:'Our house! Your house! Our house!'},{name:'Victory',line:'Hold that line! All the way!'}];
const readCrowd140=s=>Math.sign(s[0]-s[1])+1;
function respond140(b,m,worked){
 if(!m.half)return '';
 const right=readCrowd140(m.half.score);
 if(right!==m.chant140)return 'Coach wanted the '+chants140[right].name+' call at this score.';
 if(!worked||m.notes.slice(8,12).filter(n=>n.grade).length<3)return 'The crowd missed your cue in the third eight-count.';
 b.appeal=cl(b.appeal+5,0,100);b.sync=cl(b.sync+3,0,100);return 'The stands answered your '+chants140[right].name+' call. +5 crowd, +3 sync.'
}
