# Keep all original camera and sports channel numbers (and the old select
# change event). The two extra views sit after the original 12 in storage.
edit(508,'<span class="live-mark">','<button id="switch196" type="button" aria-controls="guide196" aria-haspopup="dialog" aria-expanded="false"><span class="live-mark">')
edit(508,'<label class="tune63"><span id="live-place">Sunwheel Beach</span><select aria-label="Choose city scene" id="feed63"></select></label>', '''<span class="thumb196"></span><span id="live-place">Sunwheel Beach</span><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><select aria-hidden="true" id="feed63" tabindex="-1"></select>''')
edit(508,'<div id="fixture63" hidden></div>', '''<div id="fixture63" hidden></div>
<section id="guide196" role="dialog" aria-label="Choose a city scene" hidden>
 <header><div id="banks196"><button type="button">City cams</button><button type="button">Sports</button></div><button aria-label="Close scene list" id="dismiss196"><svg viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M6 18 18 6"/></svg></button></header>
 <div id="cuts196"></div>
 <button id="cycle196" role="switch" aria-checked="true">Auto-switch scenes<i></i></button>
</section>''')
edit(286,'#cover.observing>:not(#cinema,#spectator,#return-city,#grain,#fixture63)', '#cover.observing>:not(#cinema,#spectator,#return-city,#grain,#fixture63,#guide196)')
section(286,'#spectator .tune63{position:relative;', '#fixture63{position:absolute;', '')
edit(286,'</style>',part('cameras196.css')+'\n</style>')
edit(3147,"['County Stadium',21]];", "['County Stadium',21],['Willow Bend',23,16.46],['Lotus Gardens',22,9.35]];")
for n196 in [2766,3147]:edit(n196,'reel.shot>=6','sport196(reel.shot)')
edit(3147,"$('feed63').innerHTML=screenings.map",part('cameras196.js')+"\n$('feed63').innerHTML=screenings.map")
edit(3147,"${i<6?name:'Full game · '","${!sport196(i)?name:'Full game · '")
edit(3147,"$('live-place').textContent=screenings[reel.shot][0]",'mark196()')
edit(3147,"if(!reel.free&&(sport196(reel.shot)?reel.finalWait", "if(!reel.free&&rotate196&&guide196.hidden&&(sport196(reel.shot)?reel.finalWait")
edit(3147,"el.style.opacity=!reel.free&&!reel.hold&&fade<.37?", "el.style.opacity=!reel.free&&rotate196&&guide196.hidden&&!reel.hold&&fade<.37?")
edit(3147,'cutScene(reel.shot+1)','tune196(1)')
edit(3147,"cutScene(reel.shot+(k==='arrowleft'?-1:1))", "tune196(k==='arrowleft'?-1:1)")
# The old lens started inside a stall at Seabreeze. Face down the aisle.
edit(3147,'else if(id===2)couple(1,-.19+.35*sin(t*.17),1.01,.047,5.1+cos(t*.24)*.55,2.21);', '''else if(id===2)couple(1,-1.56+.084*sin(t*.27),1.22,.085,5.91+cos(t*.24)*.31,1.93,mobile?.5:.687);''')
edit(3147,'else if(id>=6)fieldReel(id,look,t,mobile);', '''else if(id===12)look(L.bend87,-1.28+.081*sin(.19*t),2.26,.193,14.93+1.17*cos(t*.128),1.78,mobile?.5:.68);
 else if(id===13)look(L.lotusWalk,2.02+.17*sin(t*.172),1.64,.184,15.3+2.45*cos(t*.13),1.97,mobile?.5:.681);
 else if(id>=6)fieldReel(id,look,t,mobile);''')
edit(1433,'function show(id,arg={}){', 'function show(id,arg={}){\nif(!playing)hide196(false);')
