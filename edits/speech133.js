let utter133=null,last133=null,queued133=null,auditionPanel133=null,scan133=-1;
const demo133='Good morning, Palmera. It’s good to be home.';
function stopSpeech132(){
 const v=utter133;utter133=last133=queued133=null;scan133=-1;
 if(v?.os){v.os.onend=v.os.onerror=null;try{window.speechSynthesis.cancel()}catch{}}
 if(v?.source){v.source.onended=null;v.source.stop();v.source.disconnect()}
}
function tuning133(v){
 const f=v.f||{},a=voiceProfile109(f,f.gender),style=a.inflect132,reg=a.register109,emotion=v.emotion;
 const lively=['happy','laugh','wave','excited','cheerful'].includes(emotion),low=['quiet','sad','tense','worried','boundary'].includes(emotion);
 const pitch=[-2,-.45,1.36,-1.12,.13,1.91][reg]+a.pitch132*.84+(lively?.68:low?-.67:0)+[0,.05,-.47,.44,.13][a.tone109];
 const bank=Number(reg>=3),rate=cl(a.pace132*.01*[.966,1,1.044,.918][style]*(lively?1.043:low?.95:1),.81,1.238);
 const level=cl(opt.voiceLevel132*(v.distance||1)*(low?.831:1),.01,1);
 return {bank,pitch,rate,level,inflection:[.491,.945,1.218,.674][style],tone:a.tone109}
}
function next133(v){
 if(v!==utter133)return;utter133=null;
 if(queued133){const q=queued133;queued133=null;play133(q)}
}
async function builtin133(v,tuning){
 const {bank,inflection,pitch,rate,level,tone}=tuning;
 const file=await local133(bank);if(v!==utter133)return;
 if(!file){if(v.manual)toast('Voice bank unavailable.');next133(v);return}
 const parts=units133(v.line,bank),clip=splice133(file,parts,tuning);if(!clip){next133(v);return}
 const src=v.source=ctx.createBufferSource(),amp=ctx.createGain(),tint=ctx.createBiquadFilter(),shelf=ctx.createBiquadFilter();
 src.buffer=clip;src.connect(tint);tint.connect(shelf);shelf.connect(amp);amp.connect(master);
 tint.type='peaking';tint.frequency.value=[455,1410,835,2520,4113][tone];tint.gain.value=[3,2.4,3.5,2,2.1][tone];tint.Q.value=1.11;
 shelf.type='highshelf';shelf.frequency.value=1850;shelf.gain.value=[-3,0,-4,2.9,1.8][tone];amp.gain.value=level*1.21;
 const start=ctx.currentTime+.022,tempo=cl((rate*.56+.44)*2**(pitch/12),.816,1.28),end=start+clip.duration/tempo;
 src.playbackRate.setValueAtTime(tempo,start);
 if(parts.length>1){
  for(let j=.163;start+j<end-.15;j+=.164)src.playbackRate.linearRampToValueAtTime(tempo*(1+inflection*(.033*sin(j*9.6)+.019*sin(j*5.11))),start+j);
  src.playbackRate.linearRampToValueAtTime(tempo*(1+inflection*(v.line.includes('?')?.094:-.054)),end)
 }
 src.onended=()=>{src.disconnect();amp.disconnect();next133(v)};src.start(start)
}
function play133(v){
 if(!v||!ctx||opt.muted||!opt.volume||!opt.voiceLevel132||document.hidden||(!v.manual&&!hear132(v.channel)))return;
 utter133=v;v.began=ctx.currentTime;const t=tuning133(v),os=window.speechSynthesis;
 // Never hand character names or player text to network speech services.
 if(os&&window.SpeechSynthesisUtterance&&v.channel!=='transit')try{
  const voices=os.getVoices().filter(a=>a.localService&&/^en[-_]/i.test(a.lang));
  if(voices.length){
   const u=new SpeechSynthesisUtterance(v.line),idx=(t.tone*2+t.bank)%voices.length;u.voice=voices[idx];u.lang=u.voice.lang;
   const question=v.line.includes('?');u.pitch=cl(1+(t.bank?.093:-.102)+t.pitch*.057+(question?.038:0),.69,1.46);u.rate=t.rate;u.volume=cl(t.level*opt.volume*1.17,0,1);
   u.onend=()=>next133(v);u.onerror=()=>{if(utter133===v){v.os=null;builtin133(v,t)}};v.os=u;os.speak(u);return
  }
 }catch{v.os=null}
 return builtin133(v,t)
}
function preview132(f){
 init();stopSpeech132();if(checkVoice109){disconnect98(checkVoice109);checkVoice109=null}
 if(!ctx||opt.muted||!opt.volume||!opt.voiceLevel132)return toast('Turn on master and voice volume to preview.');
 return play133({scope:current(),manual:true,line:demo133,f})
}
function speechTick133(active){
 if(checkVoice109&&auditionPanel133!==current()){disconnect98(checkVoice109);checkVoice109=null}
 if(document.hidden||opt.muted||!opt.volume||!opt.voiceLevel132){if(utter133||last133)stopSpeech132();return}
 if(utter133?.manual){if(utter133.scope!==current())stopSpeech132();else return}
 if(utter133&&ctx.currentTime-utter133.began>12.1)stopSpeech132();
 if(ctx.currentTime-scan133<.075)return;scan133=ctx.currentTime;
 const cue=sceneLine133(active);
 if(!cue){if(utter133||last133)stopSpeech132();return}
 if(last133&&last133.scope===cue.scope&&last133.line===cue.line&&last133.channel===cue.channel&&last133.slot===cue.slot)return;
 cue.line=String(cue.line).slice(0,225);
 if(utter133?.channel==='player'&&cue.channel==='dialogue'&&utter133.scope===cue.scope){queued133=last133=cue;return}
 stopSpeech132();last133=cue;play133(cue)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSpeech132();if(checkVoice109){disconnect98(checkVoice109);checkVoice109=null}}})