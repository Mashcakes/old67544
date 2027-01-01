# The middle-width card is 27px narrower than the desktop card. Fit 100%
# without changing the frame or the position of the controls and receipts.
# Keep the exact score in Free Life. On the HUD trade the decorative arrow
# for digits first and abbreviate totals of nine or more digits.
edit(2423,"const value=off?'':r.free?G.score.toLocaleString():Math.round(r.value)+'%';", """const large=r.free&&G.score>=100000;
 const value=off?'':!r.free?Math.round(r.value)+'%':G.score>=1e8?G.score.toLocaleString('en-US',{notation:'compact',maximumFractionDigits:1}):G.score.toLocaleString();""")
edit(2423,'<span class="grade675">', '''<span class="grade675"${large&&!off?' data-long684':''}>''')
edit(1580,'<button class="view677" aria-label=', '''<button class="view677"${G.score>=1e6?' data-long684':''} aria-label=''')
edit(286,'</style>', '''@media(min-width:711px) and (max-width:940px) and (min-height:556px){
 #hud #status .grade675{gap:4px;font-size:13px}
 #hud #status .grade675[data-long684] b{font-size:19px}
}
@media(max-width:710px),(max-height:555px){
 #hud #status .grade675[data-long684] svg:last-child{display:none}
 #hud #status .grade675[data-long684] b{font-size:16px}
}
#panel .free677 .view677[data-long684] strong{font-size:clamp(21px,9.7cqw,36px);text-shadow:0 1px 3px #052b34}
#panel .free677 .view677[data-long684]:after{background:linear-gradient(to right,#073438 10%,#073438bf 60%,#0734381a),linear-gradient(transparent 60%,#062f37ea)}
</style>''')
