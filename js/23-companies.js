/* ===================== developer: companies → buildings → owners with paid / remaining ===================== */
(function(){
const h=s=>{let x=2166136261; for(const c of s){x^=c.charCodeAt(0); x=Math.imul(x,16777619)>>>0} return x};
/* what an owner has paid: real accounts from their payments, the rest from the seed */
window.ownerMoney=id=>{ for(const [k,u] of Object.entries(S.users||{})) for(const [i,a] of (u.apts||[]).entries()) if(a.reserved&&a.unit===id)
    return withUser(k+'#'+i,()=>({price:price(),paid:paid(),rem:remaining(),real:true}));
  const [b,n]=id.split('-'), s=unitSt(b,+n), p=priceOf(id,'bare'); if(s!=='sold'&&s!=='res') return null;
  const pd=s==='res'?downOf(p):Math.min(p,Math.round(p*(.55+(h(id)%41)/100)/100)*100);
  return {price:p,paid:pd,rem:p-pd,real:false} };

const COS=()=>{ const m={}; Object.entries(PROJECTS).forEach(([pid,p])=>{ (m[p.cr]=m[p.cr]||{cr:p.cr,name:p.dev,pids:[]}).pids.push(pid) }); return Object.values(m) };
const bOf=cr=>Object.keys(BLDG).filter(k=>PROJECTS[BLDG[k].p].cr===cr);
function bStats(k){ let own=0,av=0,paid=0,rem=0; for(let n=1;n<=20;n++){ const s=unitSt(k,n), m=ownerMoney(`${k}-${n}`); if(s==='avail') av++; if(m){own++; paid+=m.paid; rem+=m.rem} } return {own,av,paid,rem} }

SC['gov-cos']=()=>({title:'الشركات العقارية',body:`<div class="small muted">اختر الشركة لعرض مبانيها وملاك الشقق</div>
  <div class="stack">${COS().map(c=>{ const B=bOf(c.cr); let own=0,paid=0,rem=0; B.forEach(k=>{const s=bStats(k); own+=s.own; paid+=s.paid; rem+=s.rem});
    return `<button class="co-card" data-act="pickco" data-cr="${c.cr}">
     <div class="between"><span class="co-logo">${c.name.replace(/^شركة\s*/,'').trim().replace(/^ال/,'').slice(0,1)}</span><span class="grow"><b>${c.name}</b><small class="muted">السجل التجاري <span class="num">${c.cr}</span></small></span>${ic('next',16)}</div>
     <div class="small muted">${c.pids.map(p=>PROJECTS[p].name).join(' · ')}</div>
     <div class="gp-g"><div><span>المباني</span><b class="num">${B.length}</b></div><div><span>الملاك</span><b class="num">${own}</b></div><div><span>المدفوع</span><b>${fmt(paid)}</b></div><div><span>المتبقي</span><b>${fmt(rem)}</b></div></div></button>` }).join('')}</div>`});
A.pickco=el=>{ S.gco=el.dataset.cr; save(); go('dev-co') };

SC['dev-co']=()=>{ const gov=S.role==='gov', cr=gov?S.gco:(S.session&&S.session.id), c=COS().find(x=>x.cr===cr); if(!c) return gov?SC['gov-cos']():{title:'شركتي',body:''};
  return {title:gov?c.name:'شركتي',body:`${gov?'':`<div class="co-card" style="cursor:default"><div class="between"><span class="co-logo">${c.name.replace(/^شركة\s*/,'').trim().replace(/^ال/,'').slice(0,1)}</span><span class="grow"><b>${c.name}</b><small class="muted">السجل التجاري <span class="num">${c.cr}</span></small></span></div></div>`}${c.pids.map(pid=>{ const B=bOf(cr).filter(k=>BLDG[k].p===pid); return `<div class="sec">${PROJECTS[pid].name}</div><div class="stack">${B.map(k=>{ const s=bStats(k), st=window.bInfo?bInfo(k).st:'approved';
    return `<button class="gp-card" data-go="dev-bo" data-p="${k}"><div class="between"><b>${BLDG[k].name}</b>${st==='approved'?chip(`باقي ${s.av} شقة`,'c-green'):chip(st==='pending'?'بانتظار اعتماد الوزارة':'مرفوض',st==='pending'?'c-gold':'c-red')}</div>
     <div class="gp-g"><div><span>الملاك</span><b class="num">${s.own}</b></div><div><span>المدفوع</span><b>${fmt(s.paid)}</b></div><div><span>المتبقي</span><b>${fmt(s.rem)}</b></div><div><span>الإنجاز</span><b class="num">${S.done[k]}%</b></div></div>
     ${bar(s.paid+s.rem?Math.round(s.paid/(s.paid+s.rem)*100):0,'gold')}</button>` }).join('')}</div>` }).join('')}
   ${gov?`<button class="btn ghost" data-go="gov-cos">${ic('repeat',16)} كل الشركات</button>`:''}`} };

SC['dev-bo']=()=>{ const k=S.param, P=PROJECTS[BLDG[k].p], s=bStats(k); const R=[];
  for(let n=1;n<=20;n++){ const id=`${k}-${n}`, x=window.buyerOf?buyerOf(id):null, m=ownerMoney(id); if(x&&m) R.push({id,x,m}) }
  return {title:`${P.name} · ${BLDG[k].name}`,body:`
  <div class="grid3"><div class="fact"><span class="label">الملاك</span><b class="num">${s.own}</b></div><div class="fact"><span class="label">المدفوع</span><b>${fmt(s.paid)}</b></div><div class="fact"><span class="label">المتبقي</span><b>${fmt(s.rem)}</b></div></div>
  <div class="stack">${R.map(({id,x,m})=>{ const pc=Math.round(m.paid/m.price*100); return `<div class="ow-row"><div class="between"><span class="iv-no num">${uNo(id)}</span><span class="grow"><b>${esc(x.name)}</b><small class="muted">الرقم المدني <span class="num" dir="ltr">${x.civil||'—'}</span></small></span>${m.rem===0?chip('مسدّد بالكامل','c-green'):''}</div>
     <div class="ow-g"><div><span>سعر الشقة</span><b>${fmt(m.price)}</b></div><div><span>دفع</span><b class="ow-ok">${fmt(m.paid)}</b></div><div><span>متبقي</span><b class="${m.rem?'ow-due':''}">${fmt(m.rem)}</b></div></div>
     ${bar(pc,m.rem?'gold':'')}<div class="small muted"><span class="num">${pc}%</span> مدفوع</div></div>` }).join('')||`<div class="card small muted" style="text-align:center">ما فيه ملاك في هذا المبنى بعد.</div>`}</div>`} };

/* the developer lands on his companies */
NAV.developer=[['dev-co','شركتي','bldg'],['dev-units','الوحدات','key'],['dev-appts','المواعيد','cal'],['dev-reqs','الطلبات','chat'],['profile','حسابي','user']];
NAV.gov=[['gov-home','الرئيسية','gov'],['gov-cos','الشركات','bldg'],['gov-projects','الملكية','deed'],['gov-ledger','سجل الأقساط','doc'],['profile','حسابي','user']];
})();
