# New cuts append to shop and rack IDs. Preserve the seeded driver catalogue
# so the omission of unchanged drivers from a save stays deterministic.
edit(816,'const styleGoods=', '''wardrobe.push(['Riverside chore jacket','Unisex',67],['Contrast polo & pleated midi','Female',59],['Dinner jacket & bow tie','Male',119],['Club quarter-zip & running shorts','Unisex',46]);
hairNames.push('Swept undercut','Low braided knot','Feathered bob','Round twist-out');
adornments.push(['Silver locket',38],['Silk neckerchief',26]);wristItems.push(['Steel field watch',69]);
const styleGoods=''')
edit(811,'function outfitsFor(g){','function outfitsFor(g,legacy=false){')
edit(811,'i>32&&i<70','i>32&&i<70||!legacy&&i>=74')
edit(2842,'pickSeed(rr,outfitsFor(g))','pickSeed(rr,outfitsFor(g,true))')
edit(1506,'Math.random()<.32)hair=pick([10,11,12,13,14,15])','Math.random()<.38)hair=pick(hairNames.slice(11).map((_,i)=>i+10))')
edit(816,'.316,.368][f.hair]', '.316,.368,.274,.247,.255,.324][f.hair]')
edit(816,'if(h>=24)seasonHair','if(h>=30)salon148(f,y,sw,simple);else if(h>=24)seasonHair')
edit(2617,'18,26,29].includes(h)','18,26,29,33].includes(h)')
edit(2617,'23,24,25,27].includes(h)','23,24,25,28,31,32].includes(h)')
edit(1654,',43,46,48,52].includes(f.look)',',43,46,48,52,76].includes(f.look)')
edit(1654,',70,71,72,73].includes(f.look)',',70,71,72,73,77].includes(f.look)')
for n in [1650,1535]:edit(n,',43,46,47,49,52].includes',',43,46,47,49,52,74,76].includes')
before(2554,part('cut148.js'))
edit(2554,'has(7,19,29,37,50,64)','has(7,19,29,37,50,64,75)')
edit(2554,'58:.386,64:.31}', '58:.386,64:.31,75:.426}')
edit(2554,'has(7,12,19,27,37,44,50)','has(7,12,19,27,37,44,50,75)')
edit(2554,'67,70,71,72,73)','67,70,71,72,73,77)')
edit(2554,'69,70,71,73),sleeveless','69,70,71,73,75),sleeveless')
edit(2554,'if(lk>=70)swimKit', 'if(lk>=74)top148(f,should,waist,waistW,shoulder,wide,simple);else if(lk>=70)swimKit')
# Torso and attached details go through the same transform. Hands, legs and
# the face are not pulled forward by a fitted top. Keep the soles planted.
edit(2300,'if(z<-.045&&h>.916&&h<1.421)', 'if(m.top148&&z<-.045&&h>.916&&h<1.421)')
edit(2300,'Math.max(0,abs(x)-.28)*9', 'Math.max(0,abs(x)-.413)*8')
edit(2300,'y+=m.length*Math.min((h-.1)*1.39,(1.485-h)*1.52)', 'if(h>.236)y+=m.length*Math.min((h-.236)*1.73,(1.485-h)*1.52)')
edit(2554,'const front=-.17,topColor=', 'form.top148=true;const front=-.17,topColor=')
section(2554,' tapered(0,top0,0,waistW*2.05', ' if(skirt&&!seated){', ''' if(!simple)bodice148(top0,waistW,shoulder,should,bodyDepth,topColor);
 else{
  tapered(0,top0,0,waistW*2.05,.243,.289,shoulder*1.91,bodyDepth,topColor);
  tapered(0,top0+.243,0,shoulder*1.91,.19,bodyDepth,shoulder*2,.28,topColor);
  tapered(0,should,0,shoulder*2,.058,.28,.267,.241,topColor)
 }''')
