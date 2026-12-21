function newsCard100(s){
 const h=mod(s.from,24),title=h<5?'Overnight report':h<11?'Good morning, Palmera':h<16?'Palm at noon':h<21?'Evening report':'The late edition';
 return {news100:true,beats69:8,title,key:'desk'+s.slot,seed:mix69(G.seed,s.slot),d:[title,'Local news','News',30,'#1769a1','Headlines across the city, a look ahead at the coast and the latest from the sports desk.']}
}
function anchors100(){
 return [profile({name:'Mara Sol',gender:'woman',age:41,hair:11,look:20,beard:0,shades:false,expressive:7,body:2,height:1,pal:{skin:'#b77a56',hair:'#302334',shirt:'#ab304e',pants:'#20253c'}}),profile({name:'Toni Bell',gender:'man',age:35,hair:21,look:4,shades:false,height:1.02,expressive:5,body:3,pal:{skin:'#844c35',hair:'#292335',shirt:'#42598e',pants:'#252c43'}})]
}
function newsArt100(){return `<svg viewBox="0 0 240 148" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><path d="M0 146 232 0h20v25L50 148" fill="#003e71"/><g fill="none" stroke="#94d8ec" opacity=".64" stroke-width="1.2" transform="rotate(-22 162 72)"><circle cx="162" cy="72" r="64"/><ellipse cx="162" cy="72" rx="44" ry="64"/><ellipse cx="162" cy="72" rx="20" ry="64"/>${[-40,-20,0,20,40].map(y=>`<ellipse cx="162" cy="${72+y}" rx="${Math.sqrt(64*64-y*y)}" ry="12"/>`).join('')}</g><g transform="skewX(-9)"><text x="131" y="91" font-family="Drive,Arial,sans-serif" font-weight="900" font-size="78" fill="white">02</text><path d="M116 97h121v7H116z" fill="#ff5841"/></g></svg>`}
function report100(m){
 const s=m.air100,news=G.bulletin.filter(t=>t.place&&t.headline&&!t.headline.includes(' skies · ')&&!t.headline.includes('Market prices'));
 const event=localStory(),e=event&&event.end>G.h?event:localStory(G.day+1),story=news[m.seed%news.length];
 const games=leagueIds.map(k=>dayFixture(k)),focus=games[m.seed%games.length],phase=gamePhase(focus),teams=focus.names.join(' vs ');
 const score=phase==='final'?boxScore(focus).score.join(' – '):'',sport=phase==='final'?teams+'. The final score was '+score+'.':phase==='live'?teams+' is underway at '+L[focus.id].n+'.':teams+' starts at '+usClock44(focus.hour)+' at '+L[focus.id].n+'.';
 const where=days[mod(G.day-1,7)],market=Math.round((G.market-1)*100),breeze=wind85(),tide=tide85();
 const prices=!market?'Shopping today? Shelf prices are holding steady across Palmera.':'The retail index is '+abs(market)+' percent '+(market<0?'below':'above')+' the city baseline today.';
 const future=G.h<solar85(now()).set?'Sunset at '+usClock44(solar85(now()).set):'Sunrise at '+usClock44(solar85(now()+24).rise);
 const short=text=>text?.length>132?text.slice(0,129).split(' ').slice(0,-1).join(' ')+'…':text;
 const newsline=story?short(story.more||story.headline):prices;
 const local=e?(eventLive(e)?'Happening now':e.day===G.day?'Coming up today':'Tomorrow')+': '+e.name+' at '+L[e.id].n+'.':newsline;
 const tag=e?e.name:'Around town';
 return [
  [0,'Headlines',m.title,where,'This is Daily Palm. I’m Mara Sol with Toni Bell. First up: '+tag+'.'],
  [1,'Around town',tag,e?usClock44(e.at):where,local],
  [0,'City desk',story?.headline||'In the neighborhood','Palmera',newsline],
  [1,'Money',market?'Retail index':'Markets steady',market?(market>0?'+':'')+market+'%':'Retail',prices+' Now the forecast.'],
  [0,'Weather',name85(now(),G.weather),usTemp44(),name85(now(),G.weather)+' across town. We’re at '+usTemp44()+'. '+future+'.'],
  [1,'Coast watch',tide.name,tide.swell.toFixed(1)+' m','Swell is '+tide.swell.toFixed(1)+' meters on the coast. '+(coastInfo().rough?'Conditions are rough. Skip the swim today.':breeze>15?'It’s breezy out there. Check the flags at the beach.':'Check the lifeguard hours before you go in.')],
  [0,'Sports',leagueDefs[focus.id].name,phase==='final'?score:phase==='live'?'In play':usClock44(focus.hour),sport],
  [1,'Daily Palm News','Next edition',usClock44(s.to),'Our next bulletin is at '+usClock44(s.to)+'. Thanks for joining us on Two.']
 ]
}
function deskCue100(m,beat){
 const rows=m.reports100??=report100(m),[i,slug,title,datum,line]=rows[beat];
 return {i,beat,slug,title,datum,line,emotion:beat===7?'happy':'focused',bold:beat===5||beat===6}
}
function renderDesk100(m){
 const c=cue43(m),time=m.at*30,weather=c.beat===4||c.beat===5,sport=c.beat===6,panel=weather||sport;
 const slide=easeBody(portion(m.at,.47,.54))*(1-easeBody(portion(m.at,.86,.91)));
 const close=m.angle?1:easeBody(portion(m.at,.035,.12))*(1-easeBody(portion(m.at,.31,.43)));
 const focus=cl(m.at*8-c.beat,0,1),lean=.032*sin(time*.6),target=close*(c.i?1:-1);
 camera({x:.27*target+.2*slide,y:1.32+.04*close,z:-.1},-.092+.083*slide+.049*sin(time*.31),.057,Math.max(3.95-close*.69,3.82*H/W),1.98);
 lightState();lit=[1.07,1.039,1.17];fog=[.055,.117,.26];night=.08;farPlane=69;markers=[];
 const tone=sport?'#16574f':weather?'#14527c':'#16376b';sky2.fillStyle=tone;sky2.fillRect(0,0,sky.width,sky.height);
 tr();flat(0,0,0,46,28,'#283347');box(0,0,-4,42,12,.27,'#152237');
 for(let j=-7;j<=7;j++){
  const z=-3.66+.026*j*j,w=j*1.11;
  box(w,0,z,1.095,5.51,.126,(j+10)%2?tone:'#174971',.36);
  for(let k=0;k<5;k++)box(w,1+k*.924,z+.086,1.095,.018,.015,'#79bdcc',.5);
  const h=1.16+.63*cos(j*35.1)+.42*sin(j*.679);box(w,0,z+.109,.984,h,.041,'#10284f');
  for(let k=0;k<6;k++)for(let u=0;u<3;u++)if(k*.267+.35<h&&mod(k*j+u,3))box(w-.274+u*.264,.21+k*.267,z+.136,.115,.093,.013,'#8edbeb',.82)
 }
 box(0,3.78,-1.92,19,.11,.06,'#6df5ff',.9);box(0,3.65,-1.9,19,.044,.051,'#f9b55e',.9);
 panel69(0,1.38,-2.65,3.52,1.43,tone);
 if(panel){
  if(weather){const wet=G.weather==='Rain';oval(0,2.46,-2.43,.225,.225,.041,wet?'#bbcbdc':'#ffcb59',14,.96);if(G.weather!=='Clear')for(let i=-1;i<2;i++)oval(i*.17-.089+lean,2.34-.043*abs(i),-2.36,.2,.133,.047,'#dae5ec',9,.71)}
  facadeType(0,weather?2.11:2.49,-2.474,weather?'WEATHER':'SPORTS',2.068,.32,'#ebfaff',1);
  facadeType(0,1.762,-2.474,weather?String(G.modern.miles===false?tempNow():Math.round(tempNow()*1.8+32)):c.datum.toUpperCase(),1.37,.284,'#ffe692',1)
 }else{facadeType(0,2.58,-2.454,'PALM',1.834,.44,'#fbfaff',1);facadeType(0,2.05,-2.451,'NEWS',2.32,.382,'#c8f6ff',1);box(0,1.54,-2.443,2.29,.069,.03,'#ff604c',.94)}
 const marks=m.actors.map((a,i)=>({x:i?.82:-.82,z:0,turn:(i?1:-1)*PI+(i?1:-1)*(.086+Number(i!==c.i)*.466)+lean,voice:c.i===i?easeBody(focus/.11)*easeBody((1-focus)/.14):0,moving:0}));
 performCast56(m,c,marks);tr();
 box(0,.02,.889,6.1,.926,.81,'#192d47');box(0,.924,.75,6.36,.102,1.05,'#367996');box(0,.898,1.304,6.35,.046,.067,'#7ce8f3',.89);box(0,.666,1.302,1.888,.19,.024,'#fd684f',.86);
 for(const s of [-1,1]){tr(.871*s,.607,.104*s);box(0,1.03,0,.61,.018,.297,'#c7d6da');box(.147,1.056,-.052,.215,.017,.026,'#2a4353');cylinder(.628*s,1.038,-.038,.085,.216,s>0?'#386e99':'#a84955',10);tr()}
 renderMeshes([finishMesh(true)]);ink2.clearRect(0,0,W,H)
}