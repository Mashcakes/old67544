# Legacy two-pattern tracks stay untouched unless opened in the arranger.
# Store clip data with the song. The same engine serves the workstation,
# released masters, remixes, FM performances and an offline WAVE render.
before(678,part('arrangement98.js'))
edit(678,'function readTune49(data,legacy){', '''function readTune49(data,legacy){
 const d=baseTune98(data,legacy);return data?.studio98?readProject98(d,data):d
}
function baseTune98(data,legacy){''')
edit(678,"return {alias:text(x?.alias", "return {sessions98:arr(x?.sessions98).filter(x=>x?.studio98).slice(0,6).map(t=>readTune49(t)),alias:text(x?.alias")
edit(719,'musicIn80.channelCount=1;', 'musicIn80.channelCount=2;')
edit(719,"bottom80.frequency.setTargetAtTime(small?", "musicIn80.channelCount=small?1:2;bottom80.frequency.setTargetAtTime(small?")
edit(719,'if(next<T-.18)next=T;\nwhile(next<T+.07)', '''if(next<T-.18)next=T;
if(d?.studio98){
 const editor=view==='mixRoom'&&d===artist49().draft&&!show&&!personal?current().arg:null;
 if(liveBus98?.song!==d){stopGraph98();liveBus98=graph98(ctx,musicIn80,d)}
 while(next<T+.089){
  const pos=position98(d,beat,editor);const meters=schedule98(liveBus98,d,pos,Math.max(T,next),bus.volume*.01*duck81,editor);
  liveStep=pos.i;livePart=pos.part;beat++;next+=tickLength98(d,pos.i);
  if(editor)showBeat98(d,editor,pos,meters)
 }
 if(!editor)refreshWave49(info,liveStep,livePart);return
}
stopGraph98();while(next<T+.07)''')
edit(719,'if(!available){silence81(!station);', 'if(!available){stopGraph98();silence81(!station);')
edit(719,'let hiss=null,driver=null,',part('engine98.js')+'\nlet hiss=null,driver=null,')
edit(719,'silence81(true);if(n&&!ctx)init();station=n;', 'stopGraph98();silence81(true);if(n&&!ctx)init();station=n;')
edit(719,'preview81,reset(){silence81(true);','preview81,audition98,bounce98,seek98,reset(){stopGraph98();disconnect98(previewBus98);previewBus98=null;silence81(true);')
edit(719,'if(nowTitle!==info.title){nowTitle=info.title;beat=next=0;hudTimer=0}',"if(nowTitle!==info.title){if(mode!=='player'||personal)beat=next=0;nowTitle=info.title;hudTimer=0}")
section(1580,'const bassTone81=', 'const rotation49=new Map();', "const bassTone81=['round','pick','wood'],orders81=[[0,0,1,1],[0,1,0,1],[0,0,0,1,0,1,1,1],[1,1,0,1]];")
edit(1580,'let info={song:tune49(index,take)', 'let info={song:radioTune98(index,take,slot)')
edit(1580,"V.studioWhere49=()=>panel('Roomtone','Get studio access',`<div class=\"stack\">", "V.studioWhere49=()=>panel('Roomtone','Get studio access',`<div class=\"stack\">${tile('music','Open sketchpad','Play, compose and save drafts · record at Palm FM or on a PC',()=>show('mixRoom',{mobile:true,demo98:true}),'',handUnit().data.charge<1)}")
section(1580,'function pattern49(o,d){','// The artist belongs to the resident',part('desk98.js')+'\n'+part('roomtone98.js'))
edit(1580,"function bindTransport49(){", "function bindTransport49(){\n if($('roll98'))bindDesk98(current().arg);")
edit(1580,'const notes=d.sections.flatMap(part=>part[0].filter(v=>v!==-1));', "const notes=(d.studio98?.seq||[0,1]).flatMap(n=>d.sections[n][0].filter(v=>v!==-1));")
edit(1580,'if(!d.levels[0]||notes.length<2)', "if(!d.levels[0]||notes.length<2||d.studio98&&!d.studio98.seq.some((b,j)=>audible98(d,0,j)&&d.sections[b][0].some(x=>x>=0)))")
edit(1580,'part[k].some(n=>k<2?n>=0:n)', 'part[k].some(n=>pitched98(k)?n>=0:n)')
edit(1551,'In Roomtone, tap a drum pad to cycle through hit, accent and rest. A new riff changes just the selected section; undo before closing the studio.', 'Roomtone has eight tracks, a six-clip library and up to 32 bars. Pick a clip, or select a clip on the arrangement to edit every instance of it. Use Bar mutes for one-off breaks. The keys on Piano roll can record to the closest step. In Beats, tap to cycle through hit, accent and rest. The assistant can create a whole song, new notes, a groove or a mix. Undo before leaving the editor. Save up to six projects in Files, and export a stereo WAV of the arrangement. Export is not a record deal: finish a master in a studio before booking shows.')
edit(286,'</style>',part('roomtone98.css')+'\n</style>')