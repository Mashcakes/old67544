# Replace the one side-by-side exception. The column is always reserved,
# even on a clear road. Its origin and width match the posted limit below.
# Draw STOP in the octagon, not the horizontal bar of a no-entry sign.
edit(2423,'<path d="M14 .5h6l4 4v5l-4 4h-6l-4-4v-5z" fill="#e5484d"/><path d="M12.500 7h9" stroke="#fff" stroke-width="2.200"/>',
     '<path d="M14.3 .55h5.4l3.75 3.75v5.4l-3.75 3.75h-5.4L10.55 9.7V4.3z" fill="#dc2d31" stroke="#fff" stroke-width=".9"/>'
     '<path d="M13.7 5h-2v2h2v2h-2m2.5-4h2.6M15.5 5v4.5m1.9-.5V5h1.9v4zm2.9.5V5h2v2h-2" stroke="white" stroke-width=".72" fill="none"/>')
wide678=next(r for r in part('dash671.css').splitlines() if '.signal671 span{display:flex' in r)
edit(286,wide678,'''#hud #speed .mid671 .signal671{left:1px;bottom:0}
.signal671 span{grid-template-columns:minmax(0,1fr);justify-items:center}
@media(min-width:711px) and (min-height:556px){
 /* Reuse the empty top of the dial SVG; leave the bottom ticks alone. */
 #hud #speed .dials644:is(.k-center,.k-one){margin-top:-6px}
 #hud #speed .read644:is(.k-center,.k-one){padding-bottom:14px}
 #hud #speed .mid671 .read644:not(.k-center,.k-one){padding-left:46px;gap:6px}
 #hud #speed .mid671:has(.k-center,.k-one) .signal671{height:25px}
 #hud #speed .mid671:has(.k-center,.k-one) .signal671 svg{width:32px;height:13px}
 #hud #speed .mid671:has(.k-center,.k-one) .signal671 small{font-size:10.5px;line-height:11px}
}
@media(max-width:710px),(max-height:555px){
 #hud #speed .mid671 .read644{padding-left:36px;gap:6px}
 #hud #speed .road-limit.bad{box-shadow:0 0 0 1px #fbf7ee,0 0 0 2.5px #ff4d4d}
}
@media(max-height:555px) and (orientation:landscape){
 #hud #speed .row656{margin-bottom:0}
 .touching #hud #quick #speed .road-limit{width:34px}
 /* A blank warning strip was forcing the fuel line over the rev bar. */
 .touching #hud #quick #speed .tells671:empty{display:none}
 .touching #hud #quick #speed .foot645 .info645{height:26px;align-content:center}
}''')
