// Four clubs, every pairing twice. Row n settles our match and the other
// two clubs' fixture together, so standings reconstruct exactly on load.
function names141(t){
 const pool=leagueDefs[t.id].teams;
 return [clubName141(t.id,t.level),...pool.slice(1).map((s,i)=>t.level===0?['Westside','Harbor','Monarch'][i]+' II':t.level===1?s:['Denver','Chicago','Boston'][i]+' '+s)]
}
function ladder141(t){
 const rows=names141(t).map((name,i)=>({name,i,w:0,l:0,t:0,diff:0,pts:0}));
 const points=(u,v,score)=>{const n=score[0]-score[1],a=rows[u],b=rows[v];a.diff+=n;b.diff-=n;
  if(n===0){a.t++;b.t++;a.pts++;b.pts++}else{const win=n>0?a:b;win.w++;win.pts+=3;(n>0?b:a).l++}
 };
 for(let i=0;i<Math.min(6,t.rows.length);i++){
  const r=t.rows[i],j=i%3;points(0,j+1,r.score);points(1+(j+1)%3,1+(j+2)%3,r.other)
 }
 return rows.sort((a,b)=>b.pts-a.pts||b.diff-a.diff||b.w-a.w||mod(t.seed+3*a.i,7)-mod(t.seed+3*b.i,7))
}
const day141=(t,i)=>t.start+i*(t.id==='stadium'?4:t.id==='flagField'?3:2);
const breaker141={court:'overtime',pitch:'penalties',flagField:'overtime',icePark:'shootout',stadium:'overtime',diamonds:'extra innings'};
function date141(t,i){
 const final=i===6,id=t.id,day=day141(t,i),hour=hours141[id],opp=final?ladder141(t).find(x=>x.i!==0).i:1+i%3,at=(day-1)*24+hour;
 return {id,day,at,hour,open:at-.5,close:at+.1,opp,title:(final?'Championship':'Round '+(i+1))+' · '+names141(t)[opp],trial:false}
}
function next141(c){
 if(!c)return null;
 if(c.trial){const day=c.trial,hour=9,at=(day-1)*24+hour;return {day,id:c.id,at,hour,open:at-.5,close:at+.1,title:leagueDefs[c.id].name+' trial',trial:true}}
 const t=contract141(c);return t?date141(t,t.rows.length):null
}
function clubDates141(day,add){
 const c=G.athletes141?.[p.id];if(!c)return;
 const t=contract141(c),h=next141(c);if(!h)return;
 const i=t?Math.round((day-t.start)/(day141(t,1)-t.start)):-1;
 const meet=h.day===day?h:t&&i>t.rows.length&&i<6&&day===day141(t,i)?date141(t,i):null;
 if(meet)add('league141',meet.title,'trophy',meet.hour-.5,meet.hour+.1,L[meet.id].n+' · '+usClock44(meet.hour)+' start',()=>show('clubs141'),meet.id,'due')
}
let fast141=null;
function clubClock141(){
 for(const id of G.house){
  const c=G.athletes141[id];if(!c)continue;
  if(c.offer&&G.day>c.offer){c.offer=0;msg('Club recruitment','The offer for '+G.people[id].f.name+' expired. Ask for another evaluation.')}
  if(c.trial&&now()>(c.trial-1)*24+9.1){c.trial=0;msg('Club recruitment',G.people[id].f.name+' missed a trial. Register to try again.')}
  const t=contract141(c);if(!t||t===fast141||!t.started&&now()<=(day141(t,t.rows.length)-1)*24+hours141[t.id]+.1)continue;
  if(t.started&&p.id===id&&liveMatch()?.f.mode==='pro')continue;
  while(!t.done){
   const h=next141(c);if(!t.started&&now()<=h.close)break;
   const f=proGame141(c,h,true),box=boxScore(f);settle141(c,id,f,box.score,null)
  }
 }
}
function proGame141(c,h,sub=false){
 const id=h.id,d=entered141(c,id),trial=h.trial,t=contract141(c),level=t?.level||0,index=t?.rows.length||0,ready=sub?54:readiness();
 const names=trial?['Prospects','Academy']:[clubName141(id,level),names141(t)[h.opp]];
 const power=sub?-.027:cl((ready-60)*.0012+p.skills.body*.006+.00065*p.bio.fitness+(d.form-51)*.00135+(d.trust-50)*.00045-p.bio.load*.0012-level*.036,-.12,.153);
 return {id,day:h.day,names,mode:trial?'trial':'pro',power,role141:sub?-1:d.role,ready141:ready,stage141:trial?'Trial':index===6?'Final':'R'+(index+1),round141:index,roster141:t?.seed,opp141:h.opp,seed:mix69(trial?G.seed:t.seed,leagueIds.indexOf(id),h.day,141),actions:{},hours:trial?1:leagueDefs[id].hours}
}
function eligible141(c,h){
 if(!h||c.id!==h.id||h.day!==next141(c)?.day||c.tour?.started)return 'No open check-in.';
 if(now()<h.open-.00001)return 'Report from '+dayStamp(h.open)+'.';
 if(now()>h.close)return 'Check-in closed.';
 if(!onLeagueSite(h.id))return 'Report on foot at '+L[h.id].n+'.';
 if(p.f.age<18)return 'Adult roster · age 18 and up.';
 return matchCheck(h.id,h.trial?'trial':'pro')
}
function play141(c,h,fast){
 const why=eligible141(c,h);if(why)return toast(why);
 const id=h.id,delay=Math.max(0,h.at-now());
 guardTime(delay+(h.trial?1:leagueDefs[id].hours),()=>{
  if(eligible141(c,h))return;
  if(delay)advance(delay);
  if(G.over||eligible141(c,h))return;
  const t=contract141(c),f=proGame141(c,h);
  if(!fast){beginLeague(f,true,false);if(liveMatch()?.f!==f)return}
  if(t)t.started=true;else{c.trial=0;entered141(c,id).tried=G.day}
  saveTimer=38;
  if(fast){
   closeAll();fast141=t;try{advance(f.hours)}finally{fast141=null}
   if(!G.over&&!p.ward&&!detained(p))finishLeague({f,owner:p.id,playing:true,effort:0});else clubClock141()
  }
 },'league141')
}
function settle141(c,key,f,score,grade){
 const t=c.tour,d=c.files[t.id],i=t.rows.length,miss=grade==null,final=i===6;
 const tb=final&&score[0]===score[1]?(rng(mix69(t.seed,i,233))()<cl(.5+f.power,.3,.7)?1:-1):0;
 f.tie141=tb;
 const win=score[0]>score[1]||tb===1,base=charges141[t.level];
 const other=final?[0,0]:boxScore({id:t.id,mode:'pro',actions:{},seed:mix69(t.seed,i,2),power:0}).score;
 let cash=0;t.started=false;
 if(miss){d.missed++;d.trust=cl(d.trust-16,0,100);d.form=cl(d.form-9,0,100);msg('Team sheet','A reserve covered for '+G.people[key].f.name+' against '+f.names[1]+'. No game fee. Coach trust −16.')}
 else{
  const fee=(t.bonus?Math.round(base*.65)+Number(win)*Math.round(base*.85):base)+(final&&win?Math.round(base*1.5):0)+(role141(d)==='Captain'?Math.round(base*.1):0);
  cash=pay(fee,clubName141(t.id,t.level)+' · '+(final?'Championship':'Game '+(i+1)));
  d.caps++;d.earned+=cash;d.trust=cl(d.trust+(grade>=70?8:grade>=50?4:-4),0,100);d.form=cl(d.form+(win?5:grade>54?2:-3),0,100)
 }
 const row={score,other,miss,grade:grade||0,cash,tb};t.rows.push(row);
 if(i<5)return row;
 const place=ladder141(t).findIndex(x=>!x.i)+1;
 if(!final&&place<=2){msg('Team sheet','Finalists! Report to '+L[t.id].n+' on '+dayStamp(next141(c).open)+'.');return row}
 const apps=t.rows.filter(r=>!r.miss).length,champion=final&&win,up=final&&apps>=4&&d.trust>=50&&t.level<2;
 if(up)d.level++;else if((place===4||d.trust<35)&&d.level)d.level--;
 if(champion&&apps>=4){d.titles++;if(p.id===key)badge(leagues141[t.level]+' champion')}
 const result=champion?'Champions':final?'Runners-up':'League finish · '+(place===3?'3rd':'4th');
 t.done=true;t.summary=result+(tb?' on tiebreak':'')+' · '+apps+' appearances. '+(d.trust<35?'Released · apply for another trial.':up?'Promoted to '+leagues141[d.level]+'.':d.level<t.level?'Next offer in '+leagues141[d.level]+'.':'A new contract is available.');
 msg(clubName141(t.id,t.level),G.people[key].f.name+' · '+t.summary);
 if(final&&apps>=4)publish111('Sports',clubName141(t.id,t.level)+(champion?' take the title':' reach the final'),G.people[key].f.name+' made '+apps+' appearances. Final: '+f.names[0]+' '+score.join('–')+' '+f.names[1]+(tb?' (tiebreak)':'')+'.',leagues141[t.level],t.id);
 saveTimer=38;return row
}
