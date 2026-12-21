// Five tiny stewardship plots. A planting is permanent, the amount of
// cover responds to water, consecutive dry days, and subsequent visits.
const plants259=[['Common yarrow','#ffcd61'],['Wild lupine','#b9a1ef'],['Cardinal flower','#f67b59'],['Blue flag iris','#8ca2eb'],['Seaside goldenrod','#ffbb42']];
const park259=i=>L[parkPins87[i][0]];
function readParks259(raw,day){
 const plots259=[],notes259=[];
 for(let i=0;i<5;i++){
  const p=raw?.plots259?.[i];if(!p||!Number.isInteger(p.day)||p.day<1||p.day>day)continue;
  plots259[i]={day:p.day,care:int(p.care,p.day,p.day,day),vigor:num(p.vigor,.54,.08,1)}
 }
 for(let k=0;k<8;k++){
  const q=raw?.notes259?.[k];if(!q||!Number.isInteger(q.site)||q.site<0||q.site>=5||!Number.isFinite(q.at)||q.at<0||q.at>=day*24)continue;
  if(k<3?(k===0)!==(q.site<2):k!==q.site+3)continue;
  notes259[k]={site:q.site,at:q.at,sky:valid(q.sky,['Clear','Clouds','Haze','Rain'],'Clear'),act:int(q.act,0,0,8),n:int(q.n,1,1,12)}
 }return {plots259,notes259}
}
function rootDay259(g,bay){
 for(let i=0;i<5;i++){
  const patch=g.plots259[i];if(!patch)continue;
  const wet=g.moisture+(i>=2?.096:0),stress=wet<.26?.084:wet>.92&&i<2?.045:0;
  patch.vigor=cl(patch.vigor+(stress?-stress:(1-patch.vigor)*(.085+wet*.19)),.08,1);
  bay.waste=Math.max(0,bay.waste-patch.vigor*(i>1?.0017:.0011))
 }
}
function status259(i){
 const patch=green87().plots259[i];if(!patch)return 'Open for planting';
 if(green87().moisture<.22)return 'Dry soil';
 if(patch.vigor<.34)return 'Sparse cover';
 if(G.day===patch.day)return 'New planting';
 if(G.day-patch.day<3)return 'Taking root';
 return patch.vigor>.62&&solar85().season>-.42?'In bloom':'Established'
}
// The forest beds are set back from the shoulder. The riparian beds sit
// landward of both walking lanes, clear of the bridge piers and railings.
function plot259(i){
 const l=park259(i),d=drives127[i],s=i?-1:1;
 const x=d?d.x+s*3.26:l.x-7.85,z=d?d.z-s*9.28:riverZ87(x)-width126(x)-5.47;
 return {x,z,stand:d?{x:x-s*1.13,z}:{x,z:z+1.16}}
}
function inPlot259(i){return !p.lot&&!p.ride&&!inFacility()&&!inSurf()&&dist(p,plot259(i))<2.36}
function careIssue259(i){
 if(green87().care===G.day)return 'One site per day';
 if(G.weather==='Rain')return 'Postponed during rain';
 if(solar85().height<=-.04)return 'Daylight only';
 if(!canPlayOutside()||G.heat||G.rideJob||exchange||p.armed||(!sightHere(park259(i))&&!inPlot259(i)))return 'Start on foot at the trail marker';
 return ''
}
function tendTile259(i){
 const patch=green87().plots259[i],issue=careIssue259(i),name=plants259[i][0];
 return tile('heart',green87().care===G.day?'Habitat tended':patch?'Tend native plants':'Restore native plants',name+' · '+(issue||'45 min · reduce bay runoff'),()=>approach259(i),'',!!issue)
}
function plotOffer259(){
 if(p.lot||p.ride||G.heat||green87().care===G.day)return null;
 for(let i=0;i<5;i++)if(dist(p,park259(i))<19&&inPlot259(i)&&!careIssue259(i))return ['r','Tend '+plants259[i][0].toLowerCase(),()=>approach259(i)];
 return null
}
function approach259(i){
 const issue=careIssue259(i);if(issue)return toast(issue);
 guardTime(.75,()=>{
  if(careIssue259(i))return;
  const goal=plot259(i).stand,bridge=span126(p.x,p.z),route=[];
  if(dist(p,goal)<.4)return tend259(i);
  if(bridge?.foot&&!under126(p)){
   // Round the end of the handrail before cutting toward the planting
   // bed. Walking the full width first runs into the Headwaters cypress.
   const z=bridge.z-bridge.run-.89;
   route.push({x:p.x,z},{x:bridge.lo-.97,z})
  }else if(i<2&&!inPlot259(i)){
   const d=drives127[i],start={x:d.x,z:d.z+(p.z<d.z?-5:5)};
   const first=footPath(p,start);if(!first||!first.length&&dist(p,start)>.43)return toast('Go to the striped crossing first.');
   route.push(...first,{x:d.x,z:goal.z})
  }else{
   const path=footPath(p,goal);if(!path||dist(path.at(-1)||p,goal)>.48)return toast('Move closer to the planting bed.');route.push(...path)
  }
  if(route.length&&dist(route.at(-1),goal)<.25)route.pop();
  route.push({...goal,bed259:i});closeAll();resetKeys();
  walkTarget=route.reduceRight((next127,q)=>({...q,next127,hike127:true}),null);
  camYaw=angle(p,walkTarget);camHold=2;toast('Walking to the plot · move to cancel')
 })
}
function tend259(i){
 const issue=careIssue259(i);if(issue||!inPlot259(i))return toast(issue||'Move closer to the planting bed.');
 const g=green87(),q=plot259(i),l=park259(i),who=p,patch=g.plots259[i],name=plants259[i][0];
 p.a=angle(p,q);camYaw=p.a+(camMode===0?.81:0);camHold=7.1;camPitch=camMode===1?.61:.32;
 const work={plant259:true,pos:q,site259:i,title:name,seconds:6.3,outdoors:true,category:'excursion',parts:['Loosen the soil',patch?'Thin the stems':'Set the roots','Water the bed']};
 livedStep('tidyPark','Native planting',.75,0,null,work,()=>{
  if(p!==who||!inPlot259(i)||g.care===G.day)return;
  g.plots259[i]={day:patch?.day||G.day,care:G.day,vigor:cl(patch?patch.vigor+.24:.48+g.moisture*.19,.08,1)};
  g.care=G.day;g.canopy=cl(g.canopy+.048,0,1);bay86().waste=Math.max(0,bay86().waste-.041);
  changeNeed({fun:9,energy:-8,hygiene:-8});skill('body',.33);moodlet('calm','Native planting.',4,39);
  logMemory((patch?'Tended ':'Planted ')+name.toLowerCase()+' at '+l.n+'.','happy');saveTimer=38;
  banner(name,l.n+' · '+status259(i))
 })
}
function flowers259(i,l,time,sun){
 const q=plot259(i),g=green87(),patch=g.plots259[i],near=dist(p,q);
 if(near>44||!visible(q,3.6))return;
 const live=p.q[0]?.live?.site259===i?p.q[0]:null,u=live?live.elapsed/live.total:0;
 const vigor=patch?.vigor||0,growth=patch?.day?cl((G.day-patch.day)/3,0,1):0;
 const redry=g.moisture<.22||!!patch&&vigor<.31,leaf=redry?'#a89c54':i===1?'#448962':i>1?'#438459':'#729a49',base=redry?'#a7925d':'#527140';
 const bloom=!redry&&patch&&growth===1&&vigor>.62&&sun.season>-.42,ink=plants259[i][1];
 const active=patch||u>.15,lush=patch?.vigor??cl((u-.29)*1.6,0,.55);
 const short=near>23||!glReady,n=short?5:9,wind=G.weather==='Rain'?.094:.045;
 tr(q.x,q.z,i<2?PI*.5:0,.036);disc(0,.014,0,1.45,.65,active?'#805739':base,10);
 for(let j=0;j<n;j++){
  const angle=j*2.39+.64,x=cos(angle)*Math.sqrt(j/n)*1.29,z=sin(angle)*Math.sqrt(j/n)*.555;
  const h=(.23+.48*lush+.22*growth)*(.81+.21*sin(j*7.51+i)),w=.063+lush*.058,sway=sin(time*2.11+x*3+z)*wind;
  for(let k=0;k<(short?4:7);k++){
   const b=k*2.41+j,d=.19+.16*sin(j+k+1);
   const X=cos(b)*w,Z=sin(b)*w;
   polygon([pt(x-X,.016,z-Z),pt(x+X,.016,z+Z),pt(x+sin(b)*d+sway,h*(.63+.29*sin(b*6.8)),z-cos(b)*d)],k%3?leaf:base,k%2?.83:1.1)
  }
  if(!active||redry||lush<.25)continue;
  tapered(x,.019,z,.027,h,.028,.016,.016,leaf,0,sway,0);
  if(!bloom){tapered(x+sway,h,z,.069,.09,.071,.04,.04,leaf);continue}
  if(i===1||i===2){for(let t=0;t<3;t++)tapered(x+sway,h-.04+t*.081,z,.157-t*.028,.104,.136-t*.027,.088-t*.02,.082-t*.02,t===2?'#f4c7ce':ink)}
  else{tapered(x+sway,h,z,.075,.063,.07,.212,.209,ink);disc(x+sway,h+.078,z,.044,.041,'#ffd98a',5)}
 }
 if(active){
  box(-1.18,.02,.17,.046,.423,.05,'#8a6944');box(-1.18,.327,.17,.318,.162,.04,'#ede1b5');box(-1.18,.346,.196,.244,.028,.011,leaf);
  if(bloom&&near<17&&sun.height>.06&&G.weather!=='Rain')for(let j=0;j<3;j++){
   const b=time*1.32+j*2.1,X=1.05*sin(b),Z=.5*cos(1.62*b),y=1+.2*sin(b*2.1);
   for(const k of [-1,1])polygon([pt(X,y,Z),pt(X+k*.122,y+.067*sin(b*9),Z-.041),pt(X,y,Z+.092)],j?'#ffdd88':'#faf0be',1,.22)
  }
 }
 tr()
}
// Hand-space props are bound to the movement, not objects left on the
// trail. Cancellation drops the preview before any bed is committed.
function gardenTool259(x,y,z,u,t){
 if(u<1/3){
  link([x,y+.061,z+.04],[x,y-.153,z-.102],.032,'#b87741',.027,6);
  link([x,y-.13,z-.1],[x,y-.37,z-.264],.058,'#bcccd1',.017,6)
 }else if(u<2/3){
  tapered(x,y-.173,z,.09,.141,.082,.146,.133,'#70492d');
  for(let i=0;i<5;i++){
   const a=i*2.51;
   polygon([pt(x-.041,y-.051,z),pt(x+.041,y-.051,z+.031),pt(x+.129*sin(a),y+.105+.092*cos(a),z+.152*cos(a))],i%2?'#91bf60':'#488455')
  }
 }else{
  const tilt=cl(sin((u-2/3)*3*PI)*1.6,0,1),green='#388774';
  tapered(x,y-.298,z,.264,.226,.251,.24,.214,green);
  for(const s of [-1,1])link([x,y,z],[x,y-.087,z+s*.082],.017,'#82cdb1',.019,5);
  const head=[x,y-.052-.107*tilt,z-.419];
  link([x,y-.234,z-.079],head,.041,green,.023,6);oval(...head,.062,.041,.053,'#d0ceac',6);
  if(tilt>.62)for(let j=0;j<8;j++){
   const k=mod(j/8+t*2.13,1);
   box(x+.054*sin(j*4.1),head[1]-.44*k*k,z-.455-k*.167,.015,.041,.02,'#a6e0ee',.55)
  }
 }
}
