# Keep the lightweight driver rig. Measure space to the underside, allowing
# for suspension and nod. Short cars tuck the knot back, not through the roof.
before(2617,part('crowns166.js'))
edit(2617,'cap=h-.082-.233*scale;', '''cap=h-.094-Math.max(.226,Math.min(.329,headroom166(f)))*scale;''')
edit(2617,'const hip=cl(.459+(h-1.45)*.56+(1-body)*.074,.33,cap-.696*scale);','const hip=Math.max(.33,Math.min(.459+(h-1.45)*.56+(1-body)*.074,cap-.696*scale));')
edit(2617,'function portrait150(f,sn,close,phone){','function portrait150(f,sn,close,phone,space=.385){')
edit(2617,'portrait150(f,sn,close,phone);','portrait150(f,sn,close,phone,(d.h-.096-eye-bend)/headScale);')
edit(2617,'faceDetails3(f,0)','faceDetails3(f,0,space)')
edit(2617,'seatHair145(f,close);', '''seatHair145(f,close,space);
 if(close&&f.jewel===10)band148(f,0,false,space);
 if(close&&[5,7,8].includes(f.jewel))earFit166(f);''')
edit(2617,'function seatHair145(f,near){','function seatHair145(f,near,space){')
edit(2617,' const height=crop?.073:coil?.125:.103;', ''' if([3,6,12,14,18,20,26,29,31,33].includes(h))return crown166(f,near,space);
 const height=crop?.073:coil?.125:.103;''')
section(2617,' else if(coil){for(const s of [-1,1])oval',' else if(h===8)','')
edit(2617,'if(call)box(.204', '''if(close&&i<0&&f.wrist)wristMesh(f,elbow,hand,1);
  if(call)box(.204''')
edit(2617,'  if(f.look===16)box(-.143', '''  if([3,6,11,13,14].includes(f.jewel))jewelry148(f,-.238);
  if(f.look===16)box(-.143''')
edit(816,'function faceDetails3(f,y){','function faceDetails3(f,y,space){')
edit(816,'band148(f,y,true);','band148(f,y,true,space);')
edit(2554,'function band148(f,y,audio){','function band148(f,y,audio,space=.5){')
edit(2554,'const tall=short?', 'const tall=Math.min(space-.023,short?')
edit(2554,'cl(hairRise(f)+.006,.231,.32);','cl(hairRise(f)+.006,.231,.32));')
# Personal finishes are part of a look, not a new copy in the clothes or shoe racks.
edit(816,'const styleDetails=f=>({jewel:',"const styleDetails=f=>({jewel166:isColor(f.jewel166)?f.jewel166:'',wrist166:isColor(f.wrist166)?f.wrist166:'',rims166:isColor(f.rims166)?f.rims166:'',jewel:")
edit(1535,"const outfitKeys=['pal',", "const outfitKeys=['pal','jewel166','wrist166','rims166',")
edit(1535,"else html+=colorRows(f,['shirt','pants','accent','shoes','hair','eyes','skin'],refresh);", "else html+=colorRows(f,['shirt','pants','accent','shoes','hair','eyes','skin'],refresh);\n if(tab==='color'&&!o.swimShop)html+=finishes166(f,refresh);")
edit(816,"gold='#e6b373'", "gold=f.jewel166||'#e6b373'")
edit(816,"const ink='#312737',x=s*.076;", "const ink=f.rims166||'#312737',x=s*.076;")
for color in ['#dfad72','#191c2c','#24243a']:edit(2598,"'"+color+"'", "f.rims166||'"+color+"'")
edit(2617,' seatHair145(f,close,space);', ''' if(close&&f.shades)box(0,.041,-.177,.284,.011,.016,f.rims166||'#dfad72');
 seatHair145(f,close,space);''')
edit(2554,"const ink=audio?'#252636':f.pal.accent,r=big?", "const ink=f.jewel166||(audio?'#252636':f.pal.accent),r=big?")
edit(2554,'const j=f.jewel,c=f.pal.accent;', 'const j=f.jewel,c=f.jewel166||f.pal.accent;')
edit(2554,"const metal=j===13?'#d8deea':layer?'#daa653':'#f3cc83'", "const metal=f.jewel166||(j===13?'#d8deea':layer?'#daa653':'#f3cc83')")
edit(2554,'function seasonAccents(f,y,sw){\n const a=f.pal.accent;', 'function seasonAccents(f,y,sw){\n const a=f.jewel166||f.pal.accent;')
for col166 in ['#efd291','#ffd17f','#e3c094','#f5c771','#deb368','#f2e2d2','#f6ce80']:
 key166="'"+col166+"'"
 if src[2553].count(key166)==1:edit(2554,key166,'f.jewel166||'+key166)
edit(2554,"kind=f.wrist,band=[''", "kind=f.wrist,band=f.wrist166||[''")