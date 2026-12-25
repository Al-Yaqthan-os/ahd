/* ---------- visitor entry: browse developers, projects, prices and the legal centre without an account;
   anything that reserves, pays, books or touches an apartment asks the visitor to sign in ---------- */
(function(){
const isG=()=>!!(S.session&&S.session.guest);
window.isGuest=isG;
const GATED=['reserve','hold','hold-ok','hold-done','holds','book','appt','appts','myapt','payments','cards','card-add','mandate','paydown','own','key-day','agreement','wa','wa-setup','apt-reqs','notifs'];
const ACTS=['reserve','holdpay','holdgo','holdcancel','askown','getdeed','book','bookgo','pay','paydown','addcard'];
A.guest=()=>{ try{document.getElementById('banner').classList.remove('show')}catch(_){}
  S.users.guest={name:'زائر',phone:'',civil:'',guest:true,created:new Date().toISOString(),apts:[blankJ()],cur:0};
  S.session={type:'investor',id:'guest',guest:true,name:'زائر'}; S.role='investor'; S.as='guest'; S.pending=null; S.hist=[]; S.screen='inv-home'; save(); render(true); toast('أهلاً بك. تصفّح المشاريع والقوانين بحرية') };
A.guestout=()=>{ delete S.users.guest; logout('login') };
const gate=t=>({title:t||'سجّل دخولك',body:`<div class="card guest-gate"><span class="gg-ic">${ic('lock',26)}</span><h2>هذي الخدمة تحتاج تسجيل دخول</h2>
  <span class="small muted">كزائر تقدر تتصفّح المطوّرين والمشاريع والأسعار والمركز القانوني. للحجز والدفع ومتابعة شقتك سجّل دخولك برقم هاتفك أو عبر ثقة، وما ياخذ دقيقة.</span>
  <button class="btn primary" data-act="guestout">تسجيل الدخول</button><button class="btn ghost" data-act="back">رجوع</button></div>`});
GATED.forEach(k=>{ const f=SC[k]; if(!f) return; SC[k]=(...a)=>isG()?gate():f(...a) });
/* stop gated buttons before their handlers run */
document.addEventListener('click',e=>{ if(!isG()) return; const el=e.target.closest('[data-act],[data-go]'); if(!el) return;
  const a=el.dataset.act, g=el.dataset.go; if((a&&ACTS.includes(a))||(g&&GATED.includes(g))){ e.preventDefault(); e.stopImmediatePropagation(); S.hist=S.hist||[]; S.hist.push(S.screen); S.screen='gate'; save(); render() } },true);
SC.gate=()=>gate();
/* entry button on the sign-in screen */
const _l=SC.login; SC.login=()=>{ const o=_l(); const btn=`<button class="btn ghost guest-btn" type="button" data-act="guest">${ic('user',18)} الدخول كزائر<small>تصفّح المشاريع والأسعار والقوانين بدون حساب</small></button>`;
  const i=o.body.indexOf('<div class="demo-note">'); o.body=i>=0?o.body.slice(0,i)+btn+o.body.slice(i):o.body+btn; return o };
/* home greeting and profile for a visitor */
const _h=SC['inv-home']; SC['inv-home']=()=>{ const o=_h(); if(!isG()) return o;
  const card=`<div class="card guest-bar"><span class="grow"><b>أنت تتصفّح كزائر</b><small>سجّل دخولك للحجز والدفع ومتابعة شقتك</small></span><button class="btn primary" data-act="guestout">تسجيل الدخول</button></div>`;
  const i=o.body.indexOf('<div class="between"><div class="sec" style="margin:0">حقوقك'); o.body=i>=0?o.body.slice(0,i)+card+o.body.slice(i):card+o.body; return o };
const _p=SC.profile; SC.profile=()=>{ if(!isG()) return _p();
  return {title:'حسابي',body:`<div class="card guest-gate"><span class="gg-ic">${ic('user',26)}</span><h2>زائر</h2><span class="small muted">ما عندك حساب مسجّل. سجّل دخولك عشان تحجز وتدفع وتتابع شقتك.</span>
   <button class="btn primary" data-act="guestout">تسجيل الدخول أو إنشاء حساب</button></div>
   <div class="card" style="padding:4px 14px"><button class="hold-row" data-go="law">${ic('gov',20)}<span class="grow"><b>المركز القانوني</b><small>مواد قانون التنظيم العقاري بلغة بسيطة</small></span>${ic('next',16)}</button>
   <button class="hold-row" data-go="projects">${ic('bldg',20)}<span class="grow"><b>المشاريع</b><small>كل المشاريع المرخّصة وأسعارها</small></span>${ic('next',16)}</button></div>`} };
/* the visitor never appears in registries */
})();
