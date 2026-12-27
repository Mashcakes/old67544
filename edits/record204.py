"""Optional local asset bake. As for takes81, only the compressed dialogue and
its byte ranges ship. No model, API, or network voices are required to play.
Pass the two Kokoro 1.0 files and one of: booth, ads, dead, library, pack.
"""
from pathlib import Path
import sys, json, hashlib, subprocess
import numpy as np, lameenc
import onnxruntime as ort
from kokoro_onnx import Kokoro

model,voices,part=sys.argv[1:4]
cache=Path('.tmp/dub204');cache.mkdir(parents=True,exist_ok=True)
people={'Nina':'af_heart','Dean':'am_michael','Cara':'af_nova','Sam':'am_echo','Val':'af_kore','Ana':'af_bella','Luis':'am_eric','Lenny':'am_puck','Maya':'af_sarah','Jo':'af_alloy','Ellis':'am_fenrir','Oscar':'am_liam'}
# Keep station reads separate from the actual temperature, forecast and wire.
booth={
 'hello':[
 ('Nina','Hey, Palmera. You’re on Open Lines. I’m Nina.'),('Dean','And I’m Dean. Before we pick up, a little news from around town.'),
 ('Dean','From the little room over the parking lot, this is Open Lines.'),('Nina','I can see my car from here. I think that’s a ticket.'),
 ('Nina','Ninety point three. Let’s take a look out the studio window.'),('Dean','Hang on. Let me move this plant.'),
 ('Dean','Hey, you made it. Thanks for spending part of your day with us.'),('Nina','Nina and Dean here, at Palm FM.')],
 'Rain':[
 ('Nina','It’s raining. I can hear the gutters singing through the wall.'),('Dean','Oh, that’s me. Sorry.'),
 ('Dean','Rain all over my side of town. Did you bring a jacket?'),('Nina','Two. One for me and one for the seat on my bike.')],
 'Clouds':[
 ('Dean','Clouds over the studio. Pretty good light for a photo, actually.'),('Nina','You can use my good side. It’s the one behind the microphone.'),
 ('Nina','The sky’s gone gray. Where’d the sun go?'),('Dean','On a break. Excellent benefits up there.')],
 'Haze':[
 ('Nina','A bit hazy today. The skyline looks like an old postcard.'),('Dean','With a coffee stain, right down the middle.'),
 ('Dean','Pretty hazy out. Is that a tower or a ship?'),('Nina','That’s a fingerprint on the window.')],
 'Clear':[
 ('Nina','Not a cloud over the station. You can see all the way to the hills.'),('Dean','I can see a guy up there having a better day than me.'),
 ('Dean','Clear skies over Palmera. Nice day for a long lunch.'),('Nina','You took one. I did the last two shows by myself.')],
 'night':[
 ('Dean','The city lights are coming through clear tonight.'),('Nina','To everyone still on the clock, we see you.'),
 ('Nina','Look up when you get a second. Clear night, stars everywhere.'),('Dean','My daughter says that bright one is a plane. She’s usually right.')],
 'wire':[
 ('Dean','Here’s what we’ve been following at the city desk.'),('Nina','A quick update from our neighbors at the Daily Palm.'),
 ('Dean','A note from the newsroom before we get to the phones.'),('Nina','Let’s check in with the city desk.')],
 'notes':[
 ('Nina','Okay, tell me one good thing about your day.'),('Dean','You’re through. What’s happening in your corner of the city?'),
 ('Dean','Who’s been waiting the longest? Oh, here we go.'),('Nina','Line four, you’re up. Make me smile.'),
 ('Nina','We asked what made you stop and pay attention.'),('Dean','You know the deal. No names, no sponsors, just a little story.')],
 'Cars':[
 ('Lenny','I finally fixed the rattle in my car.'),('Dean','How much did that set you back?'),('Lenny','I took six spoons out of the glove box.'),('Nina','I have to ask. Where did you get six spoons?'),('Lenny','Nice try. I’m not going back to that diner.')],
 'Sports':[
 ('Cara','My dad took me to a game. First time in eleven years.'),('Nina','Did your side win?'),('Cara','No idea. We talked right through it.'),('Dean','That’s a pretty good game, if you ask me.'),('Cara','Yeah. We already got tickets for the next one.')],
 'Fashion':[
 ('Val','I found my old jacket in a thrift store. It still had my name in it.'),('Dean','Did you buy it back?'),('Val','Absolutely not. They’re charging more than I paid the first time.'),('Nina','Congratulations. You’re vintage.'),('Val','That’s exactly what the tag said!')],
 'Music':[
 ('Luis','Somebody downstairs keeps practicing the same four bars of piano.'),('Dean','Want to put in a request?'),('Luis','No. They got it right today. The whole building clapped.'),('Nina','Oh, I love that.'),('Luis','Now we’re all learning the next four.')],
 'Nature':[
 ('Ana','I saw a kingfisher on the river this morning.'),('Nina','Oh, the little blue one?'),('Ana','Yeah. Just me and him for a minute. I didn’t even reach for my phone.'),('Dean','I bet that felt good.'),('Ana','It did. I’m going back tomorrow.')],
 'Travel':[
 ('Sam','Took the bus to the end of the line, just to see what was out there.'),('Dean','And what was out there?'),('Sam','An incredible little bakery. And a very long walk home.'),('Nina','Last bus?'),('Sam','Last bus. First date. Somehow, we’re getting married.')],
 'Art':[
 ('Maya','There’s a kid at the pier drawing portraits for a dollar.'),('Nina','Did you get one?'),('Maya','Yeah. It’s a picture of a very tired pelican.'),('Dean','I bet you look great.'),('Maya','My mother recognized me immediately.')],
 'Books':[
 ('Oscar','Found a tiny love letter tucked in a library book.'),('Dean','Read it to us.'),('Oscar','No way. But I did turn it in at the desk.'),('Nina','You know somebody’s been looking for that.'),('Oscar','They were. For about thirty years, apparently.')],
 'Games':[
 ('Jo','My little sister beat me at the arcade again.'),('Nina','What’s the score now?'),('Jo','She’s up by forty games. I taught her everything.'),('Dean','And what did she teach you?'),('Jo','Humility. At a quarter a lesson.')],
 'Cooking':[
 ('Ellis','I made my grandma’s soup. Finally tastes right.'),('Nina','What were you missing?'),('Ellis','Time. She used to call me while it simmered.'),('Dean','So who’d you call today?'),('Ellis','You guys. Thanks for picking up.')],
 'close':[
 ('Dean','Stay right there. We’ll be back after the music.'),('Nina','That’s our town. More after this.'),('Dean','Keep us company. You’re listening to Open Lines.'),('Nina','Save that thought. Let me get the next caller up.')],
 'drive':[
 ('Nina','Here’s something for everybody taking the long way home.'),('Dean','If you know this one, take the harmony. I’ve got the rest.'),('Maya','All right, let’s get into something a little different.'),('Sam','This is the one I wanted to play you. Listen to the bass.'),
 ('Val','For the night shift, the early shift, and everybody in between.'),('Lenny','Hey, good to have you with us. Here’s a favorite of mine.'),('Ana','Traffic’s moving a little slow. Let’s make it sound good.'),('Luis','Turn this up a little. You’ll thank me in about ten seconds.')]
}
spots=[
 ('cafe','The first sip','Maya','Cedar Coffee. We know your order, even before you do.'),
 ('cafe','Take a minute','Sam','Big day? Start small. Pull up a chair at Cedar Coffee.'),
 ('diner','Breakfast together','Dean','At Sunrise Diner, nobody needs an excuse to order pancakes.'),
 ('diner','Your usual?','Cara','Save room for the pie. We’ll save you a booth at Sunrise Diner.'),
 ('outfit','Wear it out','Val','Found your new favorite jacket? Try it on at Coast Threads.'),
 ('laundry','Take a load off','Lenny','No clean socks? Happens to the best of us. Spin Cycle Laundry.'),
 ('theater','See it together','Ana','Turn off your phone. Lose track of time. Orchid Theater.'),
 ('orchard','Fresh off the tree','Luis','Pick up something fresh for the ride home. Orchard Farm Stand.'),
 ('motel','One more night','Jo','One pillow, two pillows, or the whole pile. Blue Hour Motel.'),
 ('library','Bring a little curiosity','Oscar','Your next great adventure is on the shelf at Palmera Library.'),
 ('gym','Your own pace','Ellis','Everybody has a first day. Make it today at Iron Tide Gym.'),
 ('airwave','Open Lines · 90.3','Nina','It’s your town. Let’s talk about it. Open Lines, on ninety point three.'),
 ('pier','Keep the coast clean','Cara','The pier belongs to all of us. Leave only footprints, Palmera.'),
 ('college','Make a start','Oscar','Not sure where to start? Take a walk around Westgate University.')]
# Recorded as whole sentences, not concatenated words. Each fixed production
# uses its credited performer even if other households view the same episode.
roles=[['af_kore','am_echo'],['af_bella','af_sarah'],['am_puck','am_eric'],['af_heart','am_onyx']]
vault=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(eval(require('fs').readFileSync('edits/vault189.js','utf8')+'\\n;vault189')))"],text=True))
dubs={}
for i,f in enumerate(vault):
 for lead,role in zip(f['cast'],roles[i]):
  people[lead[0]]=role;dubs[lead[0]]=[]
 for scene in f['scenes']:
  for s in (scene[3:6]+scene[6:7],scene[3:6]+scene[7:8]):
   for j,line in enumerate('|'.join(s).split('|')):
    name=f['cast'][j%2][0]
    if line not in dubs[name]:dubs[name].append(line)

def file(name,line):return cache/(hashlib.sha256((people[name]+line).encode()).hexdigest()+'.mp3')
if part!='pack':
 opt=ort.SessionOptions();opt.intra_op_num_threads=2;opt.inter_op_num_threads=1;opt.log_severity_level=3
 k=Kokoro.from_session(ort.InferenceSession(model,sess_options=opt,providers=['CPUExecutionProvider']),voices)
 n=0
 def record(name,line):
  global n
  path=file(name,line)
  if path.exists():return
  text=line.replace('’',"'").replace('…','...').replace('·',',').replace(' FM',' F M')
  speed=1.035 if name in ['Nina','Len Howard','Lenny','Rio Vega'] else .972 if name in ['Cal West','Rae Dawson','Kaya Solis'] else 1.01
  x,hz=k.create(text,voice=people[name],speed=speed,lang='en-us')
  assert hz==24000 and len(x)>hz*.18 and np.isfinite(x).all(),line
  sig=np.where(np.abs(x)>.006)[0];x=x[max(0,sig[0]-940):sig[-1]+2250];x=x-x.mean();x=np.tanh(x*(.136/(1e-6+np.sqrt(np.mean(x*x)))))*.88
  x[:88]*=np.linspace(0,1,88);x[-192:]*=np.linspace(1,0,192)
  enc=lameenc.Encoder();enc.set_bit_rate(48);enc.set_in_sample_rate(hz);enc.set_channels(1);enc.set_quality(2)
  path.write_bytes(enc.encode((x*32767).astype('<i2').tobytes())+enc.flush());n+=1
  if not n%20:print(part,n,flush=True)
 if part=='booth':
  for cues in booth.values():
   for t in cues:record(*t)
 elif part=='ads':
  for row in spots:record(*row[2:])
 elif part in ('dead','library'):
  for i,(name,lines) in enumerate(dubs.items()):
   if (part=='dead')==(i<2):
    for line in lines:record(name,line)
 print('New takes:',n)
else:
 audio=bytearray()
 def take(name,line):
  data=file(name,line).read_bytes();loc=len(audio);audio.extend(data)
  return [name,line,loc,len(data),round(len(data)/6000,4),1]
 obj={'studio':{k:[take(*t) for t in row] for k,row in booth.items()},'spots':[[a,b,take(c,d)] for a,b,c,d in spots], 'dubs':{name:{line:take(name,line)[2:5] for line in lines} for name,lines in dubs.items()}}
 Path('edits/cast204.json').write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':')))
 Path('public/palmera-cast.mp3').write_bytes(audio);print('Packed',len(audio),'bytes,',round(len(audio)/6000),'seconds')
