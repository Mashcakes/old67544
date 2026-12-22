after(2179,part('seat410.js'))
edit(286,'</style>',part('seat410.css')+'\n</style>')
edit(2179,'const grid=id===\'flagField\'||id===\'stadium\',factor=m.track?', '''if(m.seat409)camera410(m,s,ball);else{
 const grid=id==='flagField'||id==='stadium',factor=m.track?''')
edit(2179,'length,1.6);\n const state=lightState();if(night>.27)', 'length,1.6);}\n const state=lightState();if(night>.27)')
edit(2179,'const s=m.slice;\n if(k===\' \')','''if(m.seat409&&seatKey410(m,k))return true;
 const s=m.slice;
 if(k===' ')''')
edit(2179,"if(k===' '){if(!p.q[0].elapsed)p.q[0].elapsed=.001;skipStep();return true}","""if(k===' '){
  const finish=()=>{if(liveMatch()!==m)return;if(!p.q[0].elapsed)p.q[0].elapsed=.001;skipStep()};
  if(m.seat409)confirmBox('Skip to the final score?','The city clock will advance through the rest of the game.',()=>{back();finish()},'Simulate');else finish();
  return true
 }""")
edit(2179,"toast('Left the game. The city clock keeps running.')", "toast(m.seat409?'Back at the aisle. Play continues.':'Left the game. The city clock keeps running.')")
edit(2179,'if(m.playing&&dt>0&&prior){','if(m.seat409&&dt>0)look410(m,dt);\n if(m.playing&&dt>0&&prior){')
edit(2179,'m.speed,m.source369].join', 'm.speed,m.source369,m.seat409?.row,m.pan410,m.clean410,m.cheer410>worldTime].join')
edit(2179,'${caption369(m,s)}<div class="match-bar">','${caption369(m,s)}${m.seat409?bar410(m,button,progress,line):`<div class="match-bar">')
edit(2179,"${button('x','Leave')}</div></div>`;", "${button('x','Leave')}</div></div>`}`;")
edit(2179,"if(!m){el.hidden=true;el.last='';return}","el.classList.toggle('clean410',!!m?.clean410);if(!m){el.hidden=true;el.last='';return}")
edit(2179,"if(prior&&m.slice.score.some((v,i)=>v>prior.score[i]))Sound.play('move');", "if(prior&&m.slice.score.some((v,i)=>v>prior.score[i]))Sound.play(m.seat409?'cheer410':'move');")
edit(3105,'const sensitivity=1-focusBlend*.34;', '''const m410=liveMatch();if(m410?.seat409)return pan410(m410,dx*.005*opt.mouseSens*(opt.invertX?-1:1),dy*.003*opt.mouseSens*(opt.invertY?-1:1));
 const sensitivity=1-focusBlend*.34;''')
edit(3116,'if(q.rotate||q.combat!==!!p.armed)return;',"if(liveMatch()?.seat409)return matchInput('h');if(q.rotate||q.combat!==!!p.armed)return;")
edit(3128,'e.preventDefault();camZoom=', 'e.preventDefault();const m=liveMatch();if(m?.seat409){m.zoom410=cl((m.zoom410||1)*(e.deltaY>0?.9:1.1),.83,1.68);return}camZoom=')
# Reserve the aisle seats before baking the crowd, without moving any other fan.
edit(2493,'support142.push({x:x+side*','if(!k||abs(k)===7)continue;support142.push({x:x+side*')
edit(2493,'y:.74+.57*row,a:side*PI/2,tier,tone,skin','y:.74+.57*row,a:-side*PI/2,tier,tone,skin')
edit(2493,'if(!s.play.points||!s.done)return;', 'if((!s.play.points||!s.done)&&!(liveMatch()?.cheer410>worldTime))return;')
edit(2179,'const cheer=s.done&&(s.pitch?', '''const seated=liveMatch();if(seated?.seat409&&dist(seated.seat409,{x,z})<.84)continue;
   const cheer=seated?.cheer410>worldTime||s.done&&(s.pitch?''')
edit(700,"if(k==='soft52'||k==='step'){stride221", """if(k==='cheer410'){
  const v=opt.city221;if(v)for(let i=0;i<9;i++){
   const pan=r(-.8,.8),delay=.081*i;brush221(r(364,985),v*.077,r(.48,.86),pan,delay,0,1.3);
   brush221(r(991,2221),v*.165,.087,pan,delay+r(0,.063))
  }return true
 }
 if(k==='soft52'||k==='step'){stride221""")
