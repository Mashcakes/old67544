# Retain every existing slot, including the kitchen sink, TV and workstation.
# Only new starters / an explicit layout purchase move the partition.
edit(892,"['wall',8,0,1],['wall',8,1,1]","['wall',7,0,1],['wall',7,1,1]")
edit(892,"['wall',8,2],['door',9,2]];", "['wall',8,2],['door',9,2],['wall',7,2],['sink',8,0]];")
before(1975,part('rooms329.js'))
# Some pole-facing fixtures on generator plans at the far edge of the room
# faced a wall or a neighboring shower. Turn in place, preserving every key.
edit(1845,' if(l?.parent67)restoreFixtures246(l,fs);', ''' for(const f of fs)if(wet329(f)&&furnSize(f).every(n=>n===1)&&!face329(fs,f)){
  const facing=[2,1,3,0].find(r=>face329(fs,{...f,r}));if(facing!=null)f.r=facing
 }
 if(l?.parent67)restoreFixtures246(l,fs);''')
edit(1975,'Open kitchen and living room with a desk by the entrance.', 'Open kitchen, a desk by the entrance and a private shower room with its own basin.')
edit(1975,',...homes302];',',...homes302,...suites329];')
edit(1975,"const group=i=>i>=10?'flex'", "const group=i=>i>=14?'bath':i>=10?'flex'")
edit(1975,"flex:'Flex homes'", "flex:'Flex homes',bath:'Bath suites'")
edit(1975,'{flex:10,private:4,open:0}', '{bath:14,flex:10,private:4,open:0}')
edit(286,'</style>', '@media(max-width:525px){#panel[data-screen=plans186] .tabs{display:grid;grid-template-columns:1fr 1fr}}\n</style>')
section(1975,"  else if(['shower','sink','shower2','toilet','washer'].includes(k))",'  else v=rect(-d+', '''  else if(k==='shower2')v=rect(-9.4,-4.4,18.8,8.8,'#f4f3ed',2)+rect(-8,-3.1,16,6.2,'#83cbd2',2.5)+rect(-6,-.5,1,1,'#335667')+line('M0 -4V-2','#365770');
  else if(k==='shower')v=rect(-4.6,-4.6,9.2,9.2,'#b2e1e3')+line('M-4 4V-4H4V4M0 -4V-2M-1 -2H1','#ebf9fa',1.2)+rect(-.6,.5,1.2,1.2,'#2f6b84');
  else if(k==='toilet')v=rect(-3,-4,6,2.6,'#e6ecf4')+rect(-2.52,-1.5,5.04,5.32,'#f7fdff',2.4)+rect(-1.37,-.31,2.74,3,'#68a3b7',1.21);
  else if(k==='sink')v=rect(-4.7,-4.7,9.4,9.4,'#e0dbca')+rect(-3.1,-2.2,6.2,5.25,'#7cafbd',1.16)+line('M0 -4V-.96','#394d6a',1.12);
  else if(k==='washer')v=rect(-4.55,-4.46,9.1,8.92,'#b4bfce')+rect(-3.56,-2.9,7.12,5.8,'#485971',1.95)+line('M-4 4H4','#fff');''')
# A real basin mirror uses the same depth test, reflection, POV and phone as a vanity.
edit(2300,"const isGlass122=f=>", "const isGlass122=f=>glass329(f)||")
edit(2300,"const z=tall?.48:pair?-.15:-.297", "const basin=f.k==='sink',z=tall?.48:basin?-.447:pair?-.15:-.297")
edit(2300,'const gain=tall||pair?.96:', 'const gain=tall||pair||basin?.96:')
edit(2300,'w:tall?.495:pair?.386:1.02,lo:tall?.157:pair?.899:.928,hi:tall?1.85:pair?1.788:1.922', 'w:tall?.495:basin?.48:pair?.386:1.02,lo:tall?.157:basin?1.225:pair?.899:.928,hi:tall?1.85:basin?2.187:pair?1.788:1.922')
edit(2300,"f.k==='mirror'?'Full length':'Vanity · '","f.k==='mirror'?'Full length':f.k==='sink'?'Basin mirror':'Vanity · '")
edit(2300,"vanity?'Vanity portrait':'Full-length mirror photo'", "vanity?'Vanity portrait':f.k==='sink'?'Mirror portrait':'Full-length mirror photo'")
edit(1889,"if(['mirror','vanity'].includes(f.k))html+=glassLink122(f)","if(['mirror','vanity'].includes(f.k)||glass329(f))html+=glassLink122(f)")
edit(1963,"f.bare217?'Add upper cupboards':'Remove upper cupboards'", "basin329(f)?f.bare217?'Add mirror cabinet':'Remove mirror cabinet':f.bare217?'Add upper cupboards':'Remove upper cupboards'")
edit(1978,"'washer','fridge','stove','sink','toilet','desk'", "'washer','fridge','stove','sink','toilet','shower','shower2','desk'")
section(1978,' const face=(fs,f)=>{',' const supported=(fs,f)=>',' const face=face329;')
# Treat front clearance as part of a new purchase without invalidating old rooms.
edit(1475,' const a=pathProblems(next);', ''' const trapped=next.find(v=>wet329(v)&&!face329(next,v)&&(v===f||face329(fs,v)));
 if(trapped){placementIssue='Leave a clear tile in front of the '+FURN[trapped.k][0].toLowerCase()+'.';return false}
 const a=pathProblems(next);''')
edit(1550,'Mirror a layout or add its flooring and paint before installing.', 'Mirror a layout or add its flooring and paint before installing. Bath suites have a separate shower and tub or two private bathrooms. Fit a sink against an outside wall in an enclosed bathroom for a working mirror cabinet.')
