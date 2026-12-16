/* ===================== installment methods: direct debit, salary, manual ===================== */
(function(){
const METHODS={
  dd:{t:'خصم مباشر من حسابك البنكي',s:'تلقائي عبر البنك المركزي يوم 1 من كل فترة، بدون أي تدخل منك.',i:'bank',short:'خصم مباشر'},
  salary:{t:'استقطاع من الراتب',s:'جهة عملك تستقطع القسط من راتبك وتحوّله عبر نظام حماية الأجور.',i:'user',short:'استقطاع راتب'},
  manual:{t:'سداد يدوي من التطبيق',s:'تصلك رسالة واتساب عند استحقاق القسط، وتدفع بنفسك بالبطاقة أو OmanNet.',i:'wallet',short:'سداد يدوي'}
};
const EVERY={1:'شهري',3:'كل 3 أشهر',6:'كل 6 أشهر'};
const PER_MONTH=[500,750,1000,1500];
window.METHODS=METHODS;
const planLabel=()=>S.plan?`${METHODS[S.plan.method].short} · ${N(S.plan.amt)} ر.ع ${EVERY[S.plan.every]}`:'';
window.planLabel=planLabel;
window.txLabel=t=>t.kind==='down'?'الدفعة الأولى للمطوّر':t.kind==='extra'?'دفعة إضافية / سداد مبكر':(t.via==='salary'?'استقطاع راتب':t.via==='manual'?'سداد يدوي':'خصم مباشر')+' · '+t.month;
const pf=()=>{ if(!S.pf) S.pf=S.plan?{...S.plan,pm:S.plan.amt/S.plan.every}:{method:'dd',every:1,pm:500,emp:'',empNo:''}; return S.pf };
const pfAmt=()=>{const f=pf(); return Math.round(f.pm*f.every)};
const count=(amt)=>Math.ceil(Math.max(0,remaining())/amt);
const periodLabel=i=>debitMonth(i);

/* ---------- plan screen ---------- */
SC.mandate=()=>{ if(!S.downPaid) return SC.paydown();
 const f=pf(), amt=pfAmt(), n=count(amt), editing=!!S.plan;
 return {title:editing?'تغيير طريقة السداد':'طريقة سداد الأقساط',body:`<div class="card"><div class="between"><span class="muted">المتبقي على الشقة</span><b>${fmt(remaining())}</b></div></div>
 <div class="sec">1. كيف تبي تسدّد؟</div>
 <div class="stack" role="radiogroup">${Object.entries(METHODS).map(([k,m])=>`<button class="opt mopt ${f.method===k?'on':''}" role="radio" aria-checked="${f.method===k}" data-act="pm" data-k="${k}"><span class="ib">${ic(m.i,20)}</span><span style="flex:1;min-width:0;text-align:start"><b>${m.t}</b><span class="muted small" style="display:block">${m.s}</span></span><span class="rad"></span></button>`).join('')}</div>
 ${f.method==='salary'?`<div class="card form"><div class="field"><label for="emp">جهة العمل</label><input class="input" id="emp" value="${esc(f.emp)}" placeholder="مثال: وزارة التربية والتعليم"></div><div class="field"><label for="empNo">الرقم الوظيفي</label><input class="input num" id="empNo" value="${esc(f.empNo)}" inputmode="numeric" style="text-align:right"></div><span class="err" id="eemp"></span></div>`:''}
 ${f.method==='manual'?`<div class="card small" style="flex-direction:row;align-items:center">${ic('wa',20)}<span>نرسل لك تذكير واتساب يوم الاستحقاق، وإذا تأخرت تُبلَّغ وزارة الإسكان.</span></div>`:''}
 <div class="sec">2. كل كم تدفع؟</div>
 <div class="seg seg3">${Object.entries(EVERY).map(([k,l])=>`<button class="${f.every==k?'on':''}" data-act="pe" data-e="${k}">${l}</button>`).join('')}</div>
 <div class="sec">3. كم القسط؟</div>
 <div class="chips">${PER_MONTH.map(v=>`<button class="acct amt ${f.pm===v?'on':''}" data-act="pa" data-v="${v}"><span class="num">${N(v*f.every)}</span> ر.ع</button>`).join('')}</div>
 <div class="field"><label for="pcust">أو اكتب مبلغاً آخر لكل قسط (الحد الأدنى ${N(500*f.every)} ر.ع)</label><input class="input num" id="pcust" inputmode="numeric" style="text-align:right" placeholder="${N(amt)}"><span class="err" id="epc"></span></div>
 <div class="card"><h2>ملخص الخطة</h2>
  <div class="between"><span class="muted">الطريقة</span><b>${METHODS[f.method].short}</b></div>
  <div class="between"><span class="muted">القسط</span><b>${fmt(amt)} · ${EVERY[f.every]}</b></div>
  <div class="between"><span class="muted">عدد الأقساط</span><b class="num">${n}</b></div>
  <div class="between"><span class="muted">أول قسط</span><b>1 ${debitMonth(S.months)}</b></div>
  <div class="between"><span class="muted">آخر قسط تقريباً</span><b>1 ${(()=>{const p=S.plan;S.plan={...f,amt};const l=debitMonth(S.months+n-1);S.plan=p;return l})()}</b></div>
  <hr class="hr"><div class="row small muted">${ic('gov',18)}<span>كل دفعة، بأي طريقة، تُبلَّغ لوزارة الإسكان وتُسجَّل على عقدك تلقائياً.</span></div></div>
 <label class="check"><input type="checkbox" id="mAgree">${f.method==='dd'?'أفوّض البنك المركزي بخصم القسط من حسابي وتحويله إلى المطوّر.':f.method==='salary'?'أفوّض جهة عملي باستقطاع القسط من راتبي وتحويله إلى المطوّر.':'ألتزم بسداد كل قسط في موعده، وأعلم أن التأخير يُبلَّغ للوزارة.'}</label>
 <button class="btn primary" data-act="mandate">${ic('check',18)} ${editing?'حفظ الخطة الجديدة':'تفعيل خطة السداد'}</button>`};
};

/* ---------- payments screen ---------- */
SC.payments=()=>{
 if(!S.reserved) return {title:'الدفعات',body:empty('wallet','لا توجد دفعات بعد','احجز شقتك أولاً لتظهر خطة الدفع هنا.','projects','','عرض المشاريع')};
 const pct=Math.round(paid()/price()*100), P=S.plan;
 let action;
 if(!S.signed) action=`<button class="btn primary" data-go="agreement">توقيع العقد أولاً</button>`;
 else if(!S.downPaid) action=`<button class="btn primary" data-go="paydown">دفع الدفعة الأولى ${N(down())} ر.ع</button>`;
 else if(!S.mandate) action=`<button class="btn primary" data-go="mandate">اختيار طريقة سداد الأقساط</button>`;
 else if(remaining()>0) action=`<div class="between"><span class="live">${METHODS[P.method].short} نشط</span><span class="small muted">القادم: 1 ${debitMonth(S.months)}</span></div>
   <div class="small muted">${fmt(P.amt)} ${EVERY[P.every]}${P.method==='salary'&&P.emp?` · ${esc(P.emp)}`:''}</div>
   <div class="grid2"><button class="btn green sm" data-act="month">${ic('cal',16)} ${P.every>1?'مرور فترة':'مرور شهر'}</button>${P.method==='manual'?`<button class="btn ghost sm" data-act="extra">${ic('wallet',16)} دفعة إضافية</button>`:`<button class="btn ghost sm" data-act="auto">${ic(S.auto?'pause':'play',16)} ${S.auto?'إيقاف':'تشغيل تلقائي'}</button>`}</div>
   <div class="grid2"><button class="btn ghost sm" data-go="mandate">${ic('swap',16)} تغيير الطريقة</button>${P.method==='manual'?`<button class="btn ghost sm" data-act="payoff">سداد كامل المتبقي</button>`:`<button class="btn ghost sm" data-act="extra">${ic('wallet',16)} دفعة إضافية</button>`}</div>`;
 else action=`<button class="btn green" data-go="key-day">يوم استلام المفتاح</button>`;
 const due=S.due&&S.due.amt>0?`<div class="card due"><div class="between"><b>${S.late?'قسط متأخر':'قسط مستحق الآن'}</b>${chip(S.late?`متأخر ${S.late} ${S.late>1?'فترات':'فترة'}`:'مستحق',S.late?'c-red':'c-gold')}</div><div class="big">${fmt(S.due.amt)}</div><div class="muted small">${esc(S.due.label)}</div><button class="btn primary" data-act="paydue">${ic('lock',18)} ادفع الآن</button></div>`:'';
 const up=S.mandate&&remaining()>0?Array.from({length:Math.min(3,leftMonths())},(_,i)=>`<div class="li"><span class="ib c-gray">${ic('cal',18)}</span><div class="grow"><b>قسط ${debitMonth(S.months+i)}</b><div class="muted small">${METHODS[P.method].short}</div></div><div class="end"><b>${fmt(Math.min(P.amt,remaining()-i*P.amt))}</b><div>${chip('قادم','c-gray')}</div></div></div>`).join(''):'';
 return {title:'الدفعات والأقساط',body:`${due}<div class="card"><div class="row">${ring(pct,104)}<div class="grow stack">
   <div><div class="label">السعر</div><b>${fmt(price())}</b></div><div><div class="label">المدفوع</div><b style="color:var(--green)">${fmt(paid())}</b></div><div><div class="label">المتبقي</div><b style="color:var(--accent)">${fmt(remaining())}</b></div></div></div>
   ${S.mandate?`<div class="between small"><span class="muted">الأقساط المدفوعة</span><span><span class="num">${S.months-(S.due?S.due.n:0)}</span> · المتبقي <span class="num">${leftMonths()}</span></span></div>${bar(pct)}`:''}
   ${action}</div>
 ${up?`<div class="sec">الأقساط القادمة</div><div class="card"><div class="list">${up}</div></div>`:''}
 <div class="sec">سجل الدفعات (مسجّل لدى الوزارة)</div><div class="card">${S.txns.length?`<div class="list">${S.txns.slice().reverse().slice(0,12).map(t=>`<div class="li"><span class="ib ${t.kind==='down'?'c-info':'c-green'}">${ic(t.kind==='down'?'wallet':t.via==='salary'?'user':t.via==='manual'||t.kind==='extra'?'wallet':'repeat',18)}</span><div class="grow"><b>${txLabel(t)}</b><div class="muted small num">${t.id}</div><div class="muted small">${t.date}${t.payBy?' · '+t.payBy:''}</div></div><div class="end"><b>${fmt(t.amt)}</b><div>${chip('مسجّلة','c-green')}</div></div></div>`).join('')}</div>`:'<span class="muted small">لا توجد دفعات بعد.</span>'}</div>`};
};

/* ---------- money ---------- */
function record(amt,month,via,kind='debit',payBy){
  const t=addTxn(kind,amt,month); t.via=via; t.payBy=payBy||null;
  const ep={dd:'POST /cbo/v1/direct-debit/execute',salary:'POST /cbo/v1/wps/payroll-deduction',manual:'POST /cbo/v1/instant-payments'}[via]||'POST /cbo/v1/transfers';
  S.lastApi.request.endpoint=ep; S.lastApi.request.method=via; if(via==='salary'&&S.plan) S.lastApi.request.employer=S.plan.emp||undefined;
  notify(['gov'],`${txLabel(t)} مسجّل`,`${N(amt)} ر.ع للعقد ${contractNo()}. المتبقي ${N(remaining())} ر.ع.`);
  notify(['developer'],'دفعة مستلمة',`${N(amt)} ر.ع من مشتري الشقة ${uNo(S.unit)} (${txLabel(t)}).`);
  if(remaining()===0){ stopAuto(); S.due=null; notify(['gov'],'اكتمل السداد',`سدد مشتري الشقة ${uNo(S.unit)} كامل الثمن.`); }
  return t;
}
window.debitOnce=debitOnce=function(silent){
  if(!S.mandate||!S.plan||remaining()<=0) return null;
  const P=S.plan, outstanding=S.due?S.due.amt:0, amt=Math.min(P.amt,remaining()-outstanding), month=debitMonth(S.months);
  if(amt<=0) return null;
  if(P.method==='manual'){
    S.months++;
    if(S.due){S.due.amt+=amt;S.due.n++;S.due.label+=` + ${month}`;S.late=(S.late||0)+1;
      if(!silent) sendWA(`⚠️ ${H()}\n\nلديك أقساط متأخرة بإجمالي ${N(S.due.amt)} ر.ع (${S.due.label}).\nتم إبلاغ وزارة الإسكان والتخطيط العمراني. ادفع من التطبيق لتجنب أي إجراء.`);
      notify(['gov'],'تأخر في السداد',`${uname()} · الشقة ${uNo(S.unit)}: ${N(S.due.amt)} ر.ع متأخرة.`);
    }else{S.due={amt,n:1,label:`قسط ${month}`};S.late=0;
      if(!silent) sendWA(`🔔 ${H()}\n\nاستحق قسط ${month} بقيمة ${N(amt)} ر.ع.\nادفعه الآن من التطبيق بالبطاقة أو OmanNet.\nالمتبقي على الشقة: ${N(remaining())} ر.ع`);}
    return {due:true,amt};
  }
  const t=record(amt,month,P.method); S.months++;
  if(!silent) sendWA(remaining()===0?WA.final():(P.method==='salary'
    ?`✅ ${H()}\n\nتم استقطاع قسط ${month} بقيمة ${N(amt)} ر.ع من راتبك${P.emp?` (${P.emp})`:''} وتحويله للمطوّر عبر البنك المركزي.\nسجّلت وزارة الإسكان الدفعة.\n\nالمدفوع: ${N(paid())} ر.ع\nالمتبقي: ${N(remaining())} ر.ع`
    :WA.debit(t)));
  return t;
};
WA.debit=t=>`✅ ${H()}\n\nتم خصم قسط ${t.month} بقيمة ${N(t.amt)} ر.ع من حسابك عبر البنك المركزي وتحويله إلى المطوّر.\nسجّلت وزارة الإسكان الدفعة.\n\nالمدفوع: ${N(paid())} ر.ع\nالمتبقي: ${N(remaining())} ر.ع\nالأقساط المتبقية: ${leftMonths()}`;

/* pay sheet for manual / extra payments */
function paySheet({title,amt,editable,onPay}){
  const cards=window.myCards?myCards():[], def=cards.find(c=>c.def)||cards[0];
  const opts=[...cards.map(c=>['card:'+c.id,cardName(c)+' •••• '+c.last4,'تنتهي '+c.exp+(c.def?' · البطاقة الافتراضية':''),c]),['omannet','OmanNet','بطاقة الخصم المحلية'],['transfer','تحويل فوري','من حسابك '+INV_ACC]];
  let sel=opts[0][0];
  const ov=document.createElement('div'); ov.className='overlay';
  ov.innerHTML=`<div class="sheet gut" role="dialog" aria-label="${title}"><div class="between"><b style="font-family:var(--f-display);font-size:17px">${title}</b><button class="iconbtn" data-x aria-label="إغلاق">✕</button></div>
   ${editable?`<div class="field"><label for="psAmt">المبلغ (ر.ع)</label><input class="input num" id="psAmt" inputmode="numeric" value="${amt}" style="text-align:right;font-size:20px"><span class="err" id="epsa"></span></div>`:`<div class="big">${fmt(amt)}</div>`}
   <div class="stack" role="radiogroup">${opts.map(([k,t,s,c],i)=>`<button class="opt mopt ${i?'':'on'}" data-pm="${k}" role="radio" aria-checked="${!i}">${c&&window.cardMini?cardMini(c):''}<span style="flex:1;text-align:start"><b>${t}</b><span class="muted small" style="display:block">${s}</span></span><span class="rad"></span></button>`).join('')}</div>
   <button class="btn ghost sm" data-addcard>${ic('plus',16)} ${cards.length?'إضافة بطاقة أخرى':'إضافة بطاقة بنكية'}</button>
   <button class="btn primary" data-go-pay>${ic('lock',18)} ادفع</button></div>`;
  document.getElementById('phone').appendChild(ov);
  ov.addEventListener('click',async e=>{e.stopPropagation();
    if(e.target===ov||e.target.closest('[data-x]')) return ov.remove();
    if(e.target.closest('[data-addcard]')){ ov.remove(); return go('card-add') }
    const o=e.target.closest('[data-pm]'); if(o){ov.querySelectorAll('[data-pm]').forEach(x=>{x.classList.toggle('on',x===o);x.setAttribute('aria-checked',x===o)}); sel=o.dataset.pm; return}
    if(e.target.closest('[data-go-pay]')){ let a=amt;
      if(editable){a=parseInt(digitsOnly(ov.querySelector('#psAmt').value),10)||0; if(a<50||a>remaining()){ov.querySelector('#epsa').textContent=`أدخل مبلغاً بين 50 و ${N(remaining())} ر.ع`;return}}
      const op=opts.find(x=>x[0]===sel), card=op[3], by=card?op[1]:op[1];
      ov.remove();
      if(card&&window.secureOtp){ const ok=await secureOtp({title:'تأكيد الدفع من البنك',sub:`${by} · ${fmt(a)}`,purpose:`دفع ${N(a)} ر.ع`}); if(!ok) return toast('تم إلغاء الدفع') }
      await overlay(title,a,[`الدفع عبر ${by}`,'تأكيد العملية من البنك المركزي عبر API','تسجيل الدفعة لدى وزارة الإسكان','إرسال رسالة واتساب']); onPay(a,by); }
  });
}
window.paySheet=paySheet;
const digitsOnly=v=>String(v||'').replace(/\D/g,'');

/* ---------- actions ---------- */
Object.assign(A,{
  pm(el){ const f=pf(); keepInputs(); f.method=el.dataset.k; save(); render() },
  pe(el){ const f=pf(); keepInputs(); f.every=+el.dataset.e; save(); render() },
  pa(el){ const f=pf(); keepInputs(); f.pm=+el.dataset.v; save(); render() },
  async mandate(){ const f=pf(); keepInputs();
    const c=document.getElementById('pcust'), cv=parseInt(digitsOnly(c&&c.value),10);
    if(cv){ if(cv<500*f.every){document.getElementById('epc').textContent=`الحد الأدنى ${N(500*f.every)} ر.ع لكل قسط`;return} f.pm=cv/f.every }
    if(f.method==='salary'&&(!f.emp||!f.empNo)){document.getElementById('eemp').textContent='اكتب جهة العمل والرقم الوظيفي';return}
    if(!document.getElementById('mAgree').checked) return toast('يرجى الموافقة على التفويض');
    const amt=Math.round(f.pm*f.every), was=!!S.plan;
    const steps={dd:['إرسال التفويض إلى البنك المركزي عبر API','موافقة بنك المستثمر على التفويض','تسجيل الخطة لدى وزارة الإسكان','إرسال رسالة واتساب'],
      salary:[`إرسال طلب الاستقطاع إلى ${f.emp}`,'ربط الاستقطاع بنظام حماية الأجور عبر البنك المركزي','تسجيل الخطة لدى وزارة الإسكان','إرسال رسالة واتساب'],
      manual:['جدولة تذكيرات الاستحقاق','تسجيل الخطة لدى وزارة الإسكان','إرسال رسالة واتساب']}[f.method];
    await overlay(was?'تحديث خطة السداد':'تفعيل خطة السداد',amt,steps);
    S.plan={method:f.method,every:f.every,amt,emp:f.emp,empNo:f.empNo}; S.pf=null; S.mandate=true;
    notify(['gov'],was?'تعديل خطة سداد':'خطة سداد جديدة',`${uname()} · ${planLabel()}`);
    const n=leftMonths();
    sendWA(`🗓️ ${H()}\n\n${was?'تم تعديل':'تم تفعيل'} خطة سداد الأقساط:\nالطريقة: ${METHODS[f.method].t}${f.method==='salary'?` (${f.emp})`:''}\nالقسط: ${N(amt)} ر.ع ${EVERY[f.every]}\nأول قسط: 1 ${debitMonth(S.months)}\nعدد الأقساط: ${n}`);
    save(); S.hist=[]; go('payments') },
  async paydue(){ if(!S.due) return; const d=S.due;
    paySheet({title:'سداد القسط المستحق',amt:d.amt,onPay:(a,by)=>{ const t=record(a,d.label.replace(/^قسط /,''),'manual','debit',by); S.due=null; S.late=0; save();
      sendWA(remaining()===0?WA.final():`✅ ${H()}\n\nتم استلام ${txLabel(t)} بقيمة ${N(a)} ر.ع عبر ${by}، وتحويله للمطوّر.\nسجّلت وزارة الإسكان الدفعة.\n\nالمدفوع: ${N(paid())} ر.ع\nالمتبقي: ${N(remaining())} ر.ع`); render(); toast('تم السداد') }}) },
  extra(){ paySheet({title:'دفعة إضافية / سداد مبكر',amt:Math.min(1000,remaining()),editable:true,onPay:(a,by)=>{ record(a,null,'manual','extra',by); if(S.due&&remaining()<S.due.amt) S.due.amt=remaining(); save();
      sendWA(remaining()===0?WA.final():`💳 ${H()}\n\nتم استلام دفعة إضافية ${N(a)} ر.ع عبر ${by}.\nالمتبقي الآن: ${N(remaining())} ر.ع\nالأقساط المتبقية: ${leftMonths()}`); render(); toast('تم استلام الدفعة') }}) },
  payoff(){ stopAuto(); const r=remaining(); if(r<=0) return;
    if(S.plan&&S.plan.method==='manual') return paySheet({title:'سداد كامل المتبقي',amt:r,onPay:(a,by)=>{record(a,null,'manual','extra',by);S.due=null;save();sendWA(WA.final());render()}});
    let k=0; while(remaining()>0){const t=debitOnce(true); if(!t) break; k++} sendWA(WA.final()); save(); render(); toast(`تم سداد ${k} قسطاً`) }
});
function keepInputs(){const f=pf();const e=document.getElementById('emp'),n=document.getElementById('empNo');if(e)f.emp=e.value.trim();if(n)f.empNo=digitsOnly(n.value)}
const _month=A.month; A.month=()=>{ const r=debitOnce(); save(); render(); if(r&&r.due) toast(`استحق قسط ${N(r.amt)} ر.ع · وصلك تذكير واتساب`); else if(r) toast(`تم سداد ${N(r.amt)} ر.ع · المتبقي ${N(remaining())} ر.ع`) };
})();
