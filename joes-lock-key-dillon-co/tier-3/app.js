(function(){var d=document,R=d.documentElement;
var tb=d.querySelector('.theme');function setT(t){R.dataset.theme=t;try{localStorage.setItem('demo-theme',t)}catch(e){}if(tb)tb.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')}
if(tb){setT(R.dataset.theme);tb.addEventListener('click',function(){setT(R.dataset.theme==='dark'?'light':'dark')})}
var m=d.querySelector('.menu'),l=d.querySelector('.links');if(m)m.addEventListener('click',function(){var o=l.classList.toggle('open');m.setAttribute('aria-expanded',o)});
var p=d.querySelector('.prog');addEventListener('scroll',function(){var h=R.scrollHeight-innerHeight;p.style.transform='scaleX('+(h>0?scrollY/h:0)+')'},{passive:true});
function count(el){var to=parseFloat(el.dataset.count),dec=(el.dataset.count.split('.')[1]||'').length,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1200),e=1-Math.pow(1-k,3);el.textContent=(to*e).toFixed(dec);if(k<1)requestAnimationFrame(f)})(t0)}
d.querySelectorAll('.stats [data-count]').forEach(count);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
d.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
var lb=d.querySelector('dialog.lb');if(lb){var items=[].slice.call(d.querySelectorAll('.gal button')),cur=0,im=lb.querySelector('img'),cp=lb.querySelector('.lbcap');
 function show(n){cur=(n+items.length)%items.length;var b=items[cur],src=b.querySelector('img');im.src=src.src;im.alt=src.alt;cp.textContent=b.dataset.cap+' (placeholder image)'}
 items.forEach(function(b,n){b.addEventListener('click',function(){show(n);lb.showModal()})});
 lb.querySelector('.prev').onclick=function(){show(cur-1)};lb.querySelector('.next').onclick=function(){show(cur+1)};lb.querySelector('.close').onclick=function(){lb.close()};
 lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)})}
var bd=d.querySelector('[data-builder]');if(bd){var sm=bd.querySelector('.summary'),send=bd.querySelector('.send');
 function upd(){var a=bd.querySelector('input[name=q1]:checked'),b=bd.querySelector('select[name=q2]').value,c=bd.querySelector('input[name=q3]').value.trim();
  var lines=[bd.dataset.l1+': '+(a?a.value:'-'),bd.dataset.l2+': '+b];if(c)lines.push(bd.dataset.l3+': '+c);
  sm.innerHTML=lines.map(function(s){return '<li>'+s.replace(/[<>&]/g,'')+'</li>'}).join('');send.href='contact.html?msg='+encodeURIComponent(lines.join('\n'))}
 bd.addEventListener('input',upd);bd.addEventListener('change',upd);upd()}
var f=d.querySelector('form[data-form]');if(f){var q=new URLSearchParams(location.search);if(q.get('msg')&&f.message)f.message.value=q.get('msg')+'\n';var st=f.querySelector('.status');
f.addEventListener('submit',function(e){e.preventDefault();var x=new FormData(f);if(String(x.get('access_key')).indexOf('REPLACE')===0){var body='';x.forEach(function(v,k){if(['access_key','subject','botcheck'].indexOf(k)<0&&v)body+=k.replace(/_/g,' ')+': '+v+'\n'});
st.className='status show';st.innerHTML='<b>Demo mode:</b> this form is not connected to a form service yet, so nothing was sent. <a href="mailto:'+f.dataset.email+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(body)+'">Email these details instead</a> or call <a href="tel:'+f.dataset.tel+'">'+f.dataset.phone+'</a>.';return}
st.className='status show';st.textContent='Sending...';fetch('https://api.web3forms.com/submit',{method:'POST',body:x}).then(function(r){return r.json()}).then(function(j){st.textContent=j.success?'Thanks! Your request was sent.':'Sorry, something went wrong. Please call '+f.dataset.phone+'.';if(j.success)f.reset()}).catch(function(){st.textContent='Sorry, something went wrong. Please call '+f.dataset.phone+'.'})})}})();