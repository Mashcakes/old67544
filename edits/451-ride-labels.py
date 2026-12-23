# One instrument mask per HUD refresh. Cull the painted tag and its expanded
# touch target together. The actual curb, ground pick and F prompt never move.
before(2799,part('labels451.js'))
edit(3011,'function updateHUD(){','function updateHUD(){\nmask451=null;')
edit(2282,'function resizeWorld(){','function resizeWorld(){\nmask451=null;')
edit(2801,'let w=g.measureText(label).width+18,ht=', '''let width=g.measureText(label).width;
if(sub){const textStyle=g.font;g.font='bold 10px Arial';width=Math.max(width,g.measureText(sub).width);g.font=textStyle}
let w=width+18,ht=''')
before(2802,'''if(!watching&&playing){
 const fit=clear451(x,y,w,ht);
 if(fit==null)return;
 x=fit
}''')
edit(2804,'g.beginPath();g.moveTo(x-4,y+ht);g.lineTo(x+4,y+ht);g.lineTo(x,y+ht+5);', '''const tip=cl(a.x,x-w/2+7,x+w/2-7);
g.beginPath();g.moveTo(tip-4,y+ht);g.lineTo(tip+4,y+ht);g.lineTo(tip,y+ht+5);''')