# One wheel owner even when the stage canvas is temporarily inside the
# preview. Don't recreate the native color dialog while it is being used.
unique690('function enterPreview(){',part('creator705.js')+'\nfunction enterPreview(){')
unique690('activePreview=true;let c=renderCanvas();holder.append(c);', 'activePreview=true;let c=renderCanvas();holder.append(c);bindColors705(holder);')
unique690("if(isColor(v))f.pal[k]=v})}></div>${swatch", "if(isColor(v))f.pal[k]=v})} data-tint705=\"${k}\"></div>${swatch")
# Keep older indices, intro skills, shifts and business paths. Careers and
# inventory use existing real game IDs; no label-only occupation is added.
unique690('const department248=f=>',part('roles705.js')+'\nconst department248=f=>')
unique690('function kin666(seed,f,you=true){', '''from666.push('Copper Sound','Elmsford','the Marlow Islands','East Avalon','Dune Harbor','San Estela');
turns666.push('You just finished night classes. Your weekends are yours again.','You sold most of your furniture to make the move. There are still boxes to unpack.','You took the long way home yesterday. The waterfront has changed since you were a kid.','Your best friend moved away in the spring. You still call most Sundays.','You spent the last few months looking after a neighbor. You miss having someone to cook for.','A summer helping at the community center gave you a new circle of friends.','You used to play in a band. A former bandmate just got back in touch.','You finally live close enough to walk to the store. You are still learning the side streets.');
function kin666(seed,f,you=true){''')
unique690('return finishLook697(rolled,rnd)', 'return fresh705(finishLook697(rolled,rnd),keep)')
unique690('const rollKey=f=>JSON.stringify([int(f.age,27,18,99),', 'const rollKey=f=>JSON.stringify([f.name,f.gender,int(f.age,27,18,99),')
unique690('if(recommendations[like])pool.push(recommendations[like],recommendations[like]);return pick(pool)', 'if(recommendations[like])pool.push(recommendations[like],recommendations[like]);return pick([...pool,...Object.keys(tracks705),...matches705(f),...matches705(f)])')
unique690('const tier=student?0:Math.min(4,Math.floor((age-18)*r(.07,.21)));', '''// A later start or a change of field shouldn't make everyone over 40 a manager.
 const years=Math.max(0,age-18),seniority=r(.07,.21),tier=student?0:Math.min(4,Math.floor(years*seniority*(seniority<.116?.42:1)));''')
unique690("const id=path&&r()<.82?draw(path[0].split(' ')):draw(Object.keys(careers).filter(k=>age>=21||k!=='mesaCasino')),work=careers[id];", "const id=work705(r,path,age),work=careers[id];")
unique690("const want=usedSpace(g.inv),pickBag=student?'pack':draw(['pack','tote','belt']);", "const want=usedSpace(g.inv),pickBag=student?draw(['pack','roller','satchel']):draw(['pack','tote','belt','mini','sling','satchel','roller']);")
# Palmera Central used to hard-select the two baseline system voices.
# Use a clean local alternate or the bundled real phrase, for both registers.
unique690('siri female|nicky|sandy|fiona|tessa|veena)', 'siri female|nicky|sandy|fiona|tessa|veena|linda|emma|michelle|sara|sonia|natasha|salli|joanna|susan|kathy)')
unique690('evan|nathan|arthur|siri male)', 'evan|nathan|arthur|siri male|richard|liam|brandon|andrew|william|chris|aaron|gordon|stephen)')
unique690(' if(!pool.length)return null;\n const quality=v=>/neural|enhanced|premium|natural/i.test(v.name)?3:/compact|legacy|espeak|novelty/i.test(v.name)?0:v.default?2:1;', ''' const quality=v=>/neural|enhanced|premium|natural/i.test(v.name)?3:/compact|legacy|espeak|novelty/i.test(v.name)?0:v.default?2:1;
 if(t.region===1){
  const viable=options.filter(v=>quality(v)>0&&!/\\b(david|zira|fred|ralph|mark|albert|kathy)\\b/i.test(v.name));
  // Prefer a different high-quality North American cast to the stock one.
  const alternate=viable.filter(v=>/^en[-_]ca/i.test(v.lang)||quality(v)===3&&/^en[-_]us/i.test(v.lang));
  pool=alternate.length?alternate:viable.filter(v=>!v.default||quality(v)>2);
 }
 if(!pool.length)return null;''')
unique690('[[0,1,1,1],[.06,1.012,.99,1],[-.14,.976', '[[0,1,1,1],[-.07,.994,1.016,1.09],[-.14,.976')
unique690('return {bank,pitch:pitch*.84+shade+step,rate:cl(cadence*tempo,.81,1.15),', 'return {bank,pitch:pitch*(f.dialect167===1?.64:.84)+shade+step,rate:cl(cadence*tempo,f.dialect167===1?.87:.81,f.dialect167===1?1.109:1.15),')
unique690('src.buffer=clip;src.connect(tint);tint.connect(shelf);shelf.connect(amp);', '''src.buffer=clip;
 if(tuning.region===1){
  const rumble=ctx.createBiquadFilter(),clarity=ctx.createBiquadFilter();
  rumble.type='highpass';rumble.frequency.value=bank?92:69;rumble.Q.value=.65;
  clarity.type='peaking';clarity.frequency.value=bank?2910:2510;clarity.Q.value=.69;clarity.gain.value=1.44;
  src.connect(rumble);rumble.connect(clarity);clarity.connect(tint)
 }else src.connect(tint);
 tint.connect(shelf);shelf.connect(amp);''')
unique690('tint.gain.value*=.72;amp.gain.value=level*1.12;', '''tint.gain.value*=tuning.region===1?.46:.72;amp.gain.value=level*1.12;
 if(tuning.region===1)shelf.gain.value=cl(shelf.gain.value*.56,-.7,.7);''')
unique690('u.pitch=cl(1+t.pitch*.036+(t.question?.024:0),.83,1.19);', 'u.pitch=cl(1+t.pitch*(t.region===1?.026:.036)+(t.question?.024:0),.83,1.19);')
unique690("'Local accent','The voice used for both conversation and preview.'", "'Local accent','Preview uses the same voice as conversation. '+voiceSource705(f)")
