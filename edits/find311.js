const layerIcons311={all:'map',sights:'star',parking:'car',transit135:'bus',outer:'grid',services:'bag',sale:'home',fuel:'fuel',campus:'book',reports:'shield',coast:'water',markets:'money',zones:'flag'};
function keepLayer311(){
 const rail=$('panel').querySelector('.map-tabs'),selected=rail?.querySelector('.selected');
 if(!selected||!rail)return;
 if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft=selected.offsetLeft-rail.clientWidth/2+selected.offsetWidth/2;
 if(rail.scrollHeight>rail.clientHeight)rail.scrollTop=selected.offsetTop-rail.clientHeight/2+selected.offsetHeight/2
}
function location311(l){
 if(!l?.entry||!l.bounds||l.parent67||l.villa||l.quick||l.court67)return '';
 const no=Number.isInteger(l.seq)?streetNo257(l)+' ':'';
 const i=idx(l.entry.x),j=street(l.entry.z);
 return no+streetName153(i,j,false)
}
function rights311(){
 const paths=[];
 for(const r of pikes143.values())paths.push({n:r.name,x:r.x,z:r.z,type:'Collector',v:r});
 for(const m of malls94.values())paths.push({n:m.name,x:m.x,z:m.z,type:m.end152?'Cul-de-sac':'Pedestrian street'});
 for(const c of courts94.values())paths.push({n:c.name,x:c.x,z:c.z,type:'Alley'});
 for(let i=EDGE;i<=9;i++)for(let j=EDGE;j<=9;j++)for(const v of [true,false]){
  if((v?j:i)===9||v&&malls94.has(i*32+j))continue;
  const n=streetName153(i,j,v),r=run94(i,j,v),t=SPAN/2,h=shift94(r,t);
  paths.push({n,x:road(i)+(v?h:t),z:road(j)+(v?t:h),type:'Street'})
 }
 return paths
}
let places311;
function find311(query){
 const node=$('matches311');if(!node)return;node.innerHTML='';
 if(mapGroup!=='all'||!query||query.trim().length<2)return;
 const text=foldText(query).trim(),keys=text.split(' '),base=outside(),list=[],seen=new Set();
 const matches=(name,area)=>{const hay=foldText(name+' '+area);return keys.every(k=>hay.includes(k))};
 const numeric=/^\d+\b/.test(text);
 if(!numeric)for(const r of places311??=rights311()){
  const d=district(r.x,r.z);if(!matches(r.n,d)||!keys.some(k=>foldText(r.n).includes(k)))continue;
  const a=r.v?point143(r.v,span143/2,0):r;
  list.push({l:{id:'',x:a.x,z:a.z,n:r.n,desc:r.type+' · '+d},title:r.n,line:r.type+' · '+d,key:r.n+'_'+d,icon:'map',priority:foldText(r.n).startsWith(text)?0:1})
 }
 for(const l of entrances){
  if(!l.extra||!publicStop(l)||l.private&&l.id!==homeId())continue;
  const d=district(l.x,l.z),title=location311(l);
  if(!title||!matches(title+' '+l.n,d))continue;
  if(numeric&&title.split(' ')[0]!==keys[0])continue;
  list.push({l,title,line:l.n+' · '+d,key:l.id,icon:'pin',priority:numeric||foldText(l.n)===text?0:2})
 }
 const results=list.sort((a,b)=>a.priority-b.priority||dist(base,a.l)-dist(base,b.l)).filter(v=>!seen.has(v.key)&&seen.add(v.key)).slice(0,5);
 node.innerHTML=results.map(({icon,title,line},i)=>`<button type="button" data-area311="${i}">${ic(icon,18)}<span><b>${esc(title)}</b><small>${esc(line)}</small></span>${ic('right',15)}</button>`).join('');
 node.onclick=e=>{
  const k=e.target.closest('[data-area311]');if(!k)return;
  mapPick=results[+k.dataset.area311].l;current().arg.search='';focusOn(mapPick,mapPick.id?5.8:4.56);redraw(true);revealChoice()
 }
}