const cap90=g=>g.limit===56?(g.bypass?88.5:g.sky88?80.45:g.limit):g.limit;
const attentionDebt90=()=>p.road90?cl(p.road90.used-Math.max(0,now()-p.road90.at)*.505,0,1):0;
const experience90=()=>cl(p.skills.drive,0,10);
const style90=c=>[14,33,34,46,47].includes(c.type)?'Touring':[11,12,17,18,29,43].includes(c.type)?'Heavy':[10,13,16,19,30,35,39,44,45,48].includes(c.type)?'Sport':electric(c)?'Electric':CAR[c.type].body;
function attention90(g,c=car()){
 const m=pace60(g),skill=experience90(),u=c?.build,style=c?style90(c):'Sedan',tires=u?.compound==='rain';
 const handling=style==='Touring'?1.236:style==='Heavy'?.866:style==='Electric'?1.125:style==='Sport'?(.893+.013*skill):1;
 const condition=c?cl(.771+(c.hp??100)*.00124+(c.service??100)*.00105,.71,1):1;
 const setup=1+(u?.chassis||0)*.018+(u?.brakes||0)*.01+(u?.mode==='eco'?.04:u?.mode==='sport'?-.065:0)+(c?.cargo?.air?.031:0);
 const tired=G.flags.motives?cl((57-p.need.energy)/115,0,.34):0;
 const stress90=G.flags.biology?cl((p.bio.stress-52)*.0043,0,.19):0;
 const nightDrive=G.h<5.6||G.h>21.25,weather=G.weather==='Rain'?(tires?.128:.239):G.weather==='Haze'?.104:0;
 const shifts=g.events?.length||0,turns=g.turns?.length||0;
 const route=cl((shifts*6+Math.max(0,turns-1)*26)/Math.max(326,g.length||950),0,.254),traffic=G.flags.traffic&&busyHour();
 const demands=1+stress90+tired+weather+(nightDrive?.093:0)+(traffic?.083:0)+route;
 const assist=1+(trait('wheelman')?.078:0),ability=1+(skill/10)*(.05+route*.5+weather*.46);
 const base=Math.round((m.free+m.skill*skill)*handling*setup*condition*ability*assist/demands);
 return {m,base,style,tired:tired+stress90,weather,traffic,route,nightDrive,condition,rate:m.rate*demands*(1-.031*skill)/Math.max(.6,handling*setup*condition)}
}
function wheel90(c,g){
 const index=g.limit<=24?0:g.limit<=40?1:g.limit<=56?2:g.limit<=72?3:4;
 const u=c.build,s=experience90()*.1,accel=cl(CAR[c.type].acc/17,.671,1.29),wear=cl(.7+c.hp*.003,.7,1),rain=G.weather==='Rain';
 const grip=rain?(u?.compound==='rain'?.91:.756):1;
 const acc=[1.86,2.6,3.16,4.14,5.58][index]*(.62+.38*accel)*wear*(.907+s*.18)*(u?.mode==='eco'?.91:u?.mode==='sport'?1.076:1);
 const brake=[2.88,3.44,3.97,4.24,4.8][index]*grip*(.928+.089*s+.023*(u?.brakes||0));
 return {acc,brake}
}
function freeFocus60(g){return Math.round(attention90(g).base*(1-(g.used90??attentionDebt90())))}
function focusLoad(g,at=g.at){
 if(g.mode!=='focus'||g.kind!=='gps')return 0;
 const load=attention90(g),budget=load.base*(1-(g.used90??attentionDebt90()));
 return Math.min(48,(g.spent||0)+Math.max(0,at-(g.at||0)-budget)*.001*load.rate)
}
function chargeAttention(g,delta){
 if(g.mode!=='focus'||g.kind!=='gps'||delta<=0)return;
 const driver=car();let load=g.load90;
 if(!load||load.m!==pace60(g)||!driver||!g.refresh90||g.age>=g.refresh90||load.weatherKey!==G.weather){
  load=g.load90=attention90(g,driver);load.weatherKey=G.weather;g.refresh90=g.age+2.1
 }
 const before=g.used90??attentionDebt90(),t=load.m;
 const routine=(driver?.deck88||driver?.loop74)&&g.limit<=40?.94:1;
 const miles=delta*routine,charged=Math.max(0,miles-(1-before)*load.base);
 g.used90=cl(before+miles/load.base,0,1);p.road90={used:g.used90,at:now()};
 const cost=cl(charged*.001*load.rate,0,48-(g.spent||0));
 if(g.at>=64&&g.lastPace!==t.name&&cost<=0){g.lastPace=t.name;moodlet(t.mood,t.line,.7,9+t.load*12)}
 if(cost<=0)return;
 g.spent=(g.spent||0)+cost;if(G.flags.motives)changeNeed({fun:-cost});if(G.flags.biology)stress(cost*t.load);
 const n=1+Math.floor(g.spent/6);
 if(g.lastPace!==t.name||n>g.strain){g.lastPace=t.name;g.strain=n;moodlet(t.mood,t.line,t.load>.6?2.25:1,Math.min(74,11+t.load*19+6*n))}
}
function settleWheel90(c,g){
 if(g.mode!=='focus'||g.kind!=='gps'||g.at<315||g.limit>56||(g.brakes90||0)>1.5||g.spent>.05)return;
 skill('drive',Math.min(.099,g.at*.000056));
 if(g.limit<=24&&G.flags.biology)stress(-Math.min(4,g.at*.0021));
 if(g.limit<=40&&G.flags.motives)changeNeed({comfort:Math.min(5,g.at*.0024)})
}
function estimate90(g,cost){
 const v=attention90(g),left=freeFocus60(g),used=g.used90??attentionDebt90();
 const out=cost&&G.flags.motives?'≈ −'+cost+' Fun':cost&&G.flags.biology?'Stress only':g.limit<=24&&G.flags.biology&&g.length>=315?'Unwind':'No Fun cost';
 const factors=[v.weather&&G.weather,v.traffic&&'Busy roads',v.nightDrive&&'Night',v.tired>.07&&'Tired',v.condition<.938&&'Wear',used>.05&&'Recent drive'].filter(Boolean);
 return `<div class="stamina90"><div class="between"><span>${left?usDistance44(left)+' to fatigue':'Attention spent'}</span><b>${out}</b></div><div class="load90"><i style="width:${cl(left/Math.max(1,g.length-g.at)*100,0,100)}%"></i></div><div class="line90">Driving ${experience90().toFixed(1)} · ${v.style}${factors.length?' · '+factors.slice(0,2).join(' · '):''}</div></div>`
}