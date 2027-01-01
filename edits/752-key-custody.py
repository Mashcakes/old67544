# Follow-up to the open 736 audit. The local lender and household cases
# are exclusive: do not send a stranger's cargo home to the active player.
unique690('if(c.own)if(q.local)recall736(c);personal732(c);delete parkingBook().parked[c.id];relock730(c);', '''if(q.local)recall736(c);else if(c.own)personal732(c);
 pass700.delete(c);delete parkingBook().parked[c.id];relock730(c);''')
unique690("r.status='listed';c.own=true;c.stolen=false;", "r.status='listed';r.holder=p.id;c.own=true;c.stolen=false;")
# Clear a key stranded by the old recovery path when opening an older life.
unique690('portfolio733();seed736()', '''portfolio733();seed736();
 for(const q of trust732().cars)if(q.local&&q.held){const c=asset732(q);if(c&&!c.own)recall736(c)}''')
