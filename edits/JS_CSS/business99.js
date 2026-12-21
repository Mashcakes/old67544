// Each household member owns gear and licenses. The venue and sound system
// already know the artist; never copy a live person or DOM object into a save.
const studioStock99=[
 ['Lark USB interface',145,'No more rack rental on a computer. Pair with Wave Plus for mobile recording.','desktop'],
 ['Ribbon microphone',115,'Warmer lead takes outside Palm FM. Requires the interface.','music'],
 ['Studio monitors',249,'Check your mix at home. A balanced master earns more quality.','desktop'],
 ['Stage pedalboard',186,'More expressive live shows. Required for rooftop and headline sets.','star'],
 ['Tour shirts · 12',84,'Sell for $18 each after a show. Unsold shirts stay in stock.','shirt']
];
const briefs99=[
 ['Palm FM','Station theme',86,146,40,0,96,'Send an upbeat hook. It can be a demo, as long as you own it.',[0,3,6]],
 ['Cedar Coffee','After-hours playlist',62,116,46,0,138,'A gentle cut for the last customers of the night.',[2,4,7]],
 ['Beacon Studios','Second Set',62,166,58,20,315,'One featured song for a touring band’s reunion. You keep the master.',[0,2,5,7]],
 ['Orchid Theater','Festival trailer',104,166,68,75,495,'Build anticipation for our late-summer stage. Submit a released single.',[1,3,5,6]],
 ['GameDay','Highlight reel',95,166,72,160,680,'A driving beat for the end of the regular season. Released tracks only.',[0,1,3,5]]
];
function readCareer99(x){
 const b=x?.pending;
 return {gear:ticks98(4,k=>!!x?.gear?.[k]),shirts:int(x?.shirts,0,0,60),sold:int(x?.sold),costs:int(x?.costs),day:int(x?.day),warm:int(x?.warm),practice:int(x?.practice),ready:num(x?.ready),tone:int(x?.tone),wins:int(x?.wins),applied:int(x?.applied),
  pending:b&&briefs99[b.id]&&b.track>0?{id:int(b.id,0,0,4),track:int(b.track),due:int(b.due)}:null,
  entries:arr(x?.entries).slice(-24).map(v=>({day:int(v?.day),name:text(v?.name,'Session',66),value:int(v?.value,0,-9999999,9999999)}))}
}
function readDeal99(t){return {split99:!!t?.split99,promo99:int(t?.promo99),boost99:int(t?.boost99),placement99:int(t?.placement99,0,0,5),placedDay99:int(t?.placedDay99)}}
function history99(a,name,value){const v=a.biz99.entries;v.push({name,value,day:G.day});if(v.length>24)v.shift();saveTimer=38}
function expense99(a,cost,label){if(a!==artist49()||!spend(cost,label))return false;a.biz99.costs+=cost;history99(a,label,-cost);return true}
function purchase99(a,k){
 const b=a.biz99,[item,fee,,]=studioStock99[k];if(k===4?b.shirts>48:b.gear[k]||k===1&&!b.gear[0])return;
 confirmBox('Order from Backline?',item+' · '+money(fee)+' in game cash. '+studioStock99[k][2],()=>{
  if((k===4?b.shirts<=48:!b.gear[k])&&expense99(a,fee,item)){if(k===4)b.shirts+=12;else b.gear[k]=true;toast(item+' delivered.')}
  back()
 },'Buy · '+money(fee))
}
function portable99(){return artist49().biz99.gear[0]&&planOn('studio')&&handUnit().data.charge>=2}
function studioRate99(){const a=artist49();return atBooth49()?a.sessions?45:0:a.biz99.gear[0]?0:25}
function studioQuote99(){const cost=studioRate99();return (atBooth49()?'Palm FM':cost?'Rack rental':'Own interface')+' · 1 hr · '+(cost?money(cost):'Free')}
function takeBonus99(a,d,booth){
 const [rig,mic,monitors]=a.biz99.gear,v=d.studio98,layout=v?Math.min(5,new Set(v.seq).size):1,headroom=!v||v.volume>=55&&v.volume<=93&&d.levels.filter(t=>t>94).length<2;
 return (booth?9:rig?(mic?7:3):1)+layout+(headroom?(monitors?5:2):-4)+(d.swing<26?1:0)
}
function showBlock99(a,id){
 if(a.fans<shows49[id][2])return shows49[id][2]+' fans';
 if(['lyric','theater'].includes(id)&&!a.biz99.gear[3])return 'Needs stage pedalboard';
 if(id==='theater'&&a.shows<3)return 'Play three shows';
 return ''
}
function practice99(a,t){
 const b=a.biz99;if(!a.cuts.includes(t)||!p.lot||b.warm===G.day||p.q.length||G.heat)return;
 const venue=a.booking?.venue===p.lot,atHome=p.lot===homeId();if(!venue&&!atHome&&!atBooth49())return;
 const set={title:'Rehearse · '+t.song.title,category:'solo',gig49:t.song,speaker:'Band rehearsal',parts:['Warm up','Run the song','Mark the changes'],motions:['notes','duet','wave'],detail:'What needs attention?',choice:['Work on the hook','Lock in the rhythm'],replies:['You mark the breath before the chorus.','You practice the tricky downbeat.'],seconds:12};
 guardTime(.5,()=>livedStep('duet',set.title,.5,0,closestFixture(['stage','piano','speakers','desk','stereo']),set,()=>{
  b.warm=G.day;b.practice=t.id;b.ready=now()+36;b.tone=set.answer||0;skill('art',.29);changeNeed({fun:7,energy:-6});history99(a,'Rehearsal · '+t.song.title,0);toast('Ready to play · '+t.song.title);show('artist49')
 }))
}
const ready99=(a,t)=>a.biz99.ready>now()&&a.biz99.practice===t.id;
function stageBonus99(a,t,set){
 const b=a.biz99,fit={club:[1,3,6],airwave:[0,5],lyric:[2,4,7],theater:[0,1,5,6]}[set.venue];
 return (ready99(a,t)?6+([1,3,5,6].includes(t.song.genre)===!!b.tone?3:0):0)+(b.gear[3]?5:0)+(fit?.includes(t.song.genre)?4:0)+(t.released?2:0)
}
function settleStage99(a,t,set,response,pay){
 const b=a.biz99,limit=1+Math.floor((response+a.fans*.13)/7),units=set.venue==='airwave'?0:Math.min(b.shirts,limit,24),income=units*18;
 history99(a,L[set.venue].n+' · '+t.song.title,pay);
 if(income){b.shirts-=units;b.sold+=units;transact(income,'Tour merchandise',true);a.gross+=income;history99(a,units+' tour shirts',income)}
 const line='Set fee & tips '+money(pay)+'. '+(units?units+' shirts sold for '+money(income)+'. ':'')+(ready99(a,t)?'The rehearsal showed. ':'')+'You have '+a.fans+' fans.';
 msg('Stage manager',line);if(ready99(a,t))b.ready=0
}
function slots99(day=G.day){return [mod(day-1,2),2,3+mod(Math.floor((day-1)/2),2)]}
function fitBrief99(a,id,t){
 const v=briefs99[id];if(!v||!t)return 'Record a track';
 if(t.placement99)return 'Already licensed';if(a.fans<v[5])return v[5]+' fans required';if(id>2&&!t.released)return 'Needs a release';
 if(t.song.bpm<v[2]||t.song.bpm>v[3])return 'Outside tempo';if(t.quality<v[4])return 'Mix below brief';return ''
}
function offer99(a,id,t){
 const b=a.biz99;if(!slots99().includes(id)||b.pending||b.applied===G.day||!a.cuts.includes(t)||fitBrief99(a,id,t))return;
 const v=briefs99[id];b.applied=G.day;b.pending={track:t.id,id,due:G.day+1};saveTimer=38;
 msg(v[0],'We have your submission for '+v[1]+'. We’ll send a decision tomorrow.');toast('Sent · check Messages tomorrow.');redraw(true)
}
function settleBrief99(a,owner){
 const b=a.biz99,q=b.pending;if(!q||q.due>G.day)return;b.pending=null;
 const t=a.cuts.find(x=>x.id===q.track),v=briefs99[q.id];if(!t)return;
 const score=t.quality+(v[8].includes(t.song.genre)?12:0)+Math.min(6,a.shows*2),bar=v[4]+(q.id===2?4:7);
 if(score<bar){history99(a,'Passed · '+v[1],0);msg(v[0],t.song.title+' missed the shortlist. A '+fm49[v[8][0]][2]+' track or a more polished mix could help.');return}
 t.placement99=q.id+1;t.placedDay99=G.day;t.boost99=G.day+3;b.wins++;a.fans+=5+q.id*4;a.gross+=v[6];history99(a,v[1]+' license',v[6]);transact(v[6],'Music rights · '+v[0]+' · '+owner.f.name,true);
 msg(v[0],t.song.title+' made the cut! '+money(v[6])+' paid to '+artistName49(owner)+'. '+(q.id===2?'Listen for it in Second Set on Beacon.':'We’ve credited you on the release.'))
}
function score99(f){
 if(f.id!==4||f.lines||f.filming)return {};
 let best=null,by='';for(const id of G.house){const a=music49().artists[id];if(!a)continue;for(const t of a.cuts)if(t.placement99===3&&(!best||best.placedDay99<t.placedDay99)){best=t;by=artistName49(G.people[id])}}
 return best?{score99:best.song,credit99:best.song.title+' · '+by}:{}
}