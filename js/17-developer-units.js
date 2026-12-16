/* ===================== developer inventory: list / withdraw units and change prices ===================== */
(function(){
const inv=()=>S.inv||(S.inv={});
const bm=()=>S.bm||(S.bm={});
ST.off=['غير معروضة','c-off','u-off'];

/* status: the developer's choice wins over the demo seed; real buyers still win over both (unitSt checks them first) */
const _base=baseSt;
baseSt=function(b,n){ const o=S.inv&&S.inv[`${b}-${n}`]; return o&&o.st?o.st:_base(b,n) };

/* a buyer's price is fixed on the day of reservation */
const realOf=id=>{ for(const u of Object.values(S.users||{})) for(const a of (u.apts||[])) if(a.reserved&&a.unit===id) return a; return null };
Object.values(S.users||{}).forEach(u=>(u.apts||[]).forEach(a=>{ if(a.reserved&&a.unit&&!a.lockP) a.lockP=priceOf(a.unit,'bare') }));
const _res=A.reserve;
A.reserve=el=>{ const before=S.reserved&&S.unit; _res(el); if(S.reserved&&S.unit&&S.unit!==before&&!S.lockP){ S.lockP=priceOf(S.unit,'bare'); save() } };

const devB=()=>Object.keys(BLDG).filter(k=>S.session&&PROJECTS[BLDG[k].p].cr===S.session.id);
const pct=n=>(n>0?'+':'')+n+'%';

SC['dev-units']=()=>{ const L=devB(); if(!L.length) return {title:'الوحدات',body:empty('bldg','لا توجد مبانٍ','','dev-home','','الرئيسية')};
  const b=L.includes(S.param)?S.param:(L.includes(S.dub)?S.dub:L[0]); S.dub=b; const f=S.uf||'all';
  const U=[]; for(let n=1;n<=20;n++){ const id=`${b}-${n}`, s=unitSt(b,n), r=realOf(id); U.push({id,n,s:r?(r.downPaid?'sold':'res'):s,real:!!r,t:typeOf(n),p:r&&r.lockP?r.lockP:priceOf(id,'bare')}) }
  const cnt=k=>U.filter(u=>u.s===k).length, list=U.filter(u=>f==='all'||u.s===f);
  const row=u=>`<div class="iv-row ${u.s==='off'?'is-off':''}"><span class="iv-no num">${uNo(u.id)}</span>
    <div class="grow"><b>${u.t[2]}</b><div class="muted small"><span class="num">${u.t[1]}</span> م² · الطابق <span class="num">${Math.ceil(u.n/4)}</span></div></div>
    <div class="iv-end"><b class="num">${fmt(u.p)}</b>${chip(u.real?(u.s==='sold'?'مباعة لمستثمر':'محجوزة لمستثمر'):ST[u.s][0],ST[u.s][1])}</div>
    <div class="iv-act">${(u.real||u.s==='res'||u.s==='sold')?`<span class="small muted">${ic('lock',14)} السعر مثبّت بالعقد</span>`:`<button class="btn ghost sm" data-act="ivprice" data-u="${u.id}">${ic('edit',14)} السعر</button>${u.s==='avail'?`<button class="btn ghost sm danger" data-act="ivoff" data-u="${u.id}">${ic('trash',14)} حذف من البيع</button>`:`<button class="btn ghost sm" data-act="ivon" data-u="${u.id}">${ic('plus',14)} عرض للبيع</button>`}`}</div></div>`;
  return {title:'الوحدات',body:`
  <div class="btabs">${L.map(k=>`<button class="${k===b?'on':''}" data-act="ivb" data-b="${k}">${PROJECTS[BLDG[k].p].name.split(' ').slice(-2).join(' ')} · ${bL(k)}<small>${countSt(k,'avail')} متاحة</small></button>`).join('')}</div>
  <div class="iv-stats">${[['avail','متاحة'],['res','محجوزة'],['sold','مباعة'],['off','غير معروضة']].map(([k,l])=>`<button class="${f===k?'on':''}" data-act="ivf" data-f="${k}"><b class="num">${cnt(k)}</b><span>${l}</span></button>`).join('')}</div>
  <div class="card"><div class="between"><h2>أسعار المبنى ${bL(b)}</h2><span class="small muted">${bm()[b]&&bm()[b]!==1?`معدّلة <span class="num" dir="ltr">${pct(Math.round((bm()[b]-1)*100))}</span>`:'السعر الأساسي'}</span></div>
   <div class="iv-bulk">${[-5,-2,2,5,10].map(v=>`<button class="btn ghost sm" data-act="ivbulk" data-v="${v}"><span class="num" dir="ltr">${pct(v)}</span></button>`).join('')}</div>
   <div class="small muted">يتغيّر سعر كل الشقق غير المحجوزة في هذا المبنى. الشقق المحجوزة يبقى سعرها مثل ما هو في العقد.</div></div>
  <button class="btn primary" data-act="ivadd">${ic('plus',18)} إضافة شقة للبيع</button>
  <div class="between"><div class="sec" style="margin:0">${f==='all'?'كل الشقق':ST[f][0]}</div>${f!=='all'?`<button class="btn ghost sm" data-act="ivf" data-f="all">عرض الكل</button>`:''}</div>
  <div class="stack">${list.length?list.map(row).join(''):`<div class="card small muted" style="text-align:center">ما فيه شقق هنا.</div>`}</div>`} };

A.ivb=el=>{S.dub=el.dataset.b; S.param=el.dataset.b; S.uf='all'; save(); render()};
A.ivf=el=>{S.uf=S.uf===el.dataset.f?'all':el.dataset.f; save(); render()};
const log=(t,b)=>{ notify(['gov'],t,b); save() };
A.ivoff=el=>{ const id=el.dataset.u; inv()[id]={...inv()[id],st:'off'}; log('سحب شقة من البيع',`${PROJECTS[BLDG[id.split('-')[0]].p].name} · الشقة ${uNo(id)}`); render(); toast('انحذفت الشقة من البيع') };
A.ivon=el=>{ const id=el.dataset.u; inv()[id]={...inv()[id],st:'avail'}; log('شقة جديدة معروضة للبيع',`${PROJECTS[BLDG[id.split('-')[0]].p].name} · الشقة ${uNo(id)} · ${N(priceOf(id,'bare'))} ر.ع`); render(); toast('صارت الشقة متاحة للبيع') };

function priceDrop(id,oldP,newP){ if(newP>=oldP) return; const favs=S.favs||[]; if(!favs.includes(BLDG[id.split('-')[0]].p)) return;
  sendWA(`📉 البيع على الخارطة\n${PROJECTS[BLDG[id.split('-')[0]].p].name} · الشقة ${uNo(id)}\n\nنزل سعر شقة في مفضلتك من ${N(oldP)} إلى ${N(newP)} ر.ع.\nاحجزها من التطبيق قبل لا تروح.`) }
A.ivbulk=el=>{ const b=S.dub, v=+el.dataset.v, old={}; for(let n=1;n<=20;n++) old[`${b}-${n}`]=priceOf(`${b}-${n}`,'bare');
  bm()[b]=Math.round(((bm()[b]||1)*(1+v/100))*10000)/10000;
  Object.entries(inv()).forEach(([id,o])=>{ if(id.split('-')[0]===b&&o.p) o.p=Math.round(o.p*(1+v/100)/100)*100 });
  if(v<0&&(S.favs||[]).includes(BLDG[b].p)) sendWA(`📉 البيع على الخارطة\n${PROJECTS[BLDG[b].p].name}\n\nنزلت أسعار الشقق في المبنى ${bL(b)} بنسبة ${-v}%.\nالأسعار تبدأ الحين من ${N(Math.min(...Object.keys(old).filter(id=>unitSt(b,+id.split('-')[1])==='avail').map(id=>priceOf(id,'bare'))))} ر.ع.`);
  log('تعديل أسعار',`المبنى ${bL(b)} في ${PROJECTS[BLDG[b].p].name}: ${pct(v)}`); render(); toast(`تم تعديل الأسعار ${pct(v)}`) };

function sheet(html,bind){ const ov=document.createElement('div'); ov.className='overlay'; ov.innerHTML=`<div class="sheet gut" role="dialog">${html}</div>`;
  document.getElementById('phone').appendChild(ov); ov.addEventListener('click',e=>{ e.stopPropagation(); if(e.target===ov||e.target.closest('[data-x]')) return ov.remove(); bind(e,ov) }); return ov }
const head=t=>`<div class="between"><b style="font-family:var(--f-display);font-size:17px">${t}</b><button class="iconbtn" data-x aria-label="إغلاق">✕</button></div>`;
const parseN=v=>parseInt(String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,''),10)||0;

A.ivprice=el=>{ const id=el.dataset.u, cur=priceOf(id,'bare'), t=typeOf(+id.split('-')[1]);
  const ov=sheet(`${head('سعر الشقة '+uNo(id))}<div class="small muted">${t[2]} · <span class="num">${t[1]}</span> م² · السعر الحالي <b class="num">${fmt(cur)}</b></div>
   <div class="field"><label for="ivp">السعر الجديد (ر.ع، بدون أثاث)</label><input class="input num" id="ivp" inputmode="numeric" dir="ltr" value="${cur}"><span class="err" id="eivp"></span></div>
   <button class="btn primary" data-save>${ic('check',18)} حفظ السعر</button>`,(e,ov)=>{
    if(!e.target.closest('[data-save]')) return; const v=parseN(ov.querySelector('#ivp').value);
    if(v<10000||v>500000){ ov.querySelector('#eivp').textContent='اكتب سعراً بين 10,000 و 500,000 ر.ع'; return }
    const p=Math.round(v/100)*100; inv()[id]={...inv()[id],p}; priceDrop(id,cur,p);
    log('تعديل سعر شقة',`الشقة ${uNo(id)}: من ${N(cur)} إلى ${N(p)} ر.ع`); ov.remove(); render(); toast('تم حفظ السعر') });
  setTimeout(()=>ov.querySelector('#ivp').select(),50) };

A.ivadd=()=>{ const b=S.dub, C=[]; for(let n=1;n<=20;n++){ const id=`${b}-${n}`, s=unitSt(b,n); if(s==='off'&&!realOf(id)) C.push({id,n,s}) }
  let sel=null;
  const ov=sheet(`${head('إضافة شقة للبيع · المبنى '+bL(b))}
   ${C.length?`<div class="small muted">اختر الشقة اللي تبغى تعرضها للبيع:</div><div class="iv-pick">${C.map(u=>`<button data-pick="${u.id}"><b class="num">${uNo(u.id)}</b><small>${typeOf(u.n)[2]}</small><small>${ST[u.s][0]}</small></button>`).join('')}</div>
   <div class="field"><label for="ivap">السعر (ر.ع، بدون أثاث)</label><input class="input num" id="ivap" inputmode="numeric" dir="ltr" placeholder="اختر شقة أولاً"><span class="err" id="eivap"></span></div>
   <button class="btn primary" data-add>${ic('plus',18)} عرض للبيع</button>`:`<div class="card small muted" style="text-align:center">ما فيه شقق محذوفة من البيع في هذا المبنى. كل الشقق معروضة أو محجوزة أو مباعة.</div>`}`,(e,ov)=>{
    const p=e.target.closest('[data-pick]'); if(p){ sel=p.dataset.pick; ov.querySelectorAll('[data-pick]').forEach(x=>x.classList.toggle('on',x===p)); const i=ov.querySelector('#ivap'); i.value=priceOf(sel,'bare'); i.focus(); return }
    if(e.target.closest('[data-add]')){ if(!sel){ ov.querySelector('#eivap').textContent='اختر شقة'; return } const v=parseN(ov.querySelector('#ivap').value);
      if(v<10000||v>500000){ ov.querySelector('#eivap').textContent='اكتب سعراً بين 10,000 و 500,000 ر.ع'; return }
      inv()[sel]={st:'avail',p:Math.round(v/100)*100}; log('شقة جديدة معروضة للبيع',`${PROJECTS[BLDG[b].p].name} · الشقة ${uNo(sel)} · ${N(v)} ر.ع`); ov.remove(); S.uf='avail'; render(); toast('صارت الشقة متاحة للبيع') } }) };

/* investor board: withdrawn units can't be opened */
const _bd=SC.buildings;
SC.buildings=()=>{ const o=_bd(); o.body=o.body.replace(/class="ucell u-off /g,'tabindex="-1" class="ucell u-off dim ').replace('<span><i class="lg-s"></i>مباعة</span>','<span><i class="lg-s"></i>مباعة</span><span><i class="lg-o"></i>غير معروضة</span>'); return o };
I.edit=I.edit||'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>';
})();
