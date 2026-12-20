after(7,'<link rel="icon" href="/favicon.svg">')
before(286,part('city.css'))
before(480,'<div id="cinema" aria-hidden="true"></div>')
edit(482,'<b>★</b> PALMERA CITY <b>★</b>','<b>★</b> PALMERA CITY <b>★</b>')
edit(663,'i<1600','i<3400');edit(663,'r(.08,1.1)','r(.1,1.3)')
edit(1483,"['plus','New Game'","['play','New Game'")
edit(1483,"ccAngle=PI+.3;show","creatorGender='man';ccAngle=PI+.18;show")
edit(1483,"['guide'","['guide'") if "['guide'" in src[1482] else None
edit(1481,'menuActions=[];',"menuActions=[];$('cover').classList.toggle('classic',!!opt.classic);")
edit(1485,'<b><i></i><i></i><i></i></b>','<b><svg viewBox="0 0 32 24" width="28" height="24" fill="currentColor" aria-hidden="true"><path opacity=".42" d="M1 3h6l7 9-7 9H1l7-9z"/><path d="M12 3h6l7 9-7 9h-6l7-9z"/></svg></b>')
edit(1539,"+toggle('Always show touch controls'","+toggle('Classic title illustration',!!opt.classic,v=>{set('classic',v);$('cover').classList.toggle('classic',v)})+toggle('Always show touch controls'")
edit(1540,"tabs({general:'General',sim:'Simulation'},tab,v=>{o.tab=v;redraw()})+body", "tabs({general:'General',sim:'Simulation'},tab,v=>{o.tab=v;redraw()})+body+($('root')?`<hr><a class=\"btn fill\" download=\"Out on Parole - Palmera City.html\" href=\"/out-on-parole.html\">${ic('download',17)} Download offline HTML</a><p class=\"file-info\"><small>Standalone game · Transfer progress separately via Save / Load.</small></p>`:'')")
edit(1441,'el.innerHTML=', 'el.dataset.screen=u.id;el.innerHTML=')
edit(815,'0,0,9),shades','0,0,wardrobe.length-1),shoes:int(f.shoes,0,0,5),shades') if '0,0,9),shades' in src[814] else None
for i in range(811,817):
    if 'look:int(f.look,0,0,9)' in src[i-1]:edit(i,'look:int(f.look,0,0,9)','look:int(f.look,0,0,wardrobe.length-1),shoes:int(f.shoes,0,0,5)')
    if 'let gender=own' in src[i-1]:edit(i,"let gender=own", "let gender=f.gender==='female'?'woman':f.gender==='male'?'man':own")
before(811,part('wardrobe.js'))
setlines(1506,1522,part('creator.js'))
edit(1526,"btn('Man',()=>setCreatorGender('man'),'small '+(f.gender==='man'?'selected':''))", "genderButton('man','Male')")
edit(1526,"btn('Woman',()=>setCreatorGender('woman'),'small '+(f.gender==='woman'?'selected':''))", "genderButton('woman','Female')")
edit(1526,'Defaults match the chosen sex/gender: men are attracted to women and women to men, and female characters have menstrual cycles and can carry a pregnancy. Every option remains selectable. Your aspiration shapes daily wishes and your long-term goal.','Randomize keeps your selected gender. Choose any outfit in Appearance, or customize your biology in Life &amp; family.')
edit(1526,'More identity options (nonbinary / self-described, pronouns)','More identities &amp; pronouns')
edit(1532,'draft=randomProfile(draft);refresh()',"draft=randomProfile({...draft,gender:creatorGender});ccAngle=PI+.18;o.section='All';refresh()")
edit(1532,'${tag(aspirations[f.asp],\'good\')}','${tag(aspirations[f.asp],\'good\')}${tag(wardrobe[f.look][1])}')
edit(1532,'Create character','Create character')
edit(1535,"'shades','body'","'shades','shoes','body'")
edit(1535,"'Look '+(i+1)","(i+1)+' · '+wardrobe[f.look][0]")
edit(1535,'let f=p.f;','let f=p.f;')
edit(1535,'money(o.cost)','money(styleCost(o.cost))');edit(1535,"spend(o.cost,'New look')","spend(styleCost(o.cost),'New look')")
edit(1535,"()=>{p.outfits.push(clone(editModel))", "()=>{p.outfits.push(clone(editModel))")
edit(1535,"},'small')}${p.outfits.map", "},'small',!!o.cost)}${p.outfits.map")
edit(1535,"moodlet('confident'", "if(o.cost){p.outfits.push(clone(f));if(p.outfits.length>5)p.outfits.shift()}moodlet('confident'")
for i in range(2160,2170):
    if 'Customize appearance · $40' in src[i-1]:edit(i,"'Customize appearance · $40'", "id==='outfit'?'Try on looks · $25–$95':'Hair & styling · $40'")
edit(2742,'},0,.12,2.42,2.1)', '},0,.09,Math.max(2.55,2.4*f.height),2.1)')
edit(2742,'0,1,\'\'','0,1,\'preview\'')
edit(1498,"G.over='';rate=1;", "G.over='';worldTime=0;lastHit=-20;rate=1;")
edit(2299,'{trX=', '{roll=0;leanPose=0;trX=')
before(2299,'let roll=0,leanPose=0;')
edit(2300,'{return[', '''{
if(leanPose){let v=y-.86;y=.86+v*cos(leanPose)+z*sin(leanPose);z=z*cos(leanPose)-v*sin(leanPose)}
if(roll){let v=x;x=x*cos(roll)+y*sin(roll);y=y*cos(roll)-v*sin(roll)+abs(sin(roll))*.23}
return[''')
setlines(2554,2592,part('actor.js'))
edit(2595,'let Y=1.59+bob;','let Y=1.59+bob;') if 'let Y' in src[2594] else None
for n in range(2593,2617):
    if 'let Y=1.59' in src[n-1]:line(n,'')
    if 'tapered(0,Y-.14' in src[n-1]:edit(n,'.225,.15','fem?.192:.225,.15')
    if 'box(0,Y-.019' in src[n-1]:edit(n,".084,.012,.023,'#8b4840'", ".087,fem?.018:.012,.023,fem?'#9b4646':'#8b4840'")
    if 'if(f.hair===7)' in src[n-1]:edit(n,'Y-.14,.255','Y-.14,.255+sw*.06')
edit(2921,'look:k%10','look:pickSeed(r,outfitsFor(fem?\'woman\':\'man\')),shoes:k%5') if 'look:k%10' in src[2920] else edit(2920,'look:k%10','look:pickSeed(r,outfitsFor(fem?\'woman\':\'man\')),shoes:k%5')
edit(2920,'[2,3,4,6,7,8,9]','[2,3,6,7,9]') if '[2,3,4,6,7,8,9]' in src[2919] else None
