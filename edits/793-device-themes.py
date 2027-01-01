# The game has two skins, but an app owns its surface in either one. Desktop
# apps are nested in .shell83, not in a .computer or .workspace83 panel.
frames793 = '.shell83,.pc305,.paper317,.net84,.set770,.tv369,'
for start793, extra793 in [
    ('[data-screen=map],.jot228,', ''),                      # solid sheets
    ('.phone,.handheld,.pc482,.bay658,', '.jot228,'),        # glass frame
    ('.phone,.navigator160,', '.jot228,.film190,.vylo106,'), # glass controls
    ('.phone,.handheld,.pc482,.native305,', '.jot228,.film190,.vylo106,.quick214,.wave49,.room98,.drive287,.service135,')
]:
    selector793 = '#panel:not(' + start793
    edit(286, selector793, selector793 + frames793 + extra793)

# Follow the selected handset's Appearance policy, not the HUD style or the
# browser's prefers-color-scheme. A desktop delivery window uses its own OS.
unique690("$('panel').className='vylo106 '+cls;", "$('panel').className='vylo106 '+cls+(dark681(handUnit())?' night793':'');")
unique690("pc=!!o.pc&&workspace83(),android=u.model.os==='droid',dark=u.data.theme170==='dark'||u.data.theme170==='auto'&&(android||G.h>=19||G.h<6);", "pc=!!o.pc&&workspace83(),android=u.model.os==='droid',dark=pc?fern270(handUnit(true)):dark681(u);")

# Keep the list category hues, but allow white glyphs and active labels on
# every tile, including the orange flag. Night calendars own their own red.
unique690("['#4189e9','#ef595a','#e99820','#159576']", "['#2269c6','#ca3841','#a05d06','#097961']")
unique690('--red317:#da3844;', '--red317:#c32d39;')

# Only the ride/delivery basemap changes. Keep the live route, vehicle and
# pickup layers in their original colors; no whole-canvas inversion.
unique690('baseMap106(ctx,cx,cz,s,880,880)', "baseMap106(ctx,cx,cz,s,880,880,atlas.closest('.night793'))")
unique690('baseMap106(pen,cx,cz,s,w,h)', "baseMap106(pen,cx,cz,s,w,h,canvas.closest('.night793'))")
unique690("baseMap106(bg.getContext('2d'),x,z,scale,w,h)", "baseMap106(bg.getContext('2d'),x,z,scale,w,h,el.closest('.night214'))")
def mapInk793():
    start = 'function baseMap106(ctx,cx,cz,s,w,h){'
    row = next(s for s in src if start in s)
    old = row[row.index(start):row.index('function pin106(',row.index(start))]
    new = old.replace('s,w,h){','s,w,h,night){',1)
    for light, dark in [('cfdccb','19292e'),('e6e7df','243034'),('f5dfb5','54493b'),
        ('bed9b8','254537'),('bad8b0','284d3e'),('d4d7d0','303f44'),('fafbf8','495c62'),
        ('fff','66787c'),('d7cfb8','414b48'),('fff9df','958967'),('f7f8f3db','182429ef'),('687573','dce7e7')]:
        new = new.replace("'#"+light+"'", "(night?'#"+dark+"':'#"+light+"')")
    unique690(old,new.replace('paths310(ctx,true)','paths310(ctx,!night)'))
mapInk793()
edit(286,'</style>',part('device793.css')+'\n</style>')
