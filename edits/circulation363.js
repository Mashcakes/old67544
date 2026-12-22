// Library records belong to residents, not to an app installation. A print
// book stays in its borrower's bag and is never a sellable store item.
function blank363(){return {card:0,entries:{},font:1,paper:0,plain:false,seconds:0,streak:0,day:0}}
function readLeaf363(g,raw){
 const file={};if(!raw||typeof raw!=='object')return file;
 for(const id of Object.keys(g.people)){
  const x=raw[id];if(!x?.entries||typeof x.entries!=='object')continue;
  const f=file[id]=blank363();f.card=int(x.card,0,0,g.day);f.font=int(x.font,1,0,3);f.paper=int(x.paper,0,0,2);f.plain=!!x.plain;
  f.seconds=int(x.seconds??x.minutes,0,0,1e9);f.streak=int(x.streak,0,0,g.day);f.day=int(x.day,0,0,g.day);
  let count=0,loans=0,holds=0;
  for(const [k,r] of Object.entries(x.entries)){
   if(!r||!valid363(k,g.day)||count>=320)continue;
   count++;
   const page=int(r.page,0,0,3),e=f.entries[k]={page,mark:int(r.mark,0,0,Math.min(3,page+1)),star:!!r.star,owned:!!r.owned,at:num(r.at,0,0,(g.day-1)*24+g.h),answer:page===3?int(r.answer,-1,-1,1):-1,stars:page===3?int(r.stars,0,0,5):0};
   if(!f.card||e.owned)continue;
   const h=r.hold,l=r.loan;
   if(l&&loans<3&&Number.isInteger(l.due)&&l.due>0&&(l.print||l.due>g.day)){
    const print=!!l.print,origin=validDesk363(L[l.branch])?l.branch:'library';
    e.loan={print,due:Math.min(l.due,g.day+(print?28:14)),renewed:!!l.renewed,branch:print?origin:''};loans++
   }else if(h&&holds<2&&Number.isInteger(h.ready)&&h.ready>g.day-2&&h.ready<=g.day+3){e.hold={ready:h.ready};holds++}
  }
 }
 return file
}
const leaf363=(a=p)=>(G.leaf363??={})[a.id]??=blank363();
const validDesk363=l=>!!l&&(l.template==='library'||['library','stacks','libertyBranch'].includes(l.id));
const desk363=()=>{const l=L[p.lot];return validDesk363(l)&&!G.access?.forced&&publicStop(l)&&serviceOpen(l)?l:null};
const printLoad363=()=>Object.values(G?.leaf363?.[p?.id]?.entries||{}).filter(e=>e.loan?.print).length;
const overdue363=e=>!!e?.loan?.print&&e.loan.due<=G.day;
const item363=k=>leaf363().entries[k];
function entry363(k){
 const f=leaf363();if(!valid363(k))return null;
 if(f.entries[k])return f.entries[k];
 if(Object.keys(f.entries).length>=320){
  const empty=list363().reverse().find(([,v])=>!v.owned&&!v.loan&&!v.hold&&!v.star&&!v.page&&!v.mark);
  if(empty)delete f.entries[empty[0]];else{toast('Your reading log is full.');return null}
 }
 return f.entries[k]={page:0,mark:0,star:false,owned:false,at:0,answer:-1,stars:0}
}
function list363(){return Object.entries(leaf363().entries).sort((a,b)=>b[1].at-a[1].at)}
function bookState363(b){
 const f=leaf363(),all=Object.values(f.entries),e=f.entries[b.key],l=e?.loan,h=e?.hold;
 const digital=!b.price||!!e?.owned||!!l&&!l.print&&l.due>G.day;
 const printed=!!l?.print||!!desk363();
 const overdue=all.some(overdue363),ready=!!h&&G.day>=h.ready&&G.day<h.ready+2;
 const pressure=mix69(b.seed,Math.floor((G.day-1)/2),83)%6;
 const wait=ready?0:h?Math.max(0,h.ready-G.day):pressure<2?pressure+1:0;
 const block=overdue?'Return overdue books first.':all.filter(v=>v.loan).length>=3?'Three loans out. Return a title first.':'';
 return {digital,printed,block,ready,wait,holdFull:all.filter(v=>v.hold).length>=2,renew:!!l&&!l.renewed&&!overdue&&l.due>G.day&&pressure!==0}
}
function readerSafe363(){
 if(p.down||p.dead||p.ward||inFacility()||G.surrender||G.access?.forced||G.heat||G.accident||exchange||deciding()||p.armed||p.ride||inSurf()||p.q.length&&!seat244())return 'Find a safe place and finish your current activity first.';
 return ''
}
function libraryAction363(k,act,o={}){
 if(!valid363(k)||readerSafe363())return false;
 const b=edition363(k),f=leaf363(),e=item363(k),s=bookState363(b),desk=desk363();
 const network=!o.physical&&link230(client305(o))!=='Offline'&&(client305(o).pc?usable300(client305(o)):phone361());
 if(!network&&!desk)return false;
 if(act==='card'){
  if(f.card)return false;
  f.card=G.day;msg('Palmera Library','Welcome, '+shortName(p)+'. Borrow up to three books. E-books return automatically. Bring print copies to any open branch.');
 }else if(act==='buy'){
  if(!network||!b.price||e?.owned||e?.loan||G.cash<b.price)return false;
  const r=entry363(k);if(!r||!spend(b.price,'Leafline · '+b.title))return false;
  r.owned=true;delete r.hold;r.at=now()
 }else if(!f.card||!b.price||e?.owned)return false;
 else if(act==='return'){
  if(!e?.loan||e.loan.print&&!desk)return false;
  delete e.loan
 }else if(act==='renew'){
  if(!s.renew)return false;
  e.loan.due+=e.loan.print?14:7;e.loan.renewed=true
 }else if(act==='cancel'){
  if(!e?.hold)return false;delete e.hold
 }else if(act==='hold'){
  if(!network||e?.loan||e?.hold||s.holdFull||!s.wait||s.block)return false;
  const r=entry363(k);if(!r)return false;
  r.hold={ready:G.day+s.wait};r.at=now()
 }else if(act==='print'||act==='borrow'){
  const print=act==='print';
  if(e?.loan||s.block||(print?!desk||usedSpace(G.inv)+1>bagLimit():!network||s.wait))return false;
  const r=entry363(k);if(!r)return false;
  r.loan={print,due:G.day+(print?14:7),renewed:false,branch:print?desk.id:''};delete r.hold;r.at=now()
 }else return false;
 saveTimer=39;hudTimer=0;return true
}
function morning363(){
 for(const [id,f] of Object.entries(G.leaf363||{}))for(const [k,r] of Object.entries(f.entries)){
  if(!r.loan&&!r.hold)continue;
  function flash(t){if(G.house.includes(id))msg('Palmera Library',shortName(G.people[id])+' · '+edition363(k).title+' · '+t)}
  if(r.hold){
   if(G.day===r.hold.ready)flash('Your hold is ready. Claim it within two days in Books.');
   if(G.day>=r.hold.ready+2){delete r.hold;flash('Hold expired. No charge.')}
  }
  if(!r.loan)continue;
  if(r.loan.due===G.day+1)flash(r.loan.print?'Return today at any open library.':'Digital loan ends tonight.');
  if(r.loan.due===G.day&&r.loan.print)flash('Print copy overdue. New loans paused until return. No late fee.');
  if(r.loan.due<=G.day&&!r.loan.print){delete r.loan;flash('E-book returned. Your place is saved.')}
 }
}
function diary363(day,add){
 const f=G.leaf363?.[p.id];if(!f)return;
 for(const [k,e] of Object.entries(f.entries)){
  const title=()=>edition363(k).title;
  if(e.loan?.due===day+1)add('books:'+k,(e.loan.print?'Return ':'Last day · ')+title(),'book',8,e.loan.print?20:24,e.loan.print?'Any open library':'Automatic return',()=>openLeaf363(k),e.loan.print?'library':'','due');
  if(e.hold?.ready===day)add('hold:'+k,'Ready · '+title(),'book',0,24,'Claim in Books within two days',()=>openLeaf363(k),'','due')
 }
}
function chapterTime363(b,i){
 const n=b.chapters[i].slice(1).join(' ').split(/\s+/).length;
 const wpm=cl(155+p.skills.logic*7+(p.f.likes.includes('Books')?20:0)-(G.flags.biology?Math.max(0,35-p.need.energy)*1.4+p.bio.stress*.32:0),80,260);
 return Math.ceil(60*n/wpm)+7
}
function settlePage363(b,i,seconds=chapterTime363(b,i)){
 const e=entry363(b.key);if(!e||i<0||i>=3||e.page<i)return false;
 const f=leaf363();e.at=now();saveTimer=39;hudTimer=0;
 f.seconds+=seconds;
 if(f.day!==G.day){f.streak=f.day===G.day-1?f.streak+1:1;f.day=G.day}
 // Time spent rereading still counts, but the page reward is a one-off.
 if(e.page>i)return true;
 e.page++;
 const fan=p.f.likes.includes('Books')||p.f.likes.includes(b.taste);
 if(G.flags.motives)changeNeed({fun:fan?3:1.5});if(G.flags.biology)stress(-.55);
 if(e.page===3){skill(b.skill,fan?.065:.04);moodlet('content','Finished “'+b.title+'”.',1.4,24,p,true)}
 return true
}
function recall363(b,i){
 const e=item363(b.key);if(e?.page!==3||e.answer!==-1||![0,1].includes(i))return false;
 e.answer=i;if(b.review.right===i){skill(b.skill,.045);moodlet('confident','That detail from “'+b.title+'” stuck with me.',1,18)}
 saveTimer=39;return true
}
