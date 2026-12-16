/* ===================== buyers: name + civil number for every reserved / sold unit ===================== */
(function(){
const FM=['محمد','أحمد','سالم','خالد','سعيد','علي','ناصر','حمد','يوسف','سلطان','هلال','بدر','عبدالله','مازن','راشد','فهد','طلال','هيثم'];
const FF=['فاطمة','مريم','عائشة','شيخة','زينب','منى','أمل','نوف','ريم','هدى'];
const FA=['سالم','ناصر','خالد','سعيد','علي','حمد','محمد','سيف','عبدالله','راشد','مبارك','حمود'];
const LN=['البلوشي','الهنائي','الكندي','الرواحي','المعمري','السيابي','الشكيلي','العامري','الريامي','الحبسي','الغافري','الزدجالي','البطاشي','الشحي','الكلباني','العبري','الجابري','المقبالي','الفارسي','اللواتي'];
const h=s=>{let x=2166136261; for(const c of s){x^=c.charCodeAt(0); x=Math.imul(x,16777619)>>>0} return x};
function seeded(id){ const a=h(id), b=h(id+'#'), fem=a%5===0;
  const name=`${fem?FF[a%FF.length]:FM[a%FM.length]} ${fem?'بنت':'بن'} ${FA[(a>>>7)%FA.length]} ${LN[(b>>>3)%LN.length]}`;
  const civil=String(10000000+(b%89999999)).slice(0,8);
  const d=String(((a^b)>>>0)%10000000).padStart(7,'0');
  return {name,civil,phone:'+968 9'+d.slice(0,3)+' '+d.slice(3),real:false} }
window.buyerOf=id=>{ for(const [k,u] of Object.entries(S.users||{})) for(const a of (u.apts||[])) if(a.reserved&&a.unit===id) return {name:u.name,civil:u.civil||'',phone:u.phone||'',real:true,paid:!!a.downPaid};
  const [b,n]=id.split('-'), s=unitSt(b,+n); return (s==='res'||s==='sold')?seeded(id):null };

/* investors give their civil number when they buy */
const _rv=SC.reserve;
SC.reserve=()=>{ const o=_rv(); const u=S.users&&S.users[S.as]||{};
  o.body=o.body.replace('<div class="field"><label for="bp">',`<div class="field"><label for="bcv">الرقم المدني</label><input class="input num" id="bcv" inputmode="numeric" dir="ltr" maxlength="9" autocomplete="off" value="${esc(u.civil||'')}" placeholder="مثال: 12345678"><span class="err" id="ebcv"></span></div><div class="field"><label for="bp">`);
  return o };
const _res=A.reserve;
A.reserve=el=>{ const i=document.getElementById('bcv'); if(i){ const v=(i.value||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');
    if(v.length<6||v.length>9){ document.getElementById('ebcv').textContent='اكتب رقمك المدني كما في البطاقة الشخصية'; i.focus(); return }
    document.getElementById('ebcv').textContent=''; const u=S.users&&S.users[S.as]; if(u){ u.civil=v; save() } }
  _res(el) };

/* developer: registry of every unit and whose name it is in */
const devB=()=>Object.keys(BLDG).filter(k=>S.role==='gov'||(S.session&&PROJECTS[BLDG[k].p].cr===S.session.id));
function all(){ const R=[]; devB().forEach(b=>{ for(let n=1;n<=20;n++){ const id=`${b}-${n}`, x=buyerOf(id), st=unitSt(b,n); const s=x&&x.real?(x.paid?'sold':'res'):(st==='mine'?'res':st); R.push({id,b,n,s,x}) } }); return R }
SC['dev-buyers']=()=>{ const q=(S.bq||'').trim(), all_=all(), R=all_.filter(r=>!q||(r.x&&(r.x.name.includes(q)||r.x.civil.includes(q)))||uNo(r.id).includes(q.toUpperCase()));
  const owned=all_.filter(r=>r.x).length;
  const row=r=>`<div class="by-row ${r.x?'':'empty'}"><span class="iv-no num">${uNo(r.id)}</span><div class="grow">${r.x?`<span class="small muted">باسم</span><b>${esc(r.x.name)}</b><div class="small muted">الرقم المدني <b class="num" dir="ltr">${r.x.civil?esc(r.x.civil):'—'}</b></div>`:`<b class="muted">بدون مالك</b><div class="small muted">${typeOf(r.n)[2]} · الطابق <span class="num">${Math.ceil(r.n/4)}</span></div>`}</div>${chip(ST[r.s][0],ST[r.s][1])}</div>`;
  const groups=devB().map(b=>{ const L=R.filter(r=>r.b===b); return L.length?`<div class="sec">${PROJECTS[BLDG[b].p].name} · ${BLDG[b].name}</div><div class="stack">${L.map(row).join('')}</div>`:'' }).join('');
  return {title:'سجل الشقق',body:`
  <div class="grid2"><div class="fact"><span class="label">شقق لها مالك</span><b class="num">${owned}</b></div><div class="fact"><span class="label">بدون مالك</span><b class="num">${all_.length-owned}</b></div></div>
  <div class="field" style="margin:0"><label for="bq" class="sr">بحث</label><input class="input" id="bq" type="search" placeholder="ابحث بالاسم أو الرقم المدني أو رقم الشقة" value="${esc(q)}"></div>
  ${groups||`<div class="card small muted" style="text-align:center">ما فيه نتائج.</div>`}`} };

const _du=SC['dev-units'];
SC['dev-units']=()=>{ const o=_du();
  o.body=o.body.replace(/(<div class="iv-row[^"]*"><span class="iv-no num">)([^<]+)(<\/span>\s*<div class="grow">[\s\S]*?<\/div><\/div>)/g,(m,a,no,rest)=>{ const id=Object.keys(BLDG).map(b=>{for(let n=1;n<=20;n++) if(uNo(`${b}-${n}`)===no&&b===S.dub) return `${b}-${n}`}).find(Boolean); const x=id&&buyerOf(id);
    return x?a+no+rest.replace(/<\/div><\/div>$/,`</div><div class="by-line"><b>${esc(x.name)}</b><span>الرقم المدني <span class="num" dir="ltr">${x.civil?esc(x.civil):'—'}</span></span></div></div>`):m });
  o.body=o.body.replace('<button class="btn primary" data-act="ivadd">',`<button class="btn ghost" data-go="dev-buyers">${ic('doc',18)} سجل الشقق: كل شقة باسم مين</button><button class="btn primary" data-act="ivadd">`);
  return o };

const _gh=SC['gov-home']; if(_gh) SC['gov-home']=()=>{ const o=_gh(); o.body=`<button class="btn ghost" data-go="dev-buyers">${ic('doc',18)} سجل الشقق: كل شقة باسم مين</button>`+o.body; return o };
const _after=window.afterRender;
window.afterRender=function(){ if(_after) _after(); const q=document.getElementById('bq'); if(!q||q.dataset.b) return; q.dataset.b=1;
  q.addEventListener('input',()=>{ S.bq=q.value; const pos=q.selectionStart; render(); const n=document.getElementById('bq'); if(n){ n.focus(); try{n.setSelectionRange(pos,pos)}catch(_){} } }) };
})();
