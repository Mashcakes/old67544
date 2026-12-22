// Original, offline cover plates. The same edition always has the same jacket.
const inks364=[['#d65736','#ffe1a6','#244838','#fff3d6'],['#203d60','#ffbb65','#e95b37','#fff5df'],['#442355','#ffac75','#df4875','#fff0e1'],['#9d3543','#ffce99','#482839','#ffeccf'],['#153e3e','#d6db69','#1b272a','#fff2c9'],['#315c90','#f6cb86','#182f58','#fff5dc'],['#65a984','#ffefb0','#255847','#0c382f'],['#e0ac3c','#fff1ae','#25524b','#1b3932'],['#447dae','#ffe6ae','#203d67','#fffdf3'],['#a03c27','#ffb867','#5d292c','#fff5df']];
function cover364(b){
 const [ink,sun,shade,type]=inks364[b.slot],s=b.seed%20;
 const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const paper=Array.from({length:7},(_,i)=>`<path d="M0 ${109+i*4}h120" stroke="${type}" opacity=".18"/>`).join('');
 const city=Array.from({length:9},(_,i)=>{const h=16+mix69(b.seed,i)%39;return `<path d="M${i*14-3} 138v-${h}h13v${h}" fill="${shade}"/><path d="M${i*14} ${142-h}v4m4-4v4" stroke="${sun}" stroke-width="2"/>`}).join('');
 let art='';
 switch(b.slot){
  case 0:case 6:
   art=`<g transform="rotate(${s-10} 60 95)">${circle(59,96,40,sun)}${circle(34,109,20,shade)}${circle(65,101,19,ink)}${circle(86,119,18,shade)}<path d="M64 86q-9-25-36-21Q41 87 64 86m0-1q5-28 32-26Q91 82 64 85" fill="${shade}"/><path d="M42 94q15 18-7 30m42-20q0-12-10-14" fill="none" stroke="${type}" stroke-width="2"/></g>`;break;
  case 1:case 7:
   art=circle(68+s,73,22,sun)+city+`<g transform="translate(${s-3},-1)"><rect x="5" y="87" width="86" height="38" rx="6" fill="${b.slot===1?shade:sun}" stroke="${sun}" stroke-width="1.5"/><path d="M9 101h78" stroke="${ink}" stroke-width="14"/><path d="M20 93v16m15-16v16m15-16v16m15-16v16" stroke="${sun}" stroke-width="3"/>${circle(22,124,7,ink)}${circle(74,124,7,ink)}${circle(22,124,3,sun)}${circle(74,124,3,sun)}</g><path fill="${type}" d="M0 131h120v2H0z"/>`;break;
  case 2:
   art=paper+circle(46+s,96,40,shade)+circle(46+s,96,34,ink)+circle(46+s,96,16,sun)+circle(46+s,96,4,shade)+`<path d="M97 63v38l-16 14" stroke="${type}" stroke-width="4" fill="none"/>`;break;
  case 3:
   art=circle(60,99,37,sun)+`<path d="M36 116q-4-25 9-43 10-18 25-12 26 6 12 34l-12 11 8 21H37Z" fill="${shade}"/><path d="M80 73Q55 55 42 112M76 72Q58 63 48 117" stroke="${type}" stroke-width="1.8" fill="none"/><path d="M75 119l25-29m-17 20-14-19" stroke="${ink}" stroke-width="2"/>`;break;
  case 4:
   art=paper+circle(70,94,37,shade)+`<path d="M18 127l16-33q4-8 12-8h30q9 0 11 9l16 32M20 110h81" fill="${ink}" stroke="${sun}" stroke-width="2"/>${circle(32,119,6,type)}${circle(87,119,6,type)}<path d="M34 104h53l-7-11H41Z" fill="${sun}"/>`;break;
  case 5:case 8:
   art=circle(53+s,88,34,sun)+city+paper+`<path d="M13 79q6-5 11 2 2-8 10-8m46 11q7-3 9 4 6-8 12-5" fill="none" stroke="${type}" stroke-width="2.5"/>`;break;
  default:art=paper+circle(60,96,37,type)+circle(60,96,32,shade)+circle(60,96,27,sun)+`<path d="M35 95q24-29 50 0v3H35ZM35 104h50v5H35Z" fill="${ink}"/><path d="M42 102h36" stroke="${shade}" stroke-width="4"/>`
 }
 return `<span class="jacket364" aria-hidden="true" style="--ink364:${ink};--letter364:${type}"><svg viewBox="0 0 120 168" preserveAspectRatio="none"><g>${art}</g><path d="M0 138h120v30H0z" fill="${ink}"/></svg><b>${esc(b.title)}</b><small>${esc(b.author)}</small></span>`
}
