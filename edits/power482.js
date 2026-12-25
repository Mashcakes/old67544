// A television is on or off, and stays that way. Picking up the remote turns
// it on. Putting the remote down leaves it on, lit in the room, until it is
// switched off or, on sets that have the feature, goes to standby after four
// hours without a button being pressed. The 19-inch tube set has no timer.
// A computer's display sleeps after ten minutes without use and wakes on a
// key; a shut-down computer was already remembered (stage 370).
const setKey482=f=>'power82_'+p.lot+'_'+f.i+'_'+f.j,idle482=4,doze482=1/6;
function on482(f,t=now()){
 const v=G?.cool?.[setKey482(f)];
 return v>0&&t>=v&&(f.k==='tube82'||t-v<idle482)
}
function power482(f,on){
 if(on){
  const was=G.cool[setKey482(f)];
  if(was>0&&f.k!=='tube82'&&now()-was>=idle482)toast(FURN[f.k][0].split(' · ')[0]+' had gone to standby after '+idle482+' hours without input.');
  G.cool[setKey482(f)]=now()
 }else delete G.cool[setKey482(f)];
 saveTimer=38
}
function offScreen482(o,f,name){
 const tube=f.k==='tube82',dead=fault114(f.k);
 $('panel').className='screen82 off482'+(tube?' tube82':'');
 return `<div class="bar82"><strong>${ic('desktop',22)}${name}</strong><div></div><span>${dead?'No power':tube?'Off':'Standby'}</span><button aria-label="Power on" ${dead?'disabled':''} ${action(()=>{power482(f,true);redraw()})}>${ic('exit',19)}</button></div><div class="content glass482" role="img" aria-label="${name} screen, off">${dead?'':'<i></i>'}<p>${dead?esc(dead):tube?'The tube ticks as it cools.':'Standby. Press power on the remote.'}</p>${btn('Put the remote down',back,'small')}</div>`
}
// Computers: remember when each one was last in use.
function used482(){
 const desk=workspace83(),id=desk?.arg.device83||(p.q[0]?.station?.k==='desk'&&p.q[0].elapsed?G.modern.pc:'');
 if(id)G.cool['seen482_'+id]=now()
}
function asleep482(u,o){
 const k='seen482_'+u.id,last=G.cool[k]||0,t=now();
 if(u.data.off370||!(last>0)||t<last||t-last<doze482||workspace83()){G.cool[k]=t;return ''}
 const laptop=book300(u),mins=Math.round((t-last)*60),ago=mins<90?mins+' min':Math.round(mins/60)+' h';
 $('panel').className='screen82 off482 pc482';
 return `<div class="content glass482" role="img" aria-label="${esc(u.model.n)} display, asleep"><b>${usClock44(G.h)}</b><p>${laptop?'Sleeping':'Display asleep'} · idle ${ago}</p>${btn('Press a key to wake',()=>{G.cool[k]=now();saveTimer=38;redraw()},'primary small')}${btn('Leave it',back,'small')}</div>`
}
