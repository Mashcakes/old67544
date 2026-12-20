if(!state){mixOutput80('');return}
const bus=music49(),view=current()?.id,show=state.stage;
const available=!state.pause&&(station||show)&&(active||['wavePlayer','mixRoom','artist49','musicCut49'].includes(view))&&!opt.muted&&bus.volume;
mixOutput80(available?state.out:'');
if(!available){quiet80=0;return}
if(!show&&station===9&&personal&&!artist49().cuts.includes(personal)){listen(0);return}
if(state.out==='phone'&&active&&bus.volume>=48){quiet80+=dt;if(quiet80>3.7){quiet80=0;heardPhone80()}}else quiet80=0;
const mode=show?'stage':station===9?'player':'radio';
if(source!==mode){beat=next=0;source=mode}
const info=show?{song:show,title:show.title}:currentSong();if(!info)return;
const d=info.song;
if(nowTitle!==info.title){nowTitle=info.title;beat=next=0;hudTimer=0}