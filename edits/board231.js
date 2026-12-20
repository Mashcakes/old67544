const games231=['Night Line','Postcard Pairs'];
const turn231=(mask,n=1)=>((mask<<n)|(mask>>(4-n)))&15;
const dirs231=[[0,-1],[1,0],[0,1],[-1,0]];
function neighbor231(n,i,d){
 const x=i%n+dirs231[d][0],y=Math.floor(i/n)+dirs231[d][1];
 return x<0||x>=n||y<0||y>=n?-1:y*n+x
}
function line231(b){
 const lit=new Set([b.power]);
 for(const i of lit){
  const from=turn231(b.tiles[i],b.turns[i]);
  for(let d=0;d<4;d++)if(from&(1<<d)){
   const j=neighbor231(b.width,i,d);
   if(j!==-1&&!lit.has(j)&&turn231(b.tiles[j],b.turns[j])&(1<<((d+2)%4)))lit.add(j)
  }
 }
 return lit
}
function newBoard231(game,daily,seed,day){
 const width=game||daily?4:3,total=game&&!daily?12:width*width;
 const r=rng(seed),roll=n=>Math.floor(r(0,n));
 const b={game,daily,day,seed,width,tiles:Array(total).fill(0),turns:Array(total).fill(0),moves:0,first:-1,won:false};
 if(game){
  // One copy of each pair, shuffled by the city seed and calendar date.
  const deck=Array.from({length:8},(_,i)=>i);
  while(deck.length>total/2)deck.splice(roll(deck.length),1);
  const cards=[...deck,...deck];for(let i=0;i<total;i++)b.tiles[i]=cards.splice(roll(cards.length),1)[0];
  return b
 }
 // Each new block connects to just one existing block. Rotations of this
 // spanning tree always have at least one complete, leak-free solution.
 const start=roll(total),seen=[start];b.power=start;
 while(seen.length<total){
  const frontier=[];
  for(const i of seen)for(let d=0;d<4;d++){
   const j=neighbor231(width,i,d);if(j>=0&&!b.tiles[j]&&j!==start)frontier.push([i,j,d])
  }
  const [i,j,d]=frontier[roll(frontier.length)];
  b.tiles[i]|=1<<d;b.tiles[j]|=1<<((d+2)%4);seen.push(j)
 }
 b.turns=b.turns.map(()=>roll(4));
 if(line231(b).size===total){const i=b.tiles.findIndex(v=>v!==15);b.turns[i]=(b.turns[i]+1)%4}
 return b
}
function readBoard231(row,game,daily){
 if(!row||!Number.isInteger(row.seed)||!row.day)return;
 const b=newBoard231(game,daily,int(row.seed,1,0,4294967295),int(row.day,1,1,100000));
 b.moves=int(row.moves,0,0,999999);
 const turns=arr(row.turns);
 b.turns=b.tiles.map((id,i)=>game?Number(!!turns[i]&&!!turns[b.tiles.findIndex((x,j)=>x===id&&i!==j)]):int(turns[i],0,0,3));
 if(game){const f=int(row.first,-1,-1,b.tiles.length-1);if(f>=0&&!b.turns[f])b.first=f}
 b.won=game?b.turns.every(Boolean):line231(b).size===b.tiles.length;
 return b
}
function readPlay231(v){
 return {silent:!!v?.silent,games:games231.map((_,i)=>{
  const g=v?.games?.[i],daily=readBoard231(g?.daily,i,true),prior=readBoard231(g?.carry236,i,true);
  return {last:int(g?.last,0,0,100000),wins:int(g?.wins,0,0,999999),streak:int(g?.streak,0,0,100000),best:int(g?.best,0,0,999999),past236:previous236(g),
   daily,carry236:prior&&!prior.won&&(!daily||prior.day<daily.day)?prior:undefined,quick:readBoard231(g?.quick,i,false)}
 })}
}
function sound231(k){if(!p.play231?.silent)Sound.play('bay231:'+k)}
function win231(b){
 if(b.won)return;
 b.won=true;saveTimer=38;sound231('clear');const g=p.play231.games[b.game];
 if(b.daily&&!credit236(g,b.day))return;
 g.wins++;
 if(!b.daily){changeNeed({fun:5});return}
 if(!g.best||b.moves<g.best)g.best=b.moves;
 changeNeed({fun:12});skill('logic',.09);
 if(g.streak===1||g.streak%7===0)logMemory('Finished '+games231[b.game]+' in '+count236(b)+'.','happy')
}
function ready231(u){
 if(!canWaitHere()||roadTrip())return 'Finish your activity or park before playing.';
 if(!u.pc&&(u.data.charge<1||u.data.found121>now()))return 'Charge or recover this phone to play.';
 if(u.cabinet&&(!atPaper228(u.cabinet)||u.cabinet.condition<=0||outage114()===1))return 'Check the cabinet and power supply.';
 if(u.pc&&!u.cabinet&&!canOpenPC())return 'Return to your computer.';
 return ''
}
function start231(u,o,i,mode,resume=false){
 const daily=mode==='daily',state=p.play231.games[i],b=state[mode];
 const enter=()=>{o.mode231=mode;o.game231=i;delete o.peek231;redraw()};
 const error=ready231(u);if(error)return toast(error);
 if(b&&(resume||daily&&b.day===G.day||!daily&&!b.won))return enter();
 if(mode==='carry236')return;
 if(!u.pc&&u.data.charge<3)return toast('Charge to 3% before starting a new game.');
 const time=(daily?8:5)/60,owner=p,source=current();
 if(pauseAccess(now()+time).outside)return toast('This place closes before the round ends.');
 const play=()=>guardTime(time,()=>{
  if(current()!==source||owner!==p||ready231(u))return;
  const day=G.day,seed=mix69(G.seed,day,231,i,daily?1:2,daily?0:state.wins+Math.round(now()*60));
  advance(time);
  if(G.over||owner!==p||current()!==source||inFacility())return;
  const problem=ready231(u);if(problem){redraw();return toast(problem)}
  if(!u.pc)useCharge(u,daily?1.08:.71);
  else if(u.cabinet){u.cabinet.condition=Math.max(0,u.cabinet.condition-.17);useMeter114(time*.18,0)}
  if(daily&&b&&!b.won)state.carry236=b;
  state[mode]=newBoard231(i,daily,seed,day);saveTimer=38;hudTimer=0;enter()
 });
 const older=state.carry236;
 if(daily&&b&&!b.won&&older&&!older.won)return confirmBox('Replace saved board?',games231[i]+' keeps one earlier round. Starting today’s daily will save '+short227(b.day,true)+' and discard your unfinished '+short227(older.day,true)+' board.',()=>{back();play()},'Replace');
 play()
}
function move231(b,index,o){
 if(b.won)return;
 if(b.game){
  if(b.turns[index]||b.first===index)return;
  delete o.peek231;
  if(b.first<0){b.first=index;sound231('flip')}
  else{
   const first=b.first;b.first=-1;b.moves++;
   if(b.tiles[first]===b.tiles[index]){
    b.turns[first]=b.turns[index]=1;
    if(b.turns.every(Boolean))win231(b);else sound231('pair')
   }else{
    sound231('low');const peek=o.peek231=[first,index],root=$('grid231');
    // A screen change, another pick or a suspended window cannot let an
    // old timer flip cards on the next board or on another device.
    setTimeout(()=>{if(o.peek231!==peek)return;delete o.peek231;if(root.isConnected)paint231(b,o)},870)
   }
  }
 }else{
  const mask=b.tiles[index];if(mask===15)return;
  const before=line231(b).size;b.moves++;b.turns[index]=(b.turns[index]+1)%4;
  const size=line231(b).size;
  if(size===b.tiles.length)win231(b);else sound231(size>before?'light':'low')
 }
 saveTimer=38;paint231(b,o)
}
function key231(e){
 const btn=e.target.closest('[data-square231]');if(!btn||!e.key.startsWith('Arrow'))return false;
 const root=$('grid231'),d=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);
 if(d<0)return false;e.preventDefault();const n=+root.dataset.width,i=+btn.dataset.square231;
 const j=neighbor231(n,i,d);if(root.children[j])root.children[j].focus();return true
}
