# Keep the existing clutch/selector, automatic shift schedule, governor,
# grade hold, audio and tachometer. D is NOT the index into a reduction set.
before(2423,part('ratios715.js'))
unique690(" 48:kit562('Bavaria Z5'", """ 3:kit562('Transit Six',1280,4.08,3.33,3.54,2.05,1.46,1.1,.88,.71),
 4:kit562('Ranch HD',1610,3.73,4.22,4.46,2.61,1.72,1.25,1,.76),
 6:kit562('Subaro Ridge 6',1030,4.11,3.33,3.45,1.95,1.37,1.03,.83,.69),
 10:kit562('Kaito R6',2270,3.7,3.54,3.79,2.32,1.62,1.27,1,.79),
 14:kit562('Bavaria Club Sport',1830,3.15,3.85,4.35,2.5,1.67,1.23,1,.85),
 29:kit562('Range West HD',1590,3.73,4.21,4.03,2.36,1.53,1.15,1,.76),
 31:kit562('Trail spec',1220,4.1,4.47,5.13,2.63,1.53,1,.81,.72),
 33:kit562('North Coast Touring 6',1460,3.73,3.54,3.77,2.05,1.37,1.03,.84,.69),
 34:kit562('Tremont Blackline',2420,3.73,2.9,2.29,1.61,1.21,1,.82,.68),
 35:kit562('Midship Elite',3450,3.42,2.9,2.97,2.07,1.43,1,.71,.57),
 45:kit562('Portsche GT Six',2990,3.97,3.33,3.75,2.38,1.72,1.34,1.08,.88),
 46:kit562('Tremont Panther',950,3.55,3.15,3.38,2,1.32,1,.68),
 48:kit562('Bavaria Z5'""")
unique690('const belt508=c=>!fitted562(c)&&', 'const belt508=c=>!fitted562(c)&&!auto715(c)&&')
unique690('const stick508=c=>!!fitted562(c)||motorCycle(c)||c.type===7||c.type===38||c.type===44;', 'const stick508=c=>!!fitted562(c)||!auto715(c)&&(motorCycle(c)||c.type===7||c.type===38||c.type===44);')
unique690('const twin508=c=>!fitted562(c)&&','const twin508=c=>!fitted562(c)&&!auto715(c)&&')
unique690('const gears561=c=>fitted562(c)?.box||reductions508[c.type];','const gears561=c=>fitted562(c)?.box||auto715(c)?.box||reductions508[c.type];')
unique690('const kit=fitted562(c),first=kit?', 'const kit=fitted562(c)||auto715(c),first=kit?')
unique690("const out=[];if(fitted562(c))out.push({k:'trans'", "const out=[];if(auto715(c))out.push({k:'trans',name:boxName562(c),brand:auto715(c).name});if(fitted562(c))out.push({k:'trans'")
unique690('if(v.build||v.dust){c.build=readBuild(v.build);', 'if(v.build||v.dust){c.build=readBuild(v.build);if(!touring715[c.type]){c.build.stow715=0;c.build.auto715=false}')
unique690('const back562=fitted562(c)?.reverse||reverse508[c.type];','const back562=reverse715(c);')
unique690('swap562:d?.swap562===true,','swap562:d?.swap562===true,auto715:d?.auto715===true,stow715:int(d?.stow715,0,0,3),')
unique690('alternate={type:c.type,build:{swap562:!swapped}}','alternate={type:c.type,build:{...rig(c),swap562:!swapped}}')
unique690("for(const k of ['stored562','compound'", "for(const k of ['auto715','stow715','stored562','compound'")
unique690('const short=c.type===49?16.756:c.type===6?15.2:16.5;', 'const [short,tall]=spread715[c.type];')
unique690(' const roll=Math.max(s.idle+v*.6,wheel*(c.type===49?2.045:2.12));',' const roll=Math.max(s.idle+v*.6,wheel*(spread715[c.type]?.[1]||2.12));')
unique690(' return cl(Math.max(target,slip),s.idle,Math.min(s.red*.955,Math.max(s.stall,wheel*short)))', ''' const result=cl(Math.max(target,slip),s.idle,Math.min(s.red*.955,Math.max(s.stall,wheel*short)));
 if(m)m.actual715=wheel>.001?cl(result/wheel,tall,short):short;
 return result''')
unique690('  return d.pulley561?.cut648>worldTime?.86:1', '''  if(belt508(c)&&d.pulley561?.actual715){
   const [short]=spread715[c.type];
   return .82+.18*Math.sqrt(d.pulley561.actual715/short)
  }
  return d.pulley561?.cut648>worldTime?.86:1''')
unique690(' const plate=gearText(c),active=plate.length>1?d.gearNum:0;', " const active=!d.off&&d.gear!=='neutral'&&d.gear!=='park'&&d.gear!=='reverse'&&c.s>=-.12?d.gearNum:0;")
unique690('${graph562(c,active)}${stick508(c)?', '${ratioLine715(c,d,active)}${graph562(c,active)}${stick508(c)?')
unique690("graph562(c,car()===c?driving?.gearNum:0)+(swap?", "(car()===c?ratioLine715(c,driving,driving?.gearNum):'')+graph562(c,car()===c?driving?.gearNum:0)+(swap?")
unique690(' if(!ratios)return `<p>${electric(c)?', ' if(!ratios)return (belt508(c)?spreadLine715(c):\'\')+`<p>${electric(c)?')
unique690(" const heat=wheel&&easy505(c)&&mode==='normal'?'easy':", " const heat=wheel&&easy505(c)?'easy':")
unique690('#hud #speed[data-tone=easy]{--hand644:#6fe0a4}', '#hud #speed[data-tone=easy]{--hand644:#a6eacb}')
unique690("case 'box':changeBox562(c);break;", "case 'set715':select715(c,k);break;\n  case 'box':changeBox562(c);break;")
unique690("case 'wheel':return finish(v);", "case 'set715':return ['stock','auto','manual'].includes(v);\n  case 'wheel':return finish(v);")
unique690('spoiler:90,box:490,compound:', 'spoiler:90,box:490,set715:490,compound:')
unique690("row=card(n,m||'Dyno tune',c.tune,cost", "row=tile('gear','Transmission',boxName562(c),()=>show('trans715',{id:c.id}))+card(n,m||'Dyno tune',c.tune,cost")
unique690(" h+=debug700(c,quick)+debug701(c,quick)", " h+=group371('Ratio sets',boxName562(c),action371(btn('Compare gearboxes',()=>show('trans715',{id:c.id,cheat:true}),'small',false,'gear')))+debug700(c,quick)+debug701(c,quick)")
unique690("'vehicle car modifications upgrades service respray", "'vehicle car modifications ratios stepped automatic clutch manual gearbox upgrades service respray")
edit(286,'</style>',part('ratios715.css')+'\n</style>')
