"""Offline instrument builder for the portable game. Supply the same Kokoro 1.0
model and voice bank as radioTakes81.py. Only the newly synthesized words ship.
WORLD retunes both banks to a known frequency with a sustained vowel at center.
"""
import sys,json,hashlib
from pathlib import Path
import numpy as np,pyworld as pw,lameenc,onnxruntime as ort
from kokoro_onnx import Kokoro
rate=24000
opt=ort.SessionOptions();opt.intra_op_num_threads=3;opt.inter_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession(sys.argv[1],sess_options=opt,providers=['CPUExecutionProvider']),sys.argv[2])
words=sorted({w.lower() for bank in json.loads(Path('edits/vocalLines103.json').read_text()) for v in bank[1:] for w in v.split()})
cache=Path('/tmp/palmera103');cache.mkdir(exist_ok=True);audio=[];index=0;lengths={}
for voice,midi in [('af_heart',61),('am_michael',49)]:
 hz=440*2**((midi-69)/12)
 for word in words:
  file=cache/(voice+'_'+word+'.npy');spoken={'i':'I','mmm':'Mmm','dum':'dumb','dee':'Dee','ooh':'Ooh','doo':'do','bah':'Bah','bass':'base'}.get(word,word.capitalize())
  if not file.exists():
   sig,sr=k.create(spoken+'.',voice=voice,speed=.93,lang='en-us');assert sr==rate
   np.save(file,sig)
  x=np.load(file).astype(float);x-=np.mean(x)
  f,t=pw.dio(x,rate,f0_floor=65,f0_ceil=450);f=pw.stonemask(x,f,t,rate)
  sp=pw.cheaptrick(x,f,t,rate);ap=pw.d4c(x,f,t,rate)
  use=np.flatnonzero(f>30)
  if len(use)<7:raise RuntimeError((word,voice,len(use)))
  rp=sp[:,2:70].sum(axis=1);mid=use[np.argmax(np.convolve(rp,np.ones(6),'same')[use])];mid=int(np.clip(mid,use[0]+3,use[-1]-3))
  keep=use[(use>=mid-13)&(use<=mid+13)];l,r=int(keep[0]),int(keep[-1]);
  valid=np.flatnonzero(abs(x)>.009*abs(x).max());start=max(0,min(l-2,int(valid[0]/120)-3));end=max(min(len(f)-1,int(valid[-1]/120)+3),r)
  # Compress the plosives less than the body, sustain the strongest vowel.
  t0=min(23,l-start);t1=min(26,end-r);n=116
  q=np.interp(np.arange(n),[0,t0,58,n-1-t1,n-1],[start,l,mid,r,end]);s=q.astype(int).clip(0,len(t)-2)
  def stretch(a):return np.ascontiguousarray(a[s]+(a[s+1]-a[s])*(q-s)[:,None])
  vf=np.where(f[np.rint(q).astype(int)]>0,hz,0).astype(float)
  y=pw.synthesize(vf,stretch(sp),stretch(ap),rate);y-=y.mean();y=np.tanh(y*(.21/(1.e-9+np.sqrt(np.mean(y**2)))))*.9
  y[:220]*=np.linspace(0,1,220);y[-330:]*=np.linspace(1,0,330)
  assert np.isfinite(y).all() and y.max()>.06
  if word not in lengths:lengths[word]=[]
  lengths[word].append(index);audio.extend([y,np.zeros(1344)]);index+=len(y)+1344
 print(voice,len(words),round(index/rate,2),flush=True)
enc=lameenc.Encoder();enc.set_bit_rate(56);enc.set_in_sample_rate(rate);enc.set_channels(1);enc.set_quality(2)
raw=enc.encode((np.concatenate(audio)*32767).astype('<i2').tobytes())+enc.flush()
Path('public/palmera-vox.mp3').write_bytes(raw);Path('edits/vox103.json').write_text(json.dumps(lengths,separators=(',',':')))
print('Words',len(words),'bank bytes',len(raw))
