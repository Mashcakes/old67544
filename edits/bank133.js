// Two fixed English speakers. Device TTS is optional. The portable version
// also handles dynamically assembled lines when the OS has no English voice.
const samples133=[],segments133=[];let audio133;
function local133(bank){
 if(samples133[bank])return samples133[bank];
 const [offset,size]=words133.banks[bank].file;
 audio133??=fetch('/palmera-speech.mp3').then(r=>{if(!r.ok)throw Error('Speech audio');return r.arrayBuffer()});
 return samples133[bank]=audio133.then(raw=>new OfflineAudioContext(1,1,16000).decodeAudioData(raw.slice(offset,offset+size))).then(b=>{
  const index=new Map();
  for(const [w,cuts] of Object.entries(words133.banks[bank].words)){
   const sounds=words133.lex[w];
   for(let a=0;a<sounds.length;a++)for(let z=a+1;z<=sounds.length;z++){
    const key=sounds.slice(a,z),list=index.get(key)||[],length=cuts[z]-cuts[a];
    if(list.length<49)list.push({a:cuts[a],b:cuts[z],first:!a,last:z===sounds.length,dist:abs(length-1820*key.length)/1800});index.set(key,list)
   }
  }
  segments133[bank]=index;return b
 }).catch(()=>{samples133[bank]=audio133=null;return null})
}
function number133(a){
 const digits='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
 const n=Number(a);if(n<20)return digits[n];if(n<100)return 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')[Math.floor(n/10)-2]+(n%10?' '+digits[n%10]:'');
 if(n<10000){const r=n>=1000?1000:100;return digits[Math.floor(n/r)]+(r===1000?' thousand':' hundred')+(n%r?' '+number133(n%r):'')}
 return a.split('').map(x=>digits[+x]).join(' ')
}
function string133(t){return t.trim().toLowerCase().replace(/[‘’]/g,"'").replace(/\d+/g,number133).replace(/%/g,' percent').replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim()}
function guess133(w){
 if(own(words133.lex,w))return words133.lex[w];
 for(const [suffix,tail] of [['ing','ɪŋ'],['ed','d'],['s','z']])if(w.endsWith(suffix)&&own(words133.lex,w.slice(0,-suffix.length)))return words133.lex[w.slice(0,-suffix.length)]+tail;
 return w.replace(/tion/g,'ʃən').replace(/ph/g,'f').replace(/ch/g,'tʃ').replace(/sh/g,'ʃ').replace(/th/g,'θ').replace(/ng/g,'ŋ').replace(/ck|qu|c/g,'k').replace(/x/g,'ks').replace(/j/g,'dʒ').replace(/y$/,'i').replace(/y/g,'j').replace(/oo/g,'u').replace(/ee/g,'i').replace(/e$/,'').replace(/e/g,'ɛ').replace(/o/g,'ɔ').replace(/a/g,'æ').replace(/[^a-zɛʃʒŋθæɔ]/g,'')
}
function units133(text,bank){
 const data=words133.banks[bank],index=segments133[bank],parts=[];
 const append=(a,b,wait,whole)=>parts.push({a,b,wait,whole});
 const all=string133(text);
 if(own(data.phrases,all)){append(...data.phrases[all],0,true);return parts}
 for(const line of text.split(/([,!?;:.…—])/)){
  const key=string133(line);
  if(!key){if(parts.length&&line.trim())parts.at(-1).wait=.112;continue}
  if(own(data.phrases,key)){append(...data.phrases[key],.023,true);continue}
  for(const w of key.split(' ')){
   if(own(data.words,w)){const u=data.words[w];append(u[0],u.at(-1),.021,true);continue}
   const phon=guess133(w);
   for(let i=0;i<phon.length;){
    let end=Math.min(phon.length,i+8),score=Infinity,best;
    for(;end>i;end--){
     const choices=index.get(phon.slice(i,end));if(!choices)continue;
     for(const c of choices){const cost=c.dist+(c.first===!i?0:1.3)+(c.last===(end===phon.length)?0:1.3);if(cost<score){best=c;score=cost}}
     break
    }
    if(!best){i++;continue}
    append(best.a,best.b,end===phon.length?.021:-.007,false);i=end
   }
  }
 }
 return parts.slice(0,133)
}
function splice133(file,parts,tuning){
 const hz=file.sampleRate,src=file.getChannelData(0),scale=hz/24000,pcm=new Float32Array(hz*10);
 let offset=0;const exact=parts.length===1&&parts[0].whole;
 for(const [i,s] of parts.entries()){
  const start=Math.round((s.a+1105)*scale),size=Math.min(src.length-start,Math.round((s.b-s.a)*scale));
  const speed=exact?1:cl((s.whole?1.072:1.02)+.037*sin(i*2.17),.79,1.32);
  const length=Math.floor(size/speed),fade=Math.max(2,Math.min(length*.19,hz*(s.whole?.005:.008)));
  if(length<3||offset+length>=pcm.length)break;
  for(let j=0;j<length;j++){
   const at=j*speed,k=at|0;
   pcm[offset+j]+=mix(src[start+k]||0,src[start+k+1]||0,at-k)*cl(Math.min(j,length-j)/fade,0,1)
  }
  offset+=length+Math.round(s.wait*hz)
 }
 if(offset<=0)return null;
 const out=ctx.createBuffer(1,Math.min(offset,pcm.length),hz);out.getChannelData(0).set(pcm.subarray(0,out.length));return out
}