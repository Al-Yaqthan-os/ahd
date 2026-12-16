/* ===================== saved bank cards (only a token + last 4 digits are kept) and bank OTP check ===================== */
(function(){
I.trash='<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>';
const U=()=>S.users&&S.users[S.as];
window.myCards=()=>{const u=U(); return u?(u.cards||(u.cards=[])):[]};
const BR={visa:'Visa',mc:'Mastercard',omannet:'OmanNet'};
window.cardName=c=>BR[c.brand]||'بطاقة';
const brandOf=n=>/^4/.test(n)?'visa':(/^5[1-5]/.test(n)||/^2(2[2-9]|[3-6]\d|7[01]|720)/.test(n))?'mc':'omannet';
const luhn=n=>{let s=0,alt=false; for(let i=n.length-1;i>=0;i--){let d=+n[i]; if(alt){d*=2; if(d>9) d-=9} s+=d; alt=!alt} return s%10===0};
const logo=b=>b==='visa'?`<span class="cl visa">VISA</span>`:b==='mc'?`<span class="cl mc"><i></i><i></i></span>`:`<span class="cl on">OmanNet</span>`;
window.cardMini=c=>`<span class="cmini b-${c.brand}">${logo(c.brand)}</span>`;
const cardFace=(c,big)=>`<div class="ccard b-${c.brand||'none'} ${big?'big':''}"><div class="cc-top"><span class="chip-i"></span>${c.brand?logo(c.brand):''}</div>
  <div class="cc-num num" dir="ltr">${c.shown||('•••• •••• •••• '+(c.last4||'••••'))}</div>
  <div class="cc-bot" dir="ltr"><div><small>CARD HOLDER</small><b>${esc(c.holder||'YOUR NAME')}</b></div><div><small>EXPIRES</small><b class="num">${c.exp||'MM/YY'}</b></div></div></div>`;

/* bank verification step (3-D Secure style): the code arrives on WhatsApp */
function otpBanner(c){ const b=document.getElementById('banner'); if(!b) return;
  b.innerHTML=`<span class="wi" style="background:var(--info)">${ic('lock',18)}</span><span style="flex:1;min-width:0"><span class="t"><b>رسالة نصية · البنك</b><span>الآن</span></span><p>رمز التحقق: <b class="num" style="font-size:15px;letter-spacing:2px">${c}</b></p></span>`;
  b.classList.add('show'); clearTimeout(b._t); b._t=setTimeout(()=>b.classList.remove('show'),20000); b.onclick=()=>{ const o=document.getElementById('bkOtp'); if(o) o.value=c; b.classList.remove('show') } }
window.secureOtp=({title,sub,purpose})=>new Promise(res=>{
  const code=String(Math.floor(100000+Math.random()*900000));
  const ship=c=>{ S.lastOtp=c; setTimeout(()=>otpBanner(c),400); const sb=document.querySelector('.overlay .otp-show b'); if(sb) sb.textContent=c };
  ship(code);
  const ov=document.createElement('div'); ov.className='overlay';
  ov.innerHTML=`<div class="sheet gut" role="dialog" aria-label="${title}"><div class="between"><b style="font-family:var(--f-display);font-size:17px">${title}</b><button class="iconbtn" data-x aria-label="إغلاق">✕</button></div>
   <div class="otp-bank"><span>${ic('lock',22)}</span><div><b>${sub}</b><small>أرسلنا رمزاً من 6 أرقام برسالة نصية إلى رقمك المسجّل لدى البنك</small></div></div>
   <div class="field"><label for="bkOtp">رمز التحقق</label><input class="input num otpin" id="bkOtp" inputmode="numeric" maxlength="6" autocomplete="one-time-code" dir="ltr"><span class="err" id="ebk"></span></div>
   <button class="otp-show" type="button" data-fill><span>رمز التحقق</span><b class="num">${code}</b><small>اضغط لإدخاله</small></button><button class="btn primary" data-ok>${ic('check',18)} تأكيد</button><button class="btn ghost sm" data-re>إعادة إرسال الرمز</button></div>`;
  document.getElementById('phone').appendChild(ov); setTimeout(()=>ov.querySelector('#bkOtp').focus(),50);
  let cur=code;
  const done=v=>{ov.remove(); res(v)};
  ov.addEventListener('click',e=>{ e.stopPropagation();
    if(e.target===ov||e.target.closest('[data-x]')) return done(false); if(e.target.closest('[data-fill]')){ const i=ov.querySelector('#bkOtp'); i.value=S.lastOtp||code; i.focus(); return }
    if(e.target.closest('[data-re]')){ cur=String(Math.floor(100000+Math.random()*900000)); ship(cur); return toast('أرسلنا رمزاً جديداً') }
    if(e.target.closest('[data-ok]')){ const v=(ov.querySelector('#bkOtp').value||'').replace(/\D/g,''); if(v!==cur){ ov.querySelector('#ebk').textContent='الرمز غير صحيح'; return } done(true) } });
  ov.querySelector('#bkOtp').addEventListener('input',e=>{ e.target.value=e.target.value.replace(/\D/g,'').slice(0,6); if(e.target.value===cur) setTimeout(()=>done(true),250) });
});

SC.cards=()=>{ const L=myCards();
  return {title:'بطاقاتي',body:`
  ${L.length?L.map(c=>`<div class="cwrap">${cardFace(c)}<div class="between"><span class="small muted">${c.def?chip('البطاقة الافتراضية','c-gold'):`أضيفت ${c.added}`}</span><span class="row" style="gap:6px">${c.def?'':`<button class="btn ghost sm" data-act="carddef" data-id="${c.id}">اجعلها الافتراضية</button>`}<button class="btn ghost sm" data-act="carddel" data-id="${c.id}" aria-label="حذف البطاقة">${ic('trash',16)}</button></span></div></div>`).join('')
   :empty('wallet','ما عندك بطاقات محفوظة','أضف بطاقتك مرة وحدة، وادفع أقساطك بضغطة.','card-add','','إضافة بطاقة')}
  ${L.length?`<button class="btn primary" data-go="card-add">${ic('plus',18)} إضافة بطاقة</button>`:''}
  <div class="secnote">${ic('lock',16)}<span>ما نحفظ رقم البطاقة كاملاً ولا رمز CVV. نحفظ آخر 4 أرقام ورمزاً مشفّراً من البنك فقط.</span></div>`} };

SC['card-add']=()=>({title:'إضافة بطاقة',body:`
  <div id="cprev">${cardFace({},true)}</div>
  <form id="fCard" class="stack" novalidate autocomplete="on">
   <div class="field"><label for="cnum">رقم البطاقة</label><input class="input num" id="cnum" inputmode="numeric" autocomplete="cc-number" dir="ltr" placeholder="0000 0000 0000 0000"><span class="err" id="ecnum"></span></div>
   <div class="field"><label for="cname">الاسم على البطاقة</label><input class="input" id="cname" autocomplete="cc-name" dir="ltr" placeholder="NAME SURNAME" style="text-transform:uppercase"><span class="err" id="ecname"></span></div>
   <div class="grid2"><div class="field"><label for="cexp">تاريخ الانتهاء</label><input class="input num" id="cexp" inputmode="numeric" autocomplete="cc-exp" dir="ltr" placeholder="MM/YY"><span class="err" id="ecexp"></span></div>
   <div class="field"><label for="ccvv">CVV</label><input class="input num" id="ccvv" inputmode="numeric" autocomplete="cc-csc" dir="ltr" maxlength="4" placeholder="•••"><span class="err" id="eccvv"></span></div></div>
   <label class="row small"><input type="checkbox" id="cdef" checked> اجعلها البطاقة الافتراضية للأقساط</label>
   <button class="btn primary" type="submit">${ic('lock',18)} حفظ البطاقة</button></form>
  <div class="secnote">${ic('lock',16)}<span>تتحقق من البطاقة مع البنك برمز يوصلك برسالة نصية.</span></div>`});

function readCard(){ const g=id=>document.getElementById(id); if(!g('cnum')) return null;
  const n=g('cnum').value.replace(/\D/g,''), name=g('cname').value.trim().toUpperCase(), exp=g('cexp').value, cvv=g('ccvv').value.replace(/\D/g,'');
  return {n,name,exp,cvv,brand:n?brandOf(n):''} }
function preview(){ const c=readCard(); if(!c) return; const box=document.getElementById('cprev');
  const shown=(c.n+'•'.repeat(Math.max(0,16-c.n.length))).slice(0,19).replace(/(.{4})/g,'$1 ').trim();
  box.innerHTML=cardFace({brand:c.n.length?c.brand:'',shown,holder:c.name,exp:c.exp},true) }

A.carddef=el=>{ myCards().forEach(c=>c.def=c.id===el.dataset.id); save(); render(); toast('تم تعيين البطاقة الافتراضية') };
A.carddel=el=>{ const u=U(); const c=u.cards.find(x=>x.id===el.dataset.id); u.cards=u.cards.filter(x=>x!==c); if(c&&c.def&&u.cards[0]) u.cards[0].def=true; save(); render(); toast('تم حذف البطاقة') };

async function submitCard(e){ e.preventDefault(); const c=readCard(), err=(id,t)=>{document.getElementById(id).textContent=t}; let ok=true;
  ['ecnum','ecname','ecexp','eccvv'].forEach(i=>err(i,''));
  if(c.n.length<16||c.n.length>19||!luhn(c.n)){err('ecnum','رقم البطاقة غير صحيح');ok=false}
  if(!/^[A-Z][A-Z .'-]{2,}$/.test(c.name)){err('ecname','اكتب الاسم كما هو على البطاقة (بالإنجليزي)');ok=false}
  const m=c.exp.match(/^(\d{2})\/(\d{2})$/), nw=new Date();
  if(!m||+m[1]<1||+m[1]>12||new Date(2000+ +m[2],+m[1],0)<new Date(nw.getFullYear(),nw.getMonth(),1)){err('ecexp','تاريخ غير صحيح أو منتهي');ok=false}
  if(c.cvv.length<3){err('eccvv','3 أرقام خلف البطاقة');ok=false}
  if(!ok) return;
  const last4=c.n.slice(-4), def=document.getElementById('cdef').checked;
  if(!(await secureOtp({title:'التحقق من البطاقة',sub:`${BR[c.brand]} •••• ${last4}`,purpose:'إضافة بطاقتك'}))) return toast('لم تتم إضافة البطاقة');
  const u=U(), L=myCards(); if(L.some(x=>x.last4===last4&&x.exp===c.exp&&x.brand===c.brand)) return toast('هذي البطاقة محفوظة من قبل');
  if(def||!L.length) L.forEach(x=>x.def=false);
  L.push({id:'tok_'+Math.random().toString(36).slice(2,12),brand:c.brand,last4,exp:c.exp,holder:c.name,def:def||!L.length,added:today()});
  save(); sendWA(`💳 البيع على الخارطة\n\nتمت إضافة بطاقتك ${BR[c.brand]} •••• ${last4} بنجاح.\nتقدر تدفع بها أقساطك من التطبيق.\n\nإذا ما أضفتها أنت، تواصل مع البنك فوراً.`);
  S.hist.length?back():go('cards'); toast('تم حفظ البطاقة') }

const _after=window.afterRender;
window.afterRender=function(){ if(_after) _after(); const f=document.getElementById('fCard'); if(!f||f.dataset.b) return; f.dataset.b=1;
  const g=id=>document.getElementById(id);
  g('cnum').addEventListener('input',e=>{const v=e.target.value.replace(/\D/g,'').slice(0,19); e.target.value=v.replace(/(.{4})/g,'$1 ').trim(); preview()});
  g('cexp').addEventListener('input',e=>{let v=e.target.value.replace(/\D/g,'').slice(0,4); if(v.length>2) v=v.slice(0,2)+'/'+v.slice(2); e.target.value=v; preview()});
  g('cname').addEventListener('input',preview); g('ccvv').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,4)});
  f.addEventListener('submit',submitCard) };
})();