edit(2554,'box(0,waist+.043,-.162,has(0,8,14,19,29)?.177:.124,.399,.021,has(14,29)?accent:', 'stripe148(0,waist+.043,should+.034,has(0,8,14,19,29)?.169:.124,.175,has(14,29)?accent:')
edit(2554,'tapered(0,should-.302,-.182,.069,.31,.017,.041,.017,lk===4?', 'stripe148(0,should-.296,should+.004,.057,.193,lk===4?')
edit(2554,'box(0,should-.046,-.185,.067,.064,.021,','box(0,should-.042,-.194,.063,.058,.019,')
edit(2554,'if(!bodyEye108)cylinder(0,should-.007,0,.103,.171,skin,8,.095);', '''if(!bodyEye108){
  cylinder(0,should+.012,0,.093,.133,skin,8,.087);
  if(!simple&&!f.private123)jewelry148(f,should)
 }
 form.top148=false;''')
edit(2554,'const top=[xx*.79,should+.018,0]', 'const top=[side*(shoulder*.89),should-.008,0]')
edit(2554,'  link(top,cuff,(sleeveless?.088:.105)*sleeveWidth', '''  if(!simple){
   const r=(sleeveless?.079:.095)*sleeveWidth;
   oval(top[0],top[1]-.015,0,r*1.038,r*.858,r*1.14,sleeveless?skin:sleeve,6);
   oval(...elbow,.079*sleeveWidth,.08*sleeveWidth,.079*sleeveWidth,bareArms?skin:sleeve,5)
  }
  link(top,cuff,(sleeveless?.079:.096)*sleeveWidth''')
edit(2554,'else oval(hand[0],hand[1]-.021,hand[2],.065,.086,.067,skin,6);', '''else if(simple||act==='bird')oval(hand[0],hand[1]-.021,hand[2],.063,.081,.062,skin,6);
  else hand148(hand,elbow,side,wide,skin);''')
edit(2554,'if(!preview&&!simple)expectingShape', 'form.top148=true;if(!preview&&!simple)expectingShape')
edit(2554,'if(f.pulse128)trim128','form.top148=true;if(f.pulse128)trim128')
edit(2554,'if(f.streak===2){', 'if(f.hair===5)return;if(f.streak===2){')
edit(2554,' if(f.hair===5)return;\n for(let j=0;j<2;j++)', ' for(let j=0;j<2;j++)')
edit(2554,'Math.min(.243,hairRise(f))','Math.min(.243,hairRise(f)-.006)')
# Root the earpieces on the ear, not the outside of a tall puff. Drape a
# headband over the hairline, allowing the bun or braids to sit behind it.
section(816,'  if(f.jewel===3){link(', '  if(f.freckles)', '''  if(s>0&&f.jewel===4)band148(f,y,true);''')
section(2554,' }else if(f.jewel===10){', ' else for(let i=0;i<2;i++)link([-.184', ''' }else if(f.jewel===10)band148(f,y,false);
 else if(f.jewel!==12||f.hair<0)return;''')
edit(2554,"  if(f.jewel===6)for(let j=0;j<2;j++)link([.128*s,y-.19,-.13],[0,y-.326-j*.064,-.203],.008,j?'#dda956':'#f5dd98',.008,5)",'')
edit(816,'box(0,y+.043,-.188,.04,.01,.009,ink);box(.141*s,y+.052,-.096,.013,.013,.195,ink)', 'if(s>0)box(0,y+.043,-.201,.043,.011,.012,ink);link([.131*s,y+.053,-.189],[.163*s,y+.029,-.008],.007,ink,.006,5)')
section(2554,'function wristMesh(', 'function limbHair(',part('watches148.js'))
edit(2554,'r=leg?.085-.032*t:w*(.084-.027*t)', 'r=w*(leg?.08-.029*t:.081-.027*t)')
edit(2554,'hem<hip&&hem>knee[1]+.015','hem<hip&&hem>knee[1]-.017')
edit(2554,'  if(region120?.pain>28', '''  if(!simple&&!region120?.loss&&(shorts||skirt&&hem>knee[1])&&!f.pulse128){
   const r=.079*wide*thick;oval(...knee,r,r,r,bare?skin:pants,6)
  }
  if(region120?.pain>28''')
edit(2554,'hip-.021,waist+.018','hip-.019,waist+.018')
edit(2554,'clothBand(hem,hip-.02,', 'clothBand(hem,hip-.019,')
edit(2554,'clothBand(hem-.01,hem+.022,bottomX*1.008,depth+.003,bottomX*.999,depth,','clothBand(hem-.009,hem+.019,bottomX*1.016,depth+.009,bottomX*1.011,depth+.006,')
