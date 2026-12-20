// Synopses follow the shuffled story card, not its position in a season.
const previews192=[
 ['A honeymoon couple checks in an entire moon. Getting it back to them is a little more complicated.','A cake arrives from a year in the future with a warning tucked into the frosting.','A passenger made of vapor takes a minor delay very personally.','Two identical passengers want the same seat. Only one of them was supposed to board.','A familiar lullaby turns up in a jar of secondhand memories.','A tiny family files a very big complaint from inside a snow globe.','A shipment of absolute silence makes a noisy escape surprisingly difficult.','Carousel three sprouts a garden when a shipment of seeds beats the clock.'],
 ['Two hundred tickets sold. One broken soundtrack. The owners take on every speaking part.','An expensive piece of jewelry surfaces in the popcorn, and its finder drives a hard bargain.','An honest answer to a personal question may have reached the entire audience.','An old love letter in green ink turns up under the wrong seat.','An outdoor screening faces bad weather and an even worse prediction for the couple.','A pretend date quits before curtain time, leaving the owners to improvise.','The projectionist promises a perfectly timed kiss. Now someone has to deliver.','A four-star review raises a delicate question about what the audience came to see.'],
 ['A perfect score goes to the wrong kind of sponge.','A mix-up with the yeast takes the competition to new heights.','A biscuit replica of a very familiar house puts the judge on the spot.','The story behind a treasured family pie starts to crumble on live TV.','A request for something light inspires an ambitious meringue.','The celebrity guest arrives without a sense of taste.','The contestants lay a salty trap for the team next door.','Six months into the show, the sponsor insists on a birthday special.'],
 ['A wake-up call is more than seventy years overdue. The night shift dials room six.','A painted guest takes an unsettling interest in the new staff.','Every bed in the empty wing has been made. No one admits to doing it.','A guest comes down to breakfast and leaves without her shadow.','Someone wants fresh apples in a suite that burned down years ago.','A guest with unfinished business sets the lobby clock running backward.','A violin starts up behind the walls of the hotel.','Fresh footprints lead away from the elevator on a supposedly empty floor.'],
 ['A used ticket is the only evidence that anyone boarded at the last stop.','Tomorrow’s newspaper turns up on a seat in the quiet car.','Six commuters open six identical envelopes. The reporters follow the money.','The train whistle plays a tune with a very personal meaning.','An unexpected passenger puts a public alibi in doubt.','Eighteen minutes become eighteen seconds on the way through the tunnel.','The woman at the ticket window knows more than she should.','The last passenger hands over a recording that changes the story.'],
 ['A surprise dinner is the grand prize. One contestant would prefer the cash.','An umbrella shortage threatens the most important meal of the week.','A secret pact with the pool cleaner runs into a small technicality.','A message from home arrives with an expiration date.','The cameras find a breakout star on the pool deck.','A contestant asks for a day off camera. The producer has other ideas.','The gardener steals the show with a few carefully placed flowers.','Winning the honeymoon suite comes with an unexpected catch.']
];
// A rotating follow-up story for returning Founders seasons. Pilots and
// the recorded Pier Nine follow-up keep the exact choices made on set.
const returns192={
 '1:2':['Fog Line','A message on the harbor phone leads the reporters aboard a ferry that never docked.',
 'That phone’s been ringing since the fog came in.|It’s for you. The caller says he’s on the ferry.|There isn’t a ferry on the schedule.|Then why are we moving?|You said we were still on the pier.|Look down. Those planks are floating.|I can see a light ahead.|Three lights. And they’re getting closer.|Keep him on the line.|He’s standing right behind us.'],
 '1:3':['Corrections','The paper prints a correction to a story that hasn’t run yet.',
 'Look at the corrections page.|We regret the error on page six. There is no page six.|Not in this edition. Try the evening run.|That’s our byline.|We haven’t written it yet.|It says the two reporters came home safely.|For once I hope they got the story right.|Here comes the shore.|I know what the error is.|We weren’t the only two on that boat.'],
 '2:1':['The Second Window','A line forms behind the diner, but nobody remembers opening a drive-through.',
 'Who put a menu on the back window?|The one over the sink?|I just sold a man a sandwich through it.|We don’t sell sandwiches.|I know. I thought he was the bread guy.|That explains the tip.|Should we tell the next car?|No. Ask if they brought bread.|Tell them we’re closed.|Too late. They just ordered the window.'],
 '2:2':['Regulars','Two strangers claim the same booth and exactly the same anniversary.',
 'Table four wants their usual.|We’ve been open nine days.|They say they met here fifty years ago.|This used to be a tire shop.|He changed her flat. She brought him pie.|I’m not crying. It’s the onions.|I’ll bring a slice on the house.|Bring two forks.|What do we charge for romance?|Four tires and a cup of coffee.'],
 '2:3':['Night Owl','The staff puts a new all-night menu to the test with one very sleepy guest.',
 'Did the man in booth three order anything?|A wake-up call at seven.|He thinks this is a hotel?|He says the coffee kept him awake at home.|It’s six fifty-nine. What do we do?|Start the blender.|He left us five stars.|For the pillows. Those are dinner rolls.|He wants a late checkout.|Give him the breakfast menu.'],
 '5:1':['Film Room','A retired coach hears a familiar voice on an old practice reel.',
 'I thought you gave me all the game tapes.|I kept one. First day of practice.|Turn the sound up.|Hear that kid yelling from the fence?|That’s my little sister. She knew every play.|I know. I hired her last week.|As my assistant?|As your boss.|She always wanted a headset.|Go give her mine.'],
 '5:2':['The Walk-On','The smallest name on the roster has the longest commute.',
 'The new kid missed the bus again.|She runs the last mile and still beats us here.|Her cleats are worn through.|That’s her second pair this season.|She won’t take a ride from me.|Then move the bus stop.|Right outside her door?|We pick up the whole block tomorrow.|You had a better idea?|Yeah. We run with her.'],
 '5:3':['Lights Out','The field goes dark with the last play of the season still to run.',
 'That’s the last floodlight.|We’ve still got a minute on the clock.|Tell the crowd to stay put.|What are you thinking?|Look up in the stands.|Every phone in town just lit up.|That’s enough light for a pass.|Then make it count.|Forget the scoreboard for a second.|I’m trying to remember this.']
};
function later192(f){return f.week%2===1&&returns192[f.id+':'+f.ep]||null}
const inserts192={
 '0:0':[
 ['That note’s got my handwriting on it.|You wrote it on my first day away.','You kept it all these years?|I read it on every bus ride.'],
 ['The return ticket expired years ago.|I wasn’t planning to come back.','You could have called.|I wanted to know if you’d still recognize me.']],
 '1:0':[
 ['Every night? You’ve been coming here alone?|I wanted proof before I called you.','Here. Try the old weather band.|Wait. Turn that up.'],
 ['The coast guard says it’s a reflection.|Then how does it know when to stop?','It’s been in my bag all week.|Hurry. The fog’s coming in.']],
 '1:1':[['','Hold on. Something moved.|Behind the glass?']],
 '1:2':[['And that salt smell. Do you remember it?|Dad’s coat smelled like that.','They pulled the last bundle at dawn.|Then somebody saved a copy.']],
 '1:3':[['I checked the archive. Same thing.|So where’s the original?','Not here. Let me switch the recorder on.|Okay. I’m listening.']],
 '2:0':[['Please say it’s a small family.|They chartered a bus.','You’ve got that look again.|Trust me. Pass the spoon.'],['How many plates do we have?|That depends. Can we count the saucers?','I’m almost afraid to ask.|You’re going to love this.']],
 '2:1':[['She wants options.|Where did you find twelve different dishes?','She left a note on the back.|What does it say?']],
 '2:2':[['It wants a raise, too.|Tell it to get in line.','I’ll call the bride.|Put her on speaker.']],
 '2:3':[['I wish. Keep reading.|You’re kidding. Five stars for that?','They’ve been here for two hours.|Well, don’t keep them waiting.']],
 '3:0':[['How sure are you?|Sure enough to take it slowly.','We made a promise at the starting line.|No one gets left behind.'],['I can see the tracks from here.|The wind will cover them soon.','More than I trust that map.|Then buckle up.']],
 '4:0':[['The chords were different.|You always noticed.','There’s a fresh page in the book.|Go on. I’m listening.']],
 '5:0':[['We were the only ones up that early.|You, me and the groundskeeper.','The wind was at my back.|Turn around. It still is.']],
 '5:1':[['I brought notes.|You never used them.','I thought I needed a longer speech.|Not for this team.']],
 '5:2':[['It was a good number.|It still is.','She did that by hand?|Took her all summer.']],
 '5:3':[['I haven’t blown that thing in years.|Let’s keep it that way.','You volunteered?|I volunteered both of us.']]
};
const bridges192=[
 ['You can’t leave me here with the night shift.|I won’t. I just have to clear one last bag.','You called for a supervisor?|I did. They sent your future self.'],
 ['We could sell the place and start over.|And miss the best part? It’s almost dark.','We have five minutes before the previews.|Then give me four. I want to show you something.'],
 ['Is the red light supposed to be on?|Smile. We’re back from commercial.','I’m not telling another story about my childhood.|Fine. Let’s get back to dessert.'],
 ['We should leave before midnight.|Have you looked at the clock lately?','What’s the earliest we can check out?|Nobody ever checks out.'],
 ['Don’t get off here. They’re watching the exits.|Next stop, we change cars.','One more stop. Then we go to the police.|And tell them what?'],
 ['You know they’re still rolling, right?|Good. Then they can hear this.','Can we have an honest conversation for once?|Absolutely. Let me fix your microphone.']
];
function cut192(m){
 const rngIndex=(m.seed>>>3)&1;
 if(!m.lines){
  const swap=later192(m),choices=inserts192[m.id+':'+m.ep],extra=(choices[rngIndex]||choices[0]).map(s=>s?s.split('|'):[]);
  // Keep both final tags on the same edit points. Audience choices never
  // overwrite the recorded reads, even if the viewer rewinds repeatedly.
  m.edit192=[false,true].map(alt=>{
   const raw={...m,alternate:alt};const cuts=swap?swap[2].split('|'):null,out=[];
   for(let i=0;i<3;i++){
    for(let j=0;j<2;j++){
     const c=cue43(raw,i*2+j);if(cuts)c.line=cuts[i===2?6+Number(alt)*2+j:3*i+j];out.push(c)
    }
    if(i<2)for(const [j,line] of (cuts?[cuts[3*i+2]]:extra[i]).entries())out.push({i:j,index:i,act:i,line,emotion:m.id===2?'happy':i?'listen':'focused',bold:false})
   }
   return out.map((c,beat)=>({...c,beat,i:beat%2}))
  });
  m.beats69=m.edit192[0].length;m.at69=m.beats69-2;
  m.cut189=[swap?3:2+extra[0].length,m.at69]
 }else if(m.vault189==null){
  // A bridge between the two cases of a feature. Series keep the earlier
  // episode's cliffhanger and add a cold open at the next location.
  const i=m.series?0:m.at69-4;
  if(!m.series||m.offset+m.ep>0){
   const pair=bridges192[m.id][rngIndex].split('|');m.lines=m.lines.map(v=>[...v.slice(0,i),...pair,...v.slice(i)]);
   m.at69+=2;m.beats69+=2
  }
  m.cut189=[Math.max(2,m.at69-4),m.at69+2]
 }
 // Lines have different speaking lengths. Normalize their marks once, then
 // address every cut, expression, caption and seek in the same timebase.
 const times=[0],n=m.beats69;
 for(let i=0;i<n;i++){
  const lines=m.edit192?m.edit192.map(a=>a[i].line):m.lines.map(a=>a[i]);
  const span=Math.max(...lines.map(t=>.55+t.split(/\s+/).length*.397+(t.match(/[,;:!?…—.]/g)||[]).length*.133));
  times.push(times[i]+cl(span+((m.cut189.includes(i)||!i)?.55:0),2.12,9.5))
 }
 m.seconds191=times[n];m.clock192=times.map(v=>v/times[n])
}
function beat192(m){
 const n=m.beats69||6,t=cl(m.at,0,.99999999),a=m.clock192;if(!a)return t*n;
 let i=0;while(i+1<n&&t>=a[i+1])i++;
 return i+(t-a[i])/(a[i+1]-a[i])
}
function phase192(m,i){const [a,b]=m.cut189,from=i===2?b:i?a:0,to=i===2?m.beats69:i?b:a;return cl((beat192(m)-from)/(to-from),0,1)}
