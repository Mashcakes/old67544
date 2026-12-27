# The free regional feed holds one game to its finish. Other simultaneous
# games require the streaming app, smart TV, computer or being on site.
before(1580,'''function regional172(list=leagueIds.map(id=>dayFixture(id))){
 const ordered=list.slice().sort((a,b)=>a.start-b.start||a.id.localeCompare(b.id));
 let through=-1;
 for(const f of ordered){if(f.start<through)continue;through=f.end;if(gamePhase(f)==='live')return f}
 return null
}
function ota172(){
 const s=ui.findLast(u=>u.id==='screen82'),f=s&&roomFurniture()[s.arg.index];
 return !!(f&&setWorks100(f)&&!smart82.includes(f.k))
}
function rights172(f){
 if(!ota172()||onLeagueSite(f.id))return '';
 const local=regional172();if(local?.id===f.id&&local?.day===f.day)return '';
 if(appOn('GameDay')&&handUnit().data.charge>=2&&handUnit().data.found121<=now())return 'Stream on phone';
 return 'Phone stream required'
}
function matchTile172(){
 const f=regional172();if(!f)return '';
 const phase=phaseAt(f,(now()-f.start)/f.hours);
 return `<button class="window172" ${action(()=>show('gameDay',{id:f.id}))}><b>LIVE</b><span><small>Local sports · ${esc(leagueDefs[f.id].name)}</small>${esc(f.names.join(' vs '))}</span><strong>${phase.score.join(' – ')}</strong>${ic('right',16)}</button>`
}''')
edit(1580,'${news?`<div class="actions">', '${news?`${matchTile172()}<div class="actions">')
edit(2179,' const inPerson=onLeagueSite(f.id);if(!inPerson', ''' const rights=rights172(f);
 if(rights==='Phone stream required'){
  if(handUnit().data.found121>now())return show('phone');
  if(handUnit().data.charge<2)return show('controlCenter');
  return launchDownload('GameDay')
 }
 const inPerson=onLeagueSite(f.id);if(!inPerson''')
edit(2179,'remote:!playing&&!onLeagueSite(f.id)&&!atScreen(),fromStart,','remote:!playing&&!onLeagueSite(f.id)&&(!atScreen()||!!rights172(f)),fromStart,')
edit(2179,' const watchLink=done||watch?'," const rights=watch?rights172(f):'',local=watch&&regional172()?.id===f.id;\n const watchLink=done||watch?")
edit(2179,"btn(done?'Watch replay':'Watch live',()=>watchLeague", "btn(done?'Watch replay':rights==='Phone stream required'?'Open GameDay on phone':rights||'Watch live',()=>watchLeague")
edit(2179,"${l.n}${near?' · On site':''}</div>${watch||done?", "${l.n}${near?' · On site':''}</div>${watch?`<div class=\"right172\">${local?'Regional broadcast · Live on local TV':rights||'GameDay stream'} · ${phaseAt(f,(now()-f.start)/f.hours).score.join(' – ')}</div>`:''}${watch||done?")
edit(1580,"f.lines?f.beats69*3.9:f.series?24:32", "f.lines?f.beats69*5.15:f.series?31:35")
edit(1551,'Find forecasts and game schedules under Daily Palm.', 'Find forecasts and game schedules under Daily Palm. The local sports window carries one complete game at a time. For simultaneous games use a smart TV or stream on GameDay.')
edit(286,'</style>', '''.tuner100 .window172{display:flex;align-items:center;gap:11px;border:1px solid #8ed8b337;border-radius:10px;background:linear-gradient(114deg,#094336,#163c49);color:#f3ffff;font-size:13px;padding:11px 12px;cursor:pointer;text-align:left}.window172 b{padding:4px 6px;background:#da3743;border-radius:4px;font-size:10px;letter-spacing:.05em}.window172 span{font-weight:670;flex:1}.window172 small{display:block;color:#87e5c0;margin-bottom:2px;font-size:10px;font-weight:600}.window172 strong{font-size:16px;white-space:nowrap}.window172 svg{flex:none}.window172:hover{border-color:#46d892}.right172{font-size:12px;margin:7px 0 2px;color:#a7ecd8;font-weight:650}
</style>''')
