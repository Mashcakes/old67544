# Build 12 and earlier use a different stationing distance. A file may be
# previewed many times before being imported; never rewrite that file in place.
after(1018,part('survey387.js'))
edit(1024,'initCity();let g=newState','initCity();raw=migrate387(raw);let g=newState')
edit(1072,'if(!raw.street94&&v.deck88)rebaseDeck94(c,v.deck88);','if(!raw.street94&&v.deck88&&!v.deck387)rebaseDeck94(c,v.deck88);')
edit(1095,'let raw={...G,swim325:', 'let raw={...G,span387:SPAN,swim325:')
# Replay the previous and current center lines with exactly the same splines.
edit(2423,'''function shift94(r,s){
 if(!r||s<12||s>SPAN-12)return 0;
 const u=(s-12)/(SPAN-24)''','''function shift94(r,s,length=SPAN){
 if(!r||s<12||s>length-12)return 0;
 const u=(s-12)/(length-24)''')
edit(2423,'''function bow143(v,t){
 if(t<=17||t>=span143-17)return 0;
 const u=(t-17)/(span143-34)''','''function bow143(v,t,length=span143){
 if(t<=17||t>=length-17)return 0;
 const u=(t-17)/(length-34)''')