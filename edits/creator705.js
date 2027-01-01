// The native color surface owns focus until dismissed. Avoid replacing its
// input or changing scroll position as the user slides through colors.
function bindColors705(holder){
 const ui=current();if(!['create','look'].includes(ui?.id))return;
 const el=$('panel');
 for(const picker of el.querySelectorAll('[data-tint705]')){
  const apply=()=>{
   if(current()!==ui||!picker.isConnected||!isColor(picker.value))return;
   const model=ui.id==='create'?draft:editModel;
   model.pal[picker.dataset.tint705]=picker.value;
   const palette=picker.parentNode.nextElementSibling;
   for(const b of palette?.querySelectorAll('button.swatch')||[]){
    const on=b.getAttribute('aria-label')?.toLowerCase()===picker.value.toLowerCase();
    b.classList.toggle('sel',on);b.innerHTML=on?ic('check',15):''
   }
  };
  picker.addEventListener('input',apply);
  picker.addEventListener('change',()=>{apply();if(document.activeElement===picker)picker.blur()})
 }
 holder.style.touchAction='pan-y';
}
$('panel').addEventListener('wheel',e=>{
 const panel=$('panel');
 if(!['create','look'].includes(panel.dataset.screen)||e.ctrlKey||e.metaKey||e.shiftKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 let area=e.target.closest('.content, .head, .foot')?e.target:panel;
 while(area!==panel){
  const room=area.scrollHeight-area.clientHeight;
  if(room>1&&/auto|scroll/.test(getComputedStyle(area).overflowY)&&(e.deltaY<0?area.scrollTop>.5:area.scrollTop<room-.5))break;
  area=area.parentElement
 }
 if(!e.cancelable||area.scrollHeight<=area.clientHeight)return;
 e.preventDefault();e.stopPropagation();
 const unit=e.deltaMode===1?18:e.deltaMode===2?area.clientHeight*.86:1;
 area.scrollTop+=e.deltaY*unit
},{passive:false,capture:true});
function voiceSource705(f){
 const v=voiceProfile109(f,f.gender),bank=Number(v.register109>=3);
 const cast=localCast149(window.speechSynthesis?.getVoices()||[],{bank,region:f.dialect167,seed:0,tone:v.tone109});
 return cast?'Local voice.':'Built-in voice.'
}