# No detached props floating in the scene. Each fitting is drawn in its own
# tile frame in the room, software renderer, annex and reflected pass.
before(2649,part('plumbing330.js'))
edit(2689,"accent=(location200||L[p.lot]).col;", "accent=(location200||L[p.lot])?.col||'#61939b';")
edit(2652,'if(interiorProp(f,w,z,c,location200)){tr();return}', '''if(interiorProp(f,w,z,c,location200)){tr();return}
if(!f.prop&&k==='sink'){
 const en=basin329(f);if(!location200&&!en&&!washroomFixtures.includes(f)&&(p.lot===homeId()||residential186()))cabinet199(f,pos,k,w,z);
 bowl330(f,en);tr();return
}
if(k==='shower2'){tub330(f,c);tr();return}''')
# Remove superseded kitchen block and duplicate curtain.
section(2649," }else if(k==='sink'){\n  for(const s of [-1,1]){\n   box(s*w*.242", " }else if(k==='stove'){", '')
section(2649," }else if(k==='shower'){\n  box(0,2.217", " }else if(k==='desk'){", '')
line(2657,"}else if(k==='shower')stall330(f,w,z,c);")
line(2658,"else if(k==='toilet')commode330(f);")
line(2662,"}else if(k==='stove'){")
line(2663,"box(0,.04,0,w,.86,z,c);box(0,.89,0,w+.04,.07,z+.04,'#e1d8c6');")
line(2665,'')
section(1889,'function bathroom245(m){','function folded245(', '')
section(1889,'function towelRack123(m){','function vanityLinks123(f){','')
section(1889,'function foam304(m){','function seat244(){',part('water330.js'))
section(1889," else if(k==='toilet')bathroom245(m);", " }else if(k==='stove'){", " else if(wet329(f)&&f.k!=='washer'){water330(m);")
edit(1889,"if(!f||m.ease<.32&&!bath123(m.action))return;", "if(!f||m.ease<.32&&!bath123(m.action)&&f.k!=='sink')return;")
edit(1889,'return {...mid,y,a:a.a+', 'return {...mid,cycle330:q.extra?.cycle330,y,a:a.a+')
edit(1889,"const offsets=FURN[f.k][2]===2?[-TILE/2,TILE/2]:[0];", "const offsets=f.k==='shower2'?[TILE/2,-TILE/2]:FURN[f.k][2]===2?[-TILE/2,TILE/2]:[0];")
edit(1889,"case 'shower2':aim(.39,0,-PI/2);chair(.34);tilt=(-.235+.034*beat)*sit;kind=u<.086?'adjust123':u>.85?'dry':'bath';eyesShut=u>.26&&u<.752;break;", """case 'shower2':{
  const inTub=easeBody(portion(Math.min(u,1.025-u),.178,.277));
  aim(.41,.017,-PI*.5*inTub);bend=inTub;drop=(.303/a.f.height-.805)*inTub;
  tilt=(-.199+.035*beat)*inTub;y=.083*Math.sin(ease*PI);
  kind=u<.112?'adjust123':u>.849?'dry':u<.243||u>.782?'packUp':'bath';eyesShut=u>.27&&u<.73;break
 }""")
edit(1889,'function bendLeg(m,s,knee,foot,hip){if(riderLeg(m,s,knee,foot))return;', '''function bendLeg(m,s,knee,foot,hip){if(riderLeg(m,s,knee,foot))return;
 if(m.action==='shower2'||m.action==='shower'){
  const deep=m.action==='shower2',step=cl(m.ease*1.34-(s<0?0:.34),0,1),lift=sin(PI*step)*(deep?.568:.203),v=m.bend;
  foot[2]+=(m.ease-step)*1.02*(1-v);foot[1]+=lift+(deep?.117:.012)*m.ease;
  knee[2]-=.148*lift;knee[1]+=lift*.62;
  if(deep){knee[1]=mix(knee[1],.542,v);knee[2]=mix(knee[2],-.382,v);foot[2]=mix(foot[2],-.789,v)}
  return
 }''')
edit(1889,"case 'piano':case 'teeth':case 'sink':case 'soap':case 'packUp':break;", "case 'sink':tilt=(.206+.021*beat)*sit;break;\n case 'piano':case 'teeth':case 'soap':case 'packUp':break;")
edit(1889,"1.107+s*.035*c,-.535+s*.066*b];prop='foam'", "1.055+s*.035*c,-.644+s*.066*b];prop=m.u>.22&&m.u<.742?'foam':''")
edit(1889,"const x=bath?-.469:.394,z=bath?(m.f.k==='shower2'?.754:.658):.602,y=bath?.689:.036;", "const x=bath?m.f.k==='shower2'?-.751:-.433:.394,z=bath?(m.f.k==='shower2'?.787:.719):.602,y=bath?.615:.036;")
