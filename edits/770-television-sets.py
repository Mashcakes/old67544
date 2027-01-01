# Leave the glass menus on the rest of the HUD. A television has its own
# display surface, housing, lower speaker panel and power indicator.
edit(286,'</style>',part('sets770.css')+'\n</style>')
before(2423,part('sets770.js'))
unique690("$('panel').className='screen82'+(tube?' tube82':'');", "$('panel').className=set770(f);")
unique690("$('panel').className='screen82 off482'+(tube?' tube82':'');", "$('panel').className=set770(f)+' off482';")
unique690("${here>=0?guideSound294(o,f):''}</div>`", "${here>=0?guideSound294(o,f):''}</div>${rail770(name)}`")
unique690("${btn('Put the remote down',back,'small')}</div>`", "${btn('Put the remote down',back,'small')}</div>${rail770(name)}`")
unique690("${btn('Leave',()=>leaveGuide704(f,here),'small')}","<div class=\"leave770\">${btn('Leave',()=>leaveGuide704(f,here),'small')}</div>")
unique690("tv?'tv190':'pc190'", "tv?'tv190 '+set770(selectedTV244(o),false):'pc190'")
