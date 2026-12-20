function continue171(q){
 const v=q.live,m=v.beacon,a=m.air100,f=roomFurniture()[a.index];
 if(v.finish171||p.q.length!==1||ui.length||G.over||G.heat||p.ward||G.accident||G.surrender||!setWorks100(f)||fault114('tv')||abs(now()-a.to)>.001)return false;
 const next=slot100(a.ch);
 if(next.slot===a.slot||skipRisks(next.to-now()).length)return false;
 join100(q,a.ch);v.beacon.angle=m.angle;q.day=G.day;
 broadcastHUD43();return true
}
function deskCast171(h){
 const teams=[
  [['Len Watts',2,1,93,57,21,20,'#805031','#30485e'],['Vera Lin',3,2,91,44,32,49,'#af7253','#8265a8']],
  [['Rae Cruz',5,3,97,30,29,12,'#87513a','#f38b4f'],['Dev Patel',1,1,98,38,30,4,'#b47552','#326578']],
  [['Dee Brooks',3,0,94,49,12,20,'#743e30','#23767f'],['Julian Fox',2,2,92,54,10,76,'#e1a67e','#3f4861']]
 ];
 return teams[h<5||h>=22?0:h<10?1:2].map(([name,register109,tone109,pace132,age,hair,look,skin,shirt])=>profile({name,register109,tone109,pace132,age,hair,look,gender:register109>2?'woman':'man',inflect132:h<10&&h>=5?2:1,expressive:7,shades:false,height:1,pal:{skin,shirt,hair:age>=50?'#635951':'#30242c',pants:'#27304b'}}))
}
function field171(slot){
 const tide=tide85(),wet=G.weather==='Rain',market=Math.round((G.market-1)*100),f=fieldStatus87(),us=G.modern.miles!==false;
 const n=mod(slot+G.seed,6),rush=busyHour();
 const water=us?(tide.swell*3.281).toFixed(1)+' feet':tide.swell.toFixed(1)+' meters';
 const coast=['Coast watch',tide.name,water,'The swell is '+water+'. '+(coastInfo().rough?'Rough water at the beach. Stay on dry sand today.':wind85()>15?'A breezy day on the coast. Check the flags before going in.':'Check lifeguard hours before heading into the water.')];
 const creek=['Outdoors','Río Palma',f,f==='High water'?'High water on the Río Palma. Keep to the upper paths.':wet?'Take the paved riverwalk today. The dirt trail is getting muddy.':'You can spot kingfishers at Willow Bend. Give them room by the creek.'];
 const g=G.grid114,v=supply164(homeLot(),false);
 const town=outage114()?['City services',g.mode===1?'Power work':'Water main work',usClock44(g.end),'Service work in '+district(homeLot().x,homeLot().z)+'. Crews expect to finish by '+usClock44(g.end)+'.']:['City services',v?.name||'Palm Current','Energy desk',G.h>=17&&G.h<21?'It’s evening peak. Palm Current suggests waiting until after nine to run the laundry.':'Electricity use often peaks around dinner. The evening window starts at five.'];
 const swap=['Community','Creek Walk Garden',wet?'Rain closure':'Noon to 6',wet?'No produce exchange at Creek Walk in the rain. The garden is catching runoff instead.':'Creek Walk trades vegetables for seeds from noon to six, weather permitting.'];
 const transit=['Transit','Civic loop',rush?'Rush hour':'B1','Riding the Civic loop? '+(rush?'Leave a little extra time for the rush.':'Look for the green B one at the curb.')];
 const prices=['Money','At the checkout',market?(market>0?'+':'')+market+'%':'Steady',market?'Store prices are '+abs(market)+' percent '+(market>0?'above':'below')+' the city average today.':'No change at the register. For once, my grocery list cost exactly what I expected.'];
 const mix=[town,prices,transit,swap,creek,coast];return [mix[n],mix[(n+2)%6],mix[(n+4)%6],n%2?coast:creek]
}
function sport171(){
 const fixtures=leagueIds.map(id=>dayFixture(id)),on=regional172(fixtures),next=fixtures.filter(f=>gamePhase(f)==='soon').sort((a,b)=>a.start-b.start)[0],f=on||next||fixtures.sort((a,b)=>b.end-a.end)[0];
 const sport=leagueDefs[f.id].name,[a,b]=f.names;
 if(next===f)return ['Sports',sport,usClock44(f.hour),a+' and '+b+' get started at '+usClock44(f.hour)+'. The venue is '+L[f.id].n+'.'];
 const score=on?phaseAt(f,cl((now()-f.start)/f.hours,0,.999999)).score:boxScore(f).score;
 return ['Sports',sport+(on?' · Live':' · Final'),score.join(' – '),(on?'Right now, ':'Final score: ')+a+', '+score[0]+'. '+b+', '+score[1]+'.'+(on?' Watch on GameDay.':'')]
}
function report100(m){
 const {slot}=m.air100,who=m.actors,desk=wire111(),e=localStory(),event=e&&e.end>G.h?e:localStory(G.day+1),topics=field171(slot);
 const at=event&&(eventLive(event)?'Now':usClock44(event.at));
 const a=who[0].name,b=who[1].name,spots=desk.map(t=>[t.slug,t.title,t.datum,t.line]);
 if(event)spots.push(['Around town',event.name,at,(eventLive(event)?'Underway':event.day===G.day?'Later today':'Tomorrow')+': '+event.name+' at '+(L[event.id]?.n||'the community center')+'.'+(at==='Now'?'':' Start time is '+at+'.')]);
 const topicsUsed=new Set(),row=(t)=>{if(!t||topicsUsed.has(t[1]))return null;topicsUsed.add(t[1]);return t};
 const lead=row(desk.length||slot%2?spots.shift():topics[0])||row(topics[0]);
 const more=row(spots.shift())||row(topics[1])||row(topics[2]),third=row(topics[0])||row(topics[2])||row(topics[1]);
 const hello=['I’m '+a+' alongside '+b+'. You’re watching Daily Palm.', 'Welcome back to Two. I’m '+a+'. Let’s start with '+lead[1]+'.','You’re with '+b+' and '+a+' in Palmera. Here’s the latest.', 'It’s '+usClock44(m.air100.from)+' in Palmera. From the city desk, I’m '+a+'.'];
 const close=['More local coverage right here on Two.', 'Stay with us. We’ll check in with the city desk again shortly.', 'That’s the latest from Palmera. Back to the headlines in a moment.', 'From both of us here at Daily Palm, thanks for tuning in.'];
 const rows=[['Headlines',m.title,days[mod(G.day-1,7)],hello[mod(slot+G.seed,4)]],lead,more,third,null,null,null,['Daily Palm','Coming up',usClock44(m.air100.to),close[(m.seed>>>8)%4]]];
 m.coast171=row(topics[3])||row(field171(slot+1)[3])||row(field171(slot+1)[1]);
 m.headlines171=[lead[1],more[1],third[1]];return rows
}
function deskCue100(m,beat){
 const rows=m.reports100??=report100(m);
 // Capture the weather and score only as each segment goes to air. No end
 // of game result in the lower third while a fixture is still in play.
 if(!rows[beat]){
  const sky=solar85(),day=G.h<sky.set;
  rows[beat]=beat===6?sport171():beat===5?m.coast171:['Weather',name85(now(),G.weather),usTemp44(),name85(now(),G.weather)+' across Palmera. It’s '+usTemp44()+'. '+(day?'Sunset':'Sunrise')+' at '+usClock44(day?sky.set:solar85(now()+24).rise)+'.']
 }
 const [slug,title,datum,line]=rows[beat];
 const brief=m.headlines171.filter(s=>s!==title)[0+(beat%2)]||m.headlines171[0];
 return {i:beat%2,beat,slug,title,datum,line,brief,emotion:beat===7?'happy':slug==='City desk'?'tense':beat===6?'confident':'focused',bold:beat===5||beat===6}
} 