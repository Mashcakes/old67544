// Independent circuits. The switch positions survive a loss of power;
// output, fixtures and meter all use the same daylight and occupancy rule.
const labels217=['Living area','Kitchen & hall','Garage','Porch & path'];
const modes217=['Off','Dim','On','Auto'];
function readLight217(v){return {mode:[3,3,3,3].map((n,i)=>int(v?.mode?.[i],n,0,3)),tone:int(v?.tone,0,0,2)}}
function switches217(){return G.room.lights217??=readLight217()}
function output217(t=now()){
 const g=G.grid114,l=switches217(),sun=solar85(t),dark=sun.height<.087||G.weather==='Rain'&&sun.height<.26;
 if(G.flags.rent&&g.mode===1&&t>=g.start&&t<g.end)return [0,0,0,0];
 let home=false,bay=false;
 for(const id of G.house){const a=G.people[id];if(!a||a.dead)continue;
  if(a.lot===homeId()&&!a.sleeping&&a.q?.[0]?.kind!=='bed')home=true;
  if(a.lot===roomId212)bay=true
 }
 return l.mode.map((m,i)=>m===3?+(i===2?bay:i===3?dark:dark&&home):[0,.32,1][m])
}
const tints217=['#ffe0af','#fff6e9','#d6eeff'];
function watts217(levels=output217()){
 const values=[24,32,14*(unit216().count+1),7+(G.room.entry217?.pair?8:0)];
 return levels.reduce((w,v,i)=>w+values[i]*v,0)
}
function setLight217(n,v){
 if(!inHome70())return;
 const l=switches217();if(n===4)l.tone=v;else if(n===-1)l.mode.fill(v);else l.mode[n]=v;
 Sound.play('switch217');saveTimer=38;renderDelay=hudTimer=0;redraw(true)
}
V.lighting217=()=>{
 const {mode,tone}=switches217(),levels=output217(),watts=watts217(levels),cut=outage114()===1;
 let b=`<div class="meter217"><span>${ic('bolt',23)}</span><div><b>${cut?'Power out':watts.toFixed(1)+' W · fixed lights'}</b><small>${cut?'Your settings will return with power.':'Palm Current · '+G.grid114.e.toFixed(2)+' kWh today'}</small></div></div>`;
 const row=(label,index,names,v)=>`<div class="strip217"><div class="between"><strong>${label}</strong>${index===4?'':`<small><i style="background:${levels[index]?tints217[tone]:'#606779'}"></i>${Math.round(100*levels[index])}%</small>`}</div><div>${names.map((label,j)=>`<button aria-label="${index===4?'Color':labels217[index]} ${label}" aria-pressed="${v===j}" ${action(()=>setLight217(index,j))}>${label}</button>`).join('')}</div></div>`;
 b+=mode.map((v,i)=>row(labels217[i],i,modes217,v)).join('')+row('Indoor color',4,['Warm','Neutral','Cool'],tone);
 b+='<p>Auto lights the house after dusk when someone is up, the garage when occupied, and the porch from dusk to dawn. Floor lamps have separate switches.</p>';
 return panel('Light switches',esc(homeLot().n),b,btn('Back',back)+btn('All off',()=>setLight217(-1,0))+btn('All auto',()=>setLight217(-1,3),'primary'),'narrow','sun')
};
function switchPlate217(x,z,yaw,values){
 tr(x,z,yaw);box(0,1.081,0,.262,.222,.035,'#e4d9c9');
 for(let j=0;j<2;j++){
  const x=(j-.5)*.103,on=values[j]>.01;
  box(x,1.106,.026,.086,.169,.024,'#635853');box(x,1.118,.044,.071,.144,.022,'#fff2db');box(x,on?1.114:1.207,.053,.071,.047,.021,'#f7ecd6');box(x,1.159,.064,.042,.017,.004,on?'#81f3c0':'#55504c',on?.92:0)
 }
 tr()
}
function lightHome199(){
 const sky=solar85(),day=cl(Math.min(G.h-sky.rise,sky.set-G.h)+.38,0,1),power=outage114()!==1;
 const levels=output217(),side=cl(.5-p.z*.164,0,1),w=levels[0]*(.79-.58*side)+levels[1]*(.21+.58*side),c=rgb(tints217[switches217().tone]);
 const glow=.412+.551*day;
 lit=c.map((v,i)=>glow*[.95,.958,1.04][i]+w*v*v*(.55-.402*day));
 if(!power)return;
 for(const f of G.room.fs)if(f.k==='lamp'&&f.condition>0&&(f.light122??1)){
  const hue=rgb(light122(f)[1]),falloff=cl(1.1-dist(p,furnPos(f))*.127,.07,1);
  lit=lit.map((v,j)=>Math.min(1.16,v+falloff*hue[j]**2*(.319-.224*day)))
 }
}
