const channels82=[['02','Daily Palm','Local news','file'],['04','Coast','Weather','sun'],['07','Silver Screen','Free features','play'],['12','Palmera Sports','GameDay','trophy']];
const tvKey82=f=>'channel82_'+p.lot+'_'+f.i+'_'+f.j;
function openTV82(f,channel){
 if(!p.lot||!f||f.condition<=0||f.prop)return;
 show('screen82',{index:roomFurniture().indexOf(f),channel:channel??(smart82.includes(f.k)?-1:cl(G.cool[tvKey82(f)]||0,0,3)),tv:true})
}
function guide82(o,f,go){
 const i=o.channel,[num,name,info]=channels82[i],k=mod(Math.floor(now()/3),3),film=program43(takeKey43(k,0,week69()));
 const channels=channels82.map(([n,title,caption,icon],j)=>`<button ${action(()=>go(j))} aria-pressed="${j===i}"><b>${n}</b>${ic(icon,20)}<span>${title}<small>${caption}</small></span></button>`).join('');
 let showNow='';
 if(i===0)showNow=townNews43();
 if(i===1)showNow=forecastCard72()+tile('calendar','Local events','Today and tomorrow',()=>show('happening'));
 if(i===2)showNow=`<div class="feature82" style="--swatch:${film.d[4]}">${printArt55(film)}<div><small>${film.d[1]} · ${film.minutes} min</small><h2>${esc(film.title)}</h2><p>${esc(film.d[5])}</p>${btn((web43().progress[film.key]||0)>0&&web43().progress[film.key]<.999?'Resume feature':'Watch feature',()=>startFilm43({device:'tv',tuner82:true,index:o.index},film),'primary',!!playRestriction43({device:'tv',tuner82:true}),'play')}</div></div><p>Next at ${usClock44(mod(Math.floor(now()/3+1)*3,24))} · ${esc(program43(takeKey43(mod(k+1,3),0,week69())).title)}</p>`;
 if(i===3){
  const games=leagueIds.map(id=>dayFixture(id)).sort((a,b)=>({live:0,soon:1,final:2}[gamePhase(a)]-{live:0,soon:1,final:2}[gamePhase(b)])||a.start-b.start);
  showNow=games.map(gameCard).join('')
 }
 return `<div class="guide82"><nav aria-label="Channel guide">${channels}</nav><section><div class="mast82"><b>${num}</b><strong>${name}</strong><span>${info}</span></div>${showNow}</section></div>`
}
function smartHome82(o,go){
 const w=web43(),pending=Object.keys(w.progress).reverse().find(k=>w.progress[k]>.0001&&w.progress[k]<.999),all=drops69(week69()),f=pending?program43(pending):all.find(t=>!t.premium)||all[0];
 const apps=[['Beacon','play','#7957de',()=>show('beacon',{device:'tv'})],['Live TV','radio','#17879b',()=>go(0)],['GameDay','trophy','#21855c',()=>go(3)],['Soundwave','music','#cd4947',()=>show('wavePlayer',{tv:true})],['Weather','sun','#2771cb',()=>go(1)],['Photos','camera','#ad4984',()=>go(4)]];
 return `<div class="feature82 highlight82" style="--swatch:${f.d[4]}">${printArt55(f)}<div><small>${pending?'Continue watching':'Beacon pick'} &nbsp; / &nbsp; ${esc(f.d[1])} · ${f.minutes} min</small><h2>${esc(f.title)}</h2><p>${esc(f.d[5])}</p>${btn(pending?'Continue':'View title',()=>show('program43',{device:'tv',key:f.key}),'light82',false,'play')}</div></div><div class="apps82">${apps.map(([title,icon,color,go])=>`<button style="--logo:${color}" ${action(go)}>${ic(icon,27)}<span>${title}</span></button>`).join('')}</div>`
}
V.screen82=o=>{
 const f=roomFurniture()[o.index];if(!f||!screenKeys82.includes(f.k)||f.condition<=0)return panel('No signal','',btn('Back',back,'fill'));
 const smart=smart82.includes(f.k),tube=f.k==='tube82',here=o.channel,home=here===-1;
 const go=n=>{o.channel=n;if(n>=0&&n<4){G.cool[tvKey82(f)]=n;saveTimer=38}redraw()};
 const body=home?smartHome82(o,go):here===4?`<div class="photos43">${photoShelf43()}</div>`:guide82(o,f,go);
 const name=tube?'RetroTone':!smart?'Metro Digital':f.k==='vista82'?'VistaView':'Palm TV';
 $('panel').className='screen82'+(tube?' tube82':'');
 return `<div class="bar82"><strong>${ic('desktop',22)}${name}</strong><div>${smart&&!home?btn('Home',()=>go(-1),'small',false,'home'):''}${here>=0&&here<4?btn('CH −',()=>go(mod(here-1,4)),'small')+btn('CH +',()=>go(mod(here+1,4)),'small'):''}</div><span>${usClock44(G.h)}</span><button aria-label="Power off" ${action(back)}>${ic('exit',19)}</button></div><div class="content">${body}</div>`
};
// The same controls work with a keyboard remote and touch. Move to the
// nearest visible control in the requested direction, including in a list.
document.addEventListener('keydown',e=>{
 if(current()?.id!=='screen82'||!['ArrowRight','ArrowUp','ArrowDown','ArrowLeft','Enter'].includes(e.key))return;
 const controls=[...$('panel').querySelectorAll('button:not([disabled])')].filter(b=>b.offsetWidth);if(!controls.length)return;
 e.preventDefault();e.stopImmediatePropagation();
 const first=$('panel').querySelector('.content button[aria-pressed=true],.content button:not([disabled])')||controls[0];
 const here=controls.includes(document.activeElement)?document.activeElement:first;
 if(e.key==='Enter'){here.click();return}
 if(here!==document.activeElement){here.focus();return}
 const horizontal=e.key==='ArrowRight'||e.key==='ArrowLeft',sign=e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:1,rect=here.getBoundingClientRect();
 const cost=b=>{const r=b.getBoundingClientRect(),x=(r.x+r.right-rect.x-rect.right)*.5,y=(r.y+r.bottom-rect.y-rect.bottom)*.5,forward=(horizontal?x:y)*sign;return forward>4?forward+abs(horizontal?y:x)*1.56:Infinity};
 const next=controls.sort((a,b)=>cost(a)-cost(b))[0];if(isFinite(cost(next)))next.focus()
},true)