// One time source: beat zero follows the four-count pickup. The team,
// the pads, the mix and the judges all refer to this same performance.
const counts128=[[0,1,2,3],[2,0,1,3],[1,2,1,0],[3,2,0,1],[2,1,3,0],[0,3,2,1],[1,3,1,0],[0,3,0,1]];
function fallBack128(b){
 if(b.step)return 'Low impact selected.';
 if(legPain120(p)>24||handEffort120(p)>.14||p.bio.injury>1||p.bio.load>64||readiness()<48)return 'Take it easy while you recover.';
 if(!warm128(b))return 'Warm up with guided practice first.';
 return ''
}
function plan128(b,kind,call){
 const easy=b.coach,practice=kind==='learn',tryout=kind==='try',clinic=kind==='clinic',session=practice||tryout||clinic;
 const warm=warm128(b),rest=fallBack128(b),set=practice||!b.signed?0:clinic?1:b.set;
 const grounded=!!rest&&(warm||b.step||rest!=='Warm up with guided practice first.')||clinic;
 const lift=set===2&&!session&&!rest&&(kind==='train'||b.cleared);
 const length=practice?2:kind==='meet'?5:kind==='stadium'||kind==='court'?4:3;
 const bpm=(practice?84:kind==='meet'?106:kind==='stadium'?100:kind==='court'?96:92)+(easy?0:24),bps=bpm/60;
 const phrases=[],notes=[];
 const chart=practice?[0,0]:tryout?[0,2,1]:[[0,1,2,3,4],[2,4,5,1,6],[0,3,5,4,7]][set];
 for(let i=0;i<length;i++){
  const pattern=lift&&i===length-1?7:chart[i],moves=counts128[pattern];
  phrases.push(moves);
  moves.forEach((k,j)=>notes.push({k,t:8*i+2*j,special:lift&&i===length-1&&j===1}))
 }
 const floor=call?.site||trainingFloor128(),outside=!practice&&leagueDefs[floor]&&!p.lot&&(!leagueInTown(floor)||!!call?.f);
 const site=outside?floor:'',slot=lift?[4,1,3,0][b.role]:0;
 const m={kind,owner:p.id,day:G.day,call,site,set,grounded,lift,warm,role:b.signed?b.role:0,partner:b.partner,slot,bpm,bps,notes,phrases,fee:fee128(b,kind),readiness:readiness(),
  crowd:!!call&&!clinic,half:call?.f?phaseAt(call.f,.5):null,feature:notes.find(n=>n.special)?.t,raised:false,
  hits:0,wrong:0,misses:0,points:0,best:0,chain:0,early:0,late:0,exact:0,index:0,t:-4,drum:0,wide:false,
  window:Math.min(.81,bps*((easy?.37:.251)+(practice?.046:0)+(crew128[b.partner][3]===0?.032:0))),
  clean:bps*(easy?.176:.119),feedback:'',until:-4};
 m.team=team128(m,b);return m
}
function name128(m,n){return n?.special?'Support':n?.k===3&&m.grounded?'Step':actionNames128[n?.k]||'Finish'}
function result128(m,label,c){m.feedback=label;m.color=c;m.until=m.t+(.6*m.bps);hudTimer=0}
function miss128(m,fault){
 const n=m.notes[m.index++];n.grade=0;m.chain=0;m.misses++;
 if(fault)m.wrong++;
 result128(m,n.special?'Stay low':fault?'Wrong move':'Missed','#ff9c8d');Sound.play('pulse128:miss')
}
function countStep128(q,dt){
 const m=q.live.pulse128;m.t=q.elapsed*m.bps-4;
 if(G.heat||G.accident||G.over||p.ward||scene?.target||inFacility()||p.id!==m.owner){p.q.shift();resetKeys();hud128();hudTimer=0;return}
 const stamp=Math.floor(m.t+4);
 if(stamp>m.drum&&stamp<4+m.phrases.length*8){m.drum=stamp;Sound.play('pulse128:'+stamp)}
 while(m.index<m.notes.length&&m.t>m.notes[m.index].t+m.window)miss128(m,false);
 const passed=q.duration*cl(q.elapsed/q.total,0,1),delta=passed-(q.live.passed||0);
 if(delta>=.06||q.elapsed>=q.total&&delta>0){q.live.passed=passed;advance(delta)}
 hudTimer=0
}
function input128(k){
 const m=live128();if(!m)return;
 if(k==='escape'||k==='x'||k===' ')return show('break128');
 if(k==='v'||k==='c'){m.wide=!m.wide;hudTimer=0;return}
 const n=m.notes[m.index];if(!n||!['1','2','3','4'].includes(k))return;
 const delta=m.t-n.t,d=abs(delta);
 if(d>m.window){if(m.t>=-1.5&&m.t>=(m.ignoreUntil??-1.5))result128(m,'Wait for the ring','#ffd793');return}
 if(+k!==n.k+1)return miss128(m,true);
 const clean=d<=m.clean;n.grade=clean?1:.80;n.delta=delta;
 m.hits++;m.index++;m.points+=n.grade;m.chain++;m.best=Math.max(m.best,m.chain);m.ignoreUntil=m.t+.48;
 if(clean)m.exact++;else if(delta<0)m.early++;else m.late++;
 if(n.special)m.raised=true;
 result128(m,n.special?'Together!':clean?'Perfect':delta<0?'Good · early':'Good · late',clean?'#97ffca':'#ffdb8c');
 Sound.play('pulse128:'+(m.chain%4===0?'crowd':clean?'yes':'ok'));hud128()
}
function leave128(){
 const m=live128();if(!m)return closeAll();
 const q=p.q.shift(),elapsed=q.elapsed/q.total,part=q.duration*elapsed-(q.live.passed||0);
 if(m.call){const b=book128();b.missed++;b.sync=Math.max(0,b.sync-4)}
 closeAll();if(part>0)advance(part);resetKeys();hud128();hudTimer=0;saveTimer=38;
 if(!G.over&&!inFacility())toast(m.call?'Your alternate took over · no appearance fee.':'You stepped off the mat.')
}
function setup128(m,el){
 const title=m.call?.title||jobs128[m.kind],loc=m.half?m.call.f.names.map((v,i)=>esc(v)+' '+m.half.score[i]).join('  /  '):m.kind==='learn'?'Follow the squad':m.kind==='meet'?'Westgate Fieldhouse':m.site?L[m.site].n:'Palmera Pulse';
 const pad=i=>`<button type="button" class="pad128" data-pad="${i}" aria-label="${name128(m,{k:i})}" style="--tint:${tones128[i]}"><i class="halo128"></i><kbd>${keyHint(String(i+1))}</kbd>${poseMark128(i)}<b>${name128(m,{k:i})}</b></button>`;
 const dots=Array.from({length:8},(_,i)=>`<b>${i+1}</b>`).join('');
 el.innerHTML=`<header class="board128"><div class="badge128">${crest128()}<div><small>${loc}</small><strong>${title}</strong></div></div><div class="take128"><strong id="chain128">0</strong><small>Combo</small></div><div class="take128"><strong id="hits128">0/${m.notes.length}</strong><small>Hits</small></div><button data-key="v" class="cut128" aria-label="Change view" title="Camera · ${keyHint('v')}">${ic('camera',20)}</button><button data-key="escape" aria-label="Pause routine" title="Time-out · Esc"><i></i><i></i></button><div class="length128"><i id="progress128"></i></div></header>
 <div class="callout128" id="callout128"></div><div class="rack128"><div class="steps128"><small id="phrase128"></small><div id="dots128">${dots}</div><small>${m.bpm} BPM</small></div><div class="voice128"><strong id="cue128" role="status"></strong><span id="then128"></span></div><div class="pads128">${[0,1,2,3].map(pad).join('')}</div><small class="caption128" id="caption128"></small></div>`;
 el.beats=m;el.pads=[...el.querySelectorAll('.pad128')];
 for(const pad of el.pads){const tap=()=>{if(!ui.length&&live128()===m){Sound.init();input128(String(1+Number(pad.dataset.pad)))}};
  pad.onpointerdown=e=>{if(e.button===0){e.preventDefault();tap()}};pad.onclick=e=>{if(!e.detail)tap()}
 }
}
function hud128(){
 const m=live128(),el=$('pulse128');$('hud').classList.toggle('in-pulse128',!!m);el.hidden=!m;
 if(!m){if(el.beats){el.replaceChildren();el.pads=el.beats=null}return}
 if(el.beats!==m)setup128(m,el);
 const {t,notes,index}=m,n=notes[index],last=notes[index-1],after=notes[index+1],next=n?n.t-t:0,ready=n&&next<=m.window,phrase=cl(Math.floor(t/8),0,m.phrases.length-1),count=mod(Math.floor(t),8),pre=t<-.94;
 const set=(k,v)=>{const e=$(k);if(e.textContent!==String(v))e.textContent=v};
 set('hits128',m.hits+'/'+notes.length);set('chain128',m.chain);set('phrase128','Set '+(phrase+1)+' / '+m.phrases.length);
 const finish=!n,flash=m.feedback&&t<m.until;
 const text=pre?'Count in · '+(9+Math.floor(t)):finish?'Hold the finish':(ready?'Hit · ':'Ready · ')+name128(m,n);
 set('cue128',text);$('cue128').style.color=ready?tones128[n.k]:'#fff0de';
 set('then128',after?'Next  '+keyHint(String(after.k+1))+' · '+name128(m,after):n?'Last move':m.hits+' hits');
 set('caption128',pre?'Tap the lit pad as the ring closes':n?.special?'Group feature · hit 4 together':m.raised&&t<m.feature+4?'Hold the formation':m.kind==='learn'?'One tap on 1, 3, 5 and 7':units128[m.set][0]+' · '+floors128[m.role]);
 set('callout128',flash?m.feedback:pre?String(9+Math.floor(t)):finish?'Finish!':'');$('callout128').style.color=flash?m.color:'#fff5ce';
 $('progress128').style.transform='scaleX('+cl((t+4)/(4+8*m.phrases.length),0,1)+')';
 for(let i=0;i<8;i++){
  const e=$('dots128').children[i],on=i===count,grade=i%2?null:notes[phrase*4+i/2].grade;
  e.className=(on?'now128 ':'')+(i%2?'off128':grade==null?'':grade?'hit128':'bad128')
 }
 for(const [i,pad] of el.pads.entries()){
  const active=n?.k===i,lit=active&&ready;
  pad.classList.toggle('soon128',active);pad.classList.toggle('now128',!!lit);
  pad.classList.toggle('done128',!!(last?.grade&&last.k===i&&t-last.t<.62));
  pad.querySelector('b').textContent=active?name128(m,n):name128(m,{k:i});
  if(active)pad.style.setProperty('--halo',1+cl(next/(index?1.83:3.9),0,1)*.26+'')
 }
}