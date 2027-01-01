# Frame the same rolling car from the apron and then from inside the bay.
# The retail orbit camera and the player's selected perspective are unchanged.
region711(' const s=roll710,a=s.c;\n if(s.phase===\'open\')', '\nfunction room710(){', ''' return entryLens725(roll710)
}
'''+part('entry725.js')+'\n')
unique690('!inspection701&&(camMode===1&&!exchange||lens121?.seat237)&&v===c', '!inspection701&&!rolling710()&&(camMode===1&&!exchange||lens121?.seat237)&&v===c')
unique690('if(!inspection701&&c&&(camMode===1&&!exchange||lens121?.seat237)', 'if(!inspection701&&!rolling710()&&c&&(camMode===1&&!exchange||lens121?.seat237)')
unique690('let inm1=!!c&&camMode===1&&!exchange&&!isOpenRide(c);', 'let inm1=!!c&&camMode===1&&!exchange&&!isOpenRide(c)&&!rolling710();')
# Keep the shutter clear of a tall van until its rear has crossed the sill.
unique690('d.open=1-easeBody(portion(t,2.58,3.93));', 'd.open=1-easeBody(portion(t,2.66,3.93));')
