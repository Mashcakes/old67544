# The phone's room HUD now occupies more wall than the old two-meter
# strip. Use the same resting view on both sides of a routine camera cut.
# The world, picking ray, manual zoom, street and first person stay intact.
edit(2743,'function interiorView(){', '''function framing449(){
 const base=12.8*cl(1.4/Math.max(.6,W/H),1,1.72);
 if(camMode!==3||W>710||lookOn())return {range:base,pitch:.79,y:.45};
 const upright=H>=W,top=upright?cl((775-H)/207,0,1):0,edge=upright?0:cl((716-W)/148,0,1);
 // Fit a taller handset by width. On a shorter one, raise the aim just
 // enough that the back row clears Needs without losing the front seat.
 return {range:Math.max(base+3.61*top+2.82*edge,Math.min(32,12.8*H/W)),pitch:.79-.178*top-.03*edge,y:.45+1.384*top}
}
function interiorView(){''')
edit(2743,''' const wide=cl(1.4/Math.max(.6,W/H),1,1.72);
 camera({x:p.x*.2,y:.45,z:p.z*.18},camYaw,camMode===2?1.42:lookOn()?cl(camPitch+.59,.38,1.18):.79,12.8*wide*camZoom,1.78)''',''' const frame=framing449();
 camera({x:p.x*.2,y:frame.y,z:p.z*.18},camYaw,camMode===2?1.42:lookOn()?cl(camPitch+.59,.38,1.18):frame.pitch,frame.range*camZoom,1.78)''')
edit(1889,'const m=routinePoseAt(p,q),d=12.8*cl(1.4/Math.max(.6,W/H),1,1.72),close=false;', 'const m=routinePoseAt(p,q),frame=framing449(),d=frame.range,close=false;')
edit(1889,'y:mix(close?1.25:.45,.87,mixIn)', 'y:mix(close?1.25:frame.y,.87,mixIn)')
edit(1889,'mix(close?.36:.79,rest?.905:close?.34:.54,mixIn)', 'mix(close?.36:frame.pitch,rest?.905:close?.34:.54,mixIn)')
edit(1889,'y:mix(.42,1.06,mixIn)', 'y:mix(frame.y,1.06,mixIn)')
edit(1889,'mix(.79,.6,mixIn),mix(d,W<H?', 'mix(frame.pitch,.6,mixIn),mix(d,W<H?')
edit(3029,"touchMode()?'Tap an object or choose a room action.'", "touchMode()?W<=710&&H<790?'Tap an object':'Tap an object or choose a room action.'")
edit(286,'</style>',part('clear449.css')+'\n</style>')