// Web Speech provides no portable register field. Only choose a local English
// voice with a known preset or an explicit label; otherwise use the shipped bank.
function localCast149(voices,t){
 const group=t.bank? /\b(female|woman|samantha|ava|victoria|allison|zoe|karen|moira|serena|susan|zira|aria|jenny|hazel|catherine|siri female|nicky|sandy|fiona|tessa|veena)\b/i : /\b(male|man|alex|daniel|tom|fred|aaron|ralph|david|mark|guy|ryan|james|oliver|rishi|lee|jamie|evan|nathan|arthur|siri male)\b/i;
 const options=voices.filter(v=>v.localService===true&&/^en(?:[-_]|$)/i.test(v.lang)&&group.test(v.name));
 const us=options.filter(v=>/^en[-_]us\b/i.test(v.lang)),pool=us.length?us:options;
 if(!pool.length)return null;
 pool.sort((a,b)=>a.name.localeCompare(b.name)||String(a.voiceURI).localeCompare(String(b.voiceURI)));
 return pool[(t.seed+t.tone)%pool.length]
}
function feeling149(d,a){
 if(d.said){const k=d.next?.cmd;return k==='joke'?'laugh':k==='news'||k==='yes'?'happy':['listen','quiet','sorry','care51:space'].includes(k)?'quiet':k==='share'&&p.bio.stress>44?'worried':'talk'}
 if(d.tone==='boundary'||d.tone==='laugh'||d.tone==='happy')return d.tone;
 if(a.bio?.stress>63||d.r?.topic==='missed')return 'worried';
 if(a.bio?.battery<23||d.tone==='listen')return 'quiet';
 return d.tone
}