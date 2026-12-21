async function downloadGame(e){
 e.preventDefault();const control=e.currentTarget;
 if(control.getAttribute('aria-busy')==='true')return;
 const label=control.querySelector('span'),old=label?.textContent;
 control.setAttribute('aria-busy','true');if(label)label.textContent='Preparing…';
 try{
  let game=offlineCopy;
  if(!game){
   const file=await fetch('/out-on-parole.html',{cache:'no-cache'});
   if(!file.ok)throw Error('Offline edition unavailable');game=await file.text()
  }
  // Never save a SPA fallback, login page, or an incomplete network reply.
  const complete=game.startsWith('<!DOCTYPE html>')&&game.includes('name="palmera-offline"')&&game.includes('id="cover"')&&game.trimEnd().endsWith('</html>');
  if(!complete||!game.includes('data:image/webp;base64,')||(game.match(/data:audio\/mpeg;base64,/g)||[]).length<4||!game.includes('data:font/woff2;base64,'))throw Error('Incomplete game');
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([game],{type:'text/html;charset=utf-8'}));
  link.download='out-on-parole.html';link.href=url;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  toast('Open out-on-parole.html in a browser to play offline. Use Backups to move saves.')
 }catch{toast('Could not save the complete game. Try the download again.')}
 finally{control.removeAttribute('aria-busy');if(label)label.textContent=old}
}
