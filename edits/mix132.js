const channels132={player:'My replies',dialogue:'Conversations & calls',nearby:'Nearby residents',activity:'Activities & instructors',film:'Movies',series:'TV series',live:'Live TV & news',sport:'Sports commentary',radio:'Radio dialogue & hosts',music:'Music & Roomtone',stage:'Live singing',transit:'Transit announcements'};
opt.voices132=Object.fromEntries(Object.keys(channels132).map(k=>[k,opt.voices132?.[k]===true]));
opt.voiceLevel132=num(opt.voiceLevel132,.86,0,1);
const hear132=k=>!!opt.voices132[k]&&opt.voiceLevel132>0;
function songChannel132(){
 const v=p?.q?.[0]?.live;
 return v?.gig49?'stage':v?.beacon?.score99?v.beacon.air100?'live':v.beacon.series?'series':'film':'music'
}
function toggle132(k,value){opt.voices132[k]=value;putSettings();Sound.refresh132()}
function monitor132(){return `<div class="monitor132"><div>${ic('music',16)}<b>Vocal playback</b></div>${btn(opt.voices132.music?'On':'Off',()=>{toggle132('music',!opt.voices132.music);redraw(true)},'small'+(opt.voices132.music?' selected':''))}${btn('Voices',()=>show('settings',{tab:'voices'}),'small')}</div>`}
function soundLink132(){return `<div class="monitor132"><div>${ic('radio',17)}<span>Vocals ${opt.voices132.music?'on':'off'} · Hosts ${opt.voices132.radio?'on':'off'}</span></div>${btn('Voices',()=>show('settings',{tab:'voices'}),'small')}</div>`}
function voicePanel132(){
 const sections=[['People',['player','dialogue','nearby','activity']],['Film & television',['film','series','live','sport']],['Music & city',['music','stage','radio','transit']]];
 const setAll=v=>{for(const k of Object.keys(channels132))opt.voices132[k]=v;putSettings();Sound.refresh132();redraw(true)};
 const line=sections.map(([n,items])=>`<section><h3>${n}</h3>${items.map(k=>toggle(channels132[k],opt.voices132[k],v=>toggle132(k,v))).join('')}</section>`).join('');
 return `<div class="voices132"><div class="between"><h2>Generated voices</h2>${btn('Preview',()=>Sound.preview132(playing?p.f:{name:'Palmera',register109:3}),'small',false,'play')}</div><p>Off by default. Change only what you hear. Captions, lyrics, exported tracks and performance scores stay the same.</p>${opt.muted||!opt.volume?'<p class="gold">Master sound is muted in General.</p>':''}
 ${range('Voice volume',opt.voiceLevel132,0,1,.05,v=>{opt.voiceLevel132=+v;putSettings();Sound.refresh132()})}
 <div class="actions">${btn('Enable all',()=>setAll(true),'small grow')}${btn('Mute all voices',()=>setAll(false),'small grow')}</div>${line}
 <p>Dialogue uses English voices on this device or the built-in voice bank. No microphone or online speech service is used. Preview plays a single sample.</p></div>`
}
const expressions132=['Reserved','Conversational','Lively','Measured'];
function speechFields132(f,refresh){
 return `<div class="speech132"><div class="between"><h3>Speaking voice</h3>${btn('Hear speech',()=>Sound.preview132(f),'small',false,'play')}</div>${select('Delivery',f.inflect132,expressions132,x=>{f.inflect132=+x;refresh()})}<div class="cols keep">${range('Pitch',f.pitch132,-4,4,1,v=>f.pitch132=+v)}${range('Pace %',f.pace132,82,118,1,v=>f.pace132=+v)}</div></div>`
}