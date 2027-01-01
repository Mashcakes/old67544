# Update projection before choosing where to show the turn. Keep turn
# audio independent and hand the cue back as soon as projection stops.
edit(3034,"cue286();mapDraw($('radar'));pocket675(c,l);", "mapDraw($('radar'));cue286();pocket675(c,l);")
edit(2398,'el.hidden=!g||!opt.overlay286;', "el.hidden=!g||!opt.overlay286||!!$('radar').project389;")
edit(286,'</style>', '''@media(max-height:555px) and (orientation:landscape){
 /* Reserve 204px for the cluster and cruise control, plus the edge and
    a gutter. Override the original raised first-person action panel. */
 .touching #hud:not(.in-dialogue):not(.linked389):has(#cruise517:not([hidden])) #nav{bottom:var(--gap);max-width:calc(100vw - 450px)}
 .touching #hud.linked389:has(#cruise517:not([hidden])) #nav{max-width:calc(100vw - clamp(238px,29vw,298px) - 180px)}
}
@media(max-width:710px) and (max-height:555px) and (orientation:landscape){
 .touching #hud:not(.in-dialogue):not(.linked389):has(#cruise517:not([hidden])) #nav{left:217px;max-width:calc(100vw - 438px)}
 .touching #hud:not(.linked389) #directions286{padding:4px 5px;gap:4px}
 .touching #hud:not(.linked389) #directions286 b{font-size:10.5px}
}
@media(max-height:645px) and (max-width:380px) and (orientation:portrait){
 .touching #hud #directions286{padding:4px 6px}
 .touching #hud #directions286 small{display:none}
 .touching #hud:has(#alerts283:not(:empty),#wake292:not([hidden])) #directions286{position:absolute;bottom:calc(100% + 8px);left:0;max-width:46vw;font-size:10px}
 .touching #hud:has(#alerts283:not(:empty),#wake292:not([hidden])) #directions286 em{display:none}
}
@media(min-width:711px) and (min-height:556px) and (max-height:650px){
 /* Keep the full dial on short tablets. Share a row below it instead of
    overlapping the wallet above or the touch controls below. */
 .touching #hud:not(.in-dialogue) #quick:has(#speed:not([hidden])){display:grid;grid-template-columns:minmax(0,1fr) auto;justify-items:end;bottom:132px;--space517:4px;gap:4px 6px;width:clamp(195px,23vw,233px)}
 .touching #hud #quick :is(#speed,#cruise517,#shortcuts){grid-column:1/-1}
 .touching #hud #quick:has(#speed:not([hidden])) #radio{max-width:100%;justify-self:start;align-self:center}
 .touching #hud #quick:has(#speed:not([hidden])) #mood{grid-column:2;padding:4px 7px;gap:5px}
 .touching #hud #quick:has(#speed:not([hidden])) #mood small{display:none}
 .touching #hud #quick:has(#speed:not([hidden])) #mood :is(.face,.face svg){width:18px;height:18px}
}
</style>''')
