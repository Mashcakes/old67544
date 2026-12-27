"""Optional offline build tool, like radioTakes81.py. No engine or model is
shipped. Render a pair of synthetic English unit banks for devices with no
local voices. Arguments: Kokoro 1.0 quantized ONNX, voices-v1.0.bin, work dir,
then 0, 1 or pack. Use the game assembled through stage 131 for the vocabulary.
"""
from pathlib import Path
import sys,re,json,collections
import numpy as np, lameenc

work=Path(sys.argv[3]);work.mkdir(exist_ok=True,parents=True)
phrases='''Good morning, Palmera. It’s good to be home.
Welcome aboard.
Stand clear of the closing doors.
This is the last stop.
Transfer here.
Next stop.
Civic Center.
Westgate.
Orchard Hill.
Westgate Campus.
Vista Heights.
Northgate.
Coral Bluffs.
Little Sol.
Cannery Point.
Cypress Ridge.
Palm Junction.
West Yards.
Laurel Park.
Salt Creek.
Meridian Heights.
Willow Point.
Founders Row.
Westhaven.
North Quay.
Monarch Hills.
Liberty Heights.
Motor Mile.
Hello!
Hi, I’m
How are you?
See you around.
Talk soon.
You too.
It's good to see you. How's your day going?
What's new with you?
What have you been into lately?
Take your time. I'm here.
I'd like to keep things friendly.
I could've handled that better. I'm sorry.
Could we exchange numbers?
Maybe another time.
Want to get together sometime?
How's it going here?
That sounds like my kind of day!
I could use a little company too.
That's okay.
No worries.
I hear you.
What do you mean?
Not today, please.
Can we talk later?
I just need some space.
We can talk later.
Okay. Take care.'''.splitlines()
clean=lambda t:t.replace('’',"'").lower()
words=lambda s:re.findall(r"[a-z]+(?:'[a-z]+)?",clean(s))
extra='''zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand dollars percent tonight week tomorrow hour minutes late news station rail line metro train bus city beach park school college work home game ticket local good morning evening welcome high tide new tomorrow now player palmera red gold blue palm river west east south north car first last score mayor team report district weather water clear hot rain sunny warm people career practice store road time help here ambulance dinner coffee food music heard way glad meet today nia kai ivy mina congratulations uh oh mmm yes no talk hi go okay hey yeah sorry thanks really friend friends off tired party sorry lost small other hope often always free could next waiting sure never want nice sure joke true think work job day fine you're how's going meeting favorite who where tell together too secrets floor please sir miss bar job leave clean outside picture thank shopping tell monday tuesday wednesday thursday friday saturday sunday drive driving training play working just someone yesterday sometime few hour sounds feel steps new story answer minute day make busy better guess understand coffee much hear important move listen maybe didn't haven't we'd that's another nice because birthday quickly things next door still through nice into live later love never saw dinner good fine already dinner little everybody smile camera light help family school topic have something drink walk eat later front goodbye talk tomorrow people okay need together thinking ready coffee down street'''

def save(o,f):Path(f).write_text(json.dumps(o,ensure_ascii=False,separators=(',',':')))
if sys.argv[4]=='pack':
 out=bytearray();rows=[]
 for i in (0,1):
  r=json.loads((work/f'{i}.json').read_text());data=(work/f'{i}.mp3').read_bytes();r['file']=[len(out),len(data)];out.extend(data);rows.append(r)
 Path('public/palmera-speech.mp3').write_bytes(out);save({'lex':json.loads((work/'lex.json').read_text()),'banks':rows},'edits/spoken132.json');print('Audio bytes',len(out));sys.exit()
import onnx,onnxruntime as ort
from kokoro_onnx import Kokoro
# The regular waveform-only graph also computes per-phone alignment; expose
# it as a build-time output to avoid guessing at syllable boundaries.
model=onnx.load(sys.argv[1]);model.graph.output.append(onnx.helper.make_tensor_value_info('/encoder/Clip_output_0',onnx.TensorProto.FLOAT,None))
opts=ort.SessionOptions();opts.intra_op_num_threads=2;opts.inter_op_num_threads=1
timed=work/'timed.onnx';onnx.save(model,timed);del model
s=ort.InferenceSession(str(timed),opts,providers=['CPUExecutionProvider'])
k=Kokoro.from_session(s,sys.argv[2]);num=int(sys.argv[4]);artist=['am_michael','af_heart'][num]
def ph(w):return k.tokenizer.phonemize(w if w!='i' else 'I',lang='en-us')
def ipa(p):return re.sub('[^a-zɜɾɐɛɚæŋɑʃʊəðɡɪɔɬɒʒθʌɹɝʔ]', '',p.replace('ɐ','ə').replace('ɾ','d').replace('ɡ','g').replace('ɹ','r').replace('ᵊ','ə').replace('ɜ','ɚ'))
if not (work/'dictionary.json').exists():
 g=Path('palmera.html').read_text();bank=collections.Counter()
 for code in [g]+[Path('edits/'+f+'.js').read_text() for f in ['openDialogue','voices65','stories113','slate69','cityScenes','newsroom100','press111','workingDay','cityJobs','meetups','social','wellnessDay']]:
  for quote in re.findall(r"'([A-Za-z][A-Za-z .?!,\-’|]+)'",code):
   if ' ' in quote and len(quote)>8:bank.update(words(quote))
 bank.update(words(extra)*10);bank.update(words(' '.join(phrases))*5)
 d={w:ph(w) for w,_ in bank.most_common(6300) if len(w)<18};d={w:p for w,p in d.items() if len(ipa(p)) and ' ' not in p and len(k.tokenizer.tokenize(p))==len(p)}
 save(d,work/'dictionary.json');save({w:ipa(p) for w,p in d.items()},work/'lex.json')
