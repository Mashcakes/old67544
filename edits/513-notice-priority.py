# 513 · One readable notification instead of stacking a burst over the road.
# Keep the existing toast API, button positions and all modal suppressions.
edit(286, '</style>',part('notices513.css')+'\n</style>')
setlines(729,732,""" const m=document.createElement('div');m.className='toast';m.textContent=msg;
 placeToast272(m,color)
}
"""+part('notices513.js'))
