// Like the tuner, save each mix at its outlet. Channel changes, commercial
// breaks and the next listing keep this mix without touching the radio.
const modes294=['Standard','Clear voice','Night'];
const factory294=()=>({level:75,dialog:90,bed:75,mode:0,mute:false});
function key294(f){return 'audio294_'+p.lot+'_'+f.i+'_'+f.j}
function loadMix294(f){
 const x=G.cool[key294(f)];if(!Number.isInteger(x)||x<0)return factory294();
 return {level:cl(x%101,0,100),dialog:Math.floor(x/101)%101,bed:Math.floor(x/10201)%101,mode:Math.floor(x/1030301)%3,mute:x>=3090903}
}
function storeMix294(f,v){
 G.cool[key294(f)]=v.level+101*(v.dialog+101*(v.bed+101*(v.mode+(v.mute?3:0))));saveTimer=38;hudTimer=0
}
function readMix294(m){
 return m.mix294??=loadMix294(roomFurniture()[m.air100.index]||{i:0,j:0})
}
function levels294(v,ad=false){
 const master=v.mute?0:v.level*.0125;
 const speech=master*v.dialog*.011*[1,1.18,.76][v.mode],bed=master*v.bed*.013*[1,.42,.3][v.mode];
 return {dialog:Math.min(1.25,speech)*(ad&&v.mode===2?.75:1),bed:Math.min(1.18,bed)*(ad&&v.mode===2?.49:1)}
}
function mixLabel294(v){return v.mute||!v.level?'Muted':v.level}
function audioButton294(m){
 const v=readMix294(m);return `<button class="speaker294" aria-label="TV sound" data-key="v" aria-expanded="${!!m.remote294}">${ic(v.mute||!v.level?'mute':'sound',17)}<strong>${mixLabel294(v)}</strong><kbd>${keyHint('v')}</kbd></button>`
}
const bands294=[['level','TV volume'],['dialog','Dialogue'],['bed','Music & effects']];
function remoteBody294(v){
 const rows=bands294.map(([k,name])=>`<label><span>${name}</span><input type="range" min="0" max="100" step="1" aria-label="${name}" data-band294="${k}" value="${v[k]}"><output>${v[k]}</output></label>`).join('');
 return `<header>${ic('sound',17)}<b>TV sound</b><button data-key="m" class="mute294"></button><button data-key="v" aria-label="Close sound controls">${ic('close',17)}</button></header>${rows}<div>${modes294.map((n,i)=>`<button data-mode294="${i}" data-key="@sound294${i}">${n}</button>`).join('')}</div><footer><small></small><button data-key="@default294">Reset</button></footer>`
}
function warning294(){return opt.muted||!opt.volume?'Game audio is muted':!hear132('live')?'Live voices off in Audio & voices':''}
function drawRemote294(m){
 const el=$('mixer294');if(!m?.air100||!m.remote294){el.hidden=true;return}
 const v=readMix294(m);
 if(el.hidden||el.mix294!==v){el.hidden=false;el.mix294=v;el.innerHTML=remoteBody294(v);el.hash294=''}
 const hash=Object.values(v).join('/')+warning294();if(el.hash294===hash)return;
 el.hash294=hash;
 for(const i of el.querySelectorAll('input')){
  const k=i.dataset.band294;i.value=String(v[k]);i.nextElementSibling.textContent=v[k];i.style.setProperty('--pct',v[k]+'%')
 }
 el.querySelector('.mute294').textContent=v.mute?'Unmute':'Mute';
 for(const a of el.querySelectorAll('[data-mode294]'))a.setAttribute('aria-pressed',String(Number(a.dataset.mode294)===v.mode));
 el.querySelector('footer small').textContent=warning294()||(v.mute||!v.level?'TV muted':!v.dialog?'Dialogue muted':v.mode===2?'Soft music and quieter ads':v.mode===1?'Speech above soundtrack':'[ ] Volume · M Mute')
}
function control294(m,k){
 const v=readMix294(m);
 if(k==='v')m.remote294=!m.remote294;
 else if(k==='m'){v.mute=!v.mute;if(!v.level){v.mute=false;v.level=35}}
 else if(k==='['||k===']'){v.level=cl(v.level+(k==='['?-5:5),0,100);v.mute=false}
 else if(k==='@default294')Object.assign(v,factory294());
 else if(/^@sound294[012]$/.test(k))v.mode=Number(k.at(-1));
 else return false;
 m.remote208=realTime+4;storeMix294(roomFurniture()[m.air100.index],v);broadcastHUD43();return true
}
$('mixer294').addEventListener('input',e=>{
 const k=e.target.dataset.band294,m=isBroadcast43();if(!m?.air100||!m.remote294||!bands294.some(t=>t[0]===k))return;
 const v=readMix294(m);v[k]=+e.target.value;if(k==='level')v.mute=false;
 m.remote208=realTime+4;storeMix294(roomFurniture()[m.air100.index],v);drawRemote294(m)
});
function guideSound294(o,f){
 const v=loadMix294(f),note=warning294()||('Dialogue '+v.dialog+' · Music '+v.bed+' · '+modes294[v.mode]);
 return `<button class="guide294" ${action(()=>show('sound294',{index:o.index}))}>${ic('sound',17)}<span><b>Live TV sound · ${mixLabel294(v)}</b><small>${note}</small></span>${ic('right',17)}</button>`
}
V.sound294=o=>{
 const f=roomFurniture()[o.index];if(!setWorks100(f))return panel('No signal','',btn('Back',back,'fill'));
 const v=loadMix294(f),change294=(key,value)=>{v[key]=value;storeMix294(f,v)};
 const toggle294=(name,key)=>toggle(name,v[key],value=>change294(key,value));
 const fields=bands294.map(([key,label])=>`<label><span>${label}</span><input type="range" aria-label="${label}" min="0" max="100" step="1" value="${v[key]}" ${change((value,i)=>{i.nextElementSibling.textContent=value;change294(key,value)})}><output>${v[key]}</output></label>`).join('');
 return panel('Live TV sound','Saved on this set',`<div class="band294">${fields}</div>${toggle294('Mute TV','mute')}${select('Sound mode',v.mode,modes294,t=>{change294('mode',+t);redraw(true)})}<p>${['Balanced speech and soundtrack.','Raises speech and lowers the soundtrack.','Softer speech, less music and quieter breaks.'][v.mode]}</p>${toggle('Closed captions',web43().subtitles,t=>{web43().subtitles=t;saveTimer=38})}${toggle('Voices on live channels',opt.voices132.live,on=>{toggle132('live',on);redraw(true)})}<p>${warning294()||'Use V while watching for sound controls, M to mute, and [ or ] for TV volume.'}</p>`,btn('Reset',()=>{storeMix294(f,factory294());redraw()})+btn('Done',back,'primary grow'),'narrow','sound')
};
