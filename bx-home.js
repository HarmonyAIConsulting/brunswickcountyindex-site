(function(){
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hov=matchMedia('(hover:hover)').matches,small=matchMedia('(max-width:700px)').matches,timer,raf,seen=[],pics;
var P=[['Ocean Isle Beach?','oib'],['Southport?','southport'],['Holden Beach?','holden'],['Bald Head Island?','baldhead'],['Brunswick County?','']];
function src(k){return k?'/media/home/town-'+k+(small?'-phone':'-wide')+'.webp':'/media/home/hero-'+(small?'phone':'wide')+'.webp'}
function hero(r){
 var h=r.querySelector('.bx-hero'),w=r.querySelector('[data-town]'),i=0,busy=0;clearInterval(timer);cancelAnimationFrame(raf);
 if(!h||calm)return;pics=h.querySelector('.bx-pics');var beam=h.querySelector('.bx-beam');
 var vis=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(h);
 timer=setInterval(function(){
  if(document.hidden||!vis||busy)return;busy=1;var t=P[i++%P.length],im=new Image();
  im.onerror=function(){busy=0};
  im.onload=function(){im.onload=null;(im.decode?im.decode().catch(function(){}):Promise.resolve()).then(function(){
   var n=document.createElement('picture');n.className='next';im.alt='';im.style.animation='none';n.appendChild(im);pics.appendChild(n);
   n.offsetWidth;n.classList.add('go');beam.classList.remove('go');beam.offsetWidth;beam.classList.add('go');
   setTimeout(function(){w.className='out';setTimeout(function(){w.textContent=t[0];w.className='in';w.offsetWidth;w.className=''},300)},650);
   setTimeout(function(){n.className='';while(pics.children.length>1)pics.removeChild(pics.firstChild);busy=0},2300)})};
  im.src=src(t[1])},5600);
 // gold light on the water
 var c=h.querySelector('.bx-glints'),x=c.getContext('2d'),G=[],W,H,d=Math.min(devicePixelRatio||1,2);
 function size(){W=h.clientWidth;H=h.clientHeight;c.width=W*d;c.height=H*d;x.scale(d,d);G=[];for(var k=0;k<(small?34:80);k++)G.push([Math.random()*W,H*(.18+Math.random()*.72),.6+Math.random()*1.9,Math.random()*6.3,.5+Math.random()*1.4,.1+Math.random()*.35])}
 size();addEventListener('resize',function(){if(h.clientWidth!==W)size()});
 (function draw(t){raf=requestAnimationFrame(draw);if(!vis||document.hidden||!t)return;x.clearRect(0,0,W,H);for(var k=0;k<G.length;k++){var g=G[k],a=Math.pow(Math.max(0,Math.sin(t/900*g[4]+g[3])),3)*.85;g[1]-=g[5]*.4;g[0]+=g[5]*.3;if(g[1]<H*.12){g[1]=H*.9;g[0]=Math.random()*W}x.fillStyle='rgba(255,226,150,'+a+')';x.beginPath();x.arc(g[0],g[1],g[2],0,6.3);x.fill()}})();
}
var tick=0,mx=0,my=0;
if(hov&&!calm)addEventListener('pointermove',function(e){if(scrollY>innerHeight)return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;onscroll()},{passive:true});
function onscroll(){if(tick||calm)return;tick=1;requestAnimationFrame(function(){tick=0;var y=scrollY,v=innerHeight;
 if(pics&&pics.isConnected&&y<v*1.2){var H=pics.parentNode;pics.style.transform='translate3d('+(mx*-14)+'px,'+(y*.28+my*-9)+'px,0) scale('+(1+y/v*.08)+')';H.querySelector('.bx-glints').style.transform='translate3d('+(mx*-34)+'px,'+(y*.12+my*-20)+'px,0)';var t=H.querySelector('.bx-w');t.style.transform='translate3d('+(mx*5)+'px,'+(y*-.05)+'px,0)'}
 seen.forEach(function(e){var b=e.getBoundingClientRect();if(b.bottom>0&&b.top<v)e.style.setProperty('--p',(((b.top+b.height/2)/v-.5)*-14).toFixed(2))})})}
addEventListener('scroll',onscroll,{passive:true});
function rise(r){
 if(calm||!('IntersectionObserver'in window))return;document.documentElement.classList.add('fx');
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('up');io.unobserve(e.target)}})},{rootMargin:'0px 0px -7% 0px'});
 [].forEach.call(r.querySelectorAll('.bx-pick h2,.bx-tiles>a,.bx-more,.bx-radar .bx-w>div,.bx-towns h2,.bx-groups>div,.bx-biz h2,.bx-feat>a,.bx-rows>li,.bx-join h2,.bx-plan,.bx-use li'),function(e){
  var s=e.parentNode.children,n=[].indexOf.call(s,e);e.style.setProperty('--d',small?n%2:n%4);e.setAttribute('data-rise','');io.observe(e)});
}
function tilt(r){[].forEach.call(r.querySelectorAll('.bx-tiles>a'),function(a){seen.push(a);if(!hov||calm)return;
 a.addEventListener('pointermove',function(e){var b=a.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;a.style.setProperty('--mx',x*100+'%');a.style.setProperty('--my',y*100+'%');a.style.setProperty('--rx',((x-.5)*9).toFixed(2));a.style.setProperty('--ry',((.5-y)*9).toFixed(2))});
 a.addEventListener('pointerleave',function(){a.style.setProperty('--rx',0);a.style.setProperty('--ry',0)})})}
