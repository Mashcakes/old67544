# Since the roster of build 47 the crewed-ambulance prompt could not appear.
before(2423,part('cab590.js'))
edit(2842,'if(c?.booking||c?.response&&!atStop342(c)||c?.pilot||inFacility())', 'if(c?.ems201&&c.type===11&&!inFacility())return cab590(c);if(c?.booking||c?.response&&!atStop342(c)||c?.pilot||inFacility())')
# F picks from the vehicles in reach, and skipped every one on a response.
for _n,_row in enumerate(src):
    if 'c.response&&!(max===4.4&&atStop342(c))' in _row:
        src[_n]=_row.replace('c.response&&!(max===4.4&&atStop342(c))','c.response&&!(max===4.4&&(atStop342(c)||cabStop590(c)))');break
else:raise AssertionError('nearest vehicle')
