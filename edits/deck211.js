let lead211=0,running211=false,played211=null,listened211=0;
const local211=()=>ride&&!music49().link&&station!==9;
const reason211=()=>local211()?(music49().parked211[ride]?'Paused':''):music49().paused80;
function freeze211(){
 if(running211){lead211=cl(next-(ctx?.currentTime||0),0,.45);running211=false}
 stopGraph98()
}
function position211(){
 if(station!==9)return 0;
 const d=currentSong().song,n=d.studio98?.seq.length*16||64,step=15/d.bpm;
 const tail=running211?next-ctx.currentTime:lead211;
 return mod(Math.max(0,beat-cl(tail/step,0,1)),n)/n
}
function transport211(t){
 if(station!==9||stage80)return;
 const song=currentSong().song,n=song.studio98?.seq.length*16||64;
 freeze211();lead211=0;beat=music49().step211=cl(Math.floor(t*n),0,n-1);
 next=0;nowTitle=song.title;source='player';stamp211(song);saveTimer=38
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){freeze211();silence81(false);mixOutput80('')}
 else if(ctx&&playing)init()
});
