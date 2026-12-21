// A three-note station signature answered by the sponsor. Schedule only
// the currently audible attack, so tuning out also cuts its release tail.
let sting208=null;
function ident208(b,t){
 if(sting208&&b!==sting208.spot){
  const g=sting208.gain;g.gain.setTargetAtTime(0,t,.018);setTimeout(()=>g.disconnect(),145);sting208=null
 }
 if(!b)return;
 if(!sting208){const gain=ctx.createGain();gain.gain.value=.131;gain.connect(master);sting208={gain,spot:b,last:-1}}
 const warm=[0,1,2,3,7,8,9].includes(b.i),key=50+mod(b.i*5,12),part=warm?[0,4,7,14,12,7,4]:[0,7,10,14,7,17,12];
 const n=[0,.205,.4,1.56,b.length-1.28,b.length-.89,b.length-.64].findLastIndex(x=>x<=b.elapsed);
 if(sting208.last===n||n<0)return;sting208.last=n;
 const f=440*Math.pow(2,(key+part[n]-69)/12),gain=sting208.gain;
 note(f,f,1.18,warm?'sine':'triangle',.197,0,gain);note(2*f,2*f,.69,'sine',.082,.022,gain);
 if(!n||n===4)note(f*.5,f*.5,1.4,'sine',.18,0,gain)
}