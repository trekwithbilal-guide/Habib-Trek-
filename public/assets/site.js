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
// gallery lightbox: tap a photo to see it full screen
{const big=i=>{const ss=i.getAttribute('srcset');if(!ss)return i.currentSrc||i.src;const c=ss.split(',').map(x=>x.trim().split(/\s+/));c.sort((a,b)=>parseInt(b[1])-parseInt(a[1]));return new URL(c[0][0],location.href).href};
 let lb,im,cap,list=[],k=0,last;
 const show=()=>{const i=list[k];im.src=big(i);im.alt=i.alt;cap.textContent=i.alt||'';lb.querySelector('.lbp').hidden=lb.querySelector('.lbn').hidden=list.length<2};
 const close=()=>{lb.hidden=true;document.body.style.overflow='';im.removeAttribute('src');last&&last.focus()};
 const go=d=>{k=(k+d+list.length)%list.length;show()};
 const build=()=>{lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
  lb.innerHTML='<button class="lbx" aria-label="Close">×</button><button class="lbp" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lbn" aria-label="Next">›</button>';
  document.body.appendChild(lb);im=lb.querySelector('img');cap=lb.querySelector('figcaption');
  lb.querySelector('.lbx').addEventListener('click',close);lb.querySelector('.lbp').addEventListener('click',e=>{e.stopPropagation();go(-1)});lb.querySelector('.lbn').addEventListener('click',e=>{e.stopPropagation();go(1)});
  lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE')close()});
  let x0=null;lb.addEventListener('touchstart',e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
  lb.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)go(dx<0?1:-1);x0=null});
  document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)})};
 const open=i=>{if(!lb)build();list=$$('img',i.closest('.gal'));k=list.indexOf(i);last=i;show();lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lbx').focus()};
 $$('.gal img').forEach(i=>{i.tabIndex=0;i.setAttribute('role','button');i.addEventListener('click',()=>open(i));i.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i)}})});
}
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