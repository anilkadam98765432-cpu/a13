(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
function p2(n){return (n<10?'0':'')+n;}function fmt(m){m=((Math.round(m)%1440)+1440)%1440;return p2(Math.floor(m/60))+':'+p2(m%60);}
function tick(){var d=new Date(),u=d.getUTCHours()*60+d.getUTCMinutes();if($('hv-clock'))$('hv-clock').textContent=fmt(u);var h=d.getHours(),m=d.getMinutes();if($('hv-h')){$('hv-h').style.transform='rotate('+((h%12)*30+m/2)+'deg)';$('hv-m').style.transform='rotate('+(m*6)+'deg)';}}tick();setInterval(tick,20000);
function gt(){var h=+$('gt-h').value,a=+$('gt-a').value,loc=+$('gt-t').value,diff=h-a,home=loc+diff*60;$('gt-tv').textContent=fmt(loc);$('gt-l').textContent=fmt(loc);$('gt-hm').textContent=fmt(home);
 var dd=Math.abs(diff),dh=Math.floor(dd),dm=Math.round((dd-dh)*60);$('gt-df').textContent=(diff===0?'Same time':(diff>0?'Home +':'Home −')+dh+'h'+(dm?' '+dm+'m':''));
 var lh=loc/60;$('gt-hh').style.transform='rotate('+((lh%12)*30)+'deg)';$('gt-mm').style.transform='rotate('+((loc%60)*6)+'deg)';var hh=(((home/60)%24)+24)%24;$('gt-gg').style.transform='rotate('+(hh*15)+'deg)';$('gt-bz').style.transform='rotate('+(-diff*15)+'deg)';
 var hn=$('gt-h').options[$('gt-h').selectedIndex].text.split(' (')[0],an=$('gt-a').options[$('gt-a').selectedIndex].text.split(' (')[0];
 $('gt-o').innerHTML='<li>Set the hour and minute hands to '+an+' time, '+fmt(loc)+'.</li><li>Point the 24-hour hand to '+fmt(home)+' for '+hn+'.</li><li>'+(diff===0?'No bezel turn needed: both places share the same time.':'For a third zone, turn the 24-hour bezel '+dd+' hours '+(diff>0?'anticlockwise':'clockwise')+'.')+'</li>'+((dd%1)?'<li>Half-hour offset: read the 24-hour hand half-way between markers.</li>':'');}
if($('gt-h')){['gt-h','gt-a','gt-t'].forEach(function(i){$(i).addEventListener('input',gt);});$('gt-now').addEventListener('click',function(){var d=new Date(),u=d.getUTCHours()*60+d.getUTCMinutes(),v=((u+(+$('gt-a').value)*60)%1440+1440)%1440;$('gt-t').value=Math.round(v/15)*15;gt();});gt();}
var ACT=[["Rain and hand washing", 0], ["Showering", 2], ["Swimming", 2], ["Snorkelling", 3], ["Scuba diving", 4], ["Hot tub or sauna", 9]],R=2;function wr(){var c=$('wr-c').checked,s=$('wr-s').checked,eff=R-(c?0:3);$('wr-lv').style.height=(20+R*18)+'%';
 $('wr-o').innerHTML=ACT.map(function(a){var need=a[1],cls,lab;if(need>=9){cls='no';lab='Avoid';}else if(eff>=need){cls='ok';lab='Safe';}else if(eff>=need-1){cls='cau';lab='Caution';}else{cls='no';lab='Avoid';}return '<li class="'+cls+'"><span>'+a[0]+'</span><b>'+lab+'</b></li>';}).join('');
 $('wr-x').textContent=!c?'With the crown pulled out, even a splash can let water in. Push or screw it fully home first.':R>=4?'A diver’s rating is built for depth, but heat and steam still harm gaskets.':R<=1?'Treat this watch as splash resistant only. Take it off before swimming.':(s?'Good habits: rinse in fresh water after the sea or pool.':'An annual pressure test keeps this rating honest as gaskets age.');}
if($('wr-r')){all('#wr-r button').forEach(function(b){b.addEventListener('click',function(){R=+b.dataset.r;all('#wr-r button').forEach(function(x){x.classList.toggle('on',x===b);});wr();});});$('wr-c').addEventListener('change',wr);$('wr-s').addEventListener('change',wr);wr();}
})();
