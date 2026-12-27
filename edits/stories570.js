// Stakes are dealt independently from the case deck. Each row is an
// agreement, the reason to leave, and two different consequences of it.
// Paired lines always start and finish on the same set.
const errands570=[
 [
  'That case has my first day on the tag.|Mine too. That was before we ever met.|The claim light’s on downstairs.|Leave it on. I want to know who comes looking.|The light went out when we stood beside each other.|Maybe it was waiting for both of us.|There’s a receipt for two missed birthdays.|We can start by making up one.',
  'I signed for a decade of overtime.|You were supposed to sign for a pen.|I need my ten years back.|Meet me in claims. Bring the pen.|I got our time back. You kept one day.|The day you came to work here.|They refunded every shift we ever shared.|Then allow me to introduce myself.',
  'My little brother sent this from Earth.|He spelled “fragile” the way you used to.|He never made it to the gate.|Let’s try baggage claim. He hates standing in line.|There’s a new stamp on his letter.|He made it. Look at the date.|The return label says “Big sister or brother.”|He never could choose between us.'
 ],
 [
  'I put a dollar in the register the night we opened.|I framed it after you left.|The bank’s collecting tonight.|Come inside. Let’s count what we’ve got.|They took the till. You kept the frame.|That dollar’s the down payment on our next opening night.|We’re one dollar short.|Get the hammer. I never liked that frame.',
  'Two seats tonight are on the house.|Isn’t that the opposite of raising money?|Those seats were where my parents met.|I’ll save them. You go start the projector.|Your parents left something under their seats.|The deed. They want lifetime passes.|Nobody sat in those seats.|I know. I was hoping we would.',
  'The sign still says “For sale.”|I can fix that with three bulbs.|The auction starts when the credits roll.|Better run downstairs. I need an extension cord.|You changed “For sale” to “Full house.”|I had to borrow the F from the fire exit.|All you left lit was “Us.”|Only letters I was sure about.'
 ],
 [
  'We lose this show, I go back to washing pans.|I used to do that with my dad.|We’re live in ten.|Wipe your hands. Let’s give him something to watch.|Your dad called the station.|If it’s about the pans, tell him I’m soaking them.|The crew saved you a seat at dinner.|That’s the first time I’ve sat down in this kitchen.',
  'Nobody’s eaten my cooking since the lawsuit.|One little fire. You got us on the news.|They gave us a second chance.|Right. Studio two. Far from the curtains.|The fire marshal asked for seconds.|Put that on the billboard.|Good news. The insurance company’s watching.|Do they count towards our ratings?',
  'The network sent a replacement host.|They sent a timer with a little face on it.|It’s time for our close-up.|Take it on set. Let it see what this job is like.|They fired the timer.|It kept interrupting the sponsors.|The timer just got its own show.|Give it a week. It’ll run out of time.'
 ],
 [
  'Someone paid for a room in my name.|The ink’s dry. The money’s still wet.|The clerk left a note under the bell.|Read it inside. The rain’s taking the words off.|The note said “Stay until morning.”|It’s been morning outside for three days.|There’s a second line under your name.|I know. I signed it. You don’t have to stay alone.',
  'The guest book fell open to my birthday.|This place was empty the year I was born.|There’s a light behind the desk.|Let’s see who remembers us.|Someone’s drawn a little cake beside my name.|There’s a candle burning upstairs.|That date wasn’t a birthday.|I know. Don’t read the rest until we’re outside.',
  'They gave me two keys for one door.|One’s cold. The other’s beating.|I’m going to give them back.|I’ll come with you. I can’t hear mine anymore.|Both keys stopped beating when we left the desk.|Hold my wrist. There it is again.|I only have one key now.|Don’t look in my pocket.'
 ],
 [
  'My editor wants proof before sunrise.|Start with the ticket nobody sold you.|The stamp’s still wet.|Get to the records office. We’ll match the ink.|The city denied everything again.|Funny. They stamped the denial with the same ink.|The editor wants to ride along.|Make him buy his own evidence.',
  'There’s a date scratched into this window.|That’s the day they took the line off the map.|The original map’s still on file.|We get one look. My shift ends at midnight.|They erased the date.|Doesn’t matter. I took a rubbing.|The date’s gone from the glass.|It’s on your wrist now.',
  'My father kept his uniform pressed for twenty years.|He thought they’d call him back.|He left a note for the night conductor.|Let’s check the freight office. That was his last stop.|I found his last time card.|Don’t punch him out. Not yet.|They called him in after all.|I know. That’s him waving from the platform.'
 ],
 [
  'If I get one vote tonight, I go home.|You’ve got my vote. I want your room.|We need this in writing.|Meet me in the boathouse. No cameras. Just audio.|You voted to keep me here.|I saw your room.|Somebody voted for the boathouse.|It had a very honest interview.',
  'I promised my daughter I’d be home for her birthday.|How old is she going to be?|Seven. I’ve missed six for this show.|Come with me. I know where they hide the boats.|My daughter just called.|Tell her there’s room for two on the boat.|You canceled the reunion special for me.|No. We moved it to a seventh birthday party.',
  'You owe me a day off.|Fine. I’ll tell them you’ve gone missing.|Please don’t turn it into a challenge.|Let’s talk inside. The sand has microphones.|You sent a search party.|You got two hours off before they found you.|I enjoyed being missing.|That was the highest-rated silence in network history.'
 ]
];
// The opening exchange of a returning episode refers to the actual tag
// of the prior episode, including across a season boundary.
const return570=[
 [
  'I traced the red dot with my finger.|It moved out of the way.', 'How many stations have gone missing now?|All but ours. I put a lock on the door.', 'Did you find that gate under the floor?|Found stairs. I stopped counting at a hundred.', 'You didn’t get on the flight to yesterday.|I did. You talked me out of it tomorrow.', 'I showed the writing to my older self.|What did you say to you?', 'I heard the steps all night.|So did I. The red dot’s outside the door.', 'Our doubles just clocked out.|At least someone gets to go home.'
 ],[
  'Any word from Seat Twelve?|A deposit. Paid entirely in quarters.', 'The whole back row’s empty again.|Seat Twelve paid for it anyway.', 'Did the bank run our picture?|Right under “Investments that last.”', 'I opened the movie club envelope.|I know. I saw you hide it when I came in.', 'I looked up like the sign said.|You missed it. They were projecting on the clouds.', 'Have you counted the seats in that heart?|All but two. I was hoping we could claim them.', 'I read every name under those seats.|I wrote ours down before we’d even met.'
 ],[
  'Why is the dishwasher on the scorecard?|Somebody here has to know what clean plates look like.', 'Nice suit on the dishwasher.|Those are the judge’s cufflinks.', 'I threw away the cue cards.|Good. Now what do I say?', 'I checked last year’s score.|Funny. We didn’t even work here then.', 'Did you read the winner’s speech?|I’m supposed to thank the judge for my childhood.', 'The camera’s still in the trophy.|Smile. It’s recording.', 'The whole crew saw that?|Even the dishwasher. Especially the dishwasher.'
 ],[
  'One ring. We stayed up waiting for two.|I can still hear the first one.', 'You kept the warm key.|It burned through my pocket.', 'I called room zero.|Someone answered from this desk.', 'I measured the floor under us.|There’s a room missing.', 'They spelled my name right under the carpet.|Mine too. Even the one I changed.', 'We started here in winter.|We never saw the spring.', 'The snow hasn’t moved.|Neither has your reflection.'
 ],[
  'I tried the second exit.|So did I. It opened onto the tracks.', 'They’re still setting type in that newsroom.|I lifted a proof before they locked up.', 'They left room for our photo.|I’d rather not be tomorrow’s headline.', 'I checked those bills with the same number.|All real. All issued tomorrow.', 'The address led to the printing works.|There’s a turnstile in the basement.', 'I caught a ticket coming off the press.|Read the fine print.', 'Tomorrow’s election is on every ticket.|We need a way to get this into print tonight.'
 ],[
  'I took your advice. I got a job.|You’re holding the boom upside down.', 'My suitcase accepted the adoption offer.|Good. It’s got a bigger trailer than I do.', 'The rival show sent us their sound guy.|That’s our sound guy. Don’t pay him twice.', 'That audience is still out on the boat.|I know. They’ve started a book club.', 'The chair won the vote.|First host in six years who listens.', 'The network wants us to be believable.|I’ll put it on the schedule.', 'I did your job for a day.|I saw. I signed your resignation.'
 ]
];
// Specific evidence and reactions carry across the cut from each of the
// 48 case cards. Never reuse a random second case as the conclusion.
const echoes570=[
 [
  'That moon still shows up on our scales.|So does the honeymoon rate.', 'I kept a slice of next year’s cake.|Save it for yesterday.', 'It’s raining in seat eleven again.|I packed a towel this time.', 'Your rehearsal left a message.|I’ll get back to me.', 'You’re still humming that song.|I’m afraid I’ll forget it if I stop.', 'The snow globe sent a postcard.|They’ve decided to stay another week.', 'I could use a minute of that silence.|You can have mine.', 'I kept a seed from carousel three.|Plant it slowly.'
 ],[
  'How did the audience like our silent film?|They asked for a quieter sequel.', 'I’m never eating popcorn again.|Keep the box. It’s got the date on it.', 'I still have that coffee order.|I know. I still order it.', 'I folded the letter back along the old lines.|You can keep it this time.', 'I saved tonight’s fortune too.|We’ll read it when it stops raining.', 'How was dinner with the understudy?|I think I prefer the original.', 'The lights just came back on.|I preferred the dark.', 'The critic left a leash at the box office.|That’s a very specific note.'
 ],[
  'The sponge got fan mail.|Read it over the sink.', 'I hear the fridge again.|Don’t make eye contact.', 'Somebody ate a window of that house.|There goes the security deposit.', 'Mom wants a credit on the pie.|Executive defroster.', 'Any sign of that meringue?|We lost it on radar over the bay.', 'The chef sent that cracker back.|It needed more bass.', 'The other team gave us our bowl back.|Taste it first.', 'The sponsor loved the candles.|They sell smoke alarms.'
 ],[
  'Room six called back.|This time the line was quiet.', 'I turned the portrait to the wall.|That’s not how it’s facing now.', 'The pillows are cold again.|Check the one behind the desk.', 'I counted our shadows on the way out.|Don’t tell me how many.', 'There’s an apple on the desk.|One bite. Still white.', 'I set my watch by the lobby clock.|You’ll be late for yesterday.', 'The violin stopped.|I can still feel the floor moving.', 'I took the stairs instead.|The prints were already there.'
 ],[
  'That stop in the bay isn’t on the map.|Not the dry part, anyway.', 'I saved tomorrow’s headline.|Try to earn it.', 'I put the brown envelopes in the safe.|I kept a copy.', 'That whistle again. Four notes.|Someone’s answering.', 'The mayor’s office wants the picture.|They can buy a paper like everyone else.', 'I set two watches before the tunnel.|One’s still in there.', 'She’s still at the ticket window.|I don’t think anyone ever relieved her.', 'I made a copy of the applause.|Send one to every stop.'
 ],[
  'How was dinner with the mystery guest?|I had the mystery soup.', 'They’re making us sign for the umbrellas now.|Speak clearly into the little pink one.', 'The pool cleaner called a meeting.|Bring a towel.', 'I tried to redeem the coupon.|That was your first mistake.', 'The chair just signed with my agent.|It’s got good support.', 'I watched the private footage.|You see the problem.', 'The gardener sent flowers again.|I’m keeping the receipt.', 'I kept the towel swan.|It’s under contract.'
 ]
];
function stories570(m){
 const genre=m.id,guide=stories69[genre],ep=m.offset+m.ep;
 const card=guide.cards.findIndex(row=>row.startsWith(m.card+'|'));
 const roll=mix69(m.root,570)%3,story=(roll+ep)%3;
 const arc=errands570[genre][story].split('|');
 const prologue=(ep?return570[genre][ep-1]:guide.opening).split('|');
 const echo=echoes570[genre][card].split('|');
 const start=prologue.concat(arc.slice(0,m.series?2:4));
 const main=m.at69-4;
 m.lines=m.lines.map((lines,i)=>{
  const incident=lines.slice(main,main+6),tag=lines.slice(main+6);
  const aftermath=arc.slice(4+i*2,6+i*2);
  const closing=m.series?echo.concat(aftermath,tag):echo.concat(aftermath);
  return start.concat(incident,closing)
 });
 m.beats69=m.lines[0].length;m.cut189=[start.length,start.length+6];m.at69=start.length+4;
 m.arc570={story,card,episode:ep,previous:ep?guide.tags[ep-1]:''}
}
