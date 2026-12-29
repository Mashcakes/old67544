// 626 · Who lives where. Every resident used to pick the nearest home alone,
// so strangers shared houses and 28 of them used the front door of Sunset
// Apartments. Now people live alone, with a partner, with family of the same
// name or with roommates, and each home holds one household (two in lofts).
// The mix of households is a game assumption, not a cited statistic.
const word626={p:{p:'partner',c:'child'},c:{p:'parent',c:'sibling'},s:{s:'sibling'},r:{r:'roommate'}};
const book626=()=>G.homes626??={};
const fits626=(a,b)=>{const ok=(f,g)=>f.orientation==='any'||f.orientation===g.gender;return ok(a.f,b.f)&&ok(b.f,a.f)};
const read626=v=>v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k,r])=>/^\d{1,3}$/.test(k)&&Array.isArray(r)&&own(L,r[0])&&Number.isInteger(r[1])&&/^[apcsr]$/.test(r[2])).map(([k,r])=>[k,[r[0],int(r[1],0,0,999),r[2]]])):{};
const room626=l=>l.id==='home'?2:l.template==='loft'?2:1;
function vacancy626(q,skip=''){
 const used=new Map();for(const [home,hh] of Object.values(book626())){if(!used.has(home))used.set(home,new Set());used.get(home).add(hh)}
 let best=Infinity,pick=null;
 for(const block of district250.values())for(const l of block){
  if(!['loft','residence'].includes(l.template)||l.id===skip||mine606(l)||(used.get(l.id)?.size||0)>=room626(l))continue;
  const d=(l.entry.x-q.x)**2+(l.entry.z-q.z)**2;if(d<best){best=d;pick=l}
 }
 return pick?.id||'home'
}
function households626(){
 const book=book626(),list=walkers.filter(a=>a.origin250&&a.f&&Number.isInteger(a.wid)&&!book[a.wid]).sort((a,b)=>mix69(G.seed,626,a.wid)-mix69(G.seed,626,b.wid));
 if(!list.length)return;
 const free=new Set(list),near=(a,ok,reach=520)=>{let best=reach,hit=null;for(const b of free)if(b!==a){const d=dist(a.origin250,b.origin250);if(d<best&&ok(b)){best=d;hit=b}}return hit};
 const sur=a=>a.f.name.split(' ').at(-1);let hh=Object.values(book).reduce((n,v)=>Math.max(n,v[1]+1),0),sunset=0;
 for(const a of list){
  if(!free.has(a))continue;free.delete(a);
  const roll=mod(mix69(G.seed,a.wid,627),100),age=a.f.age,group=[[a,'a']],add=(b,k)=>{free.delete(b);group.push([b,k])};
  if(roll<56&&age>=23){
   const b=near(a,b=>fits626(a,b)&&b.f.age>=21&&abs(b.f.age-age)<=(age<35?6:11));
   if(b){group[0][1]='p';add(b,'p');if(roll<24&&Math.min(age,b.f.age)>40){const c=near(a,c=>c.f.age<=30&&Math.min(age,b.f.age)-c.f.age>=20&&[sur(a),sur(b)].includes(sur(c)),900);if(c)add(c,'c')}}
  }else if(roll<74){
   const c=age>42?near(a,c=>c.f.age<=32&&age-c.f.age>=20&&sur(c)===sur(a),900):null,s=c?null:near(a,b=>sur(b)===sur(a)&&abs(b.f.age-age)<=12,900);
   if(c){group[0][1]='p';add(c,'c')}else if(s){group[0][1]='s';add(s,'s')}
  }else if(roll<88&&age<36){
   for(let n=0;n<1+roll%2;n++){const b=near(a,b=>b.f.age<37&&abs(b.f.age-age)<=8);if(b){group[0][1]='r';add(b,'r')}}
  }
  // Two households of neighbours stay at Sunset: it is a shared building.
  const home=sunset<2&&homeId()==='home'&&dist(a.origin250,L.home.entry)<260?(sunset++,'home'):vacancy626(a.origin250);
  for(const [b,k] of group)book[b.wid]=[home,hh,k];hh++
 }
}
function settle626(a,v,home){
 const old=v.home;if(home===old)return;v.home=home;
 if(v.at&&v.at!==home&&(v.at===old||L[v.at]?.private&&v.at!==v.work)){v.at=v.r.at250=home;if(a.atRest&&!a.lot)Object.assign(a,L[home].entry)}
 if(v.to===old){v.path=null;v.to=''}
}
// Somebody's house became the player's: the household moves out together.
function rehome626(a){
 const book=book626(),mine=book[a.wid];if(!mine)return near250(a.origin250||a,['loft','residence'],a.local250.roll,'home');
 if(!mine606(L[mine[0]]))return mine[0];
 const next=vacancy626(a.origin250||a,mine[0]),old=mine[0],hh=mine[1];
 for(const r of Object.values(book))if(r[1]===hh&&r[0]===old)r[0]=next;
 return next
}
function apply626(){
 households626();const book=book626();
 for(const a of walkers)if(a.local250&&book[a.wid])settle626(a,a.local250,book[a.wid][0]);
 // Partners share their free time: same evening place, same table.
 for(const a of walkers)if(a.local250)for(const [b,w] of kin626(a))if(w==='partner'&&a.wid<b.wid&&b.local250){b.local250.hang=a.local250.hang;b.local250.meal=a.local250.meal}
}
function kin626(a){
 const book=G.homes626,me=book?.[a.wid];if(!me||me[2]==='a')return [];
 return walkers.filter(b=>b!==a&&book[b.wid]?.[1]===me[1]&&book[b.wid][0]===me[0]).map(b=>[b,word626[me[2]]?.[book[b.wid][2]]||'roommate'])
}
function home626(a){
 const l=L[a.local250.home],kin=kin626(a),at=l?.n?.split(' · ')[0]||'around the corner',name=b=>b.f.name.split(' ')[0],by=w=>kin.filter(k=>k[1]===w).map(k=>name(k[0]));
 if(!kin.length)return 'Just me, over at '+at+'. '+(a.f.personality[1]>=6?'It gets quiet. I go out a lot.':'I like it that way.');
 const [partner]=by('partner'),kids=by('child'),up=by('parent'),sib=by('sibling'),mates=by('roommate');
 if(partner)return 'Me and my partner '+partner+(kids.length?', and '+kids.join(' and ')+' moved back in':'')+'. We’re at '+at+'.';
 if(kids.length)return 'My grown-up kid '+kids[0]+' lives with me at '+at+'. Rent being what it is.';
 if(up.length)return 'Back with my '+(up.length>1?'parents, ':'parent, ')+up.join(' and ')+'. '+at+'. Saving for my own place.';
 if(sib.length)return 'I share with my sibling '+sib[0]+' at '+at+'. We only argue about the thermostat.';
 return 'I split '+at+' with '+mates.join(' and ')+'. Nobody admits to finishing the milk.'
}
