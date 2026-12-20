// Month numbers below are human-readable. Negative occurrences count
// backwards from the next month. The epoch is already a Monday in UTC.
const yearCache297=new Map();
const offices297=new Set(['civicHall','housingDesk','motorOffice','commerceHall','laborOffice','benefits','vitalRecords','socialOffice','libertyBranch','library']);
function year297(y){
 if(yearCache297.has(y))return yearCache297.get(y);
 const fixed=(m,d)=>ordinal227(y,m-1,d);
 const weekday=(m,k,n)=>{const first=fixed(m,1),last=fixed(m+1,0);return n<0?last-mod(last-1-k,7):first+mod(k-first+1,7)+7*(n-1)};
 const entries=[];
 function add(day,name,publicDay,id,at,end,palette,title,story,program,choice,style='festive'){
  const dow=mod(day-1,7),observed=publicDay?day+(dow===5?-1:dow===6?1:0):0;
  entries.push({day,name,observed,id,at,end,palette,title,story,parts:program.split('|'),choice:choice.split('|'),style})
 }
 add(fixed(1,1),'New Year’s Day',true,'beach',9,11,0,'First light on the coast','The surf club serves hot coffee on the sand and collects wishes for the year ahead.','Welcome breakfast|Wish flags|First walk of the year','Paint a flag|Write a wish');
 add(weekday(1,0,3),'Dr. Lena Bell Day',true,'park',10,12,3,'A day of service','Honor the civil rights organizer who helped open Palmera’s schools to every neighborhood.','Community welcome|Service teams|Voices of Westgate','Pack book kits|Join the oral history team','tribute');
 add(fixed(2,14),'Valentine’s Day',false,'pavilion',18,20,1,'Letters & love songs','A concert for friends, couples and solo visitors. Send a dedication to someone who made your year.','Card workshop|Song dedications|Moonlight set','Write a dedication|Sing along');
 add(weekday(2,0,3),'Founders’ Day',true,'park',12,14,0,'The first city charter','Meet archivists at the fountain and help build a portrait of the early republic.','Opening address|Living archive|Heritage walk','Read the charter|Sketch the old harbor');
 add(weekday(5,6,2),'Mother’s Day',false,'park',11,13,1,'Flowers in the park','The garden club hosts a family brunch for mothers and caregivers.','Garden brunch|Flower workshop|Acoustic trio','Arrange wildflowers|Make a keepsake card');
 add(weekday(5,0,-1),'Remembrance Day',true,'park',10,12,3,'Wreaths at Fairmount','Join families at the fountain in memory of those who never returned from service.','Procession|Names of the fallen|Moment of silence','Lay a wreath|Read a name','tribute');
 add(fixed(6,19),'Freedom Day',true,'pavilion',17,20,2,'Jubilee at Monarch','The Juniper Street choir celebrates emancipation with stories, family recipes and a sunset show.','Local storytellers|Community tables|Jubilee concert','Share a recipe|Join the choir');
 add(weekday(6,6,3),'Father’s Day',false,'beach',11,13,0,'Kites on the coast','Bring a parent, mentor or friend to the surf club’s annual kite gathering.','Beach picnic|Build a kite|Sky of colors','Paint the sail|Tie the tail');
 add(fixed(7,4),'Liberty Day',true,'beach',18,21,0,'Lights over the bay','Celebrate the republic’s declaration of independence on the waterfront. The city’s fireworks launch offshore.','Coast parade|Beach concert|Fireworks over the bay','Wave a pennant|Join the dance line','fireworks');
 add(weekday(9,0,1),'Labor Day',true,'park',13,16,2,'The long table','Transit operators, teachers and port crews host a picnic to celebrate the people who keep Palmera running.','Union welcome|Cookout|Brass band','Help at the grill|Lead the singalong');
 add(weekday(10,0,2),'First Peoples’ Day',true,'pavilion',14,16,2,'River voices','Local artists and elders share stories of the coastal communities that cared for Río Palma long before the city was built.','Artist welcome|Story circle|River songs','Sketch the river|Record a memory','tribute');
 add(fixed(10,31),'Halloween',false,'park',17,20,4,'Lantern night','Costumes welcome. Follow the glowing pumpkin trail to the old fountain for ghost stories after dark.','Treat trail|Costume parade|Ghost stories','Show a costume|Tell a spooky story','pumpkin');
 add(fixed(11,11),'Service Day',true,'pavilion',10,12,3,'Salute to veterans','Thank neighbors who served. The community archive is collecting service stories for the next generation.','Flag ceremony|Veterans’ stories|Community chorus','Help with the archive|Thank a veteran','tribute');
 add(weekday(11,3,4),'Thanksgiving',true,'park',14,17,2,'Harvest supper','Everyone has a seat at the neighborhood potluck. Volunteers pack a second supper for the night shift.','Kitchen welcome|Community supper|Gratitude circle','Serve hot plates|Pack meals for crews');
 add(fixed(12,25),'Christmas',true,'pavilion',16,19,5,'Christmas at Monarch','The winter market closes with carols and the lighting of the pavilion tree. Bring a friend or meet the neighbors.','Winter market|Carol singers|Tree lighting','Hang an ornament|Join the carolers','pine');
 add(fixed(12,31),'New Year’s Eve',false,'beach',22,24,4,'Midnight on the sand','Count down beside the ocean with a live DJ and a midnight light show.','Waterfront welcome|DJ set|Countdown & fireworks','Dance on the sand|Lead the countdown','fireworks');
 if(yearCache297.size>5)yearCache297.clear();
 // Freedom Day and Father's Day sometimes coincide. Keep both programs,
 // each with its own site, reminder, decorations and attendance record.
 entries.sort((a,b)=>a.day-b.day||a.at-b.at);
 const book={entries,days:new Map(),observed:new Map()};
 for(const h of entries){
  if(!book.days.has(h.day))book.days.set(h.day,[]);
  book.days.get(h.day).push(h);if(h.observed)book.observed.set(h.observed,h)
 }
 yearCache297.set(y,book);return book
}
let lookup297;
function onDate297(day){
 if(lookup297?.day===day)return lookup297;
 const date=date227(day),year=date.getUTCFullYear(),book=year297(year),events=book.days.get(day)||[];
 const h=events.find(t=>t.observed)||events[0];
 // A Saturday New Year can close offices on the previous December 31.
 const observed=book.observed.get(day)||(date.getUTCMonth()===11&&date.getUTCDate()===31&&year297(year+1).observed.get(day))||null;
 return lookup297={day,h,events,observed,office:observed||(h?.observed?h:null)}
}
const office297=d=>d&&onDate297(d).office;
const closed297=(l,d=G?.day)=>!!(l&&offices297.has(l.id)&&office297(d));
const occasion297=(d,site)=>site?onDate297(d).events.find(t=>t.id===site):onDate297(d).h;
function today297(){
 const {h,events}=onDate297(G.day);
 return events.length>1?events.find(t=>G.h<t.end+.5)||h:h
}
const key297=h=>'fest297:'+h.id;
function next297(d){
 const year=date227(d).getUTCFullYear();
 return year297(year).entries.find(h=>h.day>=d&&h.day<=100000)||year297(year+1).entries.find(h=>h.day<=100000)
}
function readFestivals297(v){
 return {kits:int(v?.kits,0,0,7),style:int(v?.style,0,0,2),day:int(v?.day,0,0,100000),site:text(v?.site,'',20),home:text(v?.home,'',32),visits:arr(v?.visits).filter(r=>typeof r?.who==='string'&&Number.isInteger(r.day)&&r.day>=1&&r.day<=100000).slice(-48).map(r=>({day:r.day,site:text(r.site,'',20),who:text(r.who,'',32),full:!!r.full}))}
}
const book297=()=>G.diary227.festivals297??=readFestivals297();
const visited297=h=>book297().visits.find(r=>r.day===h.day&&(!r.site||r.site===h.id)&&r.who===p.id);
const live297=h=>!!(h&&G.flags.socialEvents&&h.day===G.day&&G.h>=h.at&&G.h<h.end);
const here297=h=>!!h&&!p.lot&&!p.ride&&dist(p,L[h.id])<=12;
function atEvent297(){const h=today297();return here297(h)&&G.flags.socialEvents&&G.h>=h.at-1&&G.h<h.end&&!visited297(h)?h:null}
function zone297(c){
 if(!c||c.deck88||!G.flags.socialEvents||!G.day)return false;
 const h=today297();if(!h||G.h<h.at-.5||G.h>=h.end+.5)return false;
 const site=L[h.id];return abs(c.x-site.x)<66&&abs(c.z-site.z)<66&&dist(c,site)<66
}
const shop297=id=>['market','bodega','harbor'].includes(L[id]?.template);
const deal297=()=>{const h=occasion297(G.day);return h&&h.style!=='tribute'?h:null};
const promo297=(id,k)=>!!id&&['groceries','gift','snack','toy'].includes(k)&&shop297(id)&&!!deal297();
function sale297(l){
 const h=shop297(l.id)&&deal297();if(!h)return '';
 return `<div class="sale297">${ic('bag',17)}<div><strong>${h.name} · 15% off</strong><small>Groceries, snacks, gifts and toys where stocked. Prices shown include savings, rounded to the dollar.</small></div></div>`
}
function bulletin297(){
 const today=today297(),h=today||onDate297(G.day+1).events[0],off=office297(G.day);
 if(!h&&!off)return null;
 const label=h?.name||off.name,title=(today?'':h?'Tomorrow · ':'Observed · ')+label;
 const show=h&&G.flags.socialEvents,where=show?L[h.id].n:'',time=show?usClock44(h.at):'';
 const summary=show?(today&&G.h>=h.end?h.title+' wrapped up at '+where+'.':(live297(h)?h.title+' is under way at '+where+'.':h.title+' starts at '+time+' at '+where+'.')):label+' is on the city calendar.';
 const line=summary+(off?' City offices are closed today. Emergency crews are on duty.':show?' Slow down near the event crossings.':'');
 return {at:now(),slug:'City calendar',title,line,datum:show?live297(h)?'Now':time:short227(G.day),id:show?h.id:''}
}
function sponsor297(b){
 const h=today297();if(!h||h.style==='tribute')return '';
 if(shop297(b.id))return h.name+' · 15% off select items';
 return h.name+(G.flags.socialEvents&&G.h<h.end?' · '+(live297(h)?'Happening now':usClock44(h.at)):'')
}
function dates297(d,add){
 const {events,observed}=onDate297(d),on=G.flags.socialEvents;
 for(const h of events)add(key297(h),h.name,'star',on?h.at:0,on?h.end:24,on?h.title+' · '+L[h.id].n:'City calendar',()=>open297(d,h.id),on?h.id:'','feast297');
 if(observed&&observed.day!==d)add('closed297',observed.name+' observed','flag',0,24,'City offices closed',()=>open297(observed.day,observed.id),'','feast297')
}
