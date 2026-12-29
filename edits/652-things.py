# Individual objects, burglary, card payment, weight; cloth that hangs.
def swap652(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert sum(src[n].count(old) for n in hit)==count,(hit,old[:90])
    for n in hit:src[n]=src[n].replace(old,new)
before(2423,part('things652.js'))
edit(286,'</style>',part('things652.css')+'\n</style>')
# --- break-ins: what is in the room, not a random sum
n=[i for i,row in enumerate(src) if "btn('Take valuables',()=>{G.cool['illegal'+l.id]=G.day;" in row];assert len(n)==1,n
a=src[n[0]].index("if(!visitor){let used=G.cool['illegal'+l.id]===G.day;");b=src[n[0]].index("used,'bag')}</div>`}",a)+len("used,'bag')}</div>`}")
src[n[0]]=src[n[0]][:a]+"if(!visitor){body+=`<div class=\"note\">Unauthorized entry. Staff services are unavailable. Drawers, shelves and tables hold what the people here own. Walk up to one and search it, or lift what you can carry.</div><div class=\"actions\">${btn('Search what is in reach',()=>show('bag'),'bad fill',false,'bag')}</div>`}"+src[n[0]][b:]
swap652(" G.access={id,forced:force,invited,until:invited?now()+2:0};closeAll();populateRoom();"," G.access={id,forced:force,invited,until:invited?now()+2:0};seedLot652();closeAll();populateRoom();")
swap652(" return publicRooms[lot]=fs"," return publicRooms[lot]=thin652(lot,fs)")
swap652("cap,bin:movable?f.bins550?.[kind]||{}:spot?.bag||{},pt,f,kind,spot,","cap,private:!movable&&theft652(),bin:movable?f.bins550?.[kind]||{}:spot?.bag||{},pt,f,kind,spot,")
swap652("const reports=o.reports??={};if(!reports[from.id]){","const reports=o.reports??={};if(theft652())burgle652();else if(!reports[from.id]){")
swap652("resolveCustody(c){closeReview112();forget637();","resolveCustody(c){closeReview112();forget637();seize652();")
swap652("  if(value)transact(value,'Cash taken · '+a.f.name);","  if(value){const s=kit651();add652({t:'wallet',n:a.f.name,cash:value,cards:['ID','Bank card'],at:me652(live651('pocket:3')?'pocket:3':'pocket:0')})}")
swap652("toast(value?money(value)+' taken from '+shortName(a):","toast(value?shortName(a)+'’s wallet is in your pocket. Look inside it in the inventory.':")
# --- a bag put down keeps what is in it
swap652("  if(!itemCount(bag))continue;","  const pack652=own(bagTypes,r.pack)&&r.pack!=='none'?r.pack:'';if(!itemCount(bag)&&!pack652)continue;")
swap652("spots.push({id:n,lot:r.lot,x:r.x,z:r.z,fixed,name,bag,private:!!r.private});","spots.push({id:n,lot:r.lot,x:r.x,z:r.z,fixed,name,bag,private:!!r.private,...(pack652?{pack:pack652,color:isColor(r.color)?r.color:''}:{})});")
swap652(" if(from.spot&&!itemCount(from.bin)){"," if(from.spot&&!from.spot.pack&&!itemCount(from.bin)){")
swap652("cap:t.name?Math.max(96,usedSpace(t.bag)):96,spot:t","cap:t.pack?bagTypes[t.pack].space:t.name?Math.max(96,usedSpace(t.bag)):96,spot:t")
swap652("return side!=='trunk'?0:Object.entries(kit?.stowed||{})","return side!=='trunk'?0:(kit===G?.carry?loaded652(c):0)+Object.entries(kit?.stowed||{})")
# --- paying, keys, documents
swap652("const purse607=()=>cheats.rich?Infinity:G.cash;","const cash607=()=>cheats.rich?Infinity:G.cash,purse607=()=>cheats.rich?Infinity:G.cash+(auto652()?Math.floor(G.bank):0);")
swap652("G.bank+purse607()","G.bank+cash607()",2)
swap652("const bank=Math.min(G.bank,cost);if(cost>bank&&!spend(cost-bank,label))return false;","const bank=Math.min(G.bank,cost);cashOnly652=true;const ok652=!(cost>bank)||spend(cost-bank,label);cashOnly652=false;if(!ok652)return false;")
swap652("v=Math.round(v);if(v<0&&!cheats.rich&&G.cash+v<0){","v=Math.round(v);const card652n=charge652(v,t);if(card652n){v+=card652n;if(!v)return true}if(v<0&&!cheats.rich&&G.cash+v<0){")
swap652(" if(!isOpenRide(c)&&!c.coach175&&!doorSide(c))return toast('Both doors are blocked.');"," if(haul652())return toast('Load it into the trunk or put it down first.');if(keyless652(c))return;\n if(!isOpenRide(c)&&!c.coach175&&!doorSide(c))return toast('Both doors are blocked.');")
swap652(" let outdoors=force?observeCrime(p,1):[];"," if(id===homeId()&&!force&&!invited&&lockedOut652())return;\n let outdoors=force?observeCrime(p,1):[];")
swap652("(!qualified(driverClass(s.driver))||!wallet651())","(!qualified(driverClass(s.driver))||!has652('license'))")
swap652("a[1]==='Hand over documents'&&!wallet651()?'I don’t have my wallet on me.'","a[1]==='Hand over documents'&&!has652('license')?'I don’t have my license on me.'")
# --- weight and full hands
swap652("walkTarget?.hike127||carry498)sprint=false;","walkTarget?.hike127||carry498||strain652())sprint=false;")
swap652("*(p.lot?.8:1)*cl(1-p.bio.injury*.019,.56,1);","*(p.lot?.8:1)*slow652()*cl(1-p.bio.injury*.019,.56,1);")
swap652("tick634();tick639();","tick634();tick639();tick652();")
swap652("addPrompt550(list);prompt552(list);","addPrompt550(list);prompt652(list);prompt552(list);")
swap652(" if(carry498&&act!=='preview'&&!f.onScreen56&&p&&(p.f===f||faceActors.get(f)===p))bag498(x,z,a,y);"," if(carry498&&act!=='preview'&&!f.onScreen56&&p&&(p.f===f||faceActors.get(f)===p))bag498(x,z,a,y);\n const load652n=act!=='preview'&&!f.onScreen56&&!seat244()&&p&&!p.ride&&(p.f===f||faceActors.get(f)===p)&&haul652();\n if(load652n){furnMesh652(load652n,x+sin(a)*.46,z-cos(a)*.46,a,y+(haul652kinds[load652n.k][1]>80?.62:.84)*(f.height||1));if(!act)act='reach652'}")
swap652("  if(seated||act==='reach'){elbow=","  if(act==='reach652'){elbow=[xx*1.04,should-.27,-.1];hand=[xx*.92,.98+bob,-.36]}\n  if(seated||act==='reach'){elbow=")
swap652("'leap','limp','jump',","'leap','limp','jump','reach652',")
swap652("  if(act&&!riderArm(pose,side,elbow,hand,bob)","  if(act&&act!=='reach652'&&!riderArm(pose,side,elbow,hand,bob)")
swap652("G.places550??={spots:[],seq:0};\n function items(","G.places550??={spots:[],seq:0};floorThings652();\n function items(")
# --- cloth: only where the legs were drawn upright and the torso alone bends
swap652(" const torsoLean=leanPose+hush*.191;if(hush||aid527||sportRig68)leanPose=0;if(sportRig68)roll=0;if(pose&&!seated&&act!=='rest')leanPose=0;"," const torsoLean=leanPose+hush*.191,cloth652=!!(hush||aid527||sportRig68||pose&&!seated&&act!=='rest')&&!swim&&!fallen;if(hush||aid527||sportRig68)leanPose=0;if(sportRig68)roll=0;if(pose&&!seated&&act!=='rest')leanPose=0;fold652=[0,.46];")
swap652("  foot[1]+=poseLift;if(!region120","  if(knee[2]<fold652[0])fold652=[knee[2],knee[1]];\n  foot[1]+=poseLift;if(!region120")
swap652(" leanPose=torsoLean;if(sportRig68){joint565="," leanPose=torsoLean;hang652=cloth652?fold652:null;if(sportRig68){joint565=")
swap652(" form.top148=false;\n for(let side of [-1,1]){"," form.top148=false;hang652=null;\n for(let side of [-1,1]){")
swap652(" form.top148=true;if(f.pulse128)trim128("," hang652=cloth652?fold652:null;form.top148=true;if(f.pulse128)trim128(")
swap652(" const other322=!simple&&!preview&&bag322(f,act);"," hang652=null;const other322=!simple&&!preview&&bag322(f,act);")
swap652("if(leanPose){const pivot=joint565||.86,v=y-pivot;y=pivot+v*cos(leanPose)+z*sin(leanPose);z=z*cos(leanPose)-v*sin(leanPose)}","if(leanPose){const pivot=joint565||.86,v=y-pivot,lean=hang652&&v<0&&leanPose>0?leanPose*Math.max(0,1+v/.17):leanPose;if(hang652&&v<0&&z<.08)z+=hang652[0]*cl(-v/Math.max(.12,pivot-hang652[1]),0,1)*cl((.08-z)/.16,0,1);y=pivot+v*cos(lean)+z*sin(lean);z=z*cos(lean)-v*sin(lean);if(hang652&&y<.03)y=.03}")
# A bag comes off to lie down, wash or exercise.
swap652(" if((!pose?.cab275||pose.sill&&pose.sill.t<.23)&&!f.private123"," if((!pose?.cab275||pose.sill&&pose.sill.t<.23)&&!(pose&&/^(rest|wash123|wash|stretch|curl|squat|breathe|yoga|soak)$/.test(pose.kind||act))&&!f.private123")
