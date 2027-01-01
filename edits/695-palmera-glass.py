# Carry the HUD materials into in-world menus, not into someone's device OS.
# Keep the original wordmark outlines and the title controller / live cameras.
def span695(left,right,replacement):
    rows=[i for i,s in enumerate(src) if left in s];assert len(rows)==1,(left,rows)
    i=rows[0];a=src[i].index(left);b=src[i].index(right,a+len(left));src[i]=src[i][:a]+replacement+src[i][b:]
unique690('id="wordmark" viewBox="0 0 700 206"','id="wordmark" viewBox="0 0 700 264"')
span695('<linearGradient id="sky669"','</g>\n</g>',part('palmera695.svg'))
unique690('<div class="cash518"><svg','<div class="cash518"><i class="divider695" aria-hidden="true"></i><svg')
unique690('data-key="x" aria-label="Sneak"','data-key="x" title="Sneak" aria-label="Sneak"')
unique690("ic('bag',16)+'Bag · '+usedSpace(G.inv)","ic('bag',16)+'<span class=\"bag695\">Bag · </span>'+usedSpace(G.inv)")
unique690("$('equip').dataset.key=p.armed?'5':'i';", "$('equip').dataset.key=p.armed?'5':'i';if(!p.armed)$('equip').setAttribute('aria-label','Bag · '+usedSpace(G.inv)+'/'+bagLimit()+' L');else $('equip').removeAttribute('aria-label');")
unique690('See the city through the controls. Turn off to restore the original solid panels.', 'See the city through the menus and controls. Turn off to restore solid panels.')
edit(286,'</style>',part('palmera695.css')+'\n</style>')
