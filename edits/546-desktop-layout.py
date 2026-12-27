# Keep the current computer, app stack, hardware limits, tray, Fernix spaces
# and sticky notes. Geometry belongs to this desk, never to the phone.
after(1580,part('layout546.js'))
edit(1579,'...pinsRead268(x),wall170:', '...pinsRead268(x),...readLayout546(x),wall170:')
edit(1580,'class="quick83 ${place}', 'data-item546="${esc(k)}" class="quick83 ${place}')
edit(1580,' bindStick268();',' bindStick268();bindLayout546();')
s546=src[1579];a546=s546.index(' const place=(x,y)=>{',s546.index('function bindDesktop83('));b546=s546.index(' cap.ondblclick=',a546)
line(1580,s546[:a546]+' frame546(w,frame,area,cap);\n'+s546[b546:])
edit(1580,"${switcher('clock170','24-hour clock')}</div></div><div class=\"actions\">", "${switcher('clock170','24-hour clock')}</div></div>${layoutPanel546(u)}<div class=\"actions\">")
edit(1475,'device os network music soundwave','device os network music soundwave desktop shortcuts computer icons windows snap layout drag resize')
edit(1475,"||'Built-in software only')}</p>`)","||'Built-in software only')}</p>`)+(u.pc?device546(u):'')")
edit(286,'</style>',part('layout546.css')+'\n</style>')
