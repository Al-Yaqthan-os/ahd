/* ---------- home page in the Emaar portal layout: navy bar, large licensed-project photo, tabs, cards on ivory ---------- */
(function(){
const FEAT=()=>Object.keys(PROJECTS).filter(k=>window.PH&&PH[k]&&(!window.live||true));
const live=k=>PROJECTS[k]&&PROJECTS[k].b.some(l=>BLDG[l]);
const TABS=[['home','الرئيسية'],['proj','المشاريع'],['law','القوانين'],['contact','التواصل']];
const photo=k=>window.PH&&PH[k]?`<img src="${phImg(k)}" alt="${esc(PROJECTS[k].name)}">`:projMini(k);
const fromP=k=>{ try{ return projStats(k).from }catch(e){ return 0 } };
const projCard=k=>{ const p=PROJECTS[k]; return `<button class="ep-card" data-go="buildings" data-p="${p.b[0]}"><span class="ep-img">${photo(k)}<i class="eh-badge">مشروع مرخّص</i></span>
  <span class="ep-body"><b>${esc(p.name)}</b><small>${esc(p.dev)} · ${esc(p.loc)}</small>${p.desc?`<span class="ep-desc">${esc(p.desc)}</span>`:''}
  <span class="ep-row"><span>يبدأ من <b class="num">${N(fromP(k))}</b> ر.ع</span><span>${esc(p.hand)}</span></span></span></button>` };
const _h=SC['inv-home'];
SC['inv-home']=()=>{ const o=_h(), tab=S.htab||'home', F=FEAT().filter(live), i=(S.ehi||0)%Math.max(F.length,1), k=F[i]||Object.keys(PROJECTS)[0], p=PROJECTS[k];
  const u=S.users&&S.users[S.as], first=u&&u.name&&!(u.guest)?u.name.split(' ')[0]:'';
  let rest=o.body.replace(/<section class="home-hero">[\s\S]*?<\/section>/,'');
  const bar=`<header class="eh-bar"><button class="eh-ic" data-go="profile" aria-label="حسابي">${ic('user',20)}</button><div class="eh-title"><b class="keep-ar">البيع على الخارطة</b><small>خدمة مقترحة ضمن منصة أملاك</small></div><button class="eh-ic" data-act="lang" aria-label="${S.lang==='en'?'العربية':'English'}">${S.lang==='en'?'ع':'EN'}</button></header>`;
  const hero=`<div class="eh-photo" data-go="buildings" data-p="${p.b[0]}" role="button" tabindex="0" id="ehPhoto">${photo(k)}<i class="eh-badge">مشروع مرخّص</i>
   <div class="eh-cap"><b id="ehName">${esc(p.name)}</b><small id="ehSub">${esc(p.dev)} · ${esc(p.loc)}</small></div>
   <div class="eh-dots">${F.map((_,j)=>`<span class="${j===i?'on':''}"></span>`).join('')}</div></div>`;
  const tabs=`<div class="eh-tabs" role="tablist">${TABS.map(([v,l])=>`<button role="tab" aria-selected="${tab===v}" class="${tab===v?'on':''}" data-act="htab" data-v="${v}">${l}</button>`).join('')}</div>`;
  let body;
  if(tab==='proj') body=`<div class="stack eh-list">${Object.keys(PROJECTS).filter(live).sort((x,y)=>(PH[y]?1:0)-(PH[x]?1:0)).map(projCard).join('')}</div>`;
  else if(tab==='law') body=`<div class="card eh-intro"><h2>قانون التنظيم العقاري</h2><span>المرسوم السلطاني رقم 79/2025. المواد اللي تحميك في البيع على الخارطة، وجنب كل مادة وش تعني لك.</span></div>${window.lawList?lawList(''):''}`;
  else if(tab==='contact') body=`<div class="card eh-intro"><h2>التواصل</h2><span>كل التواصل يتم داخل المنصة، ويُسجَّل لدى وزارة الإسكان والتخطيط العمراني.</span></div>
   <div class="card" style="padding:4px 14px">
    <button class="hold-row" data-go="appts">${ic('cal',20)}<span class="grow"><b>حجز موعد معاينة</b><small>زيارة موقع المشروع مع ممثل المطوّر</small></span>${ic('next',16)}</button>
    <button class="hold-row" data-go="wa">${ic('wa',20)}<span class="grow"><b>واتساب المنصة</b><small>إشعارات الدفعات والمواعيد والعقود</small></span>${ic('next',16)}</button>
    <button class="hold-row" data-go="law">${ic('gov',20)}<span class="grow"><b>المركز القانوني</b><small>حقوقك في القانون والعقد</small></span>${ic('next',16)}</button></div>
   <div class="card eh-intro"><h2>دائرة البيع على الخارطة</h2><span>وزارة الإسكان والتخطيط العمراني · سلطنة عُمان</span><span class="small muted">تراجع الدائرة طلبات طرح المباني، وتتابع حسابات الضمان ونسب الإنجاز، وتصدر الملكية بعد التسليم.</span></div>`;
  else body=`<div class="card eh-intro"><h2>مرحباً بك${first?`، ${esc(first)}`:''}</h2><span>اكتشف المشاريع العقارية المرخّصة في سلطنة عُمان، واحجز شقتك بعقد مسجّل لدى وزارة الإسكان وفلوسك في حساب ضمان المبنى.</span></div>${rest}`;
  return {noTop:true,body:`<div class="ehome">${bar}${hero}<div class="eh-main">${tabs}${body}</div></div>`} };
A.htab=el=>{ S.htab=el.dataset.v; save(); render(); try{ document.querySelector('.eh-tabs').scrollIntoView({block:'start'}) }catch(e){} };
/* rotate the featured photo in place, without re-rendering the page */
let rot; const _ar=window.afterRender; window.afterRender=function(){ if(_ar) _ar(); clearInterval(rot); if(!document.getElementById('ehPhoto')) return;
  rot=setInterval(()=>{ const box=document.getElementById('ehPhoto'); if(!box){clearInterval(rot);return} const F=FEAT().filter(live); if(F.length<2) return;
    S.ehi=((S.ehi||0)+1)%F.length; const k=F[S.ehi], p=PROJECTS[k], im=box.querySelector('img'); if(!im) return;
    im.style.opacity=0; setTimeout(()=>{ im.src=phImg(k); im.alt=p.name; document.getElementById('ehName').textContent=p.name; document.getElementById('ehSub').textContent=p.dev+' · '+p.loc;
      box.dataset.p=p.b[0]; box.querySelectorAll('.eh-dots span').forEach((d,j)=>d.classList.toggle('on',j===S.ehi)); im.style.opacity=1 },300) },5000) };
})();
