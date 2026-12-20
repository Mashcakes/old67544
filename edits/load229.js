function window229(v,r=wheelRecord229()){
 const time=Math.max(0,1-r.time229)*v.hours,meters=Math.max(0,1-r.dist229)*v.range;
 const left=Math.min(meters,time*v.speed/v.clock);
 return {left,hours:left*v.clock/v.speed}
}
function freeFocus60(g){return Math.round(window229(attention90(g)).left)}
function focusLoad(g,at=g.at){
 if(g.mode!=='focus'||g.kind!=='gps')return 0;
 const v=attention90(g),remaining=window229(v).left;
 return Math.min(48,(g.spent||0)+Math.max(0,at-(g.at||0)-remaining)*.001*v.rate)
}
function chargeAttention(g,delta,dt=0){
 if(g.mode!=='focus'||g.kind!=='gps'||delta<=0&&dt<=0)return;
 const driver=car();let v=g.load90;
 if(!v||v.limit229!==g.limit||!driver||!g.refresh90||g.age>=g.refresh90||v.weatherKey!==G.weather||v.clock!==opt.timeScale/120){
  v=g.load90=attention90(g,driver);v.limit229=g.limit;v.weatherKey=G.weather;g.refresh90=g.age+2.1
 }
 const r=wheelRecord229(),t=v.m,seconds=dt||delta/v.speed,dist=delta/v.range;
 // A stationary queue consumes a fifth of the normal clock, no mileage.
 const time=seconds*v.clock*(.2+.8*cl(delta/(seconds*2.4),0,1))/v.hours;
 const before=r.used,prior=r.rest229;
 const until=(used,step)=>used>=1?0:step>0?(1-used)/step:Infinity;
 const over=cl(1-Math.min(until(r.time229,time),until(r.dist229,dist)),0,1);
 r.dist229=Math.min(1.25,r.dist229+dist);r.time229=Math.min(1.25,r.time229+time);
 r.used=g.used90=Math.max(r.time229,r.dist229);r.rest229=prior||r.used>=1.22;p.road90=r;
 g.focus215=(g.focus215||0)+delta;if(g.limit>56)g.fast215=true;
 if(!prior&&r.rest229)toast('Finish this drive, then park for a break.');
 else if(before<1&&r.used>=1){toast('Driving fatigue · take a break soon.');moodlet('tired','I’ve spent a long stretch behind the wheel.',1,24)}
 else if(before<.8&&r.used>=.8&&g.length-g.at>window229(v,r).left)toast('Focus running low · plan a stop.');
 const cost=cl(over*delta*.001*v.rate,0,48-(g.spent||0));
 if(g.at>=64&&g.lastPace!==t.name&&r.used<1){g.lastPace=t.name;moodlet(t.mood,t.line,.7,9+t.load*12)}
 if(cost<=0)return;
 g.spent=(g.spent||0)+cost;if(G.flags.motives)changeNeed({fun:-cost});if(G.flags.biology)stress(cost*t.load);
 const n=1+Math.floor(g.spent/6);
 if(g.lastPace!==t.name||n>(g.strain||0)){g.lastPace=t.name;g.strain=n;moodlet(t.load>.6?t.mood:'tired',t.load>.6?t.line:'I could use a break from driving.',t.load>.6?2.25:1,Math.min(74,11+t.load*19+6*n))}
}