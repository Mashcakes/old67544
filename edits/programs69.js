// Original Beacon anthologies. A story card contains its episode title, two
// exchanges, then two possible final exchanges. Tags advance a separate story
// in order, even when the case-of-the-week deck is shuffled for another save.
const stories69=[
 {
  genre:'Sci-fi',ink:['#487ebd','#387993','#6d65b7'],set:'Orbital customs',looks:[16,40],mood:['focused','worried','confident'],
  titles:['Gate Zero','Orbit Nine','Lost in Transit','Claim Check','Carry-On Cosmos','The Return Desk','Little Planets','Baggage on Mars','Duty Free Earth','Delay of Gravity','Red Eye to Saturn','Planet of Origin'],
  hook:'Two clerks at the edge of space must get every bag back to its owner. Even the one that remembers the future.',
  opening:'Welcome to orbital customs. Anything to declare?|A suitcase. It just asked for a lawyer.',
  cards:[
   'Extra weight|This little box weighs more than our entire station.|A honeymoon couple checked in a moon.|Two return tickets. One forwarding address.|They broke up halfway around it.|Give them each a hemisphere.|Who gets the good side?|Tell them we lost it.|Hard to miss. It’s rising behind you.',
   'Early arrival|Someone mailed you a birthday cake from next year.|Is the frosting still good?|Read the card. “Don’t take the promotion.”|I haven’t even applied yet.|Then I won’t.|The writing just changed to “Thank you.”|I’m applying anyway.|There goes the frosting. It says “Again?”',
   'Cabin pressure|The passenger in seat eleven is a cloud.|Offer a window seat.|It’s crying into the air ducts.|It hasn’t seen rain in a hundred years.|Open the greenhouse.|Look at that. Our first rainbow.|Buckle it in beside me.|You’re going to need a much smaller umbrella.',
   'Standby|There are two of you on the passenger list.|One is a rehearsal. I get nervous on landings.|The rehearsal just cleared customs.|How did I do?|Better than the original.|Wonderful. I’ll send me to work tomorrow.|You missed the exit.|Good. For a second I thought I’d been replaced.',
   'Duty free|That jar is humming the song my mother used to sing.|It’s a memory. They sell them on the shuttle.|She made it up. Nobody else knew it.|Then I owe you a refund.|I’d like to listen first.|She never got this far into the second verse.|Can you bottle my reply?|I’ll send it on the next sunrise.',
   'Tiny vacation|The family in that snow globe wants a room upgrade.|Did they file a complaint?|They want a view of the ocean.|All we have is an aquarium.|Put them by the glass.|They’re waving at the fish.|Give them the whole station.|They say it looks smaller than the pictures.',
   'A quiet place|Turn that trolley around. It just swallowed the alarm.|It’s a shipment of absolute silence.|We could sell that for a fortune.|Or we could take our lunch break in it.|Five minutes. No announcements.|I forgot what thinking sounded like.|What was that?|It just coughed up a year of boarding calls.',
   'Connecting flight|There’s a garden growing out of carousel three.|Those seeds traveled at the speed of light.|The trees are already dropping fruit.|My grandma packed those for me yesterday.|Split one with me?|Tastes like summer back on Earth.|Save the seeds.|For her. We can deliver them before she leaves.'
  ],
  tags:['That suitcase just printed a map.|The little red dot is us.','Every station behind us is crossed out.|Somebody has been collecting them.','The map added a gate.|We don’t have a gate under the floor.','There’s a departure board down here.|One flight. Destination: yesterday.','I know that handwriting on the board.|It’s mine. But much older.','The dot’s moving, {name}.|It’s walking up the stairs.','The gate’s open. Someone’s inside.|Why are they wearing our uniforms?'],
  ending:'That bag belongs to us, twenty years from now.|Leave it here. We could use a vacation.',cliff:'The little red dot just split in two.|One half is already back on Earth.'
 },
 {
  genre:'Romantic comedy',ink:['#bd5574','#ad597e','#b95655'],set:'Rooftop cinema',looks:[35,49],mood:['happy','worried','affectionate'],
  titles:['Rain Check','Meet Me Upstairs','Love in Row F','Second Showing','The Spare Ticket','Two for Sunset','Almost a Date','Before the Credits','The Plus One','A Good Bad Movie','The Roof Next Door','First Date Again'],
  hook:'Two exes fake a love story to save their rooftop cinema. The audience keeps coming back for the arguments.',
  opening:'The bank wants this roof. We need a sellout.|Tell them it’s our engagement party. People love a sequel.',
  cards:[
   'Love seats|You sold two hundred tickets to a movie with no sound.|We can read the lines ourselves.|There’s a kiss on page three.|It’s a silent film, {name}. Improvise.|I love you.|That’s page ninety. We skipped the hard part.|I can whistle.|Perfect. My mother’s in the front row.',
   'The ring|Please tell me that’s not the ring I lost in the popcorn.|A little girl found it. She wants a reward.|How much?|She wants us to get married by intermission.|Is Friday too late?|I’ll ask. She drives a hard bargain.|Give her free popcorn for life.|She says she’d settle for a dance.',
   'Sound check|When did you know you still loved me?|When you started carrying my horrible coffee order in your wallet.|We should really turn that microphone off.|It’s been off the whole time.|So that answer was just for me?|For you and the guy fixing the projector.|Did you say horrible?|You put mustard in it. I had to write it down.',
   'Small print|I found a love letter under seat twelve.|Longhand? Green ink?|You know who wrote it?|I wrote it to you. Seven summers ago.|Why didn’t you tell me?|I did. You sat in thirteen.|I think you owe me an ending.|I was hoping we could write that bit together.',
   'Forecast|The forecast said clear skies.|It also said we’d be together forever.|Did you really save our old fortune cookie slips?|Just the ones that got things right.|Can I see one?|“You will meet someone stubborn.”|Save this ticket too.|You’re going to make me buy one?',
   'The understudy|That actor you hired to play my date just quit.|He wanted more chemistry.|You can fill in. It’s only dinner.|I know. I booked the table.|Since when do you plan ahead?|Since you started saying yes.|One condition. No talking about work.|Fine. Let’s talk about the kiss in act two.',
   'House lights|I told everyone the lights would dim when the couple kissed.|And?|The electrician just proposed to the projectionist.|That explains the blackout.|Let’s give them a minute.|Or a whole double feature.|Do we get a cue too?|Watch the lights on the next building.',
   'The review|We got four stars in the morning paper.|For the film?|For the fight we had about buying a dog.|Did they have notes?|They said to cut the last line.|I liked “let’s get two.”|They’re asking for a sequel.|I was thinking a tiny brown terrier.'
  ],
  tags:['There’s a bid for the roof.|Someone signed it “Seat Twelve.”','Seat Twelve just bought the whole back row.|How many seats does one person need?','The bank sent a photographer.|They only wanted a picture of us.','I recognize that envelope.|It came from the old movie club.','The theater across the street just turned its sign on.|It says “Look up.”','They painted a heart on our roof.|It’s a seating chart.','All these names under the seats…|They’re the people who met here.'],
  ending:'The audience bought the roof. You can stop pretending now.|I stopped three summers ago.',cliff:'The new owner wants to meet us.|Why is your ex getting out of that elevator?'
 },
 {
  genre:'Kitchen satire',ink:['#be5639','#a14567','#a66d2b'],set:'Live pastry studio',looks:[28,52],mood:['confident','tense','happy'],
  titles:['Whisk Business','Proof of Life','Piece of Cake','Bake It or Fake It','The Last Crumb','Flour Hour','Sugar Rush Hour','Glaze of Glory','The Great Plate','Just Desserts','The Final Fork','Hot Mess Express'],
  hook:'A pastry rookie and a washed-up host have one live broadcast to prove that the judges know what they’re eating.',
  opening:'Welcome back. Today’s secret ingredient is…|Rent. If we don’t win, we’re moving into the freezer.',
  cards:[
   'The blind test|Our judge just gave a perfect ten to a sponge.|The lemon one?|The one from the sink.|That explains the clean finish.|Don’t tell him.|Too late. He wants the matching fork.|Let’s put it on the menu.|“Locally sourced. Served damp.”',
   'Rise and shine|Did you double the yeast?|I’m pretty sure I doubled the recipe.|That bun is holding the fridge shut.|Then why can I hear the fridge moving?|Call it a family portion.|A family just moved in.|We’re going to need a bigger oven.|We’re going to need a bigger county.',
   'Showstopper|That’s an exact copy of the judge’s house.|Every brick is a little biscuit.|Why is there a moving van outside?|I’m telling a story with icing.|Let’s eat the garage.|Start with the car. It’s a rental.|Is that my face in the window?|No spoilers. Wait for dessert.',
   'Secret recipe|Mom said this pie has five generations of history.|The bottom says “heat for eight minutes.”|I promised the audience a family secret.|I think we just found one.|Roll the tape.|Mom’s on line two. She wants royalties.|Hide the box.|Behind the other five generations?',
   'The substitution|The producer wants something light.|I made a meringue.|It just floated past camera two.|Do we get points for height?|Tie it to a spoon.|That was our last spoon.|Send it over to the judges.|An air traffic controller would like a word.',
   'Celebrity chef|Our mystery guest can’t taste anything.|That’s a problem on a cooking show.|He’s reviewing the sound instead.|Give him the crispiest thing we’ve got.|Here’s a cracker.|He called it “too loud in the middle.”|Try the soufflé.|Quiet. We’re listening to it fall.',
   'Tiebreaker|You wrote “salt” in the sugar bowl.|The other team keeps borrowing it.|They just thanked you on national TV.|What are they making?|Salted caramel.|I’ve trained them too well.|A documentary about us.|Make sure they get my good side.',
   'Birthday special|The sponsor wants a candle for every year on air.|We’ve only been on for six months.|They’re counting reruns.|Tell me we’re not doing all of them.|I called the fire marshal.|Great. He won season two.|I made one really big candle.|That explains the lighthouse complaint.'
  ],
  tags:['Somebody circled a name on the scorecard.|That’s the dishwasher.','The dishwasher just bought a suit.|I think it’s the judge’s size.','We have a note from the booth.|“Stop reading the cards.”','Look at the score. It’s already signed.|That’s last year’s date.','The winner’s speech is in my pocket.|You didn’t write that.','The trophy’s made of sugar.|And there’s a camera in it.','Who’s watching that camera?|The entire kitchen staff.'],
  ending:'The crew voted. The dishwasher wins.|Good. He’s the only one who tried everything.',cliff:'They’re replacing the host next week.|Why is there a picture of my fridge?'
 },
 {
  genre:'Ghost story',ink:['#625393','#396c74','#854766'],set:'The midnight lobby',looks:[40,59],mood:['worried','tense','sad'],
  titles:['Vacancy','Room Thirteen','Night Audit','Guests Only','Late Departure','The Violet Key','Do Not Disturb','The Still Hotel','Bell at Midnight','The Last Floor','The Unseen Guest','Housekeeping'],
  hook:'Two night clerks inherit a hotel where every ghost has a reservation and nobody remembers checking in.',
  opening:'Our first night alone. What’s the one house rule?|If the bell rings twice, don’t turn around.',
  cards:[
   'Wake-up call|Room six requested a wake-up call in 1951.|Tell them we’re sorry we missed it.|I did. They asked if the war was over.|What did you say?|I told them to come downstairs.|Somebody just put on the ballroom lights.|I left the line open.|Then who’s breathing in the receiver?',
   'The portrait|The guest in that portrait keeps looking at me.|Maybe she likes the new uniform.|There was a whole family in it yesterday.|Where did the others go?|Check the guest book.|They all signed in with wet paint.|I’ll cover the frame.|Wait. Now she’s pointing behind us.',
   'Turndown|Every bed upstairs is neatly made.|The rooms are empty.|There’s a warm spot on every pillow.|How long since you went up?|About ten minutes.|I watched you come back last Thursday.|I took the service stairs.|We had those sealed before you were born.',
   'Lost property|A guest lost her shadow at breakfast.|Did you check under the tables?|I found two. Both of them followed me back.|Which one belongs to her?|The one that’s waving.|Neither of us is waving, {name}.|Ask her to stand in the light.|She says she can’t. Not anymore.',
   'Fruit basket|The honeymoon suite wants fresh apples.|The honeymoon suite burned down.|The delivery boy says he left them on the piano.|Where is he now?|He sent me a picture.|There’s ash falling out of your phone.|He’s playing their wedding song.|I know that song. It never ends.',
   'A little longer|The lobby clock is running backward.|It does that when someone wants to stay.|How far back will it go?|Depends how happy they were.|Let’s give them an hour.|Why are you getting younger?|Stop the clock.|You first. I’ve forgotten how to move.',
   'The house band|I hear someone tuning a violin.|That’s just the wind in the pipes.|The wind just asked me to dance.|Whatever you do, don’t say yes.|I already did.|Then count to three. Don’t miss a step.|I asked for a different song.|Listen. It’s playing your mother’s lullaby.',
   'No luggage|The elevator keeps opening on the same empty floor.|The carpet has fresh footprints.|They go up the wall.|They’re spelling something, {name}.|It says “Go home.”|We live here.|Those are my shoes.|Look down. You’re not wearing any.'
  ],
  tags:['The bell just rang once.|Don’t breathe.','A key slid under the door.|It’s warm.','There’s a room number on it now.|Zero.','I found room zero on an old floor plan.|It’s right where we’re standing.','There’s writing under the carpet.|Our names.','The guest book’s open to a date in winter.|It’s the day we started.','The snow outside has stopped moving.|So have the hands of the clock.'],
  ending:'I remember checking in. We’re guests too.|Take my hand. This time we’re checking out.',cliff:'That’s the second bell.|Something behind us just said “Welcome back.”'
 },
 {
  genre:'Neon noir',ink:['#266995','#355692','#4f5f99'],set:'Last train downtown',looks:[41,66],mood:['focused','tense','worried'],
  titles:['Blue Line','Platform Six','Fare Evasion','Under the City','Last Stop West','The Quiet Car','No Return Fare','Three Minutes Late','Night Transfer','Eastbound','The Paper Trail','Track Changes'],
  hook:'A transit reporter and a conductor investigate the midnight train that the city insists it never built.',
  opening:'You said this line closed years ago.|It did. That’s why I brought you a ticket.',
  cards:[
   'Stop request|The driver stopped for a man who wasn’t there.|I found his ticket under the seat.|It’s punched for a station in the middle of the bay.|Before they flooded the old neighborhood.|Take me there.|On one condition. No names in the paper.|Run the story.|You know who owns the paper, right?',
   'The lost edition|Someone left tomorrow’s paper in the quiet car.|Read me the headline.|“Transit reporter wins award.”|Sounds like you’ve got work to do.|Who wrote it?|You did. That’s the strange part.|Look on the back.|An apology. A whole page of it.',
   'Paper route|Six riders. Six identical brown envelopes.|Maybe they’re all getting paid.|They all got off at city hall.|What’s in yours?|A map of the tunnels.|Hold it up to the light. There’s a second city.|A single blank page.|Wait for the rain. The letters are coming through.',
   'The whistle|The whistle is playing the same four notes.|That’s the old station jingle.|My father used it to call me home.|He drove this route, didn’t he?|Until the night it disappeared.|I think he’s calling you now.|He designed the timetable.|Then you know where the missing minute went.',
   'Window seat|I saw the mayor on the last train.|He swore he was out of town.|The reflection in his window was all wrong.|Show me the photo.|It’s daylight outside.|We’ve been looking at a movie set.|There’s no camera in the glass.|That picture was taken from inside the train.',
   'End of the line|The longest tunnel took us eighteen seconds.|It’s supposed to take eighteen minutes.|Where did the rest of the time go?|Check the passengers.|They’re all asleep.|Except that kid. He’s counting backward.|They’re reading yesterday’s paper.|That’s because we’re early. A whole day early.',
   'A familiar face|Do you know the woman at the ticket window?|She trained me on my first day.|She also trained your grandfather.|She must have stories.|She wants to trade one for a favor.|Tell her we’ll find the missing station.|She only told me her age.|Let me guess. Same as the city.',
   'Off the record|The last passenger recorded the whole trip.|Play it from the beginning.|You can hear people clapping at every stop.|They knew the route was closing.|Listen to the announcement.|That’s not a train. It’s an election rally.|Look at the ticket date.|The night the whole city voted to forget.'
  ],
  tags:['The station has a second exit.|No one’s used it in years.','I found a light on in the old newsroom.|Someone’s setting type.','The next edition is missing a photo.|There’s a space for us.','Someone’s paying for every ticket in cash.|All the bills have the same number.','The number’s an address.|It’s the old printing works.','The presses are running under the platform.|They’re printing tickets.','Look at the date on the next batch.|That’s tomorrow’s election.'],
  ending:'We printed the route on the front page.|By sunrise, half the city was waiting for the train.',cliff:'Your byline just appeared on the departure board.|What does it mean, “One way”?'
 },
 {
  genre:'Reality spoof',ink:['#2d8586','#137d98','#a55b73'],set:'Island villa',looks:[35,1],mood:['confident','happy','tense'],
  titles:['Paradise Pending','Poolside Politics','Vote Me Home','The Last Cabana','Please Stay Tuned','Hot Tub Summit','Island of Influence','Coconut Caucus','The Real Castaways','Palm Drama','Villa Secrets','Beach House Rules'],
  hook:'A reality contestant wants to be voted off the island. A producer needs one more week of spectacularly bad behavior.',
  opening:'I told you I came here for a free vacation.|Excellent. Say that again, but look betrayed.',
  cards:[
   'The challenge|The prize for winning is dinner with a mystery guest.|Can I take the cash?|No. The guest has already flown in.|Who is it?|Your accountant.|I’ll take the salad. He knows why.|The guy who wrote the rules.|Great. I have a few notes.',
   'Tribal brunch|Someone stole all the little umbrellas.|We’ll have to cancel brunch.|We can eat without decorations.|Those were the contestants’ microphones.|I heard a splash.|And now we have six hours of dolphin audio.|Check the bar.|The bartender just signed a podcast deal.',
   'The alliance|I started an alliance with the pool cleaner.|He’s not a contestant.|He knows where all the cameras are.|That makes him a producer.|Do we owe him money?|He owns the house. We owe him rent.|Can I vote him off?|Not until he finds my sunglasses.',
   'Message in a bottle|My message from home is a coupon.|That’s a very personal discount.|It’s for a completely different island.|Look at the expiration date.|Tomorrow.|Start swimming. We’ll get the drone.|Three seasons ago.|You were our fourth choice.',
   'Fan favorite|Why are there six cameras pointed at a lawn chair?|It’s our most popular contestant.|It hasn’t moved in weeks.|The audience finds that relatable.|Put it up for eviction.|You’re losing by twelve thousand votes.|Give it my good side.|It’s asking for a solo interview.',
   'Private time|I need one day without a camera in my face.|We can film it from very far away.|I said private.|Of course. We’ll blur the palm trees.|I’m taking the next boat.|You’ll love the captain. He does reunions.|I’ll hide in the pantry.|Wave to the cereal box.',
   'Final rosebud|The gardener got all the votes last night.|He gave everyone flowers.|I gave them flowers too.|You invoiced them afterward.|I’m a small business.|You’re also three weeks behind on watering.|I’ll refund the delivery fee.|Good. Here comes the gardener with your bill.',
   'Luxury suite|I won a night in the honeymoon suite.|Why the long face?|It’s the same room with a towel swan.|That’s a very expensive swan.|Does it come with a minibar?|No. It drank everything.|Send it back.|It has immunity until Tuesday.'
  ],
  tags:['Bad news. The audience loves you.|What if I get a job?','The audience sent a petition.|They want to adopt your suitcase.','Someone started a rival show next door.|That’s where our sound guy went.','That boat keeps circling the villa.|It’s our live studio audience.','They’ve been voting for a new host.|Is the chair still ahead?','The network is on the phone.|They want something more believable.','They want us to switch jobs.|You’re going to hate the paperwork.'],
  ending:'You won. Enjoy your all-inclusive trip.|Please tell me the prize isn’t this island.',cliff:'Good news. You’re going home.|Why is my house floating toward us?'
 }
];