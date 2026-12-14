(function(){var d=document,R=d.documentElement;
var tb=d.querySelector('.theme');function setT(t){R.dataset.theme=t;try{localStorage.setItem('gc-theme',t)}catch(e){}if(tb)tb.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');d.querySelector('meta[name=theme-color]').content=t==='dark'?'#0d1210':'#f7f3ec'}
if(tb){setT(R.dataset.theme);tb.addEventListener('click',function(){setT(R.dataset.theme==='dark'?'light':'dark')})}
var m=d.querySelector('.menu'),l=d.querySelector('.links');if(m)m.addEventListener('click',function(){var o=l.classList.toggle('open');m.setAttribute('aria-expanded',o)});
var p=d.querySelector('.prog');addEventListener('scroll',function(){var h=R.scrollHeight-innerHeight;p.style.transform='scaleX('+(h>0?scrollY/h:0)+')'},{passive:true});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12});
d.querySelectorAll('.stats [data-count]').forEach(count);d.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
function count(el){var to=parseFloat(el.dataset.count),dec=(el.dataset.count.split('.')[1]||'').length,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1200),e=1-Math.pow(1-k,3);el.textContent=(to*e).toFixed(dec);if(k<1)requestAnimationFrame(f)})(t0)}
d.querySelectorAll('.ba').forEach(function(b){var i=b.querySelector('input');i.addEventListener('input',function(){b.style.setProperty('--pos',i.value+'%')})});
var lb=d.querySelector('dialog.lb');if(lb){var items=[].slice.call(d.querySelectorAll('.gal button')),cur=0,im=lb.querySelector('img'),cp=lb.querySelector('.lbcap');
 function show(n){cur=(n+items.length)%items.length;var b=items[cur],src=b.querySelector('img');im.src=src.src;im.alt=src.alt;cp.textContent=b.dataset.cap+' (placeholder illustration)'}
 items.forEach(function(b,n){b.addEventListener('click',function(){show(n);lb.showModal()})});
 lb.querySelector('.prev').onclick=function(){show(cur-1)};lb.querySelector('.next').onclick=function(){show(cur+1)};lb.querySelector('.close').onclick=function(){lb.close()};
 lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)})}
var es=d.querySelector('[data-estimator]');if(es){var RATES={wood:[20,50,'Wood'],chain:[9,30,'Chain link'],barb:[3,6,'Barbed wire']},REM=[10,20],out=es.querySelector('.big'),br=es.querySelector('.breakdown'),len=es.querySelector('#len'),lo=es.querySelector('#lenout'),last=[0,0];
 function fmt(n){return '$'+Math.round(n).toLocaleString('en-US')}
 function calc(){var t=es.querySelector('input[name=type]:checked').value,L=+len.value,r=RATES[t],rm=es.querySelector('#rem').checked,g=+es.querySelector('#gates').value||0;lo.textContent=L+' ft';
  var a=L*r[0]+(rm?L*REM[0]:0),b=L*r[1]+(rm?L*REM[1]:0),s0=last.slice(),t0=performance.now();last=[a,b];
  (function f(tt){var k=Math.min(1,(tt-t0)/450),e=1-Math.pow(1-k,3);out.textContent=fmt(s0[0]+(a-s0[0])*e)+' – '+fmt(s0[1]+(b-s0[1])*e);if(k<1)requestAnimationFrame(f)})(t0);
  br.innerHTML='<li>'+r[2]+': $'+r[0]+'–$'+r[1]+' per linear foot × '+L+' ft</li>'+(rm?'<li>Old fence removal: $10–$20 per linear foot × '+L+' ft</li>':'')+(g?'<li>'+g+' gate'+(g>1?'s':'')+': not included in this example, priced on a real quote</li>':'');
  es.querySelector('.send').href='contact.html?type='+encodeURIComponent(r[2])+'&len='+L+'&remove='+(rm?'yes':'no')+'&gates='+g}
 es.addEventListener('input',calc);calc()}
var f=d.querySelector('form[data-form]');if(f){var q=new URLSearchParams(location.search);if(q.get('len')){f.elements.feet.value=q.get('len');var ty=q.get('type');[].forEach.call(f.fence_type.options,function(o){if(o.text===ty)o.selected=true});f.message.value='From the online estimator: '+ty+', about '+q.get('len')+' ft, remove old fence: '+q.get('remove')+', gates: '+q.get('gates')+'.\n'}
 var st=f.querySelector('.status');f.addEventListener('submit',function(e){e.preventDefault();var x=new FormData(f);
 if(String(x.get('access_key')).indexOf('REPLACE')===0){var body='Name: '+x.get('name')+'\nPhone: '+x.get('phone')+'\nEmail: '+x.get('email')+'\nFence type: '+x.get('fence_type')+'\nApprox. length: '+x.get('feet')+'\n\n'+x.get('message');st.className='status show';st.innerHTML='<b>Demo mode:</b> this form is not connected to a form service yet, so nothing was sent. <a href="mailto:Gcfencing.970@gmail.com?subject='+encodeURIComponent('Fence estimate request')+'&body='+encodeURIComponent(body)+'">Email these details to G&amp;C instead</a> or call <a href="tel:+19703092041">(970) 309-2041</a>.';return}
 st.className='status show';st.textContent='Sending...';fetch('https://api.web3forms.com/submit',{method:'POST',body:x}).then(function(r){return r.json()}).then(function(j){st.textContent=j.success?'Thanks! Your request was sent.':'Sorry, something went wrong. Please call (970) 309-2041.';if(j.success)f.reset()}).catch(function(){st.textContent='Sorry, something went wrong. Please call (970) 309-2041.'})})}
})();