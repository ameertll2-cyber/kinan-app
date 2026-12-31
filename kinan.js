/* كِنان — الصلة بين صفحات الموقع وخادم كِنان: المحتوى يُدار من المولّد ← «الإدارة» ← «محتوى الموقع».
   إن تعذّر الخادم بقيت الصفحة بمحتواها المكتوب فيها. */
(function(){
var U='https://script.google.com/macros/s/AKfycbz7WnQUeHsWeIeaF8zmBgQG4VScwwuKlcmDeW1lp379_5nbNBpMaUQcrYN5tCw5kF4bhw/exec';
var $=function(i){return document.getElementById(i)};
var esc=function(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var call=function(b){return fetch(U,{method:'POST',body:JSON.stringify(b)}).then(function(r){return r.json()})};
var pic=function(id,w){return 'https://drive.google.com/thumbnail?id='+encodeURIComponent(id)+'&sz=w'+w};
var say=function(e,t,bad){e.className='res '+(bad?'bad':'good');e.textContent=t};
var DOWN='تعذّر الاتصال بخدمة كِنان. تأكد من الإنترنت وأعد المحاولة، أو راسلنا على ameertll2@gmail.com';

/* الإصدارات: تحديث الاسم والوصف، وإخفاء الموقوف، وإضافة ما عُلّم له «بطاقة إضافية» */
function editions(d){
 document.querySelectorAll('[data-editions]').forEach(function(box){
  (d.hide||[]).forEach(function(k){var a=box.querySelector('a[href="./edition-'+k+'.html"]');if(a)a.closest('article').hidden=true});
  (d.eds||[]).forEach(function(e){var a=box.querySelector('a[href="./edition-'+e.k+'.html"]'),c=a&&a.closest('article');
   if(c){c.querySelector('h3').textContent=e.name;if(e.desc)c.querySelector('p').textContent=e.desc;return}
   if(!e.card)return;c=document.createElement('article');c.className='card edition';
   c.innerHTML='<h3>'+esc(e.name)+'</h3><p>'+esc(e.desc)+'</p><a class="button" href="./request.html?ed='+encodeURIComponent(e.k)+'">اطلب تجربة</a>';box.appendChild(c)})});
 var s=$('rqE');if(s){(d.hide||[]).forEach(function(k){var o=s.querySelector('option[value="'+k+'"]');if(o)o.remove()});
  (d.eds||[]).forEach(function(e){var o=s.querySelector('option[value="'+e.k+'"]');if(!o){if(!e.card)return;o=document.createElement('option');o.value=e.k;s.appendChild(o)}o.textContent=e.name});preset()}
}
function shots(d){var b=$('shots');if(!b||!d.pics||!d.pics.length)return;
 b.innerHTML=d.pics.map(function(p){return '<figure><a href="'+pic(p.id,1600)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+pic(p.id,800)+'" alt="'+esc(p.t)+'"></a><figcaption><b>'+esc(p.t)+'</b>'+esc(p.d)+'</figcaption></figure>'}).join('');
 b.querySelectorAll('img').forEach(function(i){i.onerror=function(){i.closest('figure').remove()}})}
function contact(d){var L=d.links||{},h='';
 if(L['واتساب'])h+='<a class="button" target="_blank" rel="noopener" href="https://wa.me/'+String(L['واتساب']).replace(/\D/g,'')+'">واتساب</a> ';
 if(L['هاتف'])h+='<a class="button" href="tel:'+esc(String(L['هاتف']).replace(/[^\d+]/g,''))+'">اتصال: <span dir="ltr">'+esc(L['هاتف'])+'</span></a> ';
 if(L['تلغرام'])h+='<a class="button" target="_blank" rel="noopener" href="https://t.me/'+encodeURIComponent(String(L['تلغرام']).replace(/^@/,''))+'">تلغرام</a> ';
 if(/^https:\/\//.test(L['فيسبوك']||''))h+='<a class="button" target="_blank" rel="noopener" href="'+esc(L['فيسبوك'])+'">فيسبوك</a>';
 document.querySelectorAll('[data-contact]').forEach(function(e){e.innerHTML=h});
 if(L['البريد الظاهر'])document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){if(a.textContent.indexOf('@')>0)a.textContent=L['البريد الظاهر'];a.href='mailto:'+L['البريد الظاهر']})}

/* نموذج الطلب */
var trialOn=function(){};var preset=function(){var k=new URLSearchParams(location.search).get('ed');if(k&&$('rqE').querySelector('option[value="'+k.replace(/[^\w-]/g,'')+'"]'))$('rqE').value=k};
if($('rq')){
 var TR=false,type=function(){var t=$('rqT').value,tr=TR&&t==='trial';['rqPw','rqBw','rqHow'].forEach(function(i){$(i).hidden=!tr});['rqPass','rqB','rqS','rqMail','rqE'].forEach(function(i){$(i).required=tr});$('rqMailT').textContent=tr?'البريد (به تدخل لتنزيل نسختك)':'البريد (بريد الترخيص عند طلب تحديث)';$('rqUp').hidden=t!=='update';$('rqM').required=t==='custom';$('rqM').placeholder=t==='custom'?'صف ما تحتاجه: تقرير، ميزة، ربط جهاز…':'ملاحظات (اختياري)'};
 var t0=new URLSearchParams(location.search).get('t');if(t0==='update'||t0==='custom')$('rqT').value=t0;$('rqT').onchange=type;type();preset();
 /* التسجيل وموافقة المطوّر يظهران حين يدعمهما الخادم */
 trialOn=function(){TR=true;type()};
 $('rq').onsubmit=function(e){e.preventDefault();var r=$('rqR'),b=$('rqG');b.disabled=true;say(r,'جارٍ الإرسال…');
  call({a:'req',t:$('rqT').value,name:$('rqN').value.trim(),phone:$('rqP').value.trim(),email:$('rqMail').value.trim(),shop:$('rqS').value.trim(),city:$('rqC').value.trim(),ed:$('rqE').value,ver:$('rqV').value.trim(),msg:$('rqM').value.trim(),pass:TR&&$('rqT').value==='trial'?$('rqPass').value:undefined,biz:$('rqB').value.trim()}).then(function(o){
   b.disabled=false;if(!o.ok)return say(r,o.err||DOWN,1);say(r,o.wait?'✓ سُجّل طلبك وينتظر موافقة المطوّر. تصلك رسالة على بريدك، ثم تنزّل نسختك من ':'✓ وصل طلبك، وسنتواصل معك على الرقم الذي كتبته.');
   if(o.wait){var a=document.createElement('a');a.href='./trial.html';a.textContent='نسختي التجريبية';r.appendChild(a)}
   $('rq').reset();type()}).catch(function(){b.disabled=false;say(r,DOWN,1)})}}

/* نسختي التجريبية: الدخول وحال الطلب، والتنزيل بعد الموافقة */
if($('tl')){var ST={wait:'ينتظر موافقة المطوّر',ok:'تمت الموافقة',no:'لم تتم الموافقة'},dm=function(d){return String(d).slice(0,10).split('-').reverse().join('/')};
 var auth=function(x){return Object.assign({a:'trial',email:$('tlE').value.trim(),pass:$('tlP').value},x)};
 var list=function(o){$('tlO').innerHTML='<div class="grid" style="margin-top:14px">'+o.L.map(function(x){return '<article class="card"><h3>'+esc(x.name)+'</h3><p>'+esc(x.shop)+'<br>طلب بتاريخ '+esc(dm(x.at))+'<br><b>'+(x.over?'انتهى أسبوع التجربة':ST[x.st])+'</b>'+(x.end&&!x.over?'<br>آخر يوم في التجربة '+esc(dm(x.end)):'')+'</p>'+(x.st==='ok'&&!x.over?x.has?'<button class="button" type="button" data-id="'+esc(x.id)+'">تنزيل النسخة</button><div class="res" role="status" aria-live="polite"></div>':'<p>الملف قيد التجهيز، عُد بعد قليل.</p>':'')+'</article>'}).join('')+'</div>';
  $('tlO').querySelectorAll('button').forEach(function(b){b.onclick=function(){var r=b.nextElementSibling;
   if(!window.kinanTrial||!kinanTrial.ok())return say(r,'متصفحك قديم. افتح الصفحة من Chrome أو Edge حديث.',1);
   b.disabled=true;say(r,'جارٍ التجهيز، قد يستغرق دقيقة…');
   call(auth({get:b.dataset.id})).then(function(o){if(!o.ok)throw{t:o.err};return kinanTrial.make(o)}).then(function(f){var a=document.createElement('a');a.href=URL.createObjectURL(f.blob);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4);b.disabled=false;say(r,'✓ نُزّل الملف: '+f.name)}).catch(function(e){b.disabled=false;say(r,e&&e.t||DOWN,1)})}})};
 $('tl').onsubmit=function(e){e.preventDefault();var r=$('tlR'),b=$('tlG');b.disabled=true;say(r,'جارٍ الدخول…');$('tlO').innerHTML='';
  call(auth()).then(function(o){b.disabled=false;if(!o.L)return say(r,o.err&&o.err.length<120?o.err:DOWN,1);say(r,'');list(o)}).catch(function(){b.disabled=false;say(r,DOWN,1)})}}

/* خدمة الطوارئ */
if($('sos')){
 var act=function(){$('sosW').hidden=$('sosA').value!=='wipe';$('sosOk').required=$('sosA').value==='wipe'};$('sosA').onchange=act;act();
 $('sos').onsubmit=function(e){e.preventDefault();var r=$('sosR'),b=$('sosG');b.disabled=true;say(r,'جارٍ التنفيذ…');
  call({a:'sos',email:$('sosE').value.trim(),code:$('sosC').value.trim(),act:$('sosA').value}).then(function(o){b.disabled=false;say(r,o.ok?'✓ '+o.msg:o.err||DOWN,!o.ok);if(o.ok)$('sosC').value=''}).catch(function(){b.disabled=false;say(r,DOWN,1)})}}

if(document.querySelector('[data-editions],[data-contact],#shots,#rqE'))call({a:'data'}).then(function(d){if(!d||d.err)return;editions(d);shots(d);contact(d);if(d.tr)trialOn()}).catch(function(){});
})();
