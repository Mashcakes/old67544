function mapFavorite(l){
 if(!l||!publicStop(l))return '';
 if(!l.id)return btn(l.key354?'Edit saved pin':'Save pin',()=>changeLabel354(l),'small',false,'star');
 if(!own(L,l.id))return '';
 const saved=bookOfTrips().saved.includes(l.id);
 return btn(saved?'Saved':'Save stop',()=>{toggleFavorite(l.id);redraw(true)},'small '+(saved?'selected':''),false,'star')+(saved?btn('Edit saved',()=>changeLabel354(l),'small',false,'file'):'')
}
