# Reuse the exact turn and progress chosen for the minimap. This never
# engages Focus, writes a route, sets a speed or touches the wheel.
before(2398,part('signal533.js'))
edit(2863,'cruiseOff();return}signalTick(c);','cruiseOff();return}routeSignal533(c);signalTick(c);')
edit(2423,'function signalTick(c){const t=turnState.get(c);if(!t)return;', 'function signalTick(c){const t=turnState.get(c);if(!t||t.nav533)return;')
edit(2105,'c.hazards=false;setTurn(c,j)', 'c.hazards=false;manual533(c,j)')
edit(3052,'c.hazards=false;setTurn(c,v===blinking(c)?0:v)', 'c.hazards=false;manual533(c,v===blinking(c)?0:v)')
