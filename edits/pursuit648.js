// 648 · Pursuits hold together. Stage 628 let a supervisor call off a chase
// after some seconds of fast driving, even with three cars behind you. Now:
// while anybody has you in sight the chase goes on. A call-off needs an
// offence without violence, driving far over the limit for a while, a driver
// or plate already known, and officers who have lost sight of you.
const traffic648=/traffic stop|yield|speed|signal|reckless|red light|stop sign|evad/i;
// How far an officer who is following can keep eyes on you down a clear road.
// Walls, buses, bends, darkness and rain still cut it short (eyes321).
const reach648=(a,following,b,c)=>!following||a.type!==8&&!a.unit?a.type===8?42:28:a.type===8?(sight521.get(a)===b?c?140:80:c?80:46):(sight521.get(a)===b?46:32);
// A unit that has you in sight keeps up on the straights; bends still slow it.
const pace648=c=>c.pursuit&&!c.response&&!G.surrender&&!p.lot&&freshContact()&&car()?Math.min(G.weather==='Rain'?25:32,abs(car().s)+3.5):0;
function calloff648(dt){
 const c=car(),t=G.local.trail;
 if(!c||!t||p.lot||exchange||G.surrender||held339()||c.hot342||serious628()){if(G.chase628)G.chase628.risk=0;return false}
 const v=G.chase628??={risk:0,age:0},over=abs(c.s)*3.6-localLimit(c);v.age+=dt;
 if(over>40){
  const near=walkers.some(a=>!a.gone&&!a.lot&&!a.ride&&dist(a,c)<16);
  v.risk+=dt*(over/60+(G.weather==='Rain'?.35:0)+(night>.4?.15:0)+(near?.3:0)+(zone297(c)?.5:0))
 }else v.risk=Math.max(0,v.risk-dt*.5);
 v.lost=freshContact()||policeNear<60?0:(v.lost||0)+dt;
 if(v.risk<45||v.lost<8||!G.local.bolos.some(b=>followsNotice(b)&&(b.person===p.id||b.carId)))return false;
 stand628();return true
}
// Units leaving a chase in their lane drive on. They used to stop dead first.
function roll648(c,back){
 if(!back?.merge61||!back.lane627||!c.fromBeat||c.s<2.5||c.vacant)return false;
 Object.assign(c,{pursuit:false,response:false,reviewId:0,duty:'',nav:null,braking:false,vacant:false,door:0,stand:false,ai:true,departAt:0,returnNav:null,transient:false,s:Math.min(c.s,12)});
 if(!G.cars.includes(c))G.cars.push(c);return true
}
