const sport196=i=>i>=6&&i<12,city196=[0,1,2,3,4,5,12,13],games196=[6,7,8,9,10,11],order196=[...city196,...games196];
const trigger196=$('switch196'),guide196=$('guide196'),cams196=$('cuts196'),banks196=[...$('banks196').children];
const captions196=['Boardwalk','Street patrol','Night market','Founders Row','Outdoor stage','Kite beach','','','','','','','Cedar Hollow','Waterfront park'];
let rotate196=true,bank196=0;
function tune196(dir){cutScene(order196[mod(order196.indexOf(reel.shot)+dir,order196.length)])}
function frame196(i){return `${100*(i%4)/3}% ${100*Math.floor(i/4)/3}%`}
function mark196(){
 const i=reel.shot,title=screenings[i][0];
 $('live-place').textContent=title;trigger196.style.setProperty('--ch196',frame196(i));
 trigger196.setAttribute('aria-label','Choose city scene · '+title);trigger196.title='Choose city scene';
 if(!guide196.hidden)listing196(bank196)
}
function hide196(focus=true){
 if(guide196.hidden)return;
 guide196.hidden=true;trigger196.setAttribute('aria-expanded','false');
 if(focus)trigger196.focus({preventScroll:true})
}
function listing196(n){
 bank196=n;const list=n?games196:city196;
 banks196.forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)));
 cams196.innerHTML=list.map(i=>{
  const [name,,time]=screenings[i],on=i===reel.shot,label=n?leagueDefs[tvId63(i)].name:name;
  return `<button type="button" data-feed="${i}" aria-pressed="${on}"><span class="thumb196" style="--ch196:${frame196(i)}"></span><span><strong>${esc(label)}</strong><small>${esc(n?name:captions196[i])}</small></span>${on?`<b>${ic('check',16)}</b>`:n?ic('play',14):`<time>${usClock44(time)}</time>`}</button>`
 }).join('');cams196.scrollTop=0
}
function place196(){
 if(guide196.hidden)return;
 const r=$('spectator').getBoundingClientRect(),y=Math.min(r.bottom+9,innerHeight*.38);
 guide196.style.cssText=`top:${y}px;right:${cl(innerWidth-r.right,10,Math.max(10,innerWidth-guide196.offsetWidth-10))}px;max-height:calc(100dvh - ${y+14}px - env(safe-area-inset-bottom))`
}
function select196(row){const e=row||cams196.querySelector('[aria-pressed="true"]')||cams196.firstElementChild;e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}
trigger196.onclick=()=>{
 if(!guide196.hidden)return hide196();
 guide196.hidden=false;trigger196.setAttribute('aria-expanded','true');$('cinema').style.opacity=1;
 listing196(+sport196(reel.shot));place196();select196()
};
banks196.forEach((b,i)=>b.onclick=()=>{listing196(i);select196()});
$('dismiss196').onclick=()=>hide196();
$('cycle196').onclick=()=>{rotate196=!rotate196;$('cycle196').setAttribute('aria-checked',String(rotate196));if(rotate196&&reel.time>=screenings[reel.shot][1])reel.time=0};
cams196.onclick=e=>{const b=e.target.closest('[data-feed]');if(!b)return;hide196();const id=+b.dataset.feed;if(reel.shot!==id)cutScene(id)};
window.addEventListener('resize',place196);
document.addEventListener('pointerdown',e=>{if(!guide196.hidden&&!guide196.contains(e.target)&&!trigger196.contains(e.target))hide196(false)},true);
document.addEventListener('focusin',e=>{if(!guide196.hidden&&!guide196.contains(e.target)&&e.target!==trigger196)hide196(false)});
document.addEventListener('keydown',e=>{
 if(playing||ui.length||e.altKey||e.ctrlKey||e.metaKey)return;
 const k=e.key;
 if(guide196.hidden){if(e.target!==trigger196||!['ArrowDown','ArrowUp'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();trigger196.click();return}
 e.stopImmediatePropagation();if(['Tab','Enter',' '].includes(k))return;
 e.preventDefault();if(k==='Escape')return hide196();
 if(k==='ArrowLeft'||k==='ArrowRight'){listing196(1-bank196);return select196()}
 const items=[...cams196.children],here=items.indexOf(document.activeElement);
 if(k==='Home'||k==='End')select196(items[k==='Home'?0:items.length-1]);
 else if(['ArrowUp','ArrowDown','w','s'].includes(k))select196(items[mod(here+(k==='ArrowUp'||k==='w'?-1:1),items.length)])
},true);
mark196();