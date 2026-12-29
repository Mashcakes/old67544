def swap634(old,new,count=1):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1 and src[hit[0]].count(old)==count,(hit,old[:80])
    src[hit[0]]=src[hit[0]].replace(old,new)
def body634(head,new):
    hit=[n for n,row in enumerate(src) if head in row];assert len(hit)==1,(hit,head)
    row=src[hit[0]];i=row.index(head);j=row.index('\n}\n',i)+3;src[hit[0]]=row[:i]+new+row[j:]
before(1475,part('posts634.js'))
# --- 633: the farm road stops where the city's crossing starts, as Juniper's does.
swap634("""  S(-5.7,5.7,-.085,'#a8946c');S(-4.2,4.2,-.034,'#4a4850');for(const k of [-1,1])S(k*3.83,k*3.94,-.006,'#efe6d4',.12);
  if(i%3)for(const k of [-1,1])S(k*.07,k*.16,-.004,'#e2b355',.1);
  if(i%7===3)for(const k of [-1,1]){const q=off553(a,k*6.6);if(yard617(q))continue;box(q.x,-.1,q.z,.13,1.18,.13,'#7a654f')}""","""  const L633=spine617.at(-1).s,e633=q=>Math.min(q.s,L633-q.s),end633=Math.min(e633(a),e633(b));
  if(end633>=7.4){
   const wide=q=>1.32*easeBody((17-e633(q))/9),band=(n,y,c)=>quad(E(a,-n-wide(a),y),E(b,-n-wide(b),y),E(b,n+wide(b),y),E(a,n+wide(a),y),c);
   band(5.7,-.085,'#a8946c');band(4.2,-.034,'#464652');
   if(end633>16.5)for(const k of [-1,1])S(k*3.83,k*3.94,-.006,'#efe6d4',.12);
   if(end633>14&&i%3)for(const k of [-1,1])S(k*.07,k*.16,-.004,'#e2b355',.1);
   if(end633>25&&i%7===3)for(const k of [-1,1]){const q=off553(a,k*6.35);if(yard617(q))continue;post634('marker',q,a.a,{n:i+k+1,front:k})}
  }""")
swap634("for(const [k,dir] of [[7,1],[spine617.length-8,-1]])","for(const [k,dir] of [[9,1],[spine617.length-10,-1]])")
# --- 634: posts and signs as objects
swap634("{const q=off553(a,k*5.87);box(q.x,-.081,q.z,.127,.884,.119,'#705643');box(q.x,.788,q.z,.13,.15,.122,'#ffe3a1',.75)}","post634('marker',off553(a,k*5.87),a.a,{n:j+k+1,front:k});")
body634("function sign553(q,dir,text,sub){\n","function sign553(q,dir,text,sub){post634('sign',q,dir,{text,sub})}\n")
body634("function limit577(q,a){\n","function limit577(q,a){post634('limit',q,a,{text:String(Math.round(localLimit(q)/1.609344))})}\n")
swap634("build553();build617();","build553();build617();raise634();")
swap634("life618();\n","life618();fallen634();\n")
swap634("housemates489(dt);wait492(dt);","housemates489(dt);wait492(dt);tick634();")
swap634("function swept139(c,dx,dz,da){\n","function swept139(c,dx,dz,da){\n sweep634(c,dx,dz);\n")
swap634("if(raw.follow628)g.follow628=read628(raw.follow628);","if(raw.follow628)g.follow628=read628(raw.follow628);if(raw.posts634)g.posts634=read634(raw.posts634);")
# --- 635: lettering. Equal runs on neighbouring rows become one rectangle:
# fewer, larger pieces. A word keeps or loses detail as a whole, so distant
# signs no longer show half a letter.
swap634("let verts=[],faces=[],","let runs635=[],verts=[],faces=[],")
swap634("const a=new Float32Array(verts);verts=[];return mesh139(a)","const a=new Float32Array(verts),words=runs635;verts=[];runs635=[];return mesh139(a,words)")
swap634("function mesh139(a){\n","function mesh139(a,words=[]){\n let word=0;\n")
swap634("   const level=size>.73?0:size>.32?1:2;","   while(word<words.length&&j>=words[word][1])word++;\n   if(word<words.length&&j>=words[word][0])size=words[word][2];\n   const level=size>.73?0:size>.32?1:2;")
swap634("col='#fff3d5',light=.62){\n if(!label)return;\n if(!signMasks.has(label)){\n  let c=document.createElement('canvas');c.width=240;c.height=16;","col='#fff3d5',light=.62,fine=false){\n if(!label)return;const name635=fine?label+'|fine':label,X635=fine?520:240,Y635=fine?30:16;\n if(!signMasks.has(name635)){\n  let c=document.createElement('canvas');c.width=X635;c.height=Y635;")
swap634("ctx.font='900 15px Arial';ctx.textBaseline='top';ctx.fillStyle='white';ctx.fillText(label,1,0);\n  const pix=ctx.getImageData(0,0,240,16).data,lines=[];let low=16,high=0,w=0;\n  for(let j=0;j<16;j++){for(let i=0;i<240;){if(pix[4*(j*240+i)+3]<115){i++;continue}let start=i;\n   while(i<240&&pix[4*(j*240+i)+3]>=115)i++;","ctx.font=fine?'800 27px Arial':'900 15px Arial';ctx.textBaseline='top';ctx.fillStyle='white';ctx.fillText(label,1,0);\n  const pix=ctx.getImageData(0,0,X635,Y635).data,lines=[];let low=Y635,high=0,w=0;\n  for(let j=0;j<Y635;j++){for(let i=0;i<X635;){if(pix[4*(j*X635+i)+3]<115){i++;continue}let start=i;\n   while(i<X635&&pix[4*(j*X635+i)+3]>=115)i++;")
swap634("}}signMasks.set(label,{lines,w,low,high});","}}\n  const open=new Map(),rects=[];for(const [i,j,k] of lines){const n=i*1000+j,q=open.get(n);if(q&&q[2]+q[3]===k)q[3]++;else{const r=[i,j,k,1];open.set(n,r);rects.push(r)}}\n  signMasks.set(name635,{lines:rects,w,low,high});")
swap634("=signMasks.get(label),","=signMasks.get(name635),")
swap634(" for(let [i,j,k] of lines){let a=x+(i-w*.5)*step,b=x+(j-w*.5)*step,t=y+h*.5-(k-low)*unit;quad(point519(0,a,t,z),point519(1,b,t,z),point519(2,b,t-unit,z),point519(3,a,t-unit,z),col,1,light)}"," const from635=verts.length/7;\n for(let [i,j,k,n] of lines){let a=x+(i-w*.5)*step,b=x+(j-w*.5)*step,t=y+h*.5-(k-low)*unit;quad(point519(0,a,t,z),point519(1,b,t,z),point519(2,b,t-unit*n,z),point519(3,a,t-unit*n,z),col,1,light)}\n if(!stream68&&glReady&&verts.length/7>from635)runs635.push([from635,verts.length/7,h]);")
# --- 636: fuel prices. One layout at every distance; the price itself is
# readable to 170 m, and the plain sign beyond that matches it.
swap634("facadeType(sign,5.55,6.419,'GAS',3.15,.73,white,.95);facadeType(sign,4.29,6.419,'EV',2.18,.71,'#78efdd',1);","for(const [y,t,c] of [[5.55,'GAS','#ffe784'],[4.29,'EV','#81f4cf']]){box(sign,y-.55,6.37,3.9,1.1,.05,'#182a36');facadeType(sign-1.19,y,6.43,t,1.16,.43,c,1,true)}")
swap634("if(dist(p,l)>59||!visible(l,27))continue;","const far636=dist(p,l);if(far636>170||!visible(l,27))continue;")
swap634("facadeType(x-1.19,y,6.53,label,1.16,.43,c,1);facadeType(x+.64,y,6.53,n.toFixed(2),2.31,.72,c,1)","facadeType(x-1.19,y,6.54,label,1.16,.43,c,1,far636<70);facadeType(x+.64,y,6.54,n.toFixed(2),2.31,.72,c,1,far636<70)")
# Expressway poles: they stand on the barrier, out of reach of a car, so they
# stay solid. A base plate, a taper and a bracket instead of a bare stick.
swap634("box(0,0,0,.108,4.98,.114,'#4d5961');link([0,4.9,0],[-1.34*side,5.53,0],.073,'#626668',.068,5);","box(0,-.02,0,.3,.05,.3,'#7b8385');tapered(0,.03,0,.2,.34,.2,.15,.15,'#5a6569');cylinder(0,.3,0,.078,4.68,'#566166',7,.05);box(0,.75,side*0+.082,.075,.24,.012,'#3b4448');link([0,4.9,0],[-1.34*side,5.53,0],.052,'#626668',.042,6);")
swap634("box(right,.28,0,.083,2.65,.083,'#969b9c');","box(right,.57,0,.26,.05,.24,'#7b8385');tapered(right,.6,0,.16,.2,.15,.09,.09,'#828a8c');box(right,.6,0,.085,2.33,.06,'#969b9c');")
# The board used the price per litre while the station's label said gallons.
swap634("[[5.55,'GAS',pumpRate(l),'#ffe784']","[[5.55,'GAS',pumpRate(l)*(G.modern.miles?3.785411784:1),'#ffe784']")
# A sign's old batch is empty now that the sign is its own object.
swap634("const store=q=>{tr();chunks.push({x:q.x,z:q.z,m:finishMesh()})};","const store=q=>{tr();const m=finishMesh();if(m.count||m.faces?.length)chunks.push({x:q.x,z:q.z,m})};")
