if(k==='rack548'||k==='dry548'||typeof k==='string'&&k.startsWith('shot548:')){
 if(!ctx||opt.muted)return;
 const d=parts548[k.slice(8)];kitFor221();
 if(!d){brush221(3340,.086,.049,.04);if(k==='rack548'){brush221(1640,.092,.12,-.04,.09);note(860,240,.059,'triangle',.034,.116)}return}
 const v=d.voice,room=!!p?.lot;
 brush221(2100*v,.255,.076,.05);brush221(472*v,.31,.157,-.04,.004);
 note(172*v,44,d.long?.27:.2,'triangle',.144,.004);
 brush221(968*v,.086,room?.21:.46,-.21,room?.039:.103);
 brush221(431*v,room?.082:.059,room?.33:.63,.26,room?.079:.212);return
}
