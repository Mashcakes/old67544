# The saved, signed grid coordinate is authoritative. There is no second
# layout for the camera, and no second inventory for the things it shows.
before(2423,part('surfaces779.js'))
unique690('const junk664={cloth699:', '''const junk664={fork779:['Dinner fork',.09,'#bccbd0'],knife779:['Butter knife',.12,'#b8c1c4'],napkin779:['Linen napkin',.04,'#efdebc'],linen779:['Woven tablecloth',.84,'#539082'],check779:['Gingham tablecloth',.84,'#b65345'],stripe779:['Striped tablecloth',.84,'#47739a'],mouse779:['Wireless mouse',.18,'#4b5260'],keys779:['Keyboard',1.41,'#313848'],display779:['Monitor',7.2,'#303847'],date779:['Desk calendar',.23,'#ffeace'],pad779:['Sketch pad',.43,'#bda77b'],cloth699:''')
unique690("const list=Object.fromEntries(['cloth699','mitt699','towel699','vase699','recipe699',...loose664]", "const list=Object.fromEntries([...Object.keys(setting779),'cloth699','mitt699','towel699','vase699','recipe699',...loose664]")
unique690("else if(o.t==='junk'&&own(junk664,o.k))q.k=o.k;", "else if(o.t==='junk'&&own(junk664,o.k)){q.k=o.k;if(o.unfold779&&cover779(q))q.unfold779=true}")
unique690('s.rooms699=arr(raw.rooms699)', 's.rooms779=arr(raw.rooms779).filter(id=>own(L,id)).slice(0,160);s.rooms699=arr(raw.rooms699)')
unique690('s.rooms779=arr(raw.rooms779)', 's.linen779=!!raw.linen779;s.rooms779=arr(raw.rooms779)')
unique690("r={id:'lock:'+pos,w,h,locked779:kind,u}","r={id:'lock:'+pos,w,h,locked779:kind,u,a:{ref:'fixed:'+pos}}")
unique690('function deskDate228(){','function deskDate228(local=false){\n const dx=local?-.692:0,dz=local?.327:0;')
unique690('box(.692,.839,-.327,.31', 'box(dx+.692,.839,dz-.327,.31')
unique690('box(.692,1.066,-.293,.31', 'box(dx+.692,1.066,dz-.293,.31')
unique690('box(x,z-(h?.007:.026),-.286,h?.061', 'box(dx+x,z-(h?.007:.026),dz-.286,h?.061')
unique690('function home664(){seed699();','function home664(){seed699();seed779();')
unique690('function slotPanel651(o){','function slotPanel651(o){if(p.lot)home664();')
unique690('function mesh699(o,y,c){','function mesh699(o,y,c){\n if(prop779(o,y,c))return true;')
unique690("if(a.q?.t==='junk')return ['umbrella','vase699'].includes(a.q.k)?2:1;", "if(a.q?.t==='junk')return a.q.k==='display779'?6:a.q.k==='keys779'?2:['umbrella','vase699'].includes(a.q.k)?2:1;")
unique690("if(q.t==='junk'&&q.k==='umbrella'&&t==='pocket')", "if(q.t==='junk'&&['umbrella','keys779','display779'].includes(q.k)&&t==='pocket')")
unique690(" if(q.t==='junk'&&!a.box&&['cloth699'", " if(q.t==='junk'&&(setting779[q.k]||['plate','cup699','mug'].includes(q.k)))return actions779(o,a,m)+acts652(o,a,m);\n if(q.t==='junk'&&!a.box&&['cloth699'")
unique690(" if(a.q?.t==='junk'&&!a.box&&a.q.k==='remote')", " if(a.q?.t==='junk'&&['plate','fork779','knife779','cup699','mug'].includes(a.q.k))return serve779(o,a,m);\n if(a.q?.t==='junk'&&!a.box&&a.q.k==='remote')")
unique690("if(toBox&&!m)return no('Nothing in reach to put this in.');", "if(toBox&&!m)return no('Nothing in reach to put this in.');\n if(toBox&&!a.box&&!o.placement707&&!room779(m,a))return no('No clear space on this surface. Move something first.');")
unique690(' if(!old||old.id===id)return;', " if(!old||old.id===id)return;\n if(!room779(to,a))return refuse707(o,'Clear a space on that surface first.');")
unique690("return select('Transfer to','',{'':'Choose nearby…',...Object.fromEntries(list.map(b=>[b.id,b.name]))},id=>{\n  if(!id||!can651(o))return;", "return select('Transfer to','',{'':'Choose nearby…',...Object.fromEntries(list.map(b=>[b.id,b.name]))},id=>{\n  if(!id||!can651(o))return;if(!room779(list.find(t=>t.id===id),a))return refuse707(o,'No clear space.');")
unique690('const [w,h]=footprint707(a);result.push({id,a,w,h})','const [w,h]=foot779(a,m);result.push({id,a,w,h})')
unique690("if(m){for(const g of guests651(m))if(!['packup:'].includes(g.ref))add(read651(o,g.ref))}", "if(surface779(m))collect779(m,add);else if(m){for(const g of guests651(m))if(!['packup:'].includes(g.ref))add(read651(o,g.ref))}")
unique690("const cols=space<=4?3:space<=12?4:5;", "if(surface779(m))return layout779(m,items,o.placement707,!o.draw779);\n const cols=space<=4?3:space<=12?4:5;")
unique690('function rotatable707(o,a){const [w,h]=footprint707(a);', 'function rotatable707(o,a){const [w,h]=foot779(a,a.box&&boxOf651(o));')
unique690('const [w,h]=footprint707(v),shape=r||{w,h},same=from===b;', '''const same=from===b,[w,h]=foot779(v,b.m779),shape=same?r:{w,h};
 if(b.taken[index]?.locked779||b.m779&&index>=b.limit779)return;''')
