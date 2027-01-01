# Keep numeric voice / clothing IDs compatible with earlier lives. Locale codes
# are implementation details of the optional local speech synthesizer only.
before(2423,part('style697.js'))
unique690("'English voice region',f.dialect167||0,['Automatic','United States','Canada','United Kingdom','Ireland','Australia']", "'Accent',f.dialect167||0,voices697")
unique690('Uses installed voices. If unavailable, plays the built-in English voice.', 'Uses local voices or the built-in voice with the selected cadence.')
unique690("const from666=['Palmera','a town on the north coast','the farm counties inland','Puerto Rico','Cuba','Georgia','New York','Ohio','Michigan','Haiti','Colombia','Texas','the Gulf shore','Venezuela'];", "const from666=['Palmera City','Northgate','the inland farm counties','Coral Keys','Port Caldera','Solana','Crown Heights','Northbay','Lake Arden','Cayo Brisa','Valle Verde','Red Mesa','Rail End','Maravilla'];")
unique690("from:text(v.from,'Palmera',40),raised:v.raised", "from:from666.includes(v.from)?v.from:from666[0],raised:v.raised")
unique690('pool.sort((a,b)=>a.name.localeCompare(b.name)||String(a.voiceURI).localeCompare(String(b.voiceURI)));', '''const quality=v=>/neural|enhanced|premium|natural/i.test(v.name)?3:/compact|legacy|espeak|novelty/i.test(v.name)?0:v.default?2:1;
 const top=Math.max(...pool.map(quality));pool=pool.filter(v=>quality(v)===top);
 pool.sort((a,b)=>a.name.localeCompare(b.name)||String(a.voiceURI).localeCompare(String(b.voiceURI)));''')
unique690('const pool=region?options.filter(v=>v.lang.toUpperCase()', 'let pool=region?options.filter(v=>v.lang.toUpperCase()')
unique690('return {bank,pitch:pitch+shade,rate:cadence,level,seed,low,question,region:f.dialect167,pause,', '''const [step,tempo,rest]=accents697[f.dialect167]||accents697[0];
 return {bank,pitch:pitch*.84+shade+step,rate:cl(cadence*tempo,.81,1.15),level,seed,low,question,region:f.dialect167,pause:pause*rest,''')
unique690('shelf.type=\'highshelf\';shelf.frequency.value=1850;shelf.gain.value=[-3,0,-4,2.9,1.8][tone];amp.gain.value=level*1.21;', '''shelf.type='highshelf';shelf.frequency.value=2450;shelf.gain.value=[-1.1,.8,-1.3,1.45,1.1][tone];
 // Trim the pitch-dependent peak. Keep plosives clear and soften phone transitions.
 tint.gain.value*=.72;amp.gain.value=level*1.12;''')
unique690('cl((rate*.71+.29)*2**(pitch/16),.755,1.176)', 'cl((rate*.72+.28)*2**(pitch/23),.828,1.15)')
unique690('const arc=t.inflection*(t.low?.018:.027);', 'const arc=t.inflection*(t.low?.015:.023)*(accents697[t.region]?.[3]||1);')
unique690('u.pitch=cl(1+t.pitch*.049+(t.question?.029:0),.73,1.32);u.rate=t.rate;', 'u.pitch=cl(1+t.pitch*.036+(t.question?.024:0),.83,1.19);u.rate=cl(.16+t.rate*.84,.85,1.12);')
unique690('varyAppearance(rolled,rnd,true);if(binary&&wardrobe[rolled.look][1]!==department248(rolled))rolled.look=pick(preferred);return rolled', 'varyAppearance(rolled,rnd,true);return finishLook697(rolled,rnd)')
unique690('  html+=rackStrip248(o,f,sec,creation,refresh)', '  if(creation)html+=looks697(o,f,sec,refresh);\n  html+=rackStrip248(o,f,sec,creation,refresh)')
unique690(" h+=group371('Voice','Speech, singing", " h+=group371('Local accent','The voice used for both conversation and preview.',select('Accent',f.dialect167||0,voices697,v=>{f.dialect167=+v;saveTimer=39;redraw(true)})+action371(btn('Hear speech',()=>Sound.preview132(f),'small',false,'play')));\n h+=group371('Voice','Speech, singing")
unique690('shape attraction preference disposition walk jog', 'shape attraction preference disposition accent dialect walk jog')
edit(286,'</style>',part('style697.css')+'\n</style>')
