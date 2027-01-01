// Only the optional Auto pace varies. Keep decisions, ball flight, contact
// and the final seconds of a period at 1×. Ease through the gaps between.
const left694=s=>Math.max(0,(window587(s)-s.u)*(s.play.to63-s.play.from63));
function tempo694(m){
 if(!m.auto694||!m.playing||!m.slice)return m.speed;
 const s=m.slice,v=s.play;
 if(!v.kick&&s.u<window587(s))return 1;
 if(!s.pitch){
  const end=s.f.id==='court'?ends641(s.d,v.period):v.period*s.d.mins*60;
  if(end-s.elapsed<12||Math.hypot(m.vx693||0,m.vz693||0)>.3)return 1
 }
 const gap=(a,b,max)=>1+(max-1)*easeBody(Math.min(s.at-a,b-s.at)/.85);
 const start=v.kick?.32:window587(s)*(v.to63-v.from63);
 if(v.snap75)return gap(start+.16,v.snap75-1.89,4);
 if(s.pitch){
  const {delivery,contact,length,scale}=clock566(s.pitch),from=s.pitch.from75;
  if(s.at<from+delivery)return gap(Math.max(start,from===v.lead75?0:from),from+delivery-1.53,3);
  return gap(Math.max(s.end694,from+contact+length*scale),from+s.pitch.sec75-.38,3)
 }
 const q=s.touch75;
 if(!q||s.at>=v.drive75-.6)return 1;
 const seconds=v.drive75/.755;
 return gap(Math.max(start,q.begin*seconds+.21),q.release*seconds-.38,s.f.id==='court'?1.75:2.5)
}
function wind694(s,choice){
 if(s.pitch||left694(s)<.4)return {choice};
 const beat={court:1.05,flagField:1.16,stadium:1.25,pitch:1.39,icePark:.95}[s.f.id];
 return {choice,start694:worldTime,span694:cl(left694(s)*.88,.2,beat)}
}
function paint694(m,s,open){
 const badge=$('beat694');if(!badge)return;
 const v=s.play;
 let label='',set=false;
 if(open){
  if(!s.pitch){
   const f=sportFrame(s,m.ux,m.uz),g=f.ringTarget;
   if(g){
    set=dist(f.teams[0][0],g)<=.55;
    const cardinal=mod(Math.round(Math.atan2(g.dz,g.dx)*4/PI),8);
    label=(set?'Set':['→','↘','↓','↙','←','↖','↑','↗'][cardinal])+'  '
   }
  }else label='Call  ';
  label+=left694(s).toFixed(1)+'s'
 }else if(s.pitch)label='Pitch '+(s.pitchNo+1);
 else if(s.done)label=v.snap75?'Dead ball':v.lost?'Turnover':'Reset';
 else if(v.snap75)label=v.kick?'Special teams':s.at<v.snap75?'Pre-snap':'In play';
 else label=(v.offense??v.side)?'Defense':'Attack';
 if(badge.textContent!==label)badge.textContent=label;
 badge.classList.toggle('set694',set);badge.classList.toggle('call694',open)
}
function option694(){
 return `<section class="opt694">${toggle('Auto pace',!!opt.auto694,v=>{opt.auto694=v;putSettings()})}<p>Speed up between plays. Calls, throws and shots stay at 1×.</p></section>`
}
function intro694(id){
 const touch=touchMode(),choose=touch?'Tap your choice':'Press '+keyHint('e')+' or '+keyHint('r');
 const action=id==='diamonds'?choose+' before the first pitch.':(touch?'Drag the stick':'Use '+Array.from('wasd',keyHint).join(' '))+' to reach the ring. '+choose+', then press again on green for a timing bonus.';
 return action+' '+(touch?'Tap the speed to change pace.':keyHint('t')+' changes pace. 1–4 for fixed speeds, 5 for Auto.')
}
function desk694(id,quick,session){
 const l=L[id],d=rules63({id}),here=onLeagueSite(id);
 const limit=id==='diamonds'?'9 innings':d.periods+' × '+d.mins+' min';
 const gate=!publicStop(l)&&l.campus?L.college:l;
 const visit=here||!publicStop(gate)||exchange||G.rideJob||inFacility()||G.task?.ride||p.q.length||p.ride||G.heat||G.accident||!canTravel();
 return group371('Match setup',`${esc(l.n)} · ${limit} · ${d.count} per side`,option694()+
  (id==='diamonds'?'<p>Each team calls its approach before the first pitch of the half inning.</p>':session('Wider timing window','timing694')+'<p>Session only. Gives you more time on green for releases and contests.</p>')+
  (gate!==l&&!here?'<p>Walk from the campus entrance to '+esc(l.n)+'.</p>':'')+
  action371(quick(here?'At venue':gate===l?'Go to venue':'Go to campus',()=>debugTeleport(gate),'pin',!!visit),btn('Pick-up game',()=>show('matchDesk',{id,mode:'pickup'}),'small',!!liveMatch(),'trophy')))
}
