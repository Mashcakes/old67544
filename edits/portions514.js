// The serving is removed once. Completed bites are never paid back or
// replayed. Stowing a partly eaten sandwich doesn't interrupt a walk.
const drinks514=new Set(['smoothie','juice','milkJug','juice64','oat16','sparkle','islandSoda','cold16','icedTea']);
const solid514=k=>typeof k==='string'&&own(ITEMS,k)&&ITEMS[k][3]?.food>0&&!drinks514.has(k);
const bites514=k=>cl(Math.ceil(ITEMS[k][3].food/14),2,5),pace514=1.62;
function readMeal514(m){
 const k=m.k;
 return {k,bites:int(m.bites,0,0,bites514(k)-1),t:num(m.t,0,0,pace514),paused:m.paused===true}
}
function open514(k,bag){
 if(p.meal514)return toast('There’s an open serving in Inventory. Finish it first.');
 if(bag===G.inv){if(!take(k))return}else bag[k]--;
 if(inHome70())wrapping373(k);
 p.meal514={k,bites:0,t:0,paused:false};hudTimer=0;saveTimer=38;
 Sound.play('action');
 if(current()?.id==='bag')closeAll();else if(current())redraw(true);
 if(!eating514()&&!p.q[0]?.idle198)toast(ITEMS[k][0]+' · ready for your next break')
}
function eating514(){
 if(!p.meal514||p.meal514.paused||p.armed||p.ward||p.down||p.dead||G.surrender||exchange||jump>0||swimming()||rising512(p)||dialogue||carry498||held339()||phoneMode())return false;
 if(p.q.length&&(!p.q[0].idle198||p.q[0].elapsed<.5))return false;
 if(p.ride&&!G.rideJob&&abs(car()?.s||0)>.4)return false;
 return !watching&&!liveMatch()&&!live128()&&!bout53()&&!isBroadcast43()
}
function eatTick514(dt){
 if(!eating514())return;
 const m=p.meal514;m.t+=dt;
 if(m.t<pace514)return;
 const n=bites514(m.k),effects={};
 for(const [k,v] of Object.entries(ITEMS[m.k][3]))effects[k]=v/n;
 changeNeed(effects);m.t-=pace514;m.bites++;hudTimer=0;saveTimer=38;
 if(m.bites===n){delete p.meal514;finish514(m.k)}
}
function toggle514(){
 const m=p.meal514;if(!m)return;
 m.paused=!m.paused;hudTimer=0;saveTimer=38;
 if(current()?.id==='bag'&&!m.paused)closeAll();else if(current())redraw(true);
 if(m.paused)toast('Meal put away · resume in Inventory')
}
function mealCard514(){
 const m=p.meal514;if(!m)return '';
 const left=bites514(m.k)-m.bites,caption=m.paused?'Put away':eating514()?'Eating':'Waiting for a free moment';
 return `<div class="box"><div class="between"><strong>${esc(ITEMS[m.k][0])}</strong>${btn(m.paused?'Resume eating':'Pause meal',toggle514,'small',false,'food')}</div><small>${caption} · ${left} bite${left===1?'':'s'} left</small></div>`
}