unique690(' const cells=[];\n for(let y=0;y<h;y++)for(let x=0;x<w;x++){', ''' if(board.m779&&!board.legacy779&&pos+(h-1)*cols+w>board.limit779)return;
 const cells=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){''')
unique690('const text=style(r.pos,r.width,r.height);', '''const text=style(r.pos,r.width,r.height);
  if(r.locked779){markup.push(fixed779(r,text,b));continue}''')
unique690('return `<div class="board707" style="--cols:${b.cols}"', 'return `${b.m779?caption779(b):\'\'}<div class="board707${b.m779?\' surface779\':\'\'}" style="--cols:${b.cols}"')
unique690('if(bin&&itemCount(bin)||G.slots651){top651(f,bin,y);top664(f,y)}', '''if(bin&&itemCount(bin)||G.slots651){
   if(!draw779(f,bin,y)){top651(f,bin,y);top664(f,y)}
  }''')
unique690('if(k===\'desk\')stationMesh300(f);', "if(k==='desk'&&(location200||!desk779(f)))stationMesh300(f);")
unique690('if(residing246(p.lot)){drawPaper228(f,0);deskDate228()}', 'if(desk779(f)){if(residing246(p.lot))drawPaper228(f,0);return}\n  if(residing246(p.lot)){drawPaper228(f,0);deskDate228()}')
unique690('desk?-1.049+col*.248:', 'desk?-1.05+col*.3:')
unique690('desk?-.36+row*.672:', 'desk?-.42+row*.84:')
unique690('function stationMesh300(f){\n const owned=deskPlace300(f),tower=owned?mounted300(f,false):null,book=bookAt300(f);', '''function stationMesh300(f,part779=null){
 const owned=deskPlace300(f),tower=part779?(book300(part779)?null:part779):owned?mounted300(f,false):null,book=part779?(book300(part779)?part779:null):bookAt300(f);''')
unique690('box(x,.841,.22,.755,.038,.249,', 'if(!part779)box(x,.841,.22,.755,.038,.249,')
unique690('  if(owned){\n   for(let i=0;i<4;i++)box(x,.88,', '  if(owned&&!part779){\n   for(let i=0;i<4;i++)box(x,.88,')
unique690('if(!destination||to.condition<=0||mounted300(to,book))', "if(destination&&!room779(piece550(to,0,1,14),{type:'unit699',icon:'desktop',u}))return toast('Clear a space on the desk first.');\n  if(!destination||to.condition<=0||mounted300(to,book))")
unique690('function goods651(k,x,z,y,a){\n tr(x,z,a);', '''function goods651(k,x,z,y,a){
 tr(x,z,a);
 if(solid514(k)){
  if(k==='meal'||k==='wrapMeal'||k==='bowlMeal'||k==='salad'){tr(x,z,a,y+.005,.145);stock239(k==='meal'?1:k==='wrapMeal'?3:2)}
  else if(k==='fruit'||k==='berries')oval(0,y+.078,0,.073,.073,.073,'#bf453e',7);
  else{box(0,y+.003,0,.135,.142,.09,'#c56c36');box(0,y+.06,0,.138,.053,.092,'#efd57c')}
  tr();return
 }''')
edit(286,'</style>',part('surface779.css')+'\n</style>')
