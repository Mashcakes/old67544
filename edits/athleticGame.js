// Keep the game's timing input, but show the actual attempt, not the work shift UI.
function athleticGame(m){
 const court=m.sport==='court',verb=court?'Shoot':'Kick',label=court?'Free throws':'Penalty kicks',col=court?'#ee9455':'#96e4ac';
 const backdrop=court?`<rect width="420" height="201" fill="#192e48"/><path d="M0 16H420M0 36H420M0 56H420M0 76H420" stroke="#31516d" stroke-width="10"/><path fill="#ca9469" d="M0 95H420V201H0Z"/><path d="M0 105H420M0 118H420M0 134H420M0 156H420M0 184H420" stroke="#b47c54" stroke-width="2"/><path d="M170 96H250L295 168H125Z" fill="#436783" stroke="#ffebc6" stroke-width="2"/><ellipse cx="210" cy="168" rx="85" ry="24" fill="none" stroke="#ffebc6" stroke-width="2"/><path d="M210 91V32" stroke="#121f30" stroke-width="9"/><rect x="142" y="12" width="136" height="64" rx="3" fill="#91bccc85" stroke="#f8f3df" stroke-width="3"/><path d="M188 68V38H232V68" stroke="#fff2d7" fill="none" stroke-width="3"/><path d="M185 69L199 108L209 70L220 108L234 70M190 82L229 89L198 97L221 103M196 107H222" stroke="#fff1d4" fill="none" stroke-width="1.6"/><ellipse cx="210" cy="69" rx="25" ry="6" stroke="#ff7937" stroke-width="4" fill="#192336aa"/>`:
 `<rect width="420" height="202" fill="#1e3c4c"/><path d="M0 17H420M0 36H420M0 55H420" stroke="#365e69" stroke-width="11"/><path fill="#357553" d="M0 70H420V201H0Z"/><path d="M0 104H420M0 170H420" stroke="#418460" stroke-width="35"/><path d="M0 111H420M35 111L7 136H413L385 111" stroke="#f0f3de" stroke-width="2" fill="none"/><pattern id="net" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0H10V10" stroke="#f6f6f5" stroke-width=".95" fill="none" opacity=".52"/></pattern><path d="M80 110V23H340V110" fill="url(#net)" stroke="#fcf8df" stroke-width="5"/><g id="keeper" transform="translate(210 56)"><path d="M-11 51L-6 31H6L11 51" stroke="#172334" stroke-width="9" fill="none"/><path d="M-23 9L-8 18H8L23 9" stroke="#ffbc69" stroke-width="7" fill="none"/><path d="M-12 14H12L9 32H-9Z" fill="#f09c40"/><circle cy="6" r="7" fill="#b4794c"/><path d="M-8 6Q-7 -8 7 0V5Z" fill="#271e29"/><path stroke="#f8ead4" stroke-linecap="round" stroke-width="8" d="M-24 9L-24 8M24 9L24 8"/></g>`;
 let symbol=court?'<circle r="18" fill="#f39648"/><path d="M-18 0H18M0 18V-18M11 -14Q-1 0 11 14M-11 -14Q1 0 -11 14" stroke="#582e27" stroke-width="1.65" fill="none"/>':'<circle r="18" fill="#f9f6dd"/><path fill="#192637" d="M-7 -3L0 -9L7 -3L4 6H-4ZM-17 -6L-12 -7L-12 2L-17 4ZM17 -6L12 -7L12 2L17 4ZM4 17L7 11L15 10ZM-5 17L-7 11L-15 10ZM-5 -17L0 -13L5 -17Z"/>';
 let marks=Array.from({length:m.rounds},(_,i)=>`<i style="width:9px;height:9px;border-radius:50%;background:${i<m.count?m.attempts[i]?'#6ddabb':'#f68272':i===m.count?col:'#555762'}"></i>`).join('');
 return panel(esc(m.title),'Westgate Athletics · '+label,`<div class="between" style="margin:0 0 12px">${tag(m.hit+' / '+m.rounds,'good')}<div class="flex">${marks}</div>${tag(m.last||'Ready',m.last==='Missed'?'bad':'gold')}</div><svg id="court-view" aria-label="${label}" viewBox="0 0 420 201" style="display:block;width:100%;border-radius:10px;overflow:hidden">${backdrop}<ellipse cx="210" cy="184" rx="23" ry="5" fill="#0f192954"/><g id="match-ball" transform="translate(210 162)">${symbol}</g></svg><div id="timing"><b></b><i></i></div><div class="note">${verb} when the line is in the green zone. ${touchMode()?'Tap '+verb:'Press Space or click '+verb}.</div>`,btn(verb,timingStrike,'primary big fill',false,'trophy'),'narrow','trophy')
}
function moveBall(m){
 let el=$('match-ball');if(!el)return;
 let hoop=m.sport==='court',x=210,y=162,k=1,a=0,goalie=210;
 if(m.delay>0){let dt=cl(1-m.delay/.64,0,1),good=m.attempts.at(-1),dir=m.side;
  let tx=hoop?good?0:62*dir:dir*(good?88:30),ty=hoop?78:86;
  x+=tx*dt;y=mix(y,ty,dt)-Math.sin(PI*dt)*(hoop?87:22);k=1-dt*(hoop?.32:.52);a=dt*290*dir;goalie+=42*dir*dt*(good?-1:1)
 }else if(hoop)y-=abs(sin(6*m.elapsed))*9;else goalie+=sin(m.elapsed*4)*14;
 el.setAttribute('transform',`translate(${x} ${y}) scale(${k}) rotate(${a})`);
 if(!hoop)$('keeper').setAttribute('transform',`translate(${goalie} 56)`)
}
// A player keeps the ball at their feet or bounces it while moving. A quiet
// court has a stationary ball rather than a ball playing the sport by itself.
function fieldMotion(){
 if(G.h<6||G.h>21.5)return;
 for(let id of ['court','pitch']){
  let l=L[id];if(!visible(l,24)||dist(l,p)>56)continue;
  let court=id==='court',t=worldTime*.81,players=people().filter(a=>a!==p&&a.where===id&&!unavailable(a)&&!a.lot&&a.visit<=now()&&dist(a,l)<16);
  for(let [i,a] of players.entries())if(dist(a,p)>2.6&&incoming?.a!==a&&!a.pause){let offset=TAU*i/players.length;a.target={x:l.x+7.1*sin(t*.52+offset),z:l.z+3.8*cos(t*.52+offset)};a.nextMove=worldTime+1.7}
  let a=players[0],ball=a?localPoint(a,court?.37:.11,court?.3:.53):{x:l.x+4.8,z:l.z+1.1},height=a&&court&&a.motion>.2?.21+abs(sin(t*6.4))*.93:.21;
  tr();oval(ball.x,height,ball.z,.152,.152,.152,court?'#ea8542':'#f9f5e8',8);
  if(court)ring(ball.x,height,ball.z,.155,.012,'#6c3838',11,.06)
 }
}