function init(){[].forEach.call(document.querySelectorAll('[data-bx]'),function(r){
 if(r.dataset.ready)return;r.dataset.ready='1';seen=seen.filter(function(e){return e.isConnected});
 if(r.querySelector('.bx-hero'))hero(r);tilt(r);rise(r);onscroll();
 var s=r.querySelector('[data-street]');
 if(s&&!calm&&'IntersectionObserver'in window){s.classList.add('wait');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){s.classList.remove('wait');o.disconnect()}},{threshold:.4}).observe(s)}
})}
// on a phone, a tap on the map picks the closest town, so crowded dots still work
if(!hov)document.addEventListener('click',function(e){var m=e.isTrusted&&e.target.closest&&e.target.closest('.bx-map');if(!m)return;var best,bd=1e9;[].forEach.call(m.querySelectorAll('button'),function(b){var r=b.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY);if(d<bd){bd=d;best=b}});
 if(best&&best!==e.target.closest('button')){e.preventDefault();e.stopPropagation();best.click()}},true);
var SECT=[[/shrimp|seafood|restaurant|dinner|lunch|breakfast|brunch|pizza|food|eat\b|dining|coffee/i,'/restaurants'],[/bingo|trivia|event|festival|concert|market this|this weekend/i,'/events'],[/beach|surf|shell|pier/i,'/beaches'],[/hotel|motel|lodging|vacation|place to stay|airbnb/i,'/lodging'],[/plumb|roof|electric|hvac|air condition|heating|fence|fencing|gutter|landscap|contractor|handyman|paint/i,'/home-services'],[/doctor|urgent care|dentist|hospital|clinic/i,'/healthcare'],[/golf(?! cart)/i,'/golf'],[/golf cart/i,'/golf-cart-rentals'],[/fishing|charter|marina|boat ramp/i,'/fishing'],[/realtor|real estate|homes? for sale/i,'/real-estate'],[/church/i,'/faith'],[/school|library/i,'/education']];
document.addEventListener('submit',function(e){var f=e.target;if(!f.classList||!f.classList.contains('bx-find'))return;var q=f.q.value.trim();if(!q){e.preventDefault();return}
 for(var i=0;i<SECT.length;i++)if(SECT[i][0].test(q)){e.preventDefault();location.href=SECT[i][1];return}});
init();new MutationObserver(init).observe(document.getElementById('root')||document.body,{childList:true,subtree:true});
})();
