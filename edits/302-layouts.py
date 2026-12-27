# Never reinterpret old furniture saves or reuse a plan number. Keep the
# starter TV, sofa, wardrobe, cork and workstation in their original slots.
edit(892,"['divider',8,0,1],['divider',8,1,1],['divider',10,2]", "['wall',8,0,1],['wall',8,1,1],['wall',10,2]")
edit(892,"['desk',10,5,1]];", "['desk',10,5,1],['wall',8,2],['door',9,2]];")
before(1975,part('homes302.js'))
edit(1975,',...flats199,...porches246];',',...flats199,...porches246,...homes302];')
# Variety in new construction follows lot dimensions and the front style,
# not a second RNG. Addresses, occupied saves and upstairs grids stay fixed.
edit(1411,'const index=slim?options[0]:levels===1&&spare?', '''const alternative=mod(l.seq+2*l.i+3*l.j,6)===1;
  const index=alternative?(slim?13:spare?10:deep||a.type===3?11:12):slim?options[0]:levels===1&&spare?''')
edit(1975,"return near('shower',2,2)||near('shower2',2,2)?5:near('stove',2,1)?4:-1", '''if(plan.zones){
   const x=flip?10-i:i;
   for(const [x0,y0,x1,y1,finish] of plan.zones)if(x>=x0&&x<=x1&&j>=y0&&j<=y1)return finish;
   return -1
  }
  return near('shower',2,2)||near('shower2',2,2)?5:near('stove',2,1)?4:-1''')
section(1975,'function sketch186(q){','V.plans186=o=>',part('sketch302.js'))
section(1975,'const divided=o.index>=4;', ' const home=homeLot();', '''const group=i=>i>=10?'flex':i>=4?'private':'open',category=group(o.index),divided=q.fs.some(f=>f.k==='door');
 let body=tabs({open:'Open layouts',private:'Separate rooms',flex:'Flex homes'},category,v=>{o.index={flex:10,private:4,open:0}[v];redraw(true)});''')
edit(1975,"(i>=4)!==divided?'':", "group(i)!==category?'':")
edit(1975, 'Green openings are sliding doors. Walk up to open.', 'Green thresholds mark pocket doors. Walk up to open.')
edit(1550,'Keep an open path from the front door.', 'Keep an open path from the front door. In Layouts, Flex homes includes floor plans for two workstations, a workshop, shared bedrooms and compact living. Mirror a layout or add its flooring and paint before installing.')
edit(286,'</style>',part('homes302.css')+'\n</style>')
