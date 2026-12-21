// Camera marks are derived from the cut, not the wall clock. A pause,
// replay or jump on a second screen keeps the same shot and eye line.
const moods193=[['focused','worried','surprised'],['tense','sad','affectionate'],['focused','worried','happy'],['focused','affectionate','calm']];
function reading193(m,s,base,act){
 if(s.endsWith('?'))return /dad|remember|mother|home|wait/i.test(s)?'affectionate':base==='happy'?'surprised':'focused';
 if(/sorry|lost|miss|burned|left|goodbye|last time/i.test(s))return 'sad';
 if(/sing|dance|laugh|smile|delight|win|love/i.test(s))return 'happy';
 if(s.endsWith('!'))return 'excited';
 if(s.endsWith('…'))return 'worried';
 return m.vault189===2&&act===2?'confident':base
}
function director193(m,c,marks){
 const [a,b]=marks,aspect=W/H,t=m.at,beat=beat192(m),prog=beat-c.beat,slow=calm95.matches;
 const [cut,back]=m.cut189,first=c.beat===0||c.beat===cut||c.beat===back,final=c.beat===m.beats69-1;
 const close=!first&&(!final||m.vault189===3)&&(m.vault189===3||((c.beat+(m.seed%3))%4!==1&&c.beat>0));
 m.zoom=close?1:0;m.lastFrame=realTime;
 if(close){
  const d=marks[c.i],side=c.i?1:-1,h=d.height;
  const closeup=c.beat===m.at69||c.beat===cut-1||m.vault189===3||((c.beat+m.seed)%5===0);
  const push=slow?0:.075*easeBody(prog),len=Math.max(closeup?1.33:1.78,1.04/aspect)-push;
  const x=d.x-side*Math.min(.16,aspect*.19),pitch=closeup?.035:.07;
  camera({x,y:h-(H<480?.25:.307)*len,z:d.z},side*(m.vault189===3?.25:.52)+(slow?0:.03*prog),pitch,len,1.99);return
 }
 const h=Math.max(a.height,b.height),span=abs(b.x-a.x),room=H<480?2.43:1.83;
 const pull=slow?0:.132*cos(t*PI*5),len=Math.max(h*room+(first?.22:-.24)+pull,(span+1.12)*.99/aspect);
 const centre=(a.x+b.x)*.5,mid=(a.z+b.z)*.5;
 const anchor=cl(h*.52-(H<480?.088:.045)*len,.65,1.28);
 camera({x:centre,y:anchor,z:mid},(slow?0:.074*sin(t*TAU))+(m.vault189===3?0:(c.beat%2?-.065:.06)),.074,len,1.96)
}
function original193(m){
 const c=cue43(m),t=m.at*m.seconds191,beat=beat192(m),u=beat-c.beat,[a,b]=m.cut189,act=c.beat<a?0:c.beat<b?1:2;
 const marks=filmMarks56(m,c),set=m.vault189,finale=set===0&&m.season===1&&m.ep===2&&act===2;
 const stage=set===0&&m.season===1?{...m,id:1}:m;
 for(const [i,d] of marks.entries()){
  const s=i?1:-1,perform=i===c.i,walking=set===1&&act!==1||set===2&&act===1||finale;
  const walk=walking?1-easeBody(portion(phase192(m,act),0,.28)):0;
  const approach=act===2&&walking?easeBody(portion(phase192(m,act),.37,.92)):0;
  d.x=s*(set===3?.96:set===0?.738:.859)+s*(walk*.57-approach*.22)+.025*sin(.91*t+i);
  d.z=(set===3&&i?-.51:0)-.13*i-.48*walk+.025*cos(.91*t+i);
  d.phase193=t*6.72+1.46*i;d.moving=sin(walk*PI)*.56;
  d.turn=-s*(set===3?2.89:2.21+.06*sin(t*.76+i)+.158*walk);
  if(!perform){d.turn-=s*.094*sin(u*PI);d.reaction=c.emotion==='happy'?'happy':c.emotion==='sad'?'worried':'listen'}
  const key=set===0?act===1?'paper':i?'':'radio':set===1?act===1?'jar193':act?'':'key':set===2?m.ep===1?'linen193':m.ep===2?'cake':'key':'post193';
  if(key&&i===(set===3?(act===2?1:0):act===1?1:0))d.prop111={prop:key,hold:.26+.42*sin(PI*u)*Number(perform),u};
 }
 filmCamera56(m,c,marks);sky69(stage,t);markers=[];tr();
 if(set===0){if(finale)roof69(stage,t);else studio193(m,act,t)}
 else if(set===1)jetty193(m,act,t);
 else if(set===2)motel193(m,act,t);
 else relay193(m,act,t);
 tr();performCast56(m,c,marks);tr();renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H)
}
