# Wardrobes are existing mirror fixtures. Location, money, copy IDs and pocket
# contents are the same records that already back every other transaction.
def region711(start,stop,text):
    matches=[i for i,row in enumerate(src) if start in row]
    assert len(matches)==1,(start,matches)
    i=matches[0]; a=src[i].index(start)
    j=next(n for n in range(i,len(src)) if src[n].find(stop,a+len(start) if n==i else 0)>=0)
    b=src[j].index(stop,a+len(start) if j==i else 0)
    setlines(i+1,j+1,src[i][:a]+text+src[j][b:])
before(2423,part('wardrobe711.js'))
unique690("function openLook(cost=0){rack96();", "function openLook(cost=0){if(!cost)return dressGrid711();rack96();")
unique690('function stock706(){\n const s=things652(),rack=rack96();', '''function stock706(){
 const s=things652(),rack=rack96();closetStock711(s,rack);''')
unique690("if(t.id!==active&&!stored706(k,t))add652({t:'piece706',k,copy:t.id,own:p.id,at:'shelf',bin:{}})", "if(t.id!==active&&!stored706(k,t))add652({t:'piece706',k,copy:t.id,own:p.id,at:shelve711(capacity706(k,t)),bin:{}})")
unique690("add652({t:slot,v,own:p.id,at:'shelf'})", "add652({t:slot,v,own:p.id,at:shelve711(1)})")
unique690(' restore652(raw,s,g);s.port699={};',' restore652(raw,s,g);s.closet711=arr(raw.closet711).filter(id=>own(g.people,id)).slice(0,24);s.port699={};')
unique690("name:objectName(f)+' · '+(kind?'Surface':inside)+' '+where,icon:kind?'home':'box'", "name:closet711(f)&&!kind?'Wardrobe · '+where:objectName(f)+' · '+(kind?'Surface':inside)+' '+where,icon:kind?'home':closet711(f)?'shirt':'box'")
unique690("(i?'Surface':'Storage')+' · '+volume550(m)","(i?'Surface':closet711(f)?'Wardrobe':'Storage')+' · '+volume550(m)")
unique690("mirror:['Wardrobe',95,1,1,'Change outfit'", "mirror:['Wardrobe',95,1,1,'Open wardrobe'")
unique690("if(residing246(p.lot)||holdsKey(p.lot))touch315(f,'Mirror',()=>openLook());else if(serviceOpen(L[p.lot]))openLook(40);", "if(clothShop96()||salonOpen96())openLook(40);else if(loose550())visit550(f,0);")
region711('function wardrobeLink(){','V.look=o=>', '''function wardrobeLink(){
 const f=closetHere711();return (f?tile('shirt','Wardrobe',nearPiece550(f)?'Open storage':'Walk to the wardrobe',()=>closetVisit711(f)):'')+dressLink349()
}
''')
unique690("if(to==='use706')return openLook();\n if(to==='wear706:bag')return show('packs');\n if(to.startsWith('wear706:'))return openLook();", "if(to==='use706'||to.startsWith('wear706:'))return findWear711(o,to.split(':')[1]);")
unique690("'Use or equip selected item':'Open wardrobe'", "'Use or equip selected item':'Find wearable items'")
unique690("'Use / wear':'Wardrobe'", "'Use / wear':'Equip'")
unique690("+store+btn('Wardrobe',()=>openLook(),'small');", "+store+putInCloset711(o,a,m);")
unique690("go('Take off',pocket)+btn('Change',()=>openLook(),'small',!!p.ride||!!G.heat||inFacility()||!!p.q.length)", "go('Take off',pocket)+putInCloset711(o,a,m)")
unique690("if(q.t==='piece706')return go('Wear','wear706:'+q.k)", "if(q.t==='piece706')return (q.k==='look'&&o.bath711?btn('Lay out after bath',()=>change245(o.bath711,q.copy),'small',!!blocked245(piece706(q))):go('Wear','wear706:'+q.k))")
unique690("if(look&&base349())return no('Get dressed in the wardrobe before changing outfits.');", "if(look&&base349()){if(!putting)return no('Get dressed first.');foldBack349()}")
unique690("const blocked245=t=>!t?'Not in the closet':", "const blocked245=t=>!t?'Not available':washPiece79(p,t.id)?.busy184?'In the wash':")
unique690("if(p.armed||swimming()||inFacility()||p.down||exchange||G.heat||p.ride||p.q.length&&!seat244())", "if(p.armed||swimming()||inFacility()||p.down||exchange||G.heat||p.ride&&(look||abs(car()?.s||0)>.4)||p.q.length&&!seat244())")
# Keep the activity that changes clothes after a bath, but choose a physical
# item inside the same grid. A garment in another car cannot be selected.
region711('function wear184(t){','function runCard184(','''function wear184(t){return dressGrid711(t)}
''')
unique690("()=>show('layers245',{bath,setup332:bath?prefs332(current()?.arg):null})", "()=>dressGrid711(null,bath?{bath,setup332:prefs332(current()?.arg)}:null)")
unique690("if(canDress245()&&(bath123(f.k)||['mirror','vanity'].includes(f.k)))", "if(canDress245()&&(bath123(f.k)||f.k==='vanity'))")
unique690("if(q&&!on652(q)&&q.at!=='shelf'&&!sources550().some(m=>key651(m)===q.at))", "if(q&&!on652(q)&&!sources550().some(m=>key651(m)===q.at))")
unique690("if(!list.some(m=>m.id===o.box))o.box=(list.find(m=>m.id!=='ground'&&(count550(m)||guests651(m).length))||list[0])?.id;", "if(!list.some(m=>m.id===o.box))o.box=(list.find(wardrobe711)||list.find(m=>m.side)||list.find(m=>m.id!=='ground'&&(count550(m)||guests651(m).length))||list[0])?.id;")
unique690("${m.id!=='ground'&&count550(m)?btn('Move stacks',()=>show('transfer550',{right:m.id,car:o.car}),'small',false,'box'):''}", "${wardrobe711(m)?closetActions711(o,m):''}")
unique690("(m?tile('box','Move stacks','Bulk transfer of counted supplies',()=>show('transfer550',{right:m.id,car:o.car})):'' )", "(m?tile('box','Nearby',esc(m.name),()=>chooseBox699(o,m.id)):'')")
unique690("function show(id,arg={}){\nif(playing&&G?.carry", "function show(id,arg={}){\nif(playing&&id==='layers245')return dressGrid711(null,arg.bath?arg:null);\nif(playing&&id==='transfer550'){id='bag';arg={car:arg.car,box:arg.right,page707:'box'}}\nif(playing&&G?.carry")
unique690("'Equipment & pockets','Contents move with each outfit. Use the live inventory to change or put things away.'", "'Equipment & pockets','Outfits keep their contents. Furniture and nearby clothes open in the same inventory.'")
unique690("action371(quick('Reflow grids',reset,'bag'))", "action371(quick('Reflow grids',reset,'bag'),btn('Find clothes',()=>dressGrid711(),'small',inFacility(),'shirt'),...(clothShop96()||salonOpen96()?[btn('Visit counter',()=>openLook(40),'small',false,'bag')]:[]))")
unique690('shelves surfaces clutter cloth mitt loose objects containers proximity slots stacks wallet','wardrobe closet fitting room stylist salon purchases clothing shelves surfaces clutter cloth mitt loose objects containers proximity slots stacks wallet')
unique690('in Inventory → My wardrobe → Colors.', 'in the wardrobe or on your home shelves.')
unique690('Bare feet in the wardrobe.', 'Bare feet in Inventory.')
