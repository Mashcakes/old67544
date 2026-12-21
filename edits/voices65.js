// Dilemmas have two different outcomes and a third, open-ended choice.
// The speaker's temperament determines what they actually try. The player
// cannot force the outcome or get credit twice for the same conversation.
const incidents65=[
 ['Music','The B-side','The room went quiet for my last song. Could be a good sign. Could also mean I cleared a bar on a Friday. Should I play it again?','Try it live','Make a demo','Someone came up after the show and sang the chorus back to me.','I heard the recording. I was rushing the quiet part, so I cut two bars.'],
 ['Cooking','The family recipe','I found my granddad’s chili recipe. The last line just says “you’ll know.” I absolutely do not know. Who gets the first bowl?','Invite a neighbor','Try it first','My neighbor brought cornbread and stayed for the game. The pot’s empty.','It needed lime! Now I know what he meant.'],
 ['Sports','The last spot','A friend wants the last spot on our pickup team. Someone else has been practicing alone all week. How do I make that call?','Hold tryouts','Rotate the spot','We ran a short scrimmage. My friend cheered harder for the other player than I did.','We traded off at halftime. I got to see them both hit their stride.'],
 ['Art','The mural','I sketched the neighborhood for a mural. People keep asking where they are in it. I’ve got room for exactly one more face.','Paint a crowd','Leave a mirror','I turned the little faces into a crowd reflected in the windows.','The mirror tile works. Everyone stops to look for themselves.'],
 ['Games','The rematch','Someone at the arcade beat my high score by one point, then put MY initials on it. Do I know a villain or a really good friend?','Call a rematch','Leave a note','It was a kid with the same initials. I lost the rematch, too.','They left me a tip about level four. It worked!'],
 ['Books','In the margins','My library book has a whole conversation in the margins. The two writers keep disagreeing about the ending. Now I want to meet them.','Start a book club','Ask the librarian','Five people came to book club. Nobody agreed on the ending. Perfect.','The librarian found another copy with the same notes. They’re part of the book!'],
 ['Nature','First light','I found a little patch of wildflowers by the bay. A friend runs a city guide and wants the exact spot. I love how quiet it is there.','Show a friend','Keep it quiet','We went at sunrise and picked up a whole bag of trash on the way out.','I drew a map of all the public gardens instead. My spot’s still quiet.'],
 ['Fashion','A perfect fit','I made a jacket from two thrift-store finds. The sleeves don’t match and I kind of love it. A friend wants me to change them.','Keep the odd pair','Make it reversible','Someone asked where to buy the jacket. It’s one of a kind, mismatched sleeves and all.','Two jackets in one! It took all night but the seams are finally straight.'],
 ['Cars','One last drive','My cousin’s selling the old wagon we used to take to the coast. It smells like sunscreen even in December. I want one more memory of it.','Take a road trip','Make a photo book','We made it to the water. There’s still sand in every cup holder.','We took the same photos as when we were kids. Back seat feels a lot smaller now.'],
 ['Travel','One day off','I packed a bag for a day trip, then spent three hours looking up the perfect place. Is this how people relax?','First bus out','Stay local','The bus ended at a town with one café and a brilliant pie counter.','I walked down a street I usually drive past and found a tiny record shop.'],
 ['Photography','The last frame','I got a perfect shot of the pier except for a seagull right in the middle. It looks furious. I need one print for the show.','Print the gull','Shoot at dusk','The seagull print sold before I could put the price on it.','All the lights came on at once. I caught it on the last frame.'],
 ['Theater','Opening night','My one line got a laugh last night. It’s supposed to be the saddest part of the play. How do I walk back out there?','Lean into the laugh','Change the timing','The director moved the pause. Now the laugh makes the next scene hit harder.','I waited for the music to fade. There wasn’t a sound in that room.'],
 ['Dance','Two left feet','I signed up for a dance class with a friend. They just canceled. Tell me it’s not weird to turn up alone?','Go solo','Try a beginner class','I went alone. So did half the room. We’re getting dinner after class next time.','I can finally turn without having to look at my feet.'],
 ['Gardening','Green tomatoes','The tomatoes on my windowsill are getting bigger and staying green. I promised someone a homegrown lunch.','Fry them green','Give them time','We made sandwiches with fried green tomatoes. Not one left.','The first one turned red this morning. We’re splitting it.'],
 ['Volunteering','Extra chairs','We have six people signed up for a neighborhood cleanup and thirty for the cookout afterwards. Funny how that works.','Combine the two','Make a signup list','We carried the grill down to the park. Even the late arrivals picked up a bag.','People picked tiny jobs. Enough tiny jobs and the whole block got done.'],
 ['Wellness','A slow morning','I’m trying to have one quiet morning a week. Every time I sit down I start naming chores. What would you do?','Leave the house','Put on a record','I left my phone at home and walked to the pier. Best hour of my week.','I played the whole album without getting up once. That counts, right?'],
 ['Campus','The group chat','My study group volunteered me to present. I was in the library with my phone off. Apparently that counts as a yes at Westgate.','Take the opening','Share the slides','I opened with the group chat story. Even the professor laughed.','We each took a slide. Turns out everybody was just as nervous as me.'],
 ['Campus','The wrong room','I sat through twenty minutes of the wrong lecture and took better notes than I have all term. Do I email the professor?','Ask to sit in','Get the reading list','I’m allowed to sit in on Fridays. I even got the right room this time.','That reading list is huge. I’m starting with the one about Palmera.'],
 ['Local','The spare key','My neighbor asked me to check on a cat while they’re away. The cat won’t leave my welcome mat. Who’s looking after who?','Bring a toy','Sit outside','A cardboard box beat every toy in the apartment. I should’ve known.','I sat out there with my coffee. Got my first head bump.'],
 ['Local','Lucky table','The diner keeps a table open for a regular who moved out of town. I’d love to sit there, but it feels like taking somebody’s seat.','Invite someone','Ask about it','We filled that table. The server told us the old regular would have loved it.','They showed me a postcard. The regular is coming back next month.'],
 ['Local','Lost and found','I picked up someone else’s umbrella. Same color. Same handle. This one’s got tiny stars inside. I’d trade mine for it in a second.','Find the owner','Make your own','The owner was looking for me. They liked mine better. We traded!','I painted little stars on my old one. Now I’m looking forward to rain.'],
 ['Local','Back on the clock','My boss offered me extra hours on my only day off. My wallet says yes. Everything else says no.','Ask for a half day','Keep the day off','I took the morning. Still had time for a long lunch with a friend.','I took the whole day. I didn’t realize how tired I was.']
];
function readStory65(o){
 if(!o||!Number.isInteger(o.id)||!incidents65[o.id]?.[0]||!Number.isInteger(o.day))return null;
 return {id:o.id,day:int(o.day),pick:int(o.pick,0,0,2),out:int(o.out,0,0,1),closed:!!o.closed}
}
const canStory65=d=>d.known&&!d.busy&&!guarded(d.a)&&!d.a.noContact&&!d.r.muted&&!(d.r.giveSpace>now())&&d.r.tension<19&&d.r.topic!=='missed'&&d.a.bio?.battery>=12;
const followUp65=d=>d.r.story65&&!d.r.story65.closed&&d.r.story65.day<G.day;
function outlook65(a){
 const list=[tendency51(a,3)+tendency51(a,2),tendency51(a,5)+tendency51(a,1),tendency51(a,4)+tendency51(a,0)];
 return list.indexOf(Math.max(...list))
}
function chooseCase65(d){
 const a=d.a,def=DEF[a.id],seed=(G.seed+Math.imul(def?.i||0,341131)+G.day*144143)>>>0,rand=rng(seed);
 const pool=incidents65.flatMap((t,i)=>d.r.story65?.id===i?[]:a.f.likes.includes(t[0])?[i,i,i,i]:def?.student&&t[0]==='Campus'?[i,i,i,i]:t[0]==='Local'?[i]:[]);
 return pickSeed(rand,pool)
}
function playerLine65(d,k){
 const first=shortName(d.a),style=outlook65(p);
 if(k==='story65'){
  if(followUp65(d))return ['I’ve been dying to know. What happened?','I’ve been thinking about our conversation. How did it turn out?','Hey, '+first+'. How have things been since we talked?'][style];
  const hi=d.first?'Hey, I’m '+shortName(p)+'. ':'';
  return hi+['Tell me the most interesting part of your week.','What have you been working on lately?','How are you doing, really? I’ve got time.'][style]
 }
 if(k.startsWith('reply65:')&&d.scene65!=null){
  const n=Number(k.slice(-1));
  if(n===2)return ['Hold on. What do you actually want to do?','Before I weigh in, which way are you leaning?','You don’t need me to decide. What feels right?'][style];
  const choice=incidents65[d.scene65][3+n];
  return [choice+'. That’s my vote.',choice+'. You can always change your mind.',choice+'? Only if that sounds good to you.'][style]
 }
 if(k==='ask65:me')return ['I’d say yes before I had time to be scared. Sometimes I wish I’d wait.','I like a plan. Give me a list and I can breathe again.','I usually ask a friend. I get stuck in my own head.'][style];
 if(k==='ask65:you')return ['So, what’s the wildest thing you’ve done on a whim?','Were you always like that?','Who do you usually talk to about things like this?'][style];
 if(k==='ask65:news')return 'What else has been happening with you?';
 if(k==='hobby'&&style===1)return 'What’s something you could spend all day on?';
 if(k==='share'&&p.bio.stress<45&&style===2)return 'I’ve been trying to make more time for people I care about.';
 return ''
}
function sceneReply65(d,key,repeat){
 const a=d.a,r=d.r,v=a.afters,mode=outlook65(a),me=outlook65(p),past=r.story65,quiet=tendency51(a,2)<4;
 const finish=[['Tell them about me','ask65:me'],['Ask a question','ask65:you'],['Topics','topics']];
 const result=(line,tagline,answers=finish,gain=2,memory='',tone='talk')=>({line,tagline,answers,gain,memory,tone});
 const normal=[['Their interests','hobby'],['My news','news'],['Topics','topics']];
 if(!canStory65(d))return result('Can we talk another time?','Taking a break',[['Of course','bye']],0,'','boundary');
 if(key==='story65'&&followUp65(d)){
  past.closed=true;const t=incidents65[past.id],intro=past.pick===past.out?'I tried your idea. ':past.pick<2?'I went the other way in the end. ':'';
  return result(intro+t[5+past.out],t[1]+' · Day '+past.day,[['Any other news?','ask65:news'],['My turn','ask65:me'],['Topics','topics']],3,'Caught up about '+t[1].toLowerCase(),'laugh')
 }
 if(repeat||key==='story65'&&past?.day===G.day)return result(past?.day===G.day?'Give me a little time. Ask me tomorrow?':'Okay, your turn. What’s going on with you?', 'Catching up',normal,0);
 if(key==='story65'){
  const id=d.scene65=chooseCase65(d),t=incidents65[id],intro=d.opening65?'I’m '+shortName(a)+'. ':quiet?'Well… ':mode===0?'You’ll like this. ':'';
  const rows=[[t[3],'reply65:0'],[t[4],'reply65:1'],[['What do you want?','Your instinct?','Hear them out'][me],'reply65:2']];
  rows.unshift(...rows.splice(me,1));return result(intro+t[2],t[1],rows,1)
 }
 if(key.startsWith('reply65:')&&d.scene65!=null){
  const pick=Number(key.slice(-1)),id=d.scene65,t=incidents65[id],out=mode===2?(quiet?1:0):mode,agrees=pick===out,room=pick===2;
  if(past?.day===G.day)return result('Let’s see how it goes.','Catching up',normal,0);
  r.story65={day:G.day,id,pick,out,closed:false};
  const intro=room?'If I’m honest? ':agrees?['Exactly! ','That makes sense. ','I was hoping you’d say that. '][mode]:quiet?'Maybe. I think I’ll go the other way. ':'I hear you, but I know what I want now. ';
  const follow=['Do you usually go with your gut?','How do you make a decision like this?','What helps you when you’re unsure?'][mode];
  practice51(a,3,.31);practice51(p,room?4:me===1?5:3,.4);if(agrees||room)stress(-2,a);
  return result(intro+t[3+out]+'. '+follow,'Their turn',[[['Follow my gut','I make lists','Talk to a friend'][me],'ask65:me'],['Ask them back','ask65:you'],['Catch you later','bye']],room&&mode===2?4:agrees?3:2,'Talked through '+t[1].toLowerCase(),agrees?'laugh':'talk')
 }
 if(key==='ask65:news'){
  const line=v?.headline&&G.day-v.posted<5&&r.trust>15?v.headline:personalActivity65(a)?personalActivity65(a)+' today. I needed that.':DEF[a.id]?.tip||'No big news. How about you?';
  return result(line,'Around town',normal,2)
 }
 if(key==='ask65:you'){
  const friend=closePeers(a).find(x=>relation(x.id,a.id).trust>=20);
  return result(me===0?['Took the first train out of town with no luggage. I still have the ticket.','I tried karaoke once. On purpose. Does that count?','I moved here without knowing anyone. Look at me now.'][mode]:me===1?['I used to overthink everything. Now I just count to three and start.','Pretty much. I was the one with color-coded folders.','No, I learned to slow down after a rough year.'][mode]:friend?shortName(friend)+'. We don’t always agree, which is the point.':'Myself, mostly. I’m working on letting people in.','Getting closer',normal,2)
 }
 return result([['That’s why I like talking to you. Nobody talks me out of the fun part.','I need someone like that around me. I never read the small print.','Call me next time. I’ll get you out of the house.'],['I’d love a little of that courage. Just a little.','Exactly. If I can see the next step, the rest gets easier.','I write it all down first. Then sometimes I can say it out loud.'],['It’s good to jump in sometimes. I wish I could do that more often.','Can I borrow one of those lists? I’m only half joking.','We can do that for each other. I’m here, too.']][mode][me],'In common',normal,mode===me?3:2,'Shared how we make decisions','listen')
}
const peerIndex65=b=>cl(Math.floor((worldTime-b.end+8.85)/2.95),0,2);
function peerLines65(a,b,warm,r,shared){
 const own=outlook65(b);
 if(!warm)return [['Can we start over?','I just need some space.','Okay. Take care.'],['Still upset about yesterday?','I’d rather not get into it.','We can talk later.']][G.day%2];
 if(r.child65&&G.flags.family)return [r.child65+' is finally asleep.','Coffee or a nap?','Both. Definitely both.'];
 if(couple(r))return ['Still on for dinner?',['I’m picking the place!','I booked a table for two.','Let’s stay in tonight.'][own],'Just us. No phones.'];
 if(DEF[a.id]?.student&&DEF[b.id]?.student&&G.h<19)return [['Did you finish the reading?','I finished the cover.','A strong start.'],['Did you get my notes?','All twelve pages?','There’s a quiz on Friday.'],['Want to study later?','Save me a seat.','Meet me at the union.']][mod(G.day+DEF[a.id].i,3)];
 if(a.afters?.peer===b.id&&a.where===a.afters.place)return ['There you are!',['You’re buying, right?','I’m two minutes early.','I needed a night out.'][own],'I saved you a seat.'];
 if(shared)return ['Still into '+shared.toLowerCase()+'?',['Every chance I get.','After work, usually.','Only with good company.'][own],'Count me in next time.'];
 return [['You look exhausted.','Double shift yesterday.','Coffee’s on me.'],['Hear that song?','I know every word.','Please don’t sing it.'],['Did you take the bus?','Missed it by a minute.','I’ll walk back with you.'],['Guess who called me.','Don’t tell me. Your ex?','No, my mother!']][mod(G.day+Math.floor(worldTime/13),4)]
}
function clearPeer65(){
 if(friendBanner)for(const a of [friendBanner.a,friendBanner.b])if(a.pause===friendBanner.end){a.pause=0;a.reactUntil=0}
 friendBanner=null
}
function peerTurn65(){
 const b=friendBanner;
 if(b.end<=worldTime||b.a.lot!==p.lot||b.b.lot!==p.lot||[b.a,b.b].some(x=>unavailable(x)||isSceneActor(x)||speakingWith(x)||x.flee>worldTime))return clearPeer65();
 const j=peerIndex65(b);if(b.turn===j)return;b.turn=j;
 for(const x of [b.a,b.b]){x.react=(j===1?b.b:b.a)===x?'talk':'listen';x.reactUntil=Math.min(worldTime+2.89,b.end)}
}