{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// hero video: skip on reduced motion / data saver
const v=$('.hero video');if(v){const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,sd=navigator.connection&&navigator.connection.saveData;
 if(rm||sd){v.removeAttribute('autoplay');v.pause()}else{v.play&&v.play().catch(()=>{})}}
// close mobile menu after click
const ov=$('#ov'),bg=$('.burger');const setM=o=>{ov.hidden=!o;bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
if(ov&&bg){bg.addEventListener('click',()=>setM(true));$('.ovx').addEventListener('click',()=>setM(false));$$('#ov nav a').forEach(a=>a.addEventListener('click',()=>setM(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')setM(false)})}
// gallery arrows
$$('[data-gal]').forEach(b=>b.addEventListener('click',()=>{const g=document.getElementById(b.dataset.gal);g.scrollBy({left:(b.dataset.dir==='1'?1:-1)*g.clientWidth*.8,behavior:'smooth'})}));
// booking form -> email
$$('form.form').forEach(f=>{
 const L=f.dataset;const txt=()=>{const d=new FormData(f);return [L.l1+': '+(d.get('trek')||''),L.l2+': '+(d.get('date')||''),L.l3+': '+(d.get('people')||''),L.l4+': '+(d.get('name')||''),L.l5+': '+(d.get('email')||''),'',(d.get('msg')||'')].join('\n')};
 f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;const d=new FormData(f);
  const sub=L.subj+' — '+(d.get('trek')||'')+' — '+(d.get('date')||'');
  location.href='mailto:'+L.to+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(txt());
  const o=$('output',f);if(o)o.textContent=L.sent});
 const c=$('.copy',f);if(c)c.addEventListener('click',async()=>{const o=$('output',f);try{await navigator.clipboard.writeText(txt());o.textContent=L.copied+' '+L.to}catch(err){o.textContent=L.to}});
 const p=new URLSearchParams(location.search).get('trek');if(p){const s=$('select',f);if(s&&[...s.options].some(x=>x.value===p))s.value=p}
});
}