"""Produce Palmera’s original spoken radio interludes, offline. Optional asset tooling,
not needed to play or build. Arguments: paths to the Kokoro 1.0 ONNX and voice bank.
The shipped game only uses the compressed audio and cue table, never a remote voice API.
"""
from pathlib import Path
import sys,json
from kokoro_onnx import Kokoro
import numpy as np
import onnxruntime as ort
import lameenc
speakers={'Nina':'af_heart','Dean':'am_michael','Ana':'af_bella','Lenny':'am_puck','Val':'af_kore','Luis':'am_eric','Cara':'af_nova','Sam':'am_echo'}
# Most music stations have a short call sign and a separate DJ link.
ids=[
 ('Nina','Ninety four point one. Palmera F M. Windows down, please.'),
 ('Lenny','This is Harbor Bass. Turn it up. Unless you’re in the library.'),
 ('Ana','Night Drive. Leave the city lights behind. I’ll keep you company.'),
 ('Val','Velvet House. It’s almost last call somewhere.'),
 ('Sam','Canyon Country. A little dust on every record.'),
 ('Luis','Westgate Radio. Run by students, powered by cold pizza.'),
 ('Cara','Sol Estéreo. Sending a little sunshine from the south pier.'),
 ('Dean','You’re on the Blue Line. Soul, jazz, and all the space between.'),
 ('Nina','Up next, a little local color. You heard it here before the coffee shop got hold of it.'),
 ('Lenny','Got a mix? Bring it to Palm F M. Don’t hand it to a guy in a van named Producer Dave.'),
 ('Ana','A slow one now for the last car across Canyon Bridge.'),
 ('Val','Shout out to everyone still dancing out on the patio. This one’s for you.'),
 ('Sam','If your car left you and your dog took the house, well, I think I’ve got your song.'),
 ('Luis','Turns out the dean actually listens. So, about yesterday. Sorry about that.'),
 ('Cara','I promised my little sister I’d play something she could dance to. Here goes.'),
 ('Dean','Settle in for another side. We found this one in a box under the desk.')]
shows=[
 ('The luxury median', [('Nina','Open Lines. I’m Nina. The city just approved housing on the freeway median.'),('Dean','It’s a gated community, Nina. On both sides.'),('Nina','Here’s Carl, one of the first tenants. Carl, how’s the commute?'),('Lenny','Great. My office is right across the street. I’ve been trying to get there since Tuesday.'),('Dean','The listing did say, easy access to traffic.'),('Nina','Join us after the break. Is a painted window legally a view?')]),
 ('Reserved for parking', [('Nina','This is Open Lines. Today, the parking shortage. We’ve got the city planner on line two.'),('Ana','I’m actually still outside the studio. Is that your spot with the little cone?'),('Dean','That’s our intern. He’s directing traffic.'),('Ana','Well, he’s doing a terrific job. We’re all going in circles.'),('Nina','You promised eight hundred new spaces.'),('Ana','And we delivered. Open the app, pinch to zoom, they’re all right there.')]),
 ('Tuition, plus tax', [('Dean','Westgate is offering a brand new degree in personal finance.'),('Nina','With us is the first graduate. Luis, what did you learn?'),('Luis','Never borrow forty thousand dollars to find out how interest works.'),('Dean','Very practical. And your plans for the summer?'),('Luis','I’m teaching the course.'),('Nina','Open Lines. Ninety point three. Our advice is free. Our mugs are twenty nine dollars.')]),
 ('Weather, by subscription', [('Nina','Welcome to Open Lines. Our forecast is brought to you by Clear Skies Premium.'),('Dean','Now, for only eight ninety nine a month, you get tomorrow’s weather today.'),('Cara','Hi. I’ve got the free plan and all it says is, look up.'),('Nina','Can you tell us what you see?'),('Cara','Water. Also, I think I just lost a contact lens.'),('Dean','And there’s your forecast. Back to you, Nina.')]),
 ('The stadium hot dog', [('Dean','We’re live at Union Stadium. Something historic just happened in the fourth quarter.'),('Nina','An upset? A record? Talk to me, Dean.'),('Dean','A fan has successfully purchased a hot dog without taking out a loan.'),('Val','I brought a coupon from nineteen ninety five. They had to call the manager.'),('Nina','What a comeback. How’s the game?'),('Dean','No idea. I’ve been in line since kickoff.')]),
 ('The quiet car', [('Nina','Open Lines asks, should there be a quiet car on every train?'),('Sam','I’m in one now, calling to say yes.'),('Dean','Sir, you’re on speaker. Can you turn down the radio?'),('Sam','Hang on. A woman’s trying to hand me a pair of headphones.'),('Nina','Take the hint, my friend.'),('Dean','We’ve lost him. That might be the first time this show has solved anything.')])]
if __name__=='__main__':
 opt=ort.SessionOptions();opt.intra_op_num_threads=2;opt.inter_op_num_threads=1
 k=Kokoro.from_session(ort.InferenceSession(sys.argv[1],sess_options=opt,providers=['CPUExecutionProvider']),sys.argv[2]);rate=24000;audio=bytearray();length=0;cache=Path('/tmp/takes81');cache.mkdir(exist_ok=True)
 def say(who,line):
  global length
  import hashlib
  fn=cache/(hashlib.sha256((who+line).encode()).hexdigest()+'.npy')
  if fn.is_file():x=np.load(fn)
  else:
   x,hz=k.create(line.replace('’',"'"),voice=speakers[who],speed=1.065 if who!='Sam' else 1.01,lang='en-us');assert hz==rate;np.save(fn,x)
  assert len(x)>rate*.48 and np.isfinite(x).all(),line
  x=np.tanh(x*(.122/(1e-6+np.sqrt(np.mean(x**2)))))*.83
  # Keep each take independently decodable. This avoids decoding a whole
  # radio library to uncompressed audio just to play one four-second link.
  enc=lameenc.Encoder();enc.set_bit_rate(48);enc.set_in_sample_rate(rate);enc.set_channels(1);enc.set_quality(2)
  raw=enc.encode((x*32767).astype('<i2').tobytes())+enc.flush()
  v=[who,line,len(audio),len(raw),round(len(x)/rate+.06,4)];audio.extend(raw);length+=len(x);return v
 d={'ids':[say(*cue) for cue in ids],'shows':[]}
 for title,rows in shows:
  d['shows'].append([title,[say(*cue) for cue in rows]]);print(title,round(length/rate,2),flush=True)
 Path('public/palmera-fm.mp3').write_bytes(audio);Path('edits/takes81.json').write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')))
