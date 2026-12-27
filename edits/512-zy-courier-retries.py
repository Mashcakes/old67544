# 23–37 review: a nine-second queue made one failed reroute consume all
# three remaining attempts in three ticks. Give the curb time to clear.
edit(1580,"if(!trip){if(age>4*(x.retries+1)){x.retries++;blocked356(v,'No open curb.')}return}","if(!trip){if(age>4*(x.retries+1)){x.at=x.seconds;x.retries++;blocked356(v,'No open curb.')}return}")
edit(1580,"liveCars356.delete(v);x.retries++;blocked356(v,'Someone took the space.');return", "liveCars356.delete(v);x.at=x.seconds;x.retries++;blocked356(v,'Someone took the space.');return")
edit(1580,"}else if(g.wait>9){x.retries++;liveCars356.delete(v);blocked356(v,'Traffic has stopped.');return}","""}else if(g.wait>(['Yield','Traffic','Crosswalk','Pedestrian'].includes(g.notice)?25:12)){
    // Keep the current lane if there is no safe way out. Asking for a
    // different space never licenses the courier to pass a red light.
    x.at=x.seconds;x.retries++;g.wait=0;
    if(!guide356(v,c))liveCars356.set(v,trip);
    blocked356(v,'Traffic has stopped.');return
   }""")
