# A car has its own tuner. Pairing the phone for directions alone is not a
# streaming licence. Recheck on a device swap, uninstall, power loss or exit.
edit(678,'function wornAudio80(){', '''const wave580=()=>!!mapUnit160()?.apps?.includes('Soundwave');
const bridge580=c=>!!(c&&music49().link&&wave580()&&phone361()&&linked287(c));
function wornAudio80(){''')
edit(719,'const local211=()=>ride&&!music49().link&&station!==9;', '''let connected580=false;
const local211=()=>ride&&!connected580;
const monitor580=n=>n===9&&ui.some(x=>x.id==='mixRoom'&&x.arg?.mobile);
function forget580(b){
 b.station=0;b.paused80='';b.record80=0;b.owner80='';net36().mixOn=false;saveTimer=38
}''')
edit(719,'ride=c?.id||0;driver=p;const gear=wornAudio80();', '''const was=connected580;connected580=bridge580(c);
 ride=c?.id||0;driver=p;const gear=wornAudio80();''')
section(719," if(ride){dock80=null;if(b.link",' if(changed||last!==station){', ''' if(ride)dock80=null;
 if(b.station&&!dock80&&!wave580()&&!monitor580(b.station))forget580(b);
 if(connected580&&!prev&&b.paused80==='Left vehicle')b.paused80='';
 if(!changed&&was&&!connected580&&ride&&b.station&&!b.paused80)b.paused80='Disconnected';
 // Loading a vehicle on an unpaired device must never turn saved phone
 // audio into a car preset. Conversely local FM never follows the driver.
 station=local211()?b.presets[ride]||0:b.station;
 if(!changed&&prev&&!ride&&was&&station&&!gear&&!b.paused80){b.paused80='Left vehicle';toast('Music paused · left vehicle')}
 if(!changed&&prev&&!ride&&!was&&station&&!b.paused80)b.paused80='Paused';
''')
edit(719,'if(driver!==p||ride!==(c?.id||0))switchSource(c);','if(driver!==p||ride!==(c?.id||0)||connected580!==bridge580(c))switchSource(c);')
edit(719,' dock80=n&&!ride?deviceDock80():null;', ''' const target=n&&!ride?deviceDock80():null;
 if(n&&!ride&&!target&&!wave580()&&!monitor580(n))return toast('Get Soundwave to listen on this phone.');
 if(n===9&&local211())return toast('Pair a phone with Soundwave to play recordings.');
 dock80=target;''')
edit(719,'if(!ride||b.link||n===9){b.station=n;', 'if(!local211()){b.station=n;')
edit(719,'const portable=!ride&&!dock80;', '''const portable=!ride&&!dock80;
 if(portable&&station&&!wave580()&&!monitor580(station)){
  freeze211();silence81(true);mixOutput80('');forget580(b);station=0;personal=null;next=beat=0;hudTimer=0
 }''')
edit(719," if(!pause&&!ride&&!dock80&&handUnit().data.charge<1)", " if(!pause&&!ride&&!dock80&&!wave580()&&!monitor580(station))return setMusic(0);\n if(!pause&&!ride&&!dock80&&handUnit().data.charge<1)")
edit(719," if(changed||last!==station){\n  freeze211();", " if(changed||last!==station){\n  if(!station&&!stage80)mixOutput80('');\n  freeze211();")
edit(1579,'u.data.apps=u.data.apps.filter(n=>n!==k);',"u.data.apps=u.data.apps.filter(n=>n!==k);if(!u.pc&&k==='Soundwave')Sound.output();")
edit(1580,"own=!!(installed||n||u.data.buds||car())", "own=!!(installed||n||car())")
edit(1580,"const play=()=>installed?show('wavePlayer',{phone:true}):launchDownload('Soundwave');", "const play=()=>car()?show('wavePlayer',{dash:true}):installed?show('wavePlayer',{phone:true}):launchDownload('Soundwave');")
edit(1580,"const link=installed?'Open Soundwave':'Get Soundwave',title=info?.title||'Soundwave'", "const link=car()?'Open dash audio':installed?'Open Soundwave':'Get Soundwave',title=info?.title||(car()?'Car radio':'Soundwave')")
edit(1580,"const n=Sound.station(),s=Sound.output();\n if(key==='stop')", "const s=Sound.output(),n=Sound.station();\n if(key==='stop')")
edit(1580,"const n=Sound.station();if(!n)return '';\n const info=Sound.now(),o=Sound.output(),status=", "const o=Sound.output(),n=Sound.station();if(!n)return '';\n const info=Sound.now(),status=")
edit(1580,"${action(()=>show('wavePlayer',{phone:true}))}>${waveArt49(info.art)}", "${action(()=>car()?show('wavePlayer',{dash:true}):wave580()?show('wavePlayer',{phone:true}):openShade225())}>${waveArt49(info.art)}")
edit(1580,"b+=outputs80(o)+soundLink132();if(dash||car())b+=toggle('Link phone & car audio'", """b+=outputs80(o)+soundLink132();
 if(car()&&(!wave580()||!linked287()||!phone361())){
  b+=`<div class="note">Car radio · This station stays in the vehicle. ${!wave580()?'Get Soundwave and pair your phone to share audio.':!phone361()?'Connect a charged phone.':'Pair in Driver mode to share audio.'}</div>`+
  (!wave580()?btn('Get Soundwave',()=>launchDownload('Soundwave'),'fill small',abs(car().s)>.35,'download'):btn('Driver mode',()=>show('dash287'),'fill small',false,'phone'))
 }else if(car())b+=toggle('Link phone & car audio'""")
edit(1580,"if(tab==='tracks')b+=myCuts49();", "if(tab==='tracks')b+=car()&&!bridge580(car())?'<p>Recordings are on your phone. Connect Soundwave and turn on audio linking to play them here.</p>':myCuts49();")
edit(1580,"return panel('Soundwave',esc(musicSource49(o)),b,btn('Back',back)+btn('Artist'", "const tuner=car()&&!bridge580(car());return panel(tuner?'Car radio':'Soundwave',esc(musicSource49(o)),b,tuner?btn('Back',back,'grow'):btn('Back',back)+btn('Artist'")
edit(2105,"const no=Sound.station(),t=Sound.now(),off=!no||Sound.output().manual;", "const route=Sound.output(),no=Sound.station(),t=Sound.now(),off=!no||route.manual;")
edit(2105,"esc(t?.label||'Soundwave')", "esc(bridge580(car())?t?.label||'Soundwave':'Vehicle radio')")
edit(3054,"case 'r':Sound.cycle();toast(nowPlaying49());break;", "case 'r':if(!car()&&!wave580()&&Sound.output().portable){toast('Get Soundwave to listen on this phone.');break}Sound.cycle();toast(nowPlaying49());break;")
