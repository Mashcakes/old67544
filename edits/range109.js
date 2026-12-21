// Register is an in-game tessitura, independent of appearance edits.
const ranges109=[['Low bass',41],['Baritone',45],['Tenor',48],['Alto',51],['Mezzo',54],['High soprano',57]],colors109=['Warm','Clear','Smoky','Bright','Airy'],styles109=['Intimate','Natural','Belt','Rhythmic'];
function voiceProfile109(f,g){
 let key=71;for(const c of String(f.name||'').slice(0,36))key=(Math.imul(31,key)+c.charCodeAt(0))>>>0;
 return {register109:int(f.register109,(g==='woman'?3:g==='man'?0:1)+key%3,0,5),tone109:int(f.tone109,(key>>>5)%5,0,4),vibrato109:int(f.vibrato109,25+(key>>>11)%46,0,100)}
}
function readPrint109(v){
 if(!v||typeof v!=='object'||!Number.isInteger(v.register109))return null;
 const r=voiceProfile109(v,'other');return {...r,control:int(v.control,55,0,100),strength:int(v.strength,78,0,100),warm:!!v.warm,age:int(v.age,24,18,115)}
}
const note109=n=>keys49[mod(n,12)]+(Math.floor(n/12)-1);
function instrument109(f,a){
 const strength=a&&G.flags.motives?Math.round(cl(.64*a.need.water+.36*a.need.energy,0,100)):88;
 const skill=a?.skills?.art||0,warm=!!a&&artist49(a.id).biz99.ready>now();
 return readPrint109({...voiceProfile109(f,f.gender),strength,age:f.age,control:cl(29+skill*5.4+strength*.12+(warm?12:0),20,99),warm})
}
function myVoice109(d){const s=d?.studio98?.sing103;if(s)s.take109=instrument109(p.f,p);return d}
function liveTake109(d){return vocal103(d)?myVoice109(readTune49(d)):d}
function bounds109(t){
 const lo=ranges109[t.register109][1]+(t.strength<30?1:0),hi=lo+12+Math.floor(t.control/25)+Number(t.warm);
 return [lo,hi]
}
function voiceName109(s){const t=s.take109;return t?colors109[t.tone109]+' · '+ranges109[t.register109][0]+' · '+bounds109(t).map(note109).join('–'):singers103[s.singer]}
function phraseKey109(d,pos,r){
 const lead=d.sections[pos.part][0],chord=d.sections[pos.part][5];let k=lead[pos.i];
 if(k<0||r.hook){for(let i=pos.i;i>=0;i--)if(chord[i]>=0){k=chord[i]+(r.hook?[2,4,2,0]:[0,2,0,4])[r.ix];break}}
 return k<0?[0,2,4,2][r.ix]:k
}
// Anchor the melody to a comfortable octave, folding just the outliers.
// Try to stay near the prior word without moving off the song's scale.
function tuneLine109(d,pos,r,tonic=d.key){
 const s=d.studio98.sing103,t=s.take109,k=phraseKey109(d,pos,r),pitch=tone98(d,k)+tonic;
 if(!t)return {k,base:(r.singer?48:60)+mod(pitch+4,12)-4,edge:0};
 const [low,high]=bounds109(t),mid=(low+high)/2,curve=[-1.2,0,1.7,-.7][s.delivery109]+(r.hook?1.02:-.59);
 const wish=mid+curve+cl((tone98(d,k)-6)*.58,-4,4.35)-(r.ix===r.words.length-1?.92:0);
 const floor=low+mod(pitch-low,12),base=floor+12<=high&&wish>floor+6?floor+12:floor;
 return {k,base,edge:cl((abs(base-mid)-3.15)/3.851,0,1),delta:abs(base-wish)}
}
function linePlan109(d,key=d.key){
 const v=d.studio98,notes=[];let edge=0,cost=0,prev=null;
 for(let bar=0;bar<v.seq.length;bar++)for(let i=0;i<16;i++){
  const pos={part:v.seq[bar],bar,i},r=phrase103(d,pos);if(!r?.strike)continue;
  const pitch=tuneLine109(d,pos,r,key),jump=prev==null||!r.ix?0:abs(prev-pitch.base);
  cost+=pitch.edge*3+(pitch.delta||0)*.51+Math.max(0,jump-5)*1.27;
  if(pitch.edge>.62)edge++;notes.push(pitch.base);prev=pitch.base
 }
 return {notes,edge,cost,key}
}
function vocalBonus109(d){
 const t=d.studio98?.sing103.take109;if(!t||!vocal103(d))return 0;
 const {notes,edge}=linePlan109(d);return 1+t.control*.063-(edge/Math.max(1,notes.length))*(8-t.control*.036)-(t.strength<36?4:0)
}