# Juniper is not a continuation of Orange Avenue or a frontage road.
# Keep the two real junctions under city signal control. After the county
# rail, use the polyline already driven, drawn, routed and saved here.
before(1475,part('byway576.js'))
edit(1475,'q.a=angle(spine553[j-1]||q,spine553[j+1]||q)','q.a=angle(spine553[j-1]||q,spine553[j+1]||q);if(j)index576(spine553[j-1],q)')
edit(790," if(alongCoast(p)<WORLD_MIN+25)return p.x<p.z?'County Line Rd", " if(valley553(p))return place576(p);\n if(alongCoast(p)<WORLD_MIN+25)return p.x<p.z?'County Line Rd")
edit(2398,"function street286(q){\n if(!q)return '';", "function street286(q){\n if(!q)return '';if(valley553(q))return place576(q);")
edit(2423,"function roadLabel89(c){", "function roadLabel89(c){\n if(valley553(c))return place576(c);")
edit(2423,'function localLimit(c){if(lessonFor(c))return 24;', 'function localLimit(c){if(lessonFor(c))return 24;if(valley553(c))return court576(c)?16:40;')
edit(2423,'function roadFrame(c){', 'function roadFrame(c){\n if(valley553(c))return frame576(c);')
edit(2423,'const v=roadFrame(c),opposed=v.offset<-1.3', 'const v=roadFrame(c),opposed=(!v.juniper576||v.offset>-4.46)&&v.offset<-1.3')
edit(2423,'function checkCurb(c){','function checkCurb(c){\n if(valley553(c))return curb576(c);')
edit(2423,"v=checkCurb(c);if(l&&!v.bay)return 'Stop in the center aisle", "v=checkCurb(c);if(v.bay576)return 'Motor Court · Bay '+v.bay576+' · Free parking';if(l&&!v.bay)return 'Stop in the center aisle")
# A north/south impact just past the end of the cut was being resolved as
# a 100+ metre penetration of a west wall. Keep the other county limits.
edit(2386,'if(x<WORLD_MIN+r&&x<westLimit553(z)+r||','if(x<WORLD_MIN+r&&edge576(x,z,r,r)||')
edit(2842,'if(x-ex<WORLD_MIN&&x-ex<westLimit553(z))return {nx:1,nz:0,depth:westLimit553(z)-x+ex,environment:true};', 'if(x-ex<WORLD_MIN){const rim=edge576(x,z,ex,ez,q);if(rim)return rim}')
