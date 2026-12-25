/* ---------- entry from the Emaar portal
   sale/index.html?from=emaar&back=<portal url>  → shows a "back to Emaar" bar
   &embed=1   → opened inside the portal's own frame, which has its own back bar
   &guest=1   → enter as a visitor if nobody is signed in
   &p=<project id>   → open that project's buildings
   &screen=dev-login|gov-login|login   → open that sign-in screen ---------- */
(function(){
let q; try{ q=new URLSearchParams(window.__q0||location.search) }catch(e){ return }
const embed=q.get('embed')==='1';
/* deep links run after the first render */
setTimeout(()=>{ try{
  const scr=q.get('screen');
  if(['dev-login','gov-login','login'].includes(scr)){ if(S.session) logout(scr); else { S.screen=scr; save(); render(true) } return }
  if(q.get('guest')==='1'&&A.guest&&!(S.session&&S.session.guest)){ S.session=null; A.guest() }
  const p=q.get('p'); if(p&&PROJECTS[p]&&S.session){ S.hist=[S.screen]; S.screen='buildings'; S.param=PROJECTS[p].b[0]; save(); render(true) }
  if(q.toString()) history.replaceState(null,'',location.pathname);
}catch(e){ console.error(e) } },0);
if(embed) return;
let back=null;
try{
  if(q.get('from')==='emaar'){ back=q.get('back')||'../'; sessionStorage.setItem('emaarBack',back) }
  else back=sessionStorage.getItem('emaarBack');
}catch(e){}
if(!back) return;
const safe=u=>{ try{ const x=new URL(u,location.href); return /^https?:$/.test(x.protocol)?x.href:null }catch(e){ return null } };
const go=()=>{ const u=safe(back); if(u){ location.href=u; return } if(history.length>1) history.back(); else window.close() };
const add=()=>{ if(document.getElementById('emaarBack')) return;
  const b=document.createElement('button'); b.id='emaarBack'; b.type='button'; b.setAttribute('aria-label','رجوع إلى إعمار');
  b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg><span>رجوع إلى إعمار</span>';
  b.onclick=go; const ph=document.getElementById('phone'); if(ph) ph.insertBefore(b,ph.firstChild); else document.body.appendChild(b) };
if(document.body) add(); else document.addEventListener('DOMContentLoaded',add);
})();
