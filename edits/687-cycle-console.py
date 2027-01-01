# One character's actual offset and care record, including the existing
# Identity editor. Do not infer a body setting from a pronoun or a voice.
before(1475,part('cycle687.js'))
edit(1475," identity543:['Identity & voice'", " cycle687:['Cycle care','calendar','Monthly rhythms & care sets','cycle cycles menstruation menstrual period female hormones fertility fertile ovulation luteal follicular flow hygiene products self care supplies pads',cycle687],\n identity543:['Identity & voice'")
edit(1475,"b.cycleOffset=mod(+v-1-G.day,28);render()", "setDay687(a,+v);render()")
edit(1475,"f.cycle,v=>{f.cycle=v;render()}", "f.cycle,v=>{setRhythm687(a,v);render()}")
edit(1475,"return h\n}\nfunction works371(", "return h+action371(jump685(o,'cycle687','Cycle care'))\n}\nfunction works371(")
edit(286,'</style>',part('cycle687.css')+'\n</style>')
