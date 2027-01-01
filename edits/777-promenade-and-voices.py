# The waterfront stayed put when the blocks were widened. Use the rendered
# footway itself, independent of the festival plot and any future resurvey.
unique690("['sunwheel',79.67,9.35,1.46,'Travel']", "['sunwheel',0,9.35,PI/2,'Travel']")
unique690('centerPoint={x:l.x+dx,z:Math.min(l.z,l.entry?.z||Infinity)+dz,a:-a}', "centerPoint={x:id==='sunwheel'?lastStreet+footway+.49:l.x+dx,z:Math.min(l.z,l.entry?.z||Infinity)+dz,a:-a}")
unique690('if(!j){w.x=base-.92;w.base=w.x;', 'if(!j){w.x=lastStreet+footway-(i%2?.85:.48);w.base=w.x;w.prom.anchor.x=w.x;')
# Keep the name and saved dialect ID. Share the exact Arden cast, splice,
# timbre, local voice quality selection and prosody, not a separate EQ path.
region711(' if(t.region===1){',' if(!pool.length)return null;', '')
unique690("region=['','US','CA','GB','IE','AU'][t.region]", "region=['','CA','CA','GB','IE','AU'][t.region]")
unique690('const [step,tempo,rest]=accents697[f.dialect167]||accents697[0];', 'const region=f.dialect167===1?2:f.dialect167,[step,tempo,rest]=accents697[region]||accents697[0];')
unique690('pitch:pitch*(f.dialect167===1?.64:.84)+shade+step,rate:cl(cadence*tempo,f.dialect167===1?.87:.81,f.dialect167===1?1.109:1.15),level,seed,low,question,region:f.dialect167,', 'pitch:pitch*.84+shade+step,rate:cl(cadence*tempo,.81,1.15),level,seed,low,question,region,')
region711(' if(tuning.region===1){',' tint.connect(shelf);',' src.connect(tint);\n')
unique690('tint.gain.value*=tuning.region===1?.46:.72;', 'tint.gain.value*=.72;')
unique690(' if(tuning.region===1)shelf.gain.value=cl(shelf.gain.value*.56,-.7,.7);','')
unique690('t.pitch*(t.region===1?.026:.036)','t.pitch*.036')
# Country and municipality have different names. No changes to save keys.
unique690('Palmera City is fictional.', 'San Aurelio is a coastal city in the fictional country of Palmera.')
unique690('Palmera City · Personal file', 'San Aurelio, Palmera · Personal file')
unique690('in Palmera City. Keep your appointments', 'in San Aurelio, a coastal city in Palmera. Keep your appointments')
unique690('Trip route on the Palmera city map','Trip route on the San Aurelio map')
for a,b in [('PALMERA CITY','SAN AURELIO'),('Palmera City','San Aurelio'),('Palmera city','San Aurelio'),('Palmera County','Aurelio County')]:all763(a,b)
# Remove the second, grey rectangle behind Work and keep the parent app
# surface. TV height is a property of the case, not its channel or power.
unique690(' .sheet160 :is(.zone-row,.work160,.layer-legend){background:var(--navrow160);',' .sheet160 :is(.zone-row,.layer-legend){background:var(--navrow160);')
edit(286,'</style>', '''
:is(#panel.atlas361,#panel .atlas361) .sheet160 .job160{border-radius:var(--corn361);padding:13px 14px 7px;border:1px solid var(--edge160);box-shadow:none}
:is(#panel.atlas361,#panel .atlas361) .sheet160 .job160 :is(.work160,.work160 div,.work160 b,.work160 strong,.work160 small,.when160,.when160 button){background:transparent!important;border-radius:0;box-shadow:none!important;text-shadow:none}
:is(#panel.atlas361,#panel .atlas361) .sheet160 .work160{color:var(--ink361);padding:0}
:is(#panel.atlas361,#panel .atlas361) .sheet160 .work160 strong{overflow-wrap:anywhere}
:is(#panel.atlas361,#panel .atlas361) .sheet160 .when160{border-top:1px solid var(--edge160);margin-top:11px;padding-top:6px}
#overlay #panel.screen82.set770{height:min(92dvh,clamp(515px,62vw,715px))!important}
#overlay #panel.screen82.set770.tube82{width:min(872px,94vw);height:min(92dvh,clamp(535px,70vw,734px))!important}
#overlay #panel.screen82.set770.off482 .content.glass482{flex:1;min-height:0;margin:0;border:0;position:relative;padding:24px;text-align:center}
@media(max-width:680px){#overlay #panel.screen82.set770,#overlay #panel.screen82.set770.tube82{height:min(92dvh,740px)!important}}
</style>''')
