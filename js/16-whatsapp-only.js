/* ===================== real-life behaviour: app notifications for every WhatsApp, card required to buy, card-paid down payment ===================== */
(function(){
I.bellOn='<path d="M6 9a6 6 0 0112 0c0 6 3 7 3 7H3s3-1 3-7"/><path d="M10 20a2 2 0 004 0"/>';
const viewer=()=>S.session&&S.session.type==='investor'?S.session.id:null;
const st=()=>S.push||(S.push={on:false});

/* split a WhatsApp text into a notification title + body */
function parts(text){ const L=text.split('\n').map(x=>x.trim()).filter(Boolean);
  const emo=(L[0].match(/^\p{Extended_Pictographic}️?/u)||[''])[0];
  const content=L.filter(l=>!/^(البيع على الخارطة|منصة ضمان العقار|⏰ تذكير|[\p{Extended_Pictographic}]️? ?منصة)/u.test(l)&&!/ · (الشقة|مجمع|مشروع|أبراج|مساكن)/.test(l)&&!/^\p{Extended_Pictographic}️? *(منصة|$)/u.test(l));
  const title=(emo?emo+' ':'')+(content[0]||L[0]).replace(/^\p{Extended_Pictographic}️? */u,'');
  return {title:title.slice(0,80),body:content.slice(1).join(' · ').slice(0,180)} }

function banner(t,b){ const el=document.getElementById('banner'); if(!el) return;
  el.innerHTML=`<span class="wi app">على الخارطة</span><span style="flex:1;min-width:0"><span class="t"><b>على الخارطة</b><span>الآن</span></span><p><b>${esc(t)}</b>${b?' · '+esc(b):''}</p></span>`;
  el.classList.add('show'); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove('show'),4200) }
function systemNote(t,b){ try{ if(st().on&&'Notification' in window&&Notification.permission==='granted'){
  const n=new Notification(t,{body:b,tag:'ahd-'+Date.now(),lang:'ar',dir:'rtl'}); n.onclick=()=>{window.focus(); go('notifs')} } }catch(_){} }

const _s=window.sendWA;
window.sendWA=function(text){ _s(text); const who=S.as; if(!who||/رمز التحقق/.test(text)) return;
  const {title,body}=parts(text);
  /* WhatsApp only: no in-app banners or notification list */ };
window.sendWA.direct=_s.direct;

/* notifications screen: only this investor's, newest first, with real times */
const ago=at=>{ if(!at) return 'الآن'; const m=Math.round((Date.now()-at)/6e4); return m<1?'الآن':m<60?`قبل ${m} د`:m<1440?`قبل ${Math.round(m/60)} س`:`قبل ${Math.round(m/1440)} يوم` };
const _n=SC.notifs;
SC.notifs=()=>{ if(S.role!=='investor') return _n(); const L=S.notifs.filter(n=>n.to.includes('investor')&&n.u===S.as); L.forEach(n=>n.r.investor=1); save();
  const perm='Notification' in window?Notification.permission:'unsupported';
  return {title:'الإشعارات',body:`
  ${perm!=='unsupported'&&!(st().on&&perm==='granted')?`<div class="card pushcard"><span class="ib c-gold">${ic('bellOn',18)}</span><div class="grow"><b>فعّل إشعارات الجوال</b><div class="small muted">توصلك الإشعارات حتى لو التطبيق مقفول</div></div><button class="btn primary sm" data-act="pushon">تفعيل</button></div>`:''}
  ${L.length?`<div class="card"><div class="list">${L.slice(0,40).map(n=>`<div class="li"><span class="ib c-info">${ic('bell',18)}</span><div class="grow"><b>${esc(n.t)}</b>${n.b?`<div class="small">${esc(n.b)}</div>`:''}<div class="muted small">${ago(n.at)}</div></div></div>`).join('')}</div></div>`
   :empty('bell','لا إشعارات','كل خطوة في شقتك توصلك هنا وعلى واتساب.')}`} };
A.pushon=async()=>{ if(!('Notification' in window)) return toast('المتصفح ما يدعم الإشعارات');
  let p=Notification.permission; if(p==='default'){ try{ p=await Notification.requestPermission() }catch(_){ p='denied' } }
  if(p!=='granted') return toast('اسمح بالإشعارات من إعدادات المتصفح');
  st().on=true; save(); systemNote('🔔 الإشعارات مفعّلة','بتوصلك تحديثات شقتك ومواعيدك ودفعاتك'); render() };

/* buying needs a saved card */
const _res=A.reserve;
A.reserve=el=>{ const c=document.getElementById('c1');
  if(c&&c.checked&&!(window.myCards&&myCards().length)){ S.needCard=el.dataset.u; save(); toast('أضف بطاقتك لإكمال الشراء'); return go('card-add') }
  S.needCard=null; _res(el) };
const _ca=SC['card-add'];
SC['card-add']=()=>{ const o=_ca(); if(S.needCard) o.body=`<div class="needcard">${ic('lock',18)}<span>لإكمال شراء الشقة <b class="num">${uNo(S.needCard)}</b> أضف بطاقة بنكية. تُستخدم للدفعة الأولى والأقساط.</span></div>`+o.body; return o };
const _rv=SC.reserve;
SC.reserve=()=>{ const o=_rv(); const c=window.myCards&&(myCards().find(x=>x.def)||myCards()[0]);
  const line=c?`<div class="paywith">${cardMini(c)}<div class="grow"><small>الدفع ببطاقتك</small><b>${cardName(c)} •••• <span class="num">${c.last4}</span></b></div><button class="btn ghost sm" data-go="cards">تغيير</button></div>`
    :`<div class="paywith need">${ic('wallet',20)}<div class="grow"><small>مطلوب قبل الشراء</small><b>إضافة بطاقة بنكية</b></div><button class="btn ghost sm" data-go="card-add">إضافة</button></div>`;
  o.body=o.body.replace(/(<button class="btn primary" data-act="reserve")/,line+'$1'); return o };

/* down payment by card instead of a simulated transfer */
const _pd=SC.paydown;
SC.paydown=()=>{ const o=_pd(); o.body=o.body.replace(/(<button class="btn primary" data-act="paydown">)[\s\S]*?<\/button>/,`$1${ic('lock',18)} دفع ${N(down())} ر.ع</button>`).replace(/\s*\(محاكاة\)/g,''); return o };
A.paydown=()=>{ if(!(window.myCards&&myCards().length)){ toast('أضف بطاقتك أولاً'); return go('card-add') }
  window.paySheet({title:'الدفعة الأولى',amt:down(),onPay:(a,by)=>{ const t=addTxn('down',a); S.downPaid=true;
    notify(['gov'],'دفعة أولى مسجّلة',`${N(t.amt)} ر.ع للعقد ${contractNo()}. المتبقي ${N(remaining())} ر.ع.`); notify(['developer'],'دفعة أولى مستلمة',`${N(t.amt)} ر.ع · الشقة ${uNo(S.unit)}.`);
    save(); sendWA(WA.down(t).replace('تم تحويل','تم دفع')+`\nطريقة الدفع: ${by}`); S.hist=[]; go('paid-ok') }}) };

/* construction updates reach every buyer in that building on WhatsApp */
const _prog=A.prog;
A.prog=el=>{ const b=el.dataset.b, before=S.done[b]; _prog(el); const now_=S.done[b]; if(now_===before) return;
  Object.entries(S.users||{}).forEach(([k,u])=>(u.apts||[]).forEach((a,i)=>{ if(a.reserved&&a.unit&&a.unit.split('-')[0]===b)
    withUser(k+'#'+i,()=>sendWA(`🏗️ البيع على الخارطة\n${projOf(a.unit).name} · الشقة ${uNo(a.unit)}\n\nوصل البناء في مبناك إلى ${now_}%${now_>=100?' — اكتمل البناء!':''}.\nتابع الصور والتحديثات من «شقتي».`)) })) };

/* no ownership tile in «شقتي» */
const _m=SC.myapt;
SC.myapt=()=>{ const o=_m(); o.body=o.body.replace(/<button class="apt-t" data-go="own"[^>]*>[\s\S]*?<\/button>/,''); return o };
})();
