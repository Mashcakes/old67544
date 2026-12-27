# Private routines change the rendered wardrobe, never the owned copy.
# As with rest, use the same pose and clock for the household and residents.
before(1889,part('routines123.js'))
edit(1889,'toilet:3.65,sink:2.35,soap:2.15,shower:4.25,shower2:4.4', 'toilet:4.41,sink:2.81,soap:2.15,shower:6.74,shower2:7.22')
edit(1889,'if(q.live)return liveLabel(q);',"if(q.live)return liveLabel(q);if(bath123(q.kind)||q.kind==='toilet'||q.wash123)return bathLabel123(q,v);")
edit(1889,'q.elapsed=Math.min(q.total,q.elapsed+dt);return 1', '''const prev=q.elapsed;q.elapsed=Math.min(q.total,q.elapsed+dt);
 if(a===p&&dt>0)routineCue123(q,prev/q.total,q.elapsed/q.total);return 1''')
edit(1889,"q.kind==='toilet'&&v>.79)return 'Flush';", "q.kind==='sink'&&q.option==='wash')return v<.28?'Soap up':v<.76?'Wash hands':'Rinse & dry';")
edit(1889,"if(u>.78){kind='flush';if(!bend)tilt=.37*sin((u-.78)/.22*PI)}break;", "if(u>.715&&u<.856){kind='flush';if(!bend)tilt=.348*sin((u-.715)/.141*PI)}else if(u<.181||u>=.856){kind='adjust123';tilt+=.072*beat*sit}break;")
edit(1889,"case 'shower':aim(0,.072,PI-.27);y=.176*ease;tilt=.06*beat*ease;kind=u>.8?'dry':'shower';break;", """case 'shower':{
  const open=easeBody(portion(u,.029,.158))*easeBody(portion(1-u,.025,.156));
  aim(0,.032,PI-.159+.119*sin(2.8*t));y=.174*ease;tilt=(.074+.062*beat)*ease;roll=.043*sin(t*3.38)*ease;
  kind=open<.5?'adjust123':u>.791?'dry':u>.434&&u<.65?'wash123':'shower';eyesShut=u>.266&&u<.746;break
 }""")
edit(1889,"case 'shower2':aim(.39,0,-PI/2);chair(.34);tilt=-.25*sit;kind='bath';break;", "case 'shower2':aim(.39,0,-PI/2);chair(.34);tilt=(-.235+.034*beat)*sit;kind=u<.086?'adjust123':u>.85?'dry':'bath';eyesShut=u>.26&&u<.752;break;")
edit(1889,"case 'vanity':if(f?.prop==='stylist'){aim(-.60,.429);chair(.68)}break;", "case 'vanity':if(f?.prop==='stylist'){aim(-.60,.429);chair(.68)}else if(q.wash123){aim(-.31,.948);kind=u<.39?'face':u<.76?'vanity':'check123';tilt=.062*sit;roll=.052*sin(t*4)}break;")
edit(1889,"case 'seated':case 'standing':case 'rest':case 'flush':case 'heatPack':case 'bath':{", """case 'adjust123':elbow=[side*.352,1.09+y,.026];hand=[side*(.221+.032*b),y+.994+.053*c,-.128];break;
 case 'wash123':elbow=[side*.359,1.276+y,-.246];hand=[-side*(.085+.096*b),y+1.247+.098*c*s,-.227];prop='foam';break;
 case 'check123':elbow=[side*.34,1.065+y,-.103];hand=s>0?[.12,1.479+y+.051*b,-.246]:[-.224,y+.942,-.151];break;
 case 'seated':case 'standing':case 'rest':case 'flush':case 'heatPack':case 'bath':{""")
edit(1889,"[s*.092,1.525+s*.074*b,-.208]", "[s*.108,1.525+y+s*.074*b,-.208]")
edit(1889,"if(act==='flush'&&s>0)hand=m?.bend?[side*.26,1.044+y,.19]:[.166,1.044,-.632]", "if(act==='flush'&&s>0)hand=m?.bend?[side*.229,1.209+y,.354]:[.166,.954,-.694]")
edit(1889,"if(tieBack)f.hair=washing?14:7;", "if(tieBack)f.hair=washing?14:7;\n dress123(a,f,m,q);")
edit(1889,"washing=['shower','dry','bath'].includes(m.kind)","washing=bath123(q.kind)||['shower','dry','bath'].includes(m.kind)")
edit(1889,'relax=quiet||',"relax=quiet||q.kind==='toilet'||q.wash123||")
edit(1889,"if(['mirror','vanity'].includes(f.k))html+=glassLink122(f);", "if(['mirror','vanity'].includes(f.k))html+=glassLink122(f);if(f.k==='vanity'&&!f.prop)html+=vanityLinks123(f);")
edit(1889,"if(k==='shower'){\n  box(0,2.202", "if(k==='toilet')privacy123(m);\n else if(k==='shower'){\n  box(0,2.202")
edit(1889,"box(x,.185,.505,.111,1.25,.043,i%2?'#568e95':'#71a9a7');box(x,1.315,.53,.109,.047,.013,'#e4cfaa');link([x,1.435,.507],[x,2.2,.469],.008,'#a9bec1')", "box(x,.185,.505+.019*(i%2),.113,1.442,.039,i%2?'#50878b':'#71a9a7');box(x,1.469,.542,.113,.047,.013,'#efdbc3');link([x,1.627,.507],[x,2.2,.469],.008,'#a9bec1')")
edit(1889,'if(m.u<.8)for(let i=0;i<14;i++)', 'towelRack123(m);if(m.u>.16&&m.u<.79)for(let i=0;i<14;i++)')
edit(2554,'if(!pose?.band101&&!riding&&!swim&&!seated', 'if(!f.private123&&!pose?.band101&&!riding&&!swim&&!seated')
edit(2554,'if(!simple&&!seated&&!swim)fabricMark79', 'if(!f.spa123&&!simple&&!seated&&!swim)fabricMark79')
edit(2554,'if(!simple&&!swim)finish97', 'if(!f.spa123&&!simple&&!swim)finish97')
edit(2554,'if(!preview&&!simple)expectingShape(f,waist,wide,topColor);', '''if(f.spa123)wrap123(f,hip,waist,wide,should,shoulder,seated);
 if(!preview&&!simple)expectingShape(f,waist,wide,topColor);''')
edit(2554,'if(poseLift){heelMesh', "if(f.spa123){oval(foot[0],foot[1]-.05,foot[2]-.058,.092*wide,.061,.153,skin,8);continue}\n  if(poseLift){heelMesh")
edit(1551,'<h2>Camera</h2>', '<h2>Getting ready</h2><p>Clothes and accessories are set aside automatically during bathing. Bathroom visits include washing up. At a home vanity, choose a light for the mirror, restock the tray with cleanser and balm, or do a complete skincare routine.</p><h2>Camera</h2>')