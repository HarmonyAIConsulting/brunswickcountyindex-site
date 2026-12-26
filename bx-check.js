/* Free AI Visibility Check: sends the form to Harmony. The subject line starts the follow-up emails. */
(function(){
var css='.bx-more{border:1.5px solid #C9D7E8;border-radius:12px;padding:14px 18px;background:#fff}.bx-more summary{cursor:pointer;font:600 17px Inter,sans-serif;color:#001B3D;min-height:32px}form[aria-label="Add your business listing form"] ::placeholder{color:#6B7C93;opacity:1;font-weight:400}.bx-need{margin:0;font:600 17px/1.5 Inter,sans-serif;color:#9A2B12}'+
'.bx-ck{max-width:36rem;margin:0 auto;background:#0B1D3A;color:#fff;border-radius:14px;padding:26px 22px;text-align:left}.bx-ck h3{font:700 24px/1.2 Cinzel,Georgia,serif;margin:0 0 8px;color:#fff}.bx-ck p{margin:0;font-size:17px;line-height:1.5;color:#DCE7F4}.bx-ck .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.bx-ck input{flex:1 1 180px;min-width:0;height:54px;border:0;border-radius:8px;padding:0 14px;font:500 17px Inter,sans-serif;color:#0C2546;background:#fff}.bx-ck button{flex:1 1 210px;min-height:54px;border:0;border-radius:8px;background:#E4B13F;color:#1b1302;font:700 17px Inter,sans-serif;cursor:pointer}.bx-ck button[disabled]{opacity:.65}.bx-ck .bad{display:none;color:#FFD27A;margin-top:12px}.bx-ck[data-state=bad] .bad{display:block}.bx-ck .ok,.bx-ck[data-state=ok] .ask{display:none}.bx-ck[data-state=ok] .ok{display:block}'+
'.bx-band{background:#0B1D3A;color:#fff;padding:60px 20px}.bx-band>div{max-width:760px;margin:auto}.bx-band>div h2{font:700 clamp(28px,6vw,40px)/1.15 Cinzel,Georgia,serif;margin:0;color:#fff}.bx-band>div p{font-size:18px;line-height:1.55;margin:14px 0 24px!important;color:#DCE7F4;max-width:60ch}.bx-band a{display:inline-flex;align-items:center;min-height:54px;padding:0 26px;border-radius:8px;background:#E4B13F;color:#1b1302!important;font-weight:700;font-size:17px;text-decoration:none;margin:0 18px 10px 0;transition:transform .2s,box-shadow .2s}.bx-band a:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.35)}.bx-band a.t{background:none;color:#fff!important;padding:0;text-decoration:underline;text-underline-offset:5px}.bx-band a.t:hover{transform:none;box-shadow:none;color:#E4B13F!important}.bx-ck :focus-visible,.bx-band a:focus-visible{outline:3px solid #10B6B8;outline-offset:3px}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
window.bxCheck=function(form,known){
  var d={access_key:'36f72423-3c07-497b-bf8d-ca6165550dc8',subject:'Free AI Visibility Check request',from_name:'Brunswick County Index website',source:'Brunswick County Index',page:location.pathname},f=new FormData(form),b=form.querySelector('button[type=submit]');
  if(f.get('botcheck'))return;
  Object.keys(known||{}).forEach(function(k){if(known[k])d[k]=String(known[k])});
  f.forEach(function(v,k){if(k!=='botcheck'&&String(v).trim())d[k]=String(v).trim()});
  if(d.trade){d.message='Trade: '+d.trade+(d.website?'. Website: '+d.website:'')}
  form.removeAttribute('data-state');b.disabled=true;
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(j){if(!j||j.success!==true)throw 0;form.setAttribute('data-state','ok');var o=form.querySelector('.ok');if(o){o.setAttribute('tabindex','-1');o.focus()}}).catch(function(){form.setAttribute('data-state','bad')}).then(function(){b.disabled=false});
};
})();
/* Visitor counter: Cloudflare Web Analytics. Free, no cookies. Off for anyone who pressed Decline. */
(function(){
  var T='c3a1083955e34df384c0038bf53fbb1e';if(!T)return;
  try{if(localStorage.getItem('bci_analytics_consent')==='denied')return}catch(e){}
  var s=document.createElement('script');s.type='module';s.src='https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon',JSON.stringify({token:T}));document.head.appendChild(s);
})();
