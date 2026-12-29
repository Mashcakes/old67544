def swap659(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert sum(src[n].count(old) for n in hit)==count,(hit,old[:90])
    for n in hit:src[n]=src[n].replace(old,new)
before(2423,part('care659.js'))
swap659("med:['First aid',65,'Restore 45 health'],","med:['First aid kit',65,'Dress two injuries'],bandage:['Bandage',7,'Dress one injury for a day'],pills:['Pain relief',11,'Eases pain for 6 hours'],")
for n,row in enumerate(src):
    if "['med','kit','fuel'" in row:src[n]=row.replace("['med','kit','fuel'","['med','bandage','pills','kit','fuel'")
swap659("else if(k==='med'){if(careOf(p)){toast('Your care team has already supplied treatment.');return}p.bio.injury=Math.max(0,p.bio.injury-4);p.hp=cl(p.hp+45,0,100);p.bio.ill=Math.max(0,p.bio.ill-7)}","else if(['med','bandage','pills'].includes(k)){if(!treat659(k))return}")
swap659(" if(k==='med')useHands('firstAid',2);"," if(k==='med'||k==='bandage')useHands('firstAid',2);")
swap659("clinic:['med','water','tea'],shelter:","clinic:['med','bandage','pills','water','tea'],shelter:")
swap659("market:['soda','water','coffee','snack','gift','tea'],laundry:","market:['soda','water','coffee','snack','gift','tea','bandage','pills'],laundry:")
swap659("'fruit','gift','med','seed','petfood','toy','tea']})[id]","'fruit','gift','med','bandage','pills','seed','petfood','toy','tea']})[id]")
swap659("cause:text(v?.cause,'Impact',35)}})","cause:text(v?.cause,'Impact',35),dress:num(v?.dress,0,0,1e8)}})")
swap659(" part.pain=cl(part.pain*.62+damage*(limb?2.68:accident?2.05:1.51),4,100);"," part.dress=0;part.pain=cl(part.pain*.62+damage*(limb?2.68:accident?2.05:1.51),4,100);")
swap659("if(v.pain)v.pain=Math.max(0,v.pain-h*recovery);","if(v.pain)v.pain=Math.max(0,v.pain-h*recovery*mend659(a,v,r));")
swap659("function legPain120(a){const b=recordOf(a)?.body120;return b?Math.max(","function legPain120(a){const b=recordOf(a)?.body120;return b?eased659(a)*Math.max(")
# A wrap is only seen where someone put one.
swap659("if(region120?.pain>28&&!region120.loss&&!simple)brace120(","if(region120?.pain>4&&region120.dress>now()&&!region120.loss&&!simple)brace120(")
swap659("if(arm120?.pain>26&&!simple)brace120(","if(arm120?.pain>4&&arm120.dress>now()&&!arm120.loss&&!simple)brace120(")
swap659("  if(v.pain>.2)body+=bar('Discomfort',v.pain,tone(v))+","  if(v.pain>.2)body+=row659(index,v)+bar('Discomfort',v.pain,tone(v))+")
swap659(" r.visits=(r.visits||0)+1;r.careDue=0;"," if(me&&!legacy&&['injury','combined'].includes(m.kind))supply659();\n r.visits=(r.visits||0)+1;r.careDue=0;")
# --- the inventory holds things; papers and services live elsewhere
swap659("${wardrobeLink()}${laundryLink79()}${threadLink97()}${walletLink()}${slips249()}${deviceShortcut()}${collectionLink()}${shelfLink()}","${p.lot===homeId()?wardrobeLink()+shelfLink():''}")
swap659("${tile('file','Gear & licenses',moves[loadoutKey()].name+' · Personal kit',()=>show('gear',{}))}${medicalLink(true)}","")
import re
hit=[n for n,row in enumerate(src) if "<hr><h3>Pantry</h3><div class=\"flex\">${Object.entries(foodDefs)" in row and 'carryLinks300()' in row];assert len(hit)==1,hit
row=src[hit[0]];a=row.index("<hr><h3>Pantry</h3>",row.index('carryLinks300()'));b=row.index("`,btn('Back',back,'fill')",a);src[hit[0]]=row[:a]+row[b:]
swap659("['file','Government',()=>show('hall393'),openCityTasks()],","['cards','Wallet',()=>show('wallet659')],['file','Government',()=>show('hall393'),openCityTasks()],")
before(2423,"""V.wallet659=()=>panel('Wallet','Documents, licenses & tickets',`<div class="stack">${tile('file','Documents','ID, license and registrations',()=>show('credentials'))}${tile('star','Gear & licenses',moves[loadoutKey()].name+' · Personal kit',()=>show('gear',{}))}${tile('desktop','Devices','Phones and computers you own',()=>show('devices'))}${collectionLink()}${threadLink97()}${laundryLink79()}</div>${slips249()}<p>The cards themselves are in your inventory.</p>`,btn('Back',back,'fill'),'narrow','cards');""")
