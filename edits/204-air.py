# Keep the dial, presets and all original clips. Only the listener's current
# program, its cursor and a short list of public story IDs travel with a save.
before(678,'const cast204='+part('cast204.json')+';')
edit(678,'return {artists,hosts81:', 'return {artists,air204:readAir204(x?.air204),hosts81:')
section(678,'function talkRadio81(off){','function talkArt81()',part('open204.js'))
edit(678,'<strong id="voice81">Open Lines</strong>', '''<strong id="voice81">Open Lines</strong><small id="stamp204">${esc(t.stamp)}</small>''')
edit(678,'<div id="read81">${transcript81(t)}</div></details></div>', '''<div id="read81">${transcript81(t)}</div></details><div class="queue204"><span>Up next</span><b id="next204">${esc(talkRadio81(1).title)}</b></div></div>''')
edit(678,'<b>${who}</b> ${esc(line)}','<b>${esc(who)}</b> ${esc(line)}')
section(678,'function print81(info,cue){','const audioNames80=',part('print204.js'))
edit(677,"opt.voices132?.[k]===true", "opt.voices132?.[k]===true||opt.voices132?.[k]==null&&['live','series','film','radio','dialogue'].includes(k)")
edit(677,"${btn('Voices',()=>show('settings',{tab:'voices'}),'small')}","${btn(opt.voices132.radio?'Mute hosts':'Hear hosts',()=>{toggle132('radio',!opt.voices132.radio);redraw(true)},'small')}${btn('Voices',()=>show('settings',{tab:'voices'}),'small')}")
section(719,'function clip81(take){','function rattle(',part('mic204.js'))
edit(719,'const available=!live128()', 'const available=!live128()')
edit(680,'function play133(v){',part('acting204.js')+'\nfunction play133(v){')
edit(680,' // Never hand character names', ''' const take=part204(v);
 if(take)return speak204(v,take,t);
 // Never hand character names''')
edit(680,'const pace=v.scope.speed191;', 'const pace=v.scope.speed191||1;')
edit(1580,'function resetRadio49(){rotation49.clear();Sound.reset()}', 'function resetRadio49(){rotation49.clear();cache204.clear();Sound.reset()}')
edit(1551,'Tune to 90.3 for Open Lines. Tap the program title’s transcript to follow the hosts.', 'Tune to 90.3 for Open Lines. Local bulletins, callers and comedy take turns. Open Transcript for the full exchange. Use Hear hosts or Mute hosts in Soundwave. Pausing holds your place, including through a save.')
edit(286,'</style>',part('open204.css')+'\n</style>')
