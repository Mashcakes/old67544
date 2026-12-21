function print81(info,cue){
 const node=$('spoken81');if(!node||!info.air)return;
 if(node.dataset.idx!==String(info.idx)){
  node.dataset.idx=info.idx;$('read81').innerHTML=transcript81(info);
  const hero=$('panel').querySelector('.wave-name49 strong');if(hero){hero.textContent=info.title;hero.nextElementSibling.textContent=info.by}
  const tune=$('panel').querySelector('.active.station49 small');if(tune)tune.textContent=info.kind+' · '+info.title;
  $('stamp204').textContent=info.stamp;$('next204').textContent=talkRadio81(1).title
 }
 const i=cue?info.air.indexOf(cue):-1;if(node.dataset.take===String(i))return;
 node.dataset.take=i;$('voice81').textContent=cue?.[0]||'Intermission';node.textContent=cue?.[1]||'Next · '+talkRadio81(1).title;
 [...$('read81').children].forEach((item,j)=>item.classList.toggle('hot204',j===i))
}
