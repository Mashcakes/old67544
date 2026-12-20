"""Bake the existing catalog and TV fallback sheets from the game's renderer.
Run after assembly. This uses only local geometry, actors and scenes. No photos,
external requests or test hooks are added to either game build.
"""
import base64, io, sys
from pathlib import Path
from PIL import Image, ImageOps, ImageStat
from filmChecks import city, browser, pl, errors, openGame, sim

def read_frame(uri):
 assert uri.startswith('data:image/')
 im=Image.open(io.BytesIO(base64.b64decode(uri.split(',',1)[1]))).convert('RGB')
 assert sum(ImageStat.Stat(im).stddev)>18
 return im

def sheet(name,frames,n,w,h):
 result=Image.new('RGB',(w*n,h*(len(frames)//n)))
 for i,f in enumerate(frames):result.paste(ImageOps.fit(f,(w,h),Image.Resampling.LANCZOS),((i%n)*w,(i//n)*h))
 result.save('public/'+name+'.webp',quality=91,method=5)
 result.thumbnail((840,1024));result.save('.tmp/'+name+'239.jpg',quality=90);print(name,len(frames),flush=True)

def product(q):
 q('''window.catalog239=n=>{
  const a=[0,4,10,12,13,15,19,34].includes(n),drink=n===8||n===31,bowl=[6,16,23,24,25,26,29,32].includes(n);
  const bright=['#d8ac78','#de8656','#77a49a','#d98877','#698c9c','#71909b','#d69256','#59999c'];
  const wall=bright[(n*3)%8],s=a?.469:drink?.552:bowl?.281:.249;
  camera({x:0,y:s,z:0},(n%3>0?.354:-.416),a?.45:drink?.414:bowl?.765:.703,drink?2.297:2.106,2.29);
  filmLight56({id:2},true);lit=[1.095,1.056,1.025];night=.012;tr();
  box(0,-.17,0,12,.14,12,wall);box(0,-.2,-3.1,15,6,.1,tint(wall,.83));
  for(let j=-4;j<=4;j++){box(0,-.035,j*.762,9,.026,.75,tint(wall,1+.056*sin(7.881*j)))}
  const cloth=n%2?'#427678':'#aa5849';
  box(-1.47,-.002,0,1.21,.011,4,cloth);for(let i=0;i<3;i++)box(-.952-i*.058,.012,0,.021,.003,4,'#fff1ce');
  if(n!==34&&n!==35&&n!==12&&n!==15&&n!==13){
   link([.984,.009,-.334],[.942,.027,.641],.034,'#dee2d6',.061);oval(.989,.034,-.459,.103,.031,.172,'#e8e4db',8);
   cylinder(-.915,.013,-.856,.215,.374,'#e7cc8d',10,.25);disc(-.915,.39,-.856,.231,.231,'#dc802e');
   for(let j=0;j<3;j++)oval(.628+j*.125,.014,-.793-j*.041,.106,.026,.076,'#76a045',6)
  }
  disc(.035,-.005,.035,.88,.655,tint(wall,.834),16);disc(.032,-.003,.017,.716,.493,tint(wall,.693),16);
  stock239(n);tr();renderMeshes([finishMesh(true)])
 };window.shootArt239=eval('('+expose209.toString().replace('renderFilm43({live:{beacon:m}});','catalog239(m);')+')');''')
 images=[read_frame(q('shootArt239(%d)'%i)) for i in range(36)]
 assert len({im.tobytes() for im in images})>=34
 sheet('quickcart',images,4,384,256)

def beacon(q):
 q('''G.day=279;G.h=12;G.seed=65734;window.programs239={};for(let w=0;w<12;w++)for(const v of shelf189(w).all)programs239[picture189(v)]??=v.key;''')
 def snap(key,kind):return read_frame(q(f"expose209(negative209({key},'{kind}'))"))
 keys=[f'programs239[{i}]' for i in range(16)]
 sheet('beacon-art',[snap(key,'cover') for key in keys],4,720,480)
 stills=["'b0_1_%d'"%e for e in range(4)]+[keys[5],"'b0_2_2'","'b0_2_1'","'b0_5_1'","'b0_5_3'"]+keys[6:12]+[f"archiveKey189(0,{season},{ep})" for season in range(2) for ep in range(3)]+[f"archiveKey189(2,0,{e})" for e in range(3)]+[keys[15]]
 sheet('beacon-stills',[snap(key,'still') for key in stills],5,396,220)
 sheet('beacon-pier',[snap("'b0_1_1'",'guide')],1,1260,840)

def wallpaper():
 a=openGame((1536,1024),False,True)
 try:
  sim(a,'''reel.hold=true;window.wallShot239=(id,t)=>{cutScene(id);reel.time=t;reel.hold=true;cityFilm(performance.now());const c=document.createElement('canvas');c.width=1536;c.height=1024;const g=c.getContext('2d');for(let node of $('cinema').querySelectorAll('canvas'))g.drawImage(node,0,0,1536,1024);return c.toDataURL('image/jpeg',.969)}''')
  frames=[read_frame(sim(a,f'wallShot239({i},{t})')) for i,t in [(0,4),(0,20),(2,7),(5,12),(4,7),(6,3)]]
  if 'proof' in sys.argv:
   p=Image.new('RGB',(792,352))
   for j,v in enumerate(frames):p.paste(v.resize((264,176)),(j%3*264,j//3*176))
   p.save('.tmp/city239.jpg',quality=93)
  else:sheet('palmera',[frames[3]],1,1536,1024)
 finally:a.close()

if __name__=='__main__':
 Path('.tmp').mkdir(exist_ok=True)
 try:
  if len(sys.argv)==1 or 'paper' in sys.argv:wallpaper()
  if len(sys.argv)==1 or set(sys.argv)&{'food','tv'}:
   a,q=city((992,653));q('G.flags.traffic=G.flags.motives=G.flags.biology=false;trafficTick(.05);closeAll();')
   if len(sys.argv)==1 or 'food' in sys.argv:product(q)
   if len(sys.argv)==1 or 'tv' in sys.argv:beacon(q)
   assert not q('gl.getError()');a.close()
  assert not errors,errors
 finally:browser.close();pl.stop()
