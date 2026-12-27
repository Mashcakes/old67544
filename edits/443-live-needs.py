# Same resident and scales as My Life. The original vitals stay with the
# minimap. Keep the live meters mounted rather than rebuilding the HUD on ticks.
edit(516,'<div id="vitals" class="glass"></div>', '''<div id="state443" class="glass">
<div id="vitals" role="group" aria-label="Health, stamina and armor"></div>
<section id="needs443" aria-label="Daily needs">
 <button id="size443" type="button" aria-controls="gauges443" aria-label="Compact needs HUD" aria-describedby="sense443"><b>Needs</b><span id="sense443" aria-live="polite" aria-atomic="true"></span><span id="fold443" aria-hidden="true"></span></button>
 <div id="gauges443"></div>
</section></div>''')
before(3011,part('needs443.js'))
line(3018,'readGauges443();')
edit(286,'</style>',part('needs443.css')+'\n</style>')