/* ===================== same room, unfurnished vs furnished: drag the divider ===================== */
(function(){
const R=[['liv','الصالة'],['kit','المطبخ'],['bed','غرفة النوم'],['bath','دورة المياه']];
window.cmpBlock=()=>{ const L=R.filter(([k])=>PH['r_'+k]&&PH['f_'+k]); if(!L.length) return ''; const k=L.some(x=>x[0]===S.cmpR)?S.cmpR:L[0][0];
  return `<div class="card cmpcard"><div class="between"><h2>قارن الغرفة</h2><span class="small muted">اسحب الخط</span></div>
   <div class="cmp-tabs" role="tablist">${L.map(([r,l])=>`<button role="tab" aria-selected="${r===k}" class="${r===k?'on':''}" data-act="cmpr" data-r="${r}">${l}</button>`).join('')}</div>
   <div class="cmp" id="cmp" style="--p:50%"><img src="${phImg('f_'+k)}" alt="مفروشة"><div class="cmp-top"><img src="${phImg('r_'+k)}" alt="غير مفروشة"></div>
    <span class="cmp-l a">غير مفروشة</span><span class="cmp-l b">مفروشة</span><i class="cmp-bar"><b></b></i>
    <input type="range" min="0" max="100" value="50" id="cmpIn" aria-label="نسبة المقارنة بين غير مفروشة ومفروشة"></div></div>` };
A.cmpr=el=>{ S.cmpR=el.dataset.r; save(); render(); setTimeout(()=>document.getElementById('cmp')?.scrollIntoView({block:'center'}),30) };
const _after=window.afterRender;
window.afterRender=function(){ if(_after) _after(); const c=document.getElementById('cmp'); if(!c||c.dataset.b) return; c.dataset.b=1; const inp=c.querySelector('#cmpIn');
  const set=v=>{ v=Math.max(0,Math.min(100,v)); c.style.setProperty('--p',v+'%'); inp.value=v };
  inp.addEventListener('input',()=>set(+inp.value));
  let d=false; const at=e=>{ const r=c.getBoundingClientRect(); set((e.clientX-r.left)/r.width*100) };
  c.addEventListener('pointerdown',e=>{ d=true; try{c.setPointerCapture(e.pointerId)}catch(_){} at(e) });
  c.addEventListener('pointermove',e=>{ if(d) at(e) }); const up=()=>{d=false}; c.addEventListener('pointerup',up); c.addEventListener('pointercancel',up) };
})();
