/* ===================== real photos only: no drawings or computer models in front of the investor ===================== */
(function(){
const has=k=>!!(window.PH&&PH[k]);
const HERO=['khd','khw','khd_top','khd_back'].filter(has);
const views=pid=>[['photo','الأمام',has(pid)],['back','الخلف',has(pid+'_back')],['top','من الأعلى',has(pid+'_top')],['spin','360°',has(pid)&&has(pid+'_back')]].filter(v=>v[2]);
const soon=(name,cls='')=>`<div class="soonph ${cls}"><img src="${phImg('building')}" alt="" aria-hidden="true"><span class="sp-c">${ic('cam',16)} صور المشروع قريباً</span>${name?`<b>${name}</b>`:''}</div>`;
I.cam='<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>';

/* home: real project photos behind the greeting instead of the drawn skyline */
const _home=SC['inv-home'];
SC['inv-home']=()=>{ const o=_home(); const sl=(S.slide||0)%Math.max(1,HERO.length);
  if(HERO.length) o.body=o.body.replace(/<svg class="hh-art"[\s\S]*?<\/svg>/,`<div class="hh-photos" aria-hidden="true">${HERO.map((k,i)=>`<img src="${phImg(k)}" class="${i===sl?'on':''}" alt="">`).join('')}<i></i></div>`);
  o.body=o.body.replace(/<svg class="arches"[\s\S]*?<\/svg>/,'');
  if(has('khw')) o.body=o.body.replace(`<div class="sc-img"><img src="${phImg('building')}"`,`<div class="sc-img"><img src="${phImg('khw')}"`);
  return o };

/* project cards: real photo, or an honest "photos coming" card */
const _pm=window.projMini;
window.projMini=k=>has(k)?_pm(k):soon('');
const _pr=SC.projects;
SC.projects=()=>{ const o=_pr(); o.body=o.body.replace(/<svg class="art" viewBox="0 0 340 128"[\s\S]*?<\/svg>/g,()=>soon('','art')); return o };

/* buildings: only the views that have real photos */
const _b=SC.buildings;
SC.buildings=()=>{ const b=S.param||S.bldg||'A', pid=BLDG[b].p, V=views(pid);
  if(V.length&&!V.some(v=>v[0]===(S.kview||'photo'))) S.kview='photo';
  const o=_b();
  o.body=o.body.replace(/<div class="seg seg4" role="tablist">[\s\S]*?<\/div>/,V.length>1?`<div class="seg seg${V.length}" role="tablist">${V.map(([k,l])=>`<button role="tab" aria-selected="${(S.kview||'photo')===k}" class="${(S.kview||'photo')===k?'on':''}" data-act="kview" data-v="${k}">${l}</button>`).join('')}</div>`:'');
  if(!V.length) o.body=o.body.replace(/<div class="v3d"[\s\S]*?<div id="selCard"><\/div>/,soon(PROJECTS[pid].name,'big'));
  o.body=o.body.replace(/<div class="card" style="gap:4px"><b style="font-family:var\(--f-display\)">المبنى [^<]*<\/b><span class="small muted">[^<]*<\/span><\/div>/,'');
  return o };

/* 360 tour: always real panoramas; say so when the unfurnished option is selected */
const _t=SC.tour;
SC.tour=()=>{ const o=_t(); const id=S.param||S.unit||'A-7', ma=window.aptOf?aptOf(id):null, f=S.tourFin||(ma?ma.finish:S.selFinish)||'furn';
  if(f==='bare') o.body=o.body.replace('<div class="v3d tall" id="v3d" data-mode="tour">','<div class="v3d tall" id="v3d" data-mode="tour"><span class="tnote">صور شقة مفروشة من نفس الطراز · غير المفروشة تُسلَّم بدون أثاث</span>');
  return o };
})();
