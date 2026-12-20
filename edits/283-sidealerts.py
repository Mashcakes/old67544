# A single short-lived preview below the bag. Message receipts are independent.
edit(515,'<div id="delta"></div>','<div id="delta"></div><div id="alerts283" role="status" aria-live="polite" aria-atomic="true"></div>')
edit(1576,"el.className='toast preview272 '","el.className='preview272 '")
edit(1576,' placeToast272(el)',""" const rail=$('alerts283'),prior=rail.firstElementChild;
 if(prior){const n=1+(Number(prior.dataset.more)||0);el.dataset.more=n;el.querySelector('small').firstChild.textContent='Calendar +'+n}
 rail.replaceChildren(el);
 setTimeout(()=>{el.classList.add('fade283');setTimeout(()=>el.remove(),220)},4350)""")
edit(1503,'updateHUD();if(loaded',"$('alerts283').replaceChildren();updateHUD();if(loaded")
edit(286,'#toast .preview272','#alerts283 .preview272')
edit(286,'</style>',part('side283.css')+'\n</style>')
