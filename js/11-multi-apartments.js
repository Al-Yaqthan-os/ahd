/* ===================== several apartments per investor (e.g. 4 from one developer) ===================== */
(function(){
window.aptOf=id=>{const L=myApts(); return L.find(a=>a.reserved&&a.unit===id)||null};
const owned=()=>myApts().map((a,i)=>[a,i]).filter(([a])=>a.reserved);
const info=i=>withUser(S.as+'#'+i,()=>({id:S.unit,p:projOf(S.unit),price:price(),paid:paid(),rem:remaining(),st:u7Status()}));

const _res=A.reserve;
A.reserve=el=>{ const c=document.getElementById('c1'); if(c&&c.checked&&S.reserved){ const f=S.selFinish; newApt(); S.selFinish=f; } _res(el) };
A.apt=el=>{ const u=S.users[S.as]; u.cur=+el.dataset.i; S.tourRoom=null; save(); render(); document.getElementById('scr')?.scrollTo({top:0,behavior:'smooth'}) };
A.openapt=el=>{ const i=myApts().findIndex(a=>a.reserved&&a.unit===el.dataset.u); if(i>=0) S.users[S.as].cur=i; save(); go('myapt') };

const _m=SC.myapt;
SC.myapt=()=>{ const o=_m(); const L=owned(); if(!L.length) return o;
  const cur=aptIdx(), many=L.length>1, X=L.map(([,i])=>[i,info(i)]);
  const tot=X.reduce((a,[,x])=>a+x.price,0), pd=X.reduce((a,[,x])=>a+x.paid,0);
  const devs=new Set(X.map(([,x])=>x.p.dev));
  const strip=`<div class="aptsw" role="tablist" aria-label="شققي">${X.map(([i,x])=>`<button class="as-c ${i===cur?'on':''}" role="tab" aria-selected="${i===cur}" data-act="apt" data-i="${i}">
      <span class="as-ph">${window.PH&&PH[BLDG[x.id.split('-')[0]].p]?`<img src="${phImg(BLDG[x.id.split('-')[0]].p)}" alt="">`:ic('bldg',20)}</span>
      <span class="as-t"><b class="num">${uNo(x.id)}</b><small>${x.p.name}</small>${bar(x.price?Math.round(x.paid/x.price*100):0,'gold')}</span></button>`).join('')}
    <button class="as-c add" data-go="projects">${ic('plus',20)}<b>أضف شقة</b></button></div>`;
  const port=many?`<div class="portf"><div class="between"><div><span class="label">محفظتي العقارية</span><b class="pf-n"><span class="num">${L.length}</span> شقق</b></div><span class="pf-d">${devs.size===1?[...devs][0]:`<span class="num">${devs.size}</span> مطوّرين`}</span></div>
     <div class="pf-g"><div><span>القيمة</span><b>${fmt(tot)}</b></div><div><span>المدفوع</span><b>${fmt(pd)}</b></div><div><span>المتبقي</span><b>${fmt(tot-pd)}</b></div></div>${bar(tot?Math.round(pd/tot*100):0,'gold')}</div>`:'';
  o.title=many?'شققي':'شقتي';
  o.body=port+strip+o.body; return o };

/* nav label follows the number of apartments */
const _after=window.afterRender;
window.afterRender=function(){ if(_after) _after(); if(S.role!=='investor') return; const n=owned().length;
  const l=document.querySelector('nav .navbtn[data-go="myapt"] span:not(.dot)'); if(l&&n>1&&/شقتي/.test(l.textContent)) l.textContent='شققي'; };
})();
