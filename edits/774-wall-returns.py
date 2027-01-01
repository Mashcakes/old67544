# Lay out connections in unrotated room space, then turn the local piece.
# A mirrored corner, a restroom and an edited wall use the same endpoints.
before(2423,part('joints774.js'))
region711("  box(0,.01,0,TILE,h,.156,coat);",' pocket303(f,pos,hi,h,coat,spec)', '''  plaster774(f,h,coat,trim);
  if(hi)panels303(f,coat,spec);
  return
 }
''')
unique690('box(0,.01,0,1.30,h,.164,paint);box(0,h-.067,0,1.301,.117,.202,spec.trim);box(0,.014,0,1.301,.145,.19,\'#345867\');', 'plaster774(f,h,paint,spec.trim,\'#345867\');')
unique690('  if(!side&&abs(f.i-5)===3){box(0,.009,-.365,.16,h,.736,paint);box(0,h-.067,-.37,.206,.115,.76,spec.trim)}','')
unique690(' flat(0,.027,0,TILE,.245,tint(wood,.86));',' reveal774(f,h,coat,trim);\n flat(0,.027,0,TILE,.245,tint(wood,.86));')
unique690('box(0,2.31,0,TILE,.733,.157,coat);','box(0,2.31,0,TILE,h-2.31,.16,coat);')
unique690('box(0,2.973,0,TILE,.088,.218,trim)','box(0,h-.055,0,TILE,.089,.22,trim)')
# Wainscot and switch plates must not remain hanging off a shortened wall.
unique690(' const mid=blend(coat,spec.trim,.33);',''' const mid=blend(coat,spec.trim,.33),shape=joint774(f,fs,.21);
 const part774=(x,y,z,width,height,depth,tint)=>{
  const lo=Math.max(shape.x-shape.w*.5,x-width*.5),hi=Math.min(shape.x+shape.w*.5,x+width*.5);
  if(hi>lo+.002)box((lo+hi)*.5,y,z,hi-lo,height,depth,tint)
 };''')
for i,s in enumerate(src):
 if 'function panels303(f,coat,spec){' in s:
  a=s.index('function panels303(f,coat,spec){');b=s.index('function counter303(',a)
  src[i]=s[:a]+s[a:b].replace('box(','part774(').replace('if(hi>lo+.002)part774(', 'if(hi>lo+.002)box(')+s[b:]
unique690("if(!location200&&f.wc381&&structure257(f)){stall381(f,pos);tr();return}","""if(!location200&&f.wc381&&structure257(f)){stall381(f,pos);tr();return}
if(!location200&&!f.prop&&k==='divider'&&!['station','county'].includes(p.lot)){divider774(f,c);tr();return}
if(!location200&&!f.prop&&(k==='wall'||k==='door')){partition199(f,pos);tr();return}""")
unique690(" if(k==='wall'||k==='door'){partition199(f,pos);tr();return}\n if(['fridge','stove'", " if(['fridge','stove'")
region711(" }else if(k==='divider'){\n  if(f.jot228", " }else if(k==='sofa'){\n  const lying", '')
# Let the front and rear own all four corners, but close the higher side
# when the camera takes the perpendicular wall down.
unique690('const width=(w-1.61)/2;for(const side of [-1,1])box(side*(width+1.61)/2,0,d*.5,width,high?3.02:.22,.15,col)', 'const width=(w+.15-1.61)/2;for(const side of [-1,1])box(side*(width+1.61)/2,0,d*.5,width,high?3.02:.22,.15,col)')
unique690('else box(0,0,s*d*.5,w,.22+(high?2.8:0),.15,col);','else box(0,0,s*d*.5,w+.15,.22+(high?2.8:0),.15,col);')
unique690('box(0,2.95,s*d*.5,w,.13,.27,tint(col,.75))', 'box(0,2.95,s*d*.5,w+.28,.13,.27,tint(col,.75))')
unique690('box(s*w*.5,0,0,.15,side?3.05:.22,d,col);if(side)box(s*w*.5,2.95,0,.28,.13,d,tint(col,.75))', 'rim774(w,d,s,side,col)')
unique690("if(k==='wall'||k==='door'||k==='divider')part=mid(f.r%2?5:26,f.r%2?26:5,k==='wall'?'#ede3d0':k==='door'?'#68d6ac':'#b78c70');", "if(structure257(f))part=symbol774(f,fs,rect);")
# Accurate sight checks without changing the saved grid or routing rules.
unique690('  const r=slim&&f.r%2?.118:w*TILE*.5-.044,t=slim&&!(f.r%2)?.118:d*TILE*.5-.044;', '''  const shape=slim?joint774(f,roomFurniture(),.194):null;
  if(slim)q[f.r%2?'z':'x']+=shape.shift;
  const r=slim?f.r%2?.097:shape.w/2:w*TILE*.5-.044,t=slim?f.r%2?shape.w/2:.097:d*TILE*.5-.044;''')
unique690(' h+=inspector759(id,items);if(!active)return h;', ' h+=inspector759(id,items)+inspection774(fs);if(!active)return h;')
