# Stage the foot approach on the same tick as the arrival, not on the
# first render. This is only for a real response in the disposable town.
before(2423,part('crew432.js'))
edit(2423,'door:q.phase===1||q.phase===2||q.phase===4?1:0});', '''door:q.phase===1||q.phase===2||q.phase===4?1:0});
 if(watching&&v.phase432!==q.phase)prepare432(v);''')
edit(2423,'function stageTime316(v){','function stageTime316(v){\n if(watching&&v.foot432)return v.foot432.total;')
edit(2423,'function patient201(v){\n const {q,c}=v;', '''function patient201(v){
 const {q,c}=v;
 if(watching){
  if(q.phase===3)return {...localPoint(c,-.186,-1.37),a:c.a};
  if(v.foot432)return cotPose432(v);
  if(!q.phase)return {...coords(q),a:v.rest432??0}
 }''')
edit(2423,'const raised=q.phase===1?easeBody(portion(u,.76,1)):', 'const raised=q.phase===1?easeBody(watching&&v.foot432?portion(t,v.foot432.total-1.64,v.foot432.total-.02):portion(u,.76,1)):')
edit(2423,'const slide=q.phase===2?easeBody(portion(u,.778,.985)):', 'const slide=b.slide432??(q.phase===2?easeBody(portion(u,.778,.985)):')
edit(2423,'q.phase===4?1-easeBody(portion(u,.01,.195)):0;', 'q.phase===4?1-easeBody(portion(u,.01,.195)):0);')
edit(2423,'  if(q.phase===0)continue;\n  for(let i=0;i<2;i++){','''  if(q.phase===0)continue;
  if(watching&&v.foot432){drawCrew432(v,b,raised);continue}
  for(let i=0;i<2;i++){''')
# The rear doors no longer disappear to the side at the loading cut.
edit(2617,'c.a-(opened?s*1.64:0),deck);','c.a-(opened?s*1.64*ramp432(v):0),deck);')
edit(2617,'const face=s<0?v.job?', 'const face=watching&&v.foot432&&inCab432(v,s>0)?crew[Number(s>0)]:s<0?v.job?')
edit(2617,'  box(.985*s,.591,-.914,.064,.406,1.637,light);box(.987*s,.945,-.976,.072,.04,1.51,navy);', '''  const opening=watching&&v.foot432&&door432(v,s>0);
  if(opening){
   const pivot=localPoint(c,.985*s,1.732);tr(pivot.x,pivot.z,c.a-s*opening*1.09,deck);
   box(0,.591,.818,.064,.406,1.637,light);box(0,.945,.756,.072,.04,1.51,navy);
   box(.069*s,.787,.752,.08,.144,1.62,red);box(.076*s,.869,1.328,.074,.047,.172,navy);reset()
  }else{box(.985*s,.591,-.914,.064,.406,1.637,light);box(.987*s,.945,-.976,.072,.04,1.51,navy)}''')
edit(2617,'  box(1.054*s,.787,-.98,.08,.144,1.62,red);','  if(!opening)box(1.054*s,.787,-.98,.08,.144,1.62,red);')
edit(2617,'   box(1.061*s,.869,-.404,.054,.047,.172,navy);','   if(!opening)box(1.061*s,.869,-.404,.054,.047,.172,navy);')