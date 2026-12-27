// Pair of interlocking story beats for each founding pilot & movie. They
// are part of the original program, not a new take of a player recording.
const details570=[
 [
  'The clasp still sticks.|We used to open it with a dime. Try the depot till.',
  'Look what fell out with the dime.|Our picture. Neither of us could sit still.',
  'I bought a ticket with that dime once.|That’s why I kept it. It was my first fare.',
  'I can hear something ticking in the case.|Let’s open it under the depot light.',
  'Your father’s watch. It works.|You fixed it. You said you couldn’t.',
  'The watch is ten minutes slow.|So’s my bus. You’ve got time.'
 ],[
  'Three short flashes. Then a pause.|I’ll get the shipping log. Meet me inside.',
  'No ships tonight. Not one.|Then the light’s coming from the breakwater.',
  'There. Three flashes back at us.|Keep recording. That’s the first reply.',
  'Dad marked this tide in red.|The library’s got the rest of his charts.',
  'This pin goes right through the chart.|There’s a date on the back. Tonight.',
  'The water’s right up to Dad’s mark.|Don’t move. It’s starting.'
 ],[
  'I’ll count the guests.|I’ll count the forks. Meet you at the back booth.',
  'Forty guests.|One fork. We’re going to need a plan.',
  'The fork just came back.|Frame it. It fed forty people.',
  'I promised them a tasting menu.|Fine. Get a pencil and meet me in the booth.',
  'That’s not a menu. It’s a list of smells.|The first course is anticipation.',
  'We’ve sold out of anticipation.|Perfect. Time for dessert.'
 ],[
  'The marshal left a flare at the gas station.|Check the garage. I’ll watch the mirror.',
  'That flare’s still in the box.|Then somebody else is signaling for help.',
  'Two lights on the ridge. That’s our crew.|Keep the flare handy. We might need it.',
  'I promised my kid I’d bring home a medal.|Come on. They’ve got a spare at the garage.',
  'You found a tire.|Better than a medal. It fits.',
  'My kid’s on the radio. She saw us stop.|Ask her what she’d do next.'
 ],[
  'I kept the cassette from our first gig.|The studio still has a deck. Bring it.',
  'That’s not applause at the end.|It’s the rain. Nobody came that night.',
  'It’s raining again.|Listen. This time it’s applause.',
  'Your piano’s gone from the window.|It’s in the studio. It still needs tuning.',
  'Middle C still sticks.|You used to hit it twice for luck.',
  'You hit that key twice.|I needed the luck.'
 ],[
  'Your old playbook’s in my locker.|Get it. I kept one page blank.',
  'Somebody drew a play on the blank page.|You did. You were twelve.',
  'They’re lining up just like I drew it.|I kept that page for a reason.',
  'I kept my first pair of cleats.|They’re still hanging in the locker room.',
  'I forgot how small they were.|Your feet got bigger. The field didn’t.',
  'I gave the cleats to the kid on the bench.|Good. He’s been waiting for his chance.'
 ]
];
// A later episode's short exchange used to be split into three places,
// including a cut between a question and its answer. Play the whole event
// on one set and give it a proper approach and consequence instead.
const later570={
 '1:1':'We should check the old terminal.|I still have a key.|The tide’s turned since we left the terminal.|And the bell’s getting louder.',
 '1:2':'They found Dad’s press badge by the water.|Get your coat. The ferry’s back.|The ink’s still wet on my hands.|Keep it off the evidence.',
 '1:3':'The night editor quit without notice.|Let’s see what he left on his desk.|The first edition just hit the stands.|Dad finally got his byline.',
 '2:1':'We got a call from city hall.|Take the good napkins to the booth.|I gave the mayor a discount.|She gave us a parking ticket.',
 '2:2':'That wedding party’s here early.|Keep them away from the kitchen.|They left the happy couple a note.|“Never go to bed with a broken oven.”',
 '2:3':'Someone’s been taking notes at table four.|I’ll check the paper on my break.|People are waiting outside again.|Good. This time let’s feed them.',
 '5:1':'The captain sent everybody inside.|Save me a spot near the door.|I could hear them from the stands.|They did that without us.',
 '5:2':'That rookie left something in my locker.|Go look. She worked hard on it.|Here she comes.|The whole section’s wearing that number.',
 '5:3':'End of the season. I’ll clear my locker.|Do me a favor. Grab my bag too.|Saturday. Seven sharp.|I haven’t seen you this early in years.',
 '1:2b':'The harbor office is closed.|Let’s try the phone on the pier.|The harbor phone is quiet now.|We’re not alone out here.',
 '1:3b':'The newsroom went dark an hour ago.|The library lights are still on.|The lighthouse just blinked twice.|Somebody read our correction.',
 '2:1b':'Someone’s honking behind the diner.|I’ll go check the window.|A car just pulled up out front.|That’s the delivery. We finally got bread.',
 '2:2b':'Two regulars are back for pie.|Let’s take the good plates to table four.|They left us a tip.|It’s a coupon for a wheel alignment.',
 '2:3b':'We tried staying open all night.|Time to check on table three.|We got another reservation.|Tell them to bring a pillow.',
 '5:1b':'I found an old practice reel.|We’ve still got a player in the locker room.|She’s out on the field already.|Same voice. Bigger team.',
 '5:2b':'One of the rookies missed the team bus.|Let’s check the attendance book.|The bus just pulled in.|She’s in the front seat.'
};
function founders570(m){
 // A performed or directed master keeps its selected readings and marks.
 if(m.picks||m.direct224)return;
 const later=!!m.ep,k=m.id+':'+m.ep+(later192(m)?'b':'');
 const part=mix69(m.seed,570)%2,source=later?later570[k]?.split('|'):details570[m.id];
 if(!source)return;
 const marks=m.cut189;
 m.edit192=m.edit192.map((raw,branch)=>{
  let scenes;
  if(later){
   const pier=k==='1:1',pro=pier?raw.slice(0,2):[];
   scenes=[[...pro,...source.slice(0,2)],raw.slice(pro.length),source.slice(2)]
  }else{
   const [a,b]=marks,parts=source.slice(part*3,part*3+3).map(x=>x.split('|'));
   scenes=[raw.slice(0,a).concat(parts[0]),[...parts[1],...raw.slice(a,b)],parts[2].concat(raw.slice(b))]
  }
  if(!branch){m.cut189=[scenes[0].length,scenes[0].length+scenes[1].length];m.beats69=m.cut189[1]+scenes[2].length;m.at69=m.beats69-(later?4:2)}
  let beat=0;
  return scenes.flatMap((lines,index)=>lines.map(part=>{
   const i=beat%2,line=typeof part==='string'?part:part.line,base=part.emotion||(m.id===2?'happy':index===2?'affectionate':m.id===1?'worried':'focused');
   return {i,beat:beat++,act:index,index,line,emotion:reading193(m,line,base,index),bold:!!part.bold||line.endsWith('!')}
  }))
 })
}
