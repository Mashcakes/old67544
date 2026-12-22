# Version label on the title screen, bottom right:
#   Version <Current Version> <Fixed Value> <current version number> <current build number>
# The four parts are in edits/version337.json. Increment build once per release.
import json as _json337
_v337=_json337.loads(Path('edits/version337.json').read_text())
label337='Version '+_v337['stage']+' '+_v337['fixed']+' '+_v337['number']+' '+str(_v337['build'])
edit(508,'<div id="tools"></div>','<div id="tools"></div>\n<div id="version337" aria-label="Game version">'+label337+'</div>')
edit(286,'</style>',part('version337.css')+'\n</style>')
