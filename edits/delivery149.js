function tuning133(v){
 const f=v.f||{},a=voiceProfile109(f,f.gender),style=a.inflect132,reg=a.register109,emotion=v.emotion;
 const lively=['happy','laugh','wave','excited','cheerful'].includes(emotion),low=['quiet','sad','tense','worried','boundary'].includes(emotion),question=/\?[’”"]?\s*$/.test(v.line);
 const age=cl(((f.age||32)-48)/39,0,1),energy=((f.expressive??5)-5)*.008;
 const pitch=[-1.93,-.52,1.16,-1.26,.07,1.57][reg]+a.pitch132*.8+(lively?.53:low?-.58:0)+[0,.07,-.43,.39,.11][a.tone109]-.34*age;
 const bank=Number(reg>=3),rate=cl(a.pace132*.01*[.956,1,1.05,.921][style]*(lively?1.039:low?(emotion==='worried'?.983:.923):1)*(1-.065*age+.53*energy),.806,1.24);
 let seed=13;for(const c of String(f.name||'').slice(0,36))seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
 const level=cl(opt.voiceLevel132*(v.distance||1)*(low?.843:1),.01,1);
 return {bank,pitch,rate,level,seed,low,question,inflection:[.42,.91,1.19,.59][style]*(1+energy),tone:a.tone109}
}