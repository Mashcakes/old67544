function powerClock269(h,lost){
 const all=G.modern.desks,l=p.q[0]?.live,id=G.modern.pc,d=all[id];
 const work=l?.pc269===id||l?.beacon?.device==='pc',home=inHome70();
 // A closed notebook on the shelf or in a backpack isn't plugged in. A
 // docked notebook can charge independently while the tower is being used.
 for(const k in all){
  const a=all[k];if(computerModels[k][2]!=='book'||a.cell269>=100)continue;
  if(!a.place300?.startsWith('desk:')&&!(id===k&&(work||l?.charge300)))continue;
  const device=handUnit(true,k),dock=a.place300?.startsWith('desk:home:');
  if(dock?!G.room.fs.some(f=>f.k==='desk'&&f.condition>0&&f.station300===+a.place300.slice(10)):!power300(device))continue;
  const t=home||dock?Math.max(0,h-lost):h;if(t<=0)continue;
  const hours=t*54/cap269(device),fast=Math.min(hours,Math.max(0,80-a.cell269)/39);
  const gain=Math.min(100-a.cell269,fast*39+(hours-fast)*21);a.cell269+=gain;
  if(home||dock)useMeter114(gain*cap269(device)/90000)
 }
 if(!d||!work)return;
 const u=handUnit(true),book=book300(u);
 if(l.online269){
  const link=net269(u);if(link==='Offline')l.cut269=true;
  else if(link==='Hotspot'){useCharge(handUnit(),h*3.2);if(!canLink269())l.cut269=true}
 }
 if(!usable300(u)||!book&&lost>0){l.cut269=true;return}
 if(!l.pc269&&l.beacon)watt269(u,h,draw269(u)*.64);else watt269(u,h);
 if(book&&!power300(u)&&d.cell269<=2)l.cut269=true
}
