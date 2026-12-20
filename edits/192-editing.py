# Longer streaming cuts. Air times, the original audition prompts and the
# three choices on a saved performance are independent of this edit list.
edit(1580,'function prepare191(m,o){',part('cuts192.js')+'\nfunction prepare191(m,o){')
edit(1580,'m.seconds191=m.lines?m.beats69*5.15:m.series?31:35;', 'cut192(m);')
edit(1580,"const n=m.beats69||6,at=Math.floor(m.at*n)+(k==='arrowleft'?-1:1);\n  steer191(m,cl(at,0,n-1)/n);", "const n=m.beats69,at=Math.floor(beat192(m))+(k==='arrowleft'?-1:1);\n  steer191(m,m.clock192[cl(at,0,n-1)]);")
edit(1580,'function cue43(m,beat=Math.min((m.beats69||6)-1,Math.floor(m.at*(m.beats69||6))),pick){', '''function cue43(m,beat=Math.floor(beat192(m)),pick){
 if(m.edit192)return m.edit192[Number(m.alternate)][beat];''')
edit(1580,'const cutAt69=m=>m.lines?m.at69/m.beats69:2/3;', 'const cutAt69=m=>m.clock192?m.clock192[m.at69]:m.lines?m.at69/m.beats69:2/3;')
edit(1580,'beat=cl(t*(m.beats69||6)-c.beat,0,1)', 'beat=cl(beat192(m)-c.beat,0,1)')
edit(1580,'beat:m.at*(m.beats69||6)-c.beat', 'beat:beat192(m)-c.beat')
edit(1580,'beat:m.at*6-c.beat','beat:beat192(m)-c.beat')
edit(1580,'within=mod(m.at*3,1),marks=', 'within=m.clock192?phase192(m,c.index):mod(m.at*3,1),marks=')
edit(1580,'const n=m.beats69||6,cut=m.lines?m.at69-2:2,back=m.lines?n-2:4;', 'const n=m.beats69||6,cut=m.cut189?.[0]??(m.lines?m.at69-2:2),back=m.cut189?.[1]??(m.lines?n-2:4);')
edit(1580,'u=cl((m.at*n-start)/(end-start),0,1);','u=cl((beat192(m)-start)/(end-start),0,1);')
section(1580," const lead=f.lines[0][f.at69-4].replace(",'\n}\nfunction seasonList189', ''' const i=stories69[f.id].cards.findIndex(row=>row.startsWith(f.card+'|'));
 return [f.card,previews192[f.id][i]||f.d[5]]''')
edit(1580," if(!f.lines)return episodeInfo189[f.id][f.ep];", " if(!f.lines)return later192(f)?.slice(0,2)||episodeInfo189[f.id][f.ep];")
edit(1580,"const view=tabs[o.view]?o.view:f.series?'episodes':'similar';", "const view=tabs[o.view]?o.view:o.wrapped?'info':f.series?'episodes':'similar';")
edit(3151,'times=game&&rate?game.speed:live128()&&rate?1:rate;', 'times=game&&rate?game.speed:(live128()||stream191())&&rate?1:rate;')
