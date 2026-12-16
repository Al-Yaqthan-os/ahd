/* ===================== Arabic / English ===================== */
(function(){
const PAIRS=window.I18N_PAIRS||[];
const L='\\u0621-\\u065F\\u066E-\\u06D3';
const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const RULES=PAIRS.filter(([a,e])=>e&&e!=='-').sort((x,y)=>y[0].length-x[0].length)
  .map(([a,e])=>({a,e,r:new RegExp(`(?<![${L}])${rx(a)}(?![${L}])`,'g')}));
const AR=/[؀-ۿ]/;
function tr(s){
  if(!AR.test(s)) return s;
  for(const R of RULES){ if(s.includes(R.a)){ R.r.lastIndex=0; s=s.replace(R.r,R.e); if(!AR.test(s)) break; } }
  return s.replace(/،/g,',').replace(/؛/g,';').replace(/؟/g,'?').replace(/[«»]/g,'"');
}
window.trEN=tr;
const isEN=()=>S.lang==='en';
let busy=false;
function translate(root){
  if(!isEN()||!root) return; busy=true;
  try{
    if(root.nodeType===3){ const t=tr(root.nodeValue); if(t!==root.nodeValue) root.nodeValue=t; return }
    if(root.nodeType!==1) return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>AR.test(n.nodeValue)&&!n.parentElement.closest('.keep-ar')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
    const nodes=[]; while(w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n=>{const t=tr(n.nodeValue); if(t!==n.nodeValue) n.nodeValue=t});
    root.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(el=>['placeholder','aria-label','title','alt'].forEach(a=>{const v=el.getAttribute(a); if(v&&AR.test(v)) el.setAttribute(a,tr(v))}));
  }finally{ busy=false }
}
const phone=document.getElementById('phone');
new MutationObserver(ms=>{ if(busy||!isEN()) return; ms.forEach(m=>{ if(m.type==='characterData') translate(m.target); else m.addedNodes.forEach(n=>translate(n)) }) })
  .observe(phone,{childList:true,subtree:true,characterData:true});

function applyDir(){ const en=isEN(); document.documentElement.lang=en?'en':'ar'; document.documentElement.dir=en?'ltr':'rtl'; document.title=en?'Off-plan sales':'البيع على الخارطة' }
applyDir();
const langBtn=()=>`<button class="iconbtn langbtn" data-act="lang" aria-label="${isEN()?'التبديل إلى العربية':'Switch to English'}">${isEN()?'ع':'EN'}</button>`;
const _after=window.afterRender;
window.afterRender=function(){
  if(_after) _after();
  const top=document.querySelector('#app .top'); if(top&&!top.querySelector('.langbtn')) top.insertAdjacentHTML('beforeend',langBtn());
  const auth=document.querySelector('#app .auth'); if(auth&&!auth.querySelector('.langbtn')) auth.insertAdjacentHTML('afterbegin',`<div class="langrow">${langBtn()}</div>`);
  const sp=document.querySelector('#app .splash'); if(sp&&isEN()){}
  translate(document.getElementById('app'));
};
A.lang=()=>{ S.lang=isEN()?'ar':'en'; save(); applyDir(); render(); };
})();
