// Community and student profiles never share a contract or a calendar slot.
const squadName140=b=>b.school140?'Westgate Spirit':'Palmera Pulse',hall140=b=>b.school140?'fieldhouse':'gym';
const coach140=b=>b.school140?'Coach Bennett':'Coach Ellis',cut140=b=>b.school140?72:68;
const partner140=(b,i)=>b.school140?studentList()[i]?.f.name||crew128[i][0]:crew128[i][0];
function readSquads128(g,raw,school=false){
 const out={};
 for(const id of g.house)if(raw&&own(raw,id)){
  const b=out[id]=squadDefaults128(raw[id],g.day);b.school140=school;
  if(school&&(!g.students[id]||g.students[id].grad||g.spirit128?.[id]?.signed))clearRoster140(b)
 }
 return out
}
function teamBook140(school,id=p.id){
 const list=school?(G.west140??={}):(G.spirit128??={});
 return list[id]??={...squadDefaults128(null,G.day),school140:!!school}
}
function book128(a=p){const b=teamBook140(false,a.id);return b.selected140?teamBook140(true,a.id):b}
function select140(school){const main=teamBook140(false);main.selected140=!!school;return school?teamBook140(true):main}
function open140(school=false,page='floor'){show('spirit128',{school:!!school,page})}
function pending140(trial=false){return [G.spirit128?.[p.id],G.west140?.[p.id]].find(q=>trial?q?.trial140:q?.book)}
function hold140(b){
 if(p.f.age<18)return 'Applicants must be 18 or older.';
 if(b.school140){
  if(!enrolled()||G.students?.[p.id]!==G.uni)return 'Current Westgate students only.';
  if(!varsityEligible(G.uni))return 'Academic hold · reach a 55% average or 60% preparation.'
 }
 const other=(b.school140?G.spirit128:G.west140)?.[p.id];
 if(other?.signed||other?.trial140||other?.offer140)return 'Release your spot with '+squadName140(other)+' first.';
 return ''
}
function clearRoster140(b){
 b.signed=b.roster140=b.cleared=false;b.book=null;b.offer140=b.trial140=0
}
function endWest140(id,grad=false){
 const b=G.west140?.[id];if(!b)return;
 if(grad&&b.signed){b.alum140=true;msg('Coach Bennett','Your Westgate season ends at graduation. Keep your record. I sent a referral to Palmera Pulse at Iron Tide Gym.')}
 clearRoster140(b);const next=teamBook140(false,id);next.selected140=false;
 if(b.alum140){for(const k of ['technique','appeal','sync'])next[k]=Math.max(next[k],Math.round(b[k]*.8));next.learned||=b.learned}
}
function trial140(b,day=b.trial140){
 // Leave a half hour to get across campus after the evening lab.
 const week=mod(day-1,7),h=(b.school140?{1:19.5,3:19.5,5:10}:{0:18,2:18,6:11})[week];
 if(!day||h==null)return null;
 const at=(day-1)*24+h;return {at,h,day,close:at+.25,site:hall140(b)}
}
function dates140(b){
 const result=[];for(let day=G.day;day<=G.day+7;day++){
  const v=trial140(b,day);if(v&&v.close>now()&&day!==b.lastTry)result.push(v)
 }
 return result.slice(0,3)
}
function door140(b){
 const t=trial140(b);
 if(!t)return 'Submit an application first.';
 if(now()<t.at-.00001)return 'Check-in opens '+dayStamp(t.at)+'.';
 if(now()>t.close)return 'Check-in closed.';
 if(trainingFloor128()!==t.site)return 'Check in inside '+L[t.site].n+'.';
 return ''
}
function register140(b,t){
 if(!t||b!==book128()||hold140(b)||b.signed||b.trial140||b.offer140||!b.learned||!dates140(b).some(d=>d.at===t.at))return;
 b.trial140=t.day;msg(coach140(b),'Your '+floors128[b.role]+' audition is confirmed. Enter '+L[t.site].n+' on '+dayStamp(t.at)+'. Check-in closes 15 minutes later.');
 saveTimer=38;hudTimer=0;redraw();toast('Audition added to your calendar.')
}
function accept140(b){
 if(b!==book128()||hold140(b)||!b.offer140||b.offer140<G.day||b.signed)return;
 b.signed=true;b.roster140=false;b.offer140=0;b.cleared=false;b.trial140=0;
 if(b.school140)campusLog(G.uni,'Selected for Westgate Spirit.');
 logMemory('Joined '+squadName140(b)+' as '+floors128[b.role]+'.','excited');
 msg(coach140(b),'Welcome to the squad. Rehearse inside '+L[hall140(b)].n+' and score 50 to move off the alternate list.');
 saveTimer=38;redraw();banner(squadName140(b),'Roster accepted · report to rehearsal')
}
function release140(b){
 const signed=b.signed;
 confirmBox(signed?'Leave '+squadName140(b)+'?':b.offer140?'Decline this offer?':'Release this audition?',signed?'Your alternate takes your next call. Your scores stay on file, but you must audition to return.':'The next applicant can take this place.',()=>{
  if(signed&&b.book){b.missed++;b.sync=Math.max(0,b.sync-4)}
  clearRoster140(b);saveTimer=38;hudTimer=0;back()
 },signed?'Leave team':'Release')
}
