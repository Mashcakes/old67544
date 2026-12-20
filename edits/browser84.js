const style84={home:'#4179ca',local:'#94623b',social:'#cd457a',tv:'#534191',music:'#be4c38',game:'#0a745a',life:'#823cb1',uni:'#29518b',rent:'#0e695e',jobs:'#2558af',motors:'#ac3636',store:'#465875',city:'#425c8c',maps:'#337580',bank:'#285443'};
const tab84=(site='home')=>({site,find:'',section:'home',back:[],next:[]});
function here84(o){
 if(!o.pages84){o.pages84=[tab84(own(activeSites43(),o.site)?o.site:'home')];o.tab84=0}
 return o.pages84[o.tab84]
}
function visit84(o,t){
 const w=web43();o.site=t.site;o.find=t.find;
 if(t.site!=='home'){w.visited=[t.site,...w.visited.filter(s=>s!==t.site)].slice(0,14);saveTimer=38}
}
function address84(t){return {site:t.site,find:t.find,section:t.section}}
function browse43(o,k,find='',section='home'){
 const t=here84(o);
 if(t.site!==k||t.find!==find||t.section!==section){t.back.push(address84(t));if(t.back.length>25)t.back.shift();t.next=[]}
 Object.assign(t,{site:k,section,find});visit84(o,t);redraw()
}
function step84(o,d){
 const t=here84(o),src=d<0?t.back:t.next,end=d<0?t.next:t.back;if(!src.length)return;
 end.push(address84(t));Object.assign(t,src.pop());visit84(o,t);redraw()
}
function switch84(o,i,close=false){
 const pages=o.pages84;
 if(close){
  if(pages.length===1)pages[0]=tab84();else pages.splice(i,1);
  i=o.tab84-(i<o.tab84?1:0)
 }else if(i===pages.length&&i<5)pages.push(tab84());
 o.tab84=cl(i,0,pages.length-1);visit84(o,here84(o));redraw()
}
function netSearch43(o,term=$('find43')?.value||''){
 const db=activeSites43(),value=term.trim().slice(0,64),host=value.toLowerCase().replace(/^https?:\/\/(www\.)?|^www\./,'').replace(/\/$/,'').replace(/\.pcity$/,'');
 const direct=Object.keys(db).find(k=>host===k||foldText(db[k][0])===foldText(host));
 if(direct||!value)return browse43(o,direct||'home');browse43(o,'home',value)
}
function bindBrowser84(){
 const a=$('find43');if(!a)return;
 a.addEventListener('focus',()=>a.select());
 const selected=$('tablist84').querySelector('[aria-current=true]'),holder=$('tablist84');
 if(selected)holder.scrollLeft=Math.max(0,selected.offsetLeft-holder.offsetLeft-4)
}
function toolbar84(o,t,db){
 const page=(t,i)=>{
  const label=t.find||db[t.site][0];
  return `<div class="tab84" aria-current="${o.tab84===i}"><button aria-label="Tab ${i+1} · ${esc(label)}" ${action(()=>switch84(o,i))}><i style="background:${style84[t.site]}">${ic(db[t.site][2],12)}</i><span>${esc(label)}</span></button><button title="Close tab" aria-label="Close tab ${i+1}" ${action(()=>switch84(o,i,true))}>${ic('close',14)}</button></div>`
 };
 const nav=(icon,label,fn,off=false,cls='')=>`<button class="${cls}" title="${label}" aria-label="${label}" ${off?'disabled':''} ${action(fn)}>${ic(icon,17)}</button>`;
 const w=web43(),book=w.favorites.includes(t.site),place=t.find||t.site+'.pcity';
 return `<header class="tools84"><div class="strip84"><div id="tablist84">${o.pages84.map(page).join('')}</div>${nav('plus','New tab',()=>switch84(o,o.pages84.length),o.pages84.length>=5)}</div><div class="url84">${nav('back','Go back',()=>step84(o,-1),!t.back.length)}${nav('right','Go forward',()=>step84(o,1),!t.next.length)}${nav('home','New tab page',()=>browse43(o,'home'))}<div>${ic(t.find?'search':'shield',14)}<input type="text" autocapitalize="none" enterkeyhint="go" autocomplete="off" spellcheck="false" id="find43" aria-label="Search the city web" maxlength="64" value="${esc(place)}" placeholder="Search or enter .pcity address">${nav('right','Go',()=>netSearch43(o))}</div>${nav('star',book?'Remove bookmark':'Save site',()=>mark43(w.favorites,t.site),false,book?'gold84':'')}</div></header>`
}
function search84(o,term){
 const db=activeSites43(),q=foldText(term),match=v=>q&&foldText(v).includes(q);
 const heads=Object.entries(db).filter(([k,d])=>match([k,...d].join(' '))),sites=places.filter(l=>publicStop(l)&&match(l.n+' '+l.desc+' '+serviceSearch(l))).slice(0,9);
 const cars=CAR.map((d,i)=>({d,i})).filter(({d,i})=>match(d.n+' '+d.body)&&[L.motorCo,L.dealer,L.torqueCo,L.pedalCo].some(l=>floorStock(l).includes(i))).slice(0,7);
 const posts=feed43().filter(t=>!t.story&&match(t.body+' '+handle43(G.people[t.by])+' '+G.people[t.by].f.name)).slice(0,5);
 const entries={sites:heads,places:sites,cars,posts},active=o.scope84&&entries[o.scope84]?.length?o.scope84:'all';
 let body=`<div class="searchtitle84"><b>Palmera<span>Net</span></b>Results for “${esc(term)}”</div>`;
 if(!Object.values(entries).some(a=>a.length))return body+'<p>Nothing in Palmera matches that search. Try a location, a car model or a local site like jobs.pcity.</p>';
 const filters={all:'All'};for(const [k,v] of Object.entries(entries))if(v.length)filters[k]=k[0].toUpperCase()+k.slice(1)+' '+v.length;
 body+=tabs(filters,active,k=>{o.scope84=k;redraw()});
 const result=(icon,url,title,b,open)=>`<button class="result84" ${action(open)}><small>${ic(icon,14)} ${esc(url)}</small><strong>${esc(title)}</strong><span>${esc(b)}</span></button>`;
 if(active==='all'||active==='sites')body+=heads.map(([k,d])=>result(d[2],k+'.pcity',d[0],d[1],()=>browse43(o,k))).join('');
 if(active==='all'||active==='places')body+=sites.map(l=>result('pin','maps.pcity / '+district(l.x,l.z),l.n,(l.desc||'')+' · '+hoursLabel(l),()=>openMap(l.id))).join('');
 if(active==='all'||active==='cars')body+=cars.map(({d,i})=>{const l=[L.motorCo,L.dealer,L.torqueCo,L.pedalCo].find(l=>floorStock(l).includes(i));return result('car','motors.pcity / '+l.n,d.n,d.body+' · '+money(carValue(i)),()=>show('dealer',{id:l.id,selected:i}))}).join('');
 if(active==='all'||active==='posts')body+=posts.map(t=>result('chat','social.pcity / Loop',handle43(G.people[t.by]),t.body,()=>show('thread43',{pc:o.pc,post:t}))).join('');
 return body
}