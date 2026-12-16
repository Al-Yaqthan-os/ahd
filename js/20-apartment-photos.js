/* ===================== apartment photos on their own page: unfurnished / furnished / compare ===================== */
(function(){
const ROOMS=[['liv','الصالة'],['kit','المطبخ'],['bed','غرفة النوم الرئيسية'],['bath','دورة المياه']];
const has=p=>ROOMS.some(([k])=>PH[p+k]);
const _u=SC.unit;
SC.unit=()=>{ const o=_u(); const id=S.param||'A-7', b=id.split('-')[0], pid=BLDG[b].p;
  const top=PH[pid]?`<figure class="uphoto"><img src="${phImg(pid)}" alt="${PROJECTS[pid].name}"><figcaption>${PROJECTS[pid].name} · ${BLDG[b].name}</figcaption></figure>`:`<div class="soonph art"><img src="${phImg('building')}" alt="" aria-hidden="true"><span class="sp-c">صور المشروع قريباً</span></div>`;
  const btn=(t,p,l)=>has(p)?`<button class="pvbtn" data-act="pvopen" data-t="${t}" data-u="${id}"><img src="${phImg(p+ROOMS.find(([k])=>PH[p+k])[0])}" alt=""><span><b>${l}</b><small><span class="num">${ROOMS.filter(([k])=>PH[p+k]).length}</span> صور</small></span></button>`:'';
  const btns=btn('bare','r_','صور غير مفروشة')+btn('furn','f_','صور مفروشة');
  o.body=o.body.replace(/<div class="gal" aria-label="صور الشقة">[\s\S]*?<\/div>\s*(<div class="card cmpcard">[\s\S]*?<input type="range"[^>]*><\/div><\/div>)?/,top+(btns?`<div class="pvbtns">${btns}</div>`:''));
  return o };
A.pvopen=el=>{ S.pvTab=el.dataset.t; go('photos',el.dataset.u) };
A.pvtab=el=>{ S.pvTab=el.dataset.t; save(); render(); document.getElementById('scr')?.scrollTo({top:0}) };
SC.photos=()=>{ const id=S.param||'A-7', t=S.pvTab||'bare', p=t==='furn'?'f_':'r_';
  const tabs=[['bare','غير مفروشة'],['furn','مفروشة'],['cmp','قارن']];
  const body=t==='cmp'?(window.cmpBlock?cmpBlock():''):ROOMS.filter(([k])=>PH[p+k]).map(([k,l])=>`<figure class="pvph"><img src="${phImg(p+k)}" alt="${l}" loading="lazy"><figcaption>${l}</figcaption></figure>`).join('');
  return {title:`صور الشقة ${uNo(id)}`,body:`<div class="seg seg3 pvseg" role="tablist">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${k===t}" class="${k===t?'on':''}" data-act="pvtab" data-t="${k}">${l}</button>`).join('')}</div>${body}`} };
})();
