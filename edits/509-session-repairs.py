# Build 38 review follow-up: wake the actual desktop, honest estimates, brake lamps and drive labels.
edit(1578, 'class="content glass482" role="img" aria-label="${esc(u.model.n)} display, asleep"', 'class="content glass482" role="group" aria-label="${esc(u.model.n)} display, asleep"')
# Use the very same button for taps and keyboard wake; consume the first key, not a gameplay action.
before(3070, '''if(!e.isComposing&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&current()?.id==='computer'&&
 !['Escape','Tab','Control','Alt','Meta'].includes(e.key)&&!e.target?.matches?.('input,textarea,select')){
 const b=$('panel').querySelector('.pc482 .glass482 button.primary')||$('panel').querySelector('.glass482 button.primary');
 if(b&&(!e.target?.closest?.('button')||e.target===b||![' ','Enter'].includes(e.key))){e.preventDefault();if(!e.repeat)b.click();return}
}''')
edit(2086,'Math.round(hours*rate479*.98)','Math.round(hours*rate479)')
edit(2086,' h at ${money(rate479)}/h ${money(s.labour)}'," h at ${money(rate479)}/h · ${money(s.labour)}${s.labour<Math.round(s.hours*rate479)?' (capped at the job price)':' (rounded)'}")
edit(518,'Easy drive (left Shift) · Sport (right Shift)','Easy drive (left Shift) · Cycle drive modes (right Shift)')
edit(1542,'Sport mode · right Shift','Cycle drive modes · right Shift')
# One braking path, not a second write to speed which drive() then overwrites.
edit(2842,"!atWheel()||key.w||key.arrowup){intent499=null", "!atWheel()||key.w||key.arrowup||joy.y<-.12){intent499=null")
edit(2842,'''  const d=Math.min(abs(c.s),3.6*dt);c.s-=Math.sign(c.s)*d;c.braking=true;
  if(abs(c.s)<=2.3){intent499=null;leaveCar(true)}''','''  cruiseOff();
  if(abs(c.s)<.18){intent499=null;leaveCar(true)}''')
edit(2863,'c.braking=brake||controls.brake||!!opposite;', '''const exiting499=intent499?.kind==='exit'&&intent499.c===c;
 c.braking=brake||controls.brake||!!opposite||exiting499;''')
edit(2863,'(brake?12.3:9.8)*grip*controls.brakes', '(brake?12.3:exiting499&&!opposite?4.85:9.8)*grip*controls.brakes')
# Let the actor finish the pivot. Facing the player on every return step kept
# resetting the turn, so the two people stayed on top of one another.
edit(1654,'walkToward(a,v.from,dt,1.45,.16);a.a=angle(a,p);return true}d.close78=null;',
     '''if(!v.returning){v.returning=true;a.path=null;a.endPath=null}
    walkToward(a,v.from,dt,1.45,.16);return true}
   a.motion=0;d.close78=null;''')
