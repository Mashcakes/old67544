const gift59=a=>G.inv.gift||G.inv[DEF[a.id]?.fav];
function topics59(d){
 const {a,r,busy,known,phone}=d;
 const sets=[],page=(name,...rows)=>{sets.push({name,rows:rows.filter(Boolean).slice(0,3)})};
 page('Chat',['Ask about work','work'],[busy?'Thank them':'Share news',busy?'kind':'news'],['Tell a joke','joke']);
 if(!busy){
  page('Personal',['Ask about today','ask59:day'],['Open up','share'],['Listen','listen']);
  page('Interests',['Their hobbies','hobby'],['Talk music','ask59:music'],['Favorite places','ask59:place']);
  if(known){
   page('Trust',[r.tension>8||r.topic==='missed'?'Apologize':'Compliment',r.tension>8||r.topic==='missed'?'sorry':'kind'],[r.recollections?.length?'Reminisce':'Offer support',r.recollections?.length?'ask59:moment':'ask59:care'],['Boundaries','ask59:space']);
   const plans=[];
   if(canSuggest(a))plans.push(['Make plans','invite']);
   if(mayFlirt(d))plans.push([couple(r)?'Be sweet':'Flirt','flirt']);
   if(!phone&&r.trust>=15&&!p.lot&&!a.seated&&!d.walk)plans.push(['Walk together','walk']);
   if(canSuggest(a)&&dateReady(a)&&!phone&&plans.length<3)plans.push(['Plan a date','date']);
   if(plans.length)page('Together',...plans);
   const options=[];
   if(!a.ride&&!p.ride&&!G.heat&&!G.rideJob)options.push(['Ask for a lift','ask59:ride']);
   if(!phone&&r.trust>=25)options.push(['Learn from them','ask59:skill']);
   if(!phone&&gift59(a))options.push(['Offer a gift','ask59:gift']);
   if(options.length)page('Activities',...options)
  }else page('Meet',['Introduce myself','day'],['Say something nice','kind'],!a.noContact&&G.intros.length<16&&['Swap numbers','number'])
 }
 return sets
}
function browse59(d,cmd){
 if(d.next||d.tone==='boundary')return;
 if(d.more59&&cmd==='more')d.more59=null;
 else{
  const sets=topics59(d),index=mod(cmd==='more'?0:Number(cmd.slice(7)),sets.length);
  d.more59={index,sets,rows:sets[index].rows}
 }
 d.updated=worldTime;d.rev++;hudTimer=0;renderDialogue()
}
function tabs59(d){
 const group=d.more59;if(!group)return '';
 return `<nav aria-label="Reply topics" class="topics59">${group.sets.map(({name},i)=>`<button aria-pressed="${i===group.index}" data-chat="page59:${i}">${name}</button>`).join('')}<button data-chat="sheet59" title="Open full interaction sheet · pauses the game">Details ${ic('right',12)}</button></nav>`
}
function ask59(d,cmd){
 if(!cmd.startsWith('ask59:'))return '';
 return {day:'What’s been on your mind today?',place:'Where do you go when you need a change of scene?',music:'What are you listening to lately?',care:'I have time if you want to talk about it.',space:'When things get hard, how can I help without overstepping?',moment:'Do you remember the last time we did something together?',skill:'Could you show me something you’re good at?',ride:'Do you have time to give me a lift?',gift:'I brought you something. Want to see?'}[cmd.slice(6)]
}
function answer59(d,key,repeat){
 const a=d.a,f=a.f,r=d.r,friend=d.known,shy=tendency51(a,2)<4,low=a.bio?.stress>55||a.bio?.battery<25;
 let line='',answers=[['I’m listening','listen'],['Open up','share'],['Ask about them','hobby']],tagline='Catching up',memory='',tone='talk',gain=repeat?0:2;
 if(repeat)return {line:'We just talked about that. What else is going on with you?',answers:[['Share news','news'],['Tell a joke','joke'],['Topics','topics']],tagline,memory,tone,gain};
 const again=['Keep talking','day'];
 switch(key.slice(6)){
  case 'day':{
   const note=friend&&a.headspace?.notes.at(-1);
   line=low?'I haven’t had a moment to myself. Can we just sit for a while?':note&&note.at>now()-8&&r.trust>=20?note.line+' What about you?':DEF[a.id]?.student?'I keep thinking about where I’ll go after Westgate. Do you have a plan yet?':shy?'I needed some quiet. Thanks for asking. How have you been?':'I could really use a change of scenery. Have you been anywhere good?';
   answers=low?[['Quiet company','quiet'],['Listen','listen'],['Give space','bye']]:[['Tell them','share'],['Share news','news'],['Favorite places','ask59:place']];break
  }
  case 'music':{
   const cut=artist49().cuts.find(t=>t.released&&t.plays>0),station=fm49[mod((a.wid??DEF[a.id]?.i??0)+G.day,fm49.length)];
   const knownSong=friend&&cut&&r.trust>=15&&f.likes.includes('Music');
   line=knownSong?'I heard “'+cut.song.title+'”. How did you come up with it?':station[0]+' has been playing “'+station[14][G.day%3]+'”. Do you ever go to live shows?';
   tagline='Now playing';answers=[['Talk about music','share'],['Tell me more','listen'],friend&&canSuggest(a)?['Make plans','invite']:['Their interests','hobby']];memory=knownSong?'Talked about my release':'Compared favorite songs';break
  }
  case 'place':{
   const at=L[DEF[a.id]?.hang]||L[f.likes.includes('Sports')?'libertyTrack':shy?'library':'park'];
   line=at.n+'. '+(shy?'Some days I just like watching the world go by.':'There’s always someone there to talk to.')+' How do you unwind?';answers=[['Open up','share'],['Their hobbies','hobby'],friend&&canSuggest(a)?['Make plans','invite']:again];break
  }
  case 'moment':{
   const item=r.recollections?.at(-1);line=item?'I remember '+(item.place==='Phone call'?'that call':item.place)+'. '+item.title+'. How have you been since?':'We could start making new memories. What do you like doing?';tagline='Remembering';break
  }
  case 'space':{
   const style=ear51(a);line=style==='space'?'Give me a little room. I’ll reach out when I’m ready.':style==='plan'?'Ask if I need help making a plan. What works for you?':'Just hear me out first. It helps more than you’d think. How about you?';
   answers=style==='space'?[['Of course','bye']]:[['I can listen','listen'],['Open up','share'],again];tone=style==='space'?'boundary':'listen';if(tone==='boundary')r.giveSpace=now()+2;memory='Discussed personal space';break
  }
  case 'care':line=low?'I’d like that. It’s been a long day.':'That’s kind of you. How are you holding up?';tone='listen';if(friend)stress(-3,a);break;
  case 'ride':line=low?'I’m too tired to drive just now.':'Maybe. Where are you headed?';answers=low?[['No worries','quiet'],again]:[['Choose destination','request59'],['Never mind','day']];gain=0;break;
  case 'skill':line=low?'I’m out of energy. Another day?':'Sure. I’ve got an hour. Should we start now?';answers=low?[['Of course','bye'],again]:[['Start · 1 h','study59'],again];gain=0;break;
  case 'gift':line='For me? You didn’t have to!';answers=[['Give gift','give59'],again];gain=0;break
 }
 return {line,answers,gain,tagline,tone,memory}
}