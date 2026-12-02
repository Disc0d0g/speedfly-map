window.__dbg=()=>({ALL,byId,SFM,SR,FF,FFX,SITES,map,markers,B,buildAll,renderMarkers,openSpot});
window.__audit=(filter)=>{const L0=loadProfiles,W0=loadWx,N0=loadNear,D0=loadDetail;loadProfiles=()=>{};const out=[];
  const acr=new Set(['FFVL','IPPI','ZSM','STAC','TMA','CDVL','ULM','RAS','SIV','CTR','GPS','TV','VTT','EDF','RTE','ONF','NE','NO','SE','SO','SW','NW','PTU','HT','OT','IGN','CAF','PGHM','QNH','AGL','ASL','CTA','DZ','UHF','VHF','II','III']);
  for(const s of ALL){if(filter&&!filter(s))continue;selId=s.id;try{renderSpot(s)}catch(e){out.push([s.id,'EXC '+e.message]);continue}
    const t=document.querySelector('#spot').innerText,ti=s.name,iss=[];
    if(/undefined|NaN|\[object|\bnull\b/.test(t))iss.push('undef/null');
    if(/·\s*·|\(\s*\)|\s,|,,|\.\.(?!\.)|[^.]\.\.$/m.test(t))iss.push('ponctuation');
    if(/&(amp|quot|#\d+|nbsp|lt|gt);|<\/?(br|p|b|div|span)\b/i.test(t))iss.push('html');
    const caps=(ti.match(/\b\p{Lu}{4,}\b/gu)||[]).filter(w=>!acr.has(w));if(caps.length)iss.push('caps:'+caps.join('/'));
    if(/^\p{Ll}/u.test(ti)||/·\s\p{Ll}/u.test(ti))iss.push('minuscule');
    if(ti.length>62)iss.push('long:'+ti.length);
    if(/\b(Line|Ligne) \d\b/.test(ti))iss.push('nom generique');
    if(/\?\s?m\b/.test(t))iss.push('? m');
    if(iss.length)out.push([s.id,ti,iss.join(' ; ')])}
  selId=null;loadProfiles=L0;document.querySelector('#spot').innerHTML='';document.querySelector('#spot').hidden=true;return out};