else:d=json.loads((work/'dictionary.json').read_text())
# Supplement very common words with a small set maximizing phone-pair
# coverage. Less frequent words can reuse neighboring voiced transitions.
base=list(d)[:416];pairs=lambda w:set(zip(ipa(d[w]),ipa(d[w])[1:]));used=set().union(*(pairs(w) for w in base));rest={w:pairs(w) for w in list(d)[416:3200] if len(w)<10}
for i in range(66):
 w=max(rest,key=lambda w:len(rest[w]-used));base.append(w);used|=rest.pop(w)
base=sorted(set(base),key=lambda v:(len(v)%4,v[-1],v));rate=24000;pieces=[];indices={};clips={};cursor=0

def render(p):
 t=k.tokenizer.tokenize(p);assert len(t)==len(p),(p,len(p),len(t));cache=work/(artist+'_'+str(len(pieces))+'.npz')
 if cache.exists():
  raw=np.load(cache)
  if raw['p']==p:return raw['wave'],raw['at']
 x,b=s.run(None,{'input_ids':np.array([[0,*t,0]],dtype=np.int64),'style':k._style_for(k.voices[artist],len(t)),'speed':np.array([1.075],dtype=np.float32)})
 wave=x.ravel();at=np.cumsum(b.ravel().astype(int))*600;assert at[-1]==len(wave)
 np.savez(cache,p=p,wave=wave,at=at);return wave,at

def append(wave):
 global cursor
 wave=wave-wave.mean();wave=np.tanh(wave*.129/np.sqrt(np.mean(wave*wave)+.0000002));wave[:160]*=np.linspace(0,1,160);wave[-200:]*=np.linspace(1,0,200);pieces.append(np.pad(wave,(0,600)));cursor+=len(wave)+600

def token(w,p,a):
 # Keep stress on the following vowel and length on the preceding one.
 cuts=[int(a[0])];acc=''
 for j,c in enumerate(p):
  if not ipa(c):
   if c=='ː':cuts[-1]=int(a[j+1]);
   continue
  acc+=ipa(c);cuts.append(int(a[j+1]))
 if len(cuts)>1 and w in d and ipa(d[w])==acc and w not in indices:indices[w]=cuts
for q in range(0,len(phrases),4):
 rows=phrases[q:q+4];p=' '.join(ph(t.replace('’',"'")) for t in rows);wave,at=render(p);a=0
 for text in rows:
  chunk=ph(text.replace('’',"'"));b=a+len(chunk);clips[' '.join(words(text))]=[cursor+max(int(at[a])-1160,0),cursor+min(len(wave),int(at[b])+1600)];a=b+1
 append(wave)
print(artist,'phrases',len(clips),cursor//rate,flush=True)
for j in range(0,len(base),24):
 items=base[j:j+24];p='';chunks=[]
 for idx,w in enumerate(items):
  if idx:p+=', ' if idx%6==0 else ' '
  chunks.append((len(p),w));p+=d[w]
 wave,at=render(p+'.')
 for start,w in chunks:token(w,d[w],at[start:start+len(d[w])+1]+cursor)
 append(wave)
 if j%120==0:print(artist,len(indices),cursor//rate,flush=True)
enc=lameenc.Encoder();enc.set_bit_rate(40);enc.set_in_sample_rate(rate);enc.set_channels(1);enc.set_quality(2)
raw=enc.encode((np.concatenate(pieces)*32767).astype('<i2').tobytes())+enc.flush();(work/f'{num}.mp3').write_bytes(raw);save({'words':indices,'phrases':clips},work/f'{num}.json');print(artist,cursor/rate,len(raw),len(used),flush=True)
