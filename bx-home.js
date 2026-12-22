(function(){
var T=['Southport?','Calabash?','Ocean Isle Beach?','Leland?','Shallotte?','Oak Island?','Holden Beach?','Sunset Beach?','Bald Head Island?','Brunswick County?'];
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,timer;
function init(){
 var r=document.querySelector('[data-bx]');if(!r||r.dataset.ready)return;r.dataset.ready='1';
 var w=r.querySelector('[data-town]'),i=0;clearInterval(timer);
 if(w&&!calm)timer=setInterval(function(){if(document.hidden)return;w.className='out';setTimeout(function(){w.textContent=T[i++%T.length];w.className='in';w.offsetWidth;w.className=''},300)},2600);
 var s=r.querySelector('[data-street]');
 if(s&&!calm&&'IntersectionObserver'in window){s.classList.add('wait');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){s.classList.remove('wait');o.disconnect()}},{threshold:.4}).observe(s)}
}
var SECT=[[/shrimp|seafood|restaurant|dinner|lunch|breakfast|brunch|pizza|food|eat\b|dining|coffee/i,'/restaurants'],[/bingo|trivia|event|festival|concert|market this|this weekend/i,'/events'],[/beach|surf|shell|pier/i,'/beaches'],[/hotel|motel|lodging|vacation|place to stay|airbnb/i,'/lodging'],[/plumb|roof|electric|hvac|air condition|heating|fence|fencing|gutter|landscap|contractor|handyman|paint/i,'/home-services'],[/doctor|urgent care|dentist|hospital|clinic/i,'/healthcare'],[/golf(?! cart)/i,'/golf'],[/golf cart/i,'/golf-cart-rentals'],[/fishing|charter|marina|boat ramp/i,'/fishing'],[/realtor|real estate|homes? for sale/i,'/real-estate'],[/church/i,'/faith'],[/school|library/i,'/education']];
document.addEventListener('submit',function(e){var f=e.target;if(!f.classList||!f.classList.contains('bx-find'))return;var q=f.q.value.trim();if(!q){e.preventDefault();return}
 for(var i=0;i<SECT.length;i++)if(SECT[i][0].test(q)){e.preventDefault();location.href=SECT[i][1];return}});
init();new MutationObserver(init).observe(document.getElementById('root')||document.body,{childList:true,subtree:true});
})();
