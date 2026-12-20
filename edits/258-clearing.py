# A clearing has a handful of residents, not a spawn roll on every draw.
# Their ranges are inside surveyed gaps between the paths, trees and parkway.
before(2179,part('clearing258.js'))
edit(2179,'return {basin154:num(v?.basin154', 'return {woods258:readWoods258(v?.woods258),epoch258:num(v?.epoch258,0,0,1e10),basin154:num(v?.basin154')
edit(1095,'let raw={...G,link134:', 'let raw={...G,green87:G.green87&&{...G.green87,epoch258:G.green87.epoch258+worldTime},link134:')
edit(2959,'G.link134.time+=dt;streetTick136(dt);','G.link134.time+=dt;streetTick136(dt);if(!p.lot&&!watching)woodsTick258(dt);')
section(2179,' const groups=[],g=green87(),bay=bay86(),lit=solar85().height,fast=', ' if(abs(p.z-center(0))<70&&lit>-.083){', ''' const groups=[],g=green87(),bay=bay86(),lit=solar85().height;
 time+=g.epoch258;
 for(let i=0;i<2;i++)if(dist(p,drives127[i])<88){
  groups.push(wild258(i*3),wild258(i*3+1))
 }
''')
section(2179,'   const X=x+(x<center(-1)?-1:1)*child*1.09,', ' }else if(k===1){', '''   family258(t,child)
  }
''')
# Draw a moving animal at its actual coordinates. Looking at a different
# point on a former orbit must not make the animal vanish at a screen edge.
section(2179,'  const t=time*(.57+.067*i),a=t+i*4.1,river=i>=2;', '  tr();if(dist(p,l)>52||wet>', '''  const age=time+green87().epoch258,t=age*(.57+.067*i),a=t+i*4.1,river=i>=2;
  watch258(i,l,a,age,s.height);
''')
# The same survey underpins the low forest floor. No new solid obstacles
# and no extra draws from the existing seeded street generator.
edit(2453,' parkway127(x,z,wood);',' floor258(x,z,points,wood);\n parkway127(x,z,wood);')
edit(1551,'Follow the loop on foot, approach wildlife quietly and use Observe to log a sighting.', 'Follow the loop on foot and watch the clearings on either side of the road. Running or revving nearby can send deer and foxes into cover. Approach quietly and use Observe to log a sighting.')
