# One continuous queue entry. Finish still means the current listing. A
# time conflict between shows pauses at the guide, not after the commitment.
edit(1580,'actors:news?anchors100():cast54(f)','actors:news?anchors100(s):cast54(f)')
edit(1580,'m.news100?3.75:m.lines?3.9:m.series?4:5.33','m.news100?7.1:m.lines?5.3:m.series?5.6:6.2')
edit(1580,'if(G.heat||G.accident||p.ward||scene?.target||!setWorks100(f))','if(G.heat||G.accident||p.ward||scene?.target||fault114(\'tv\')||!setWorks100(f))')
edit(1580,'if(elapsed){const perks=FURN[f.k][6]',"if(elapsed){if(p.lot===homeId())useMeter114(elapsed*.22);const perks=FURN[f.k][6]")
edit(1889,"q.option!=='upgrade'&&!q.live?.tray156)usage114(q)", "q.option!=='upgrade'&&!q.live?.tray156&&!q.live?.beacon?.air100)usage114(q)")
edit(1889,' if(done&&p.q[0]===q&&!G.over){', ''' if(done&&q.live?.beacon?.air100&&continue171(q))return true;
 if(done&&p.q[0]===q&&!G.over){''')
edit(1889,"function skipStep(){const q=p.q[0];if(q?.live?.pulse128)","function skipStep(){const q=p.q[0];if(q?.live?.beacon?.air100&&q.elapsed&&!ui.length)q.live.finish171=true;if(q?.live?.pulse128)")
edit(1580,' const take=airTake100(index,ch),v={beacon:take,category:\'solo\'};'," const take=airTake100(index,ch),v={beacon:take,category:'solo',finish171:!!o.stop171};")
edit(1580,'<div class="next100"><b>Up next</b>', '''<button type="button" class="next100 rollover171" aria-pressed="${!o.stop171}" aria-label="Keep watching" ${action(()=>{o.stop171=!o.stop171;redraw(true)})}><b>Up next</b>''')
edit(1580,'${usClock44(block.to)}</span></div>\n ${reason?', '${usClock44(block.to)}</span><i>${o.stop171?\'Stop after this\':\'Keep watching\'}</i></button>\n ${reason?')
edit(1580," if(k===' ')skipStep();\n if(k==='e')web43().subtitles", " if(k===' '){skipStep();return true}\n if(k==='e')web43().subtitles")
edit(1580,"Next · ${usClock44(a.to)} &nbsp; ${esc(a.next)}", "${p.q[0]?.live?.finish171?'Back to guide':'Up next'} · ${usClock44(a.to)} &nbsp; ${esc(a.next)}")
edit(1580,'function anchors100(){', '''function anchors100(s=slot100(0)){
 const h=mod(s.from,24);
 if(h<10||h>=17)return deskCast171(h);''')
edit(1580,"name:'Mara Sol',gender:'woman',age:41", "name:'Mara Sol',gender:'woman',register109:4,tone109:3,inflect132:1,pace132:96,age:41")
edit(1580,"name:'Toni Bell',gender:'man',age:35", "name:'Toni Bell',gender:'man',register109:0,tone109:0,inflect132:0,pace132:93,age:35")
edit(1580,"h<11?'Good morning, Palmera':h<16?'Palm at noon':h<21?'Evening report'", "h<10?'First Light':h<14?'Palm at noon':h<17?'Across Palmera':h<22?'Evening report'")
section(1580,'function report100(m){','function renderDesk100(m){',part('deskwire171.js'))
edit(1580,'const strip=m.news100?`<div class="newsline100"><b>02</b><span>${esc(c.title)}</span><strong>${esc(c.datum)}</strong></div>`', '''const strip=m.news100?`<div class="lower171"><div class="newsline100"><b>02</b><span>${esc(c.title)}</span><strong>${esc(c.datum)}</strong></div><div class="crawl171"><b>${esc(m.actors[c.i].name)}</b><span>${esc(c.brief)}</span></div></div>`''')
edit(1580,'const c=cue43(m),time=m.at*30,weather=', 'const c=cue43(m),time=m.at*56.8,weather=')
edit(1580,"const tone=sport?'#16574f':weather?'#14527c':'#16376b'", "const tone=sport?'#16574f':weather?'#14527c':G.h<5||G.h>=22?'#403263':G.h<10?'#855246':'#16376b'")
edit(1551,'Choose Watch TV to join the current broadcast.', 'Choose Watch TV to join the current broadcast. Keep watching rolls into the next show, unless you have a time conflict. Tap Up next to stop at the end of one program instead.')
edit(286,'</style>',part('live171.css')+'\n</style>')
