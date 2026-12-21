const dial81=[0,1,2,3,4,5,6,7,8,10],talkBand81=['Open Lines','90.3','Satire & callers','Nina & Dean','#78e1d4'];
let radioIndex81=-1;
function talkRadio81(off){
 const idx=mod((radioIndex81<0?Math.floor(now()*2)+G.seed:radioIndex81)+off,takes81.shows.length),[title,air]=takes81.shows[idx];
 const key='talk'+idx;if(rotation49.has(key))return rotation49.get(key);
 const info={air,idx,title,label:'Open Lines',by:'Nina & Dean · Satire',art:8,song:tune49(7,idx%3)};
 if(rotation49.size>32)rotation49.clear();rotation49.set(key,info);return info
}
function talkArt81(){return `<svg viewBox="0 0 90 90" class="sleeve49" aria-label="Open Lines"><rect width="90" height="90" fill="#79e2d6"/><path d="M0 60Q45 34 90 55V90H0" fill="#553c95"/><path d="M0 58Q41 15 90 38V70Q45 51 0 79Z" fill="#172536"/><g fill="#132338" font-family="var(--display),sans-serif" font-weight="900" letter-spacing="-1.1"><text x="6" y="23" font-size="21">OPEN</text><text x="13" y="55" fill="white" transform="rotate(-8 12 45)" font-size="22">LINES</text></g><circle cx="72" cy="18" r="9" fill="#ff704a"/><text x="83" y="84" text-anchor="end" font-family="monospace" font-weight="bold" fill="white" font-size="11">90.3 FM</text></svg>`}
function nowOnAir81(n){
 if(n!==10)return `<div class="next81"><span>Next · ${usClock44(mod(Math.floor(now()*2+1)/2,24))} · ${esc(broadcast49(n,1).title)}</span>${toggle('Hosts',music49().hosts81,t=>{music49().hosts81=t;saveTimer=38})}</div>`;
 const t=talkRadio81(0);
 return `<div class="talk81"><div><span>ON AIR</span> <strong id="voice81">Open Lines</strong></div><p id="spoken81" aria-live="polite">${esc(t.title)} · 90.3 FM</p><details><summary>Transcript</summary><div id="read81">${transcript81(t)}</div></details></div>`
}
function transcript81(t){return t.air.map(([who,line])=>`<p><b>${who}</b> ${esc(line)}</p>`).join('')}
function print81(info,cue){
 const node=$('spoken81');if(!node||!info.air)return;
 if(node.dataset.idx!==String(info.idx)){
  node.dataset.idx=info.idx;$('read81').innerHTML=transcript81(info);
  const hero=$('panel').querySelector('.wave-name49 strong');if(hero)hero.textContent=info.title;
  const tune=$('panel').querySelector('.active.station49 small');if(tune)tune.textContent='Satire · '+info.title
 }
 if(node.dataset.take===String(cue?.[2]))return;
 node.dataset.take=cue?.[2];$('voice81').textContent=cue?.[0]||'Intermission';node.textContent=cue?.[1]||'Next · '+talkRadio81(1).title
}