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
var preset=function(){var k=new URLSearchParams(location.search).get('ed');if(k&&$('rqE').querySelector('option[value="'+k.replace(/[^\w-]/g,'')+'"]'))$('rqE').value=k};
if($('rq')){
 var type=function(){var t=$('rqT').value;$('rqUp').hidden=t!=='update';$('rqM').required=t==='custom';$('rqM').placeholder=t==='custom'?'صف ما تحتاجه: تقرير، ميزة، ربط جهاز…':'ملاحظات (اختياري)'};
 var t0=new URLSearchParams(location.search).get('t');if(t0==='update'||t0==='custom')$('rqT').value=t0;$('rqT').onchange=type;type();preset();
 $('rq').onsubmit=function(e){e.preventDefault();var r=$('rqR'),b=$('rqG');b.disabled=true;say(r,'جارٍ الإرسال…');
  call({a:'req',t:$('rqT').value,name:$('rqN').value.trim(),phone:$('rqP').value.trim(),email:$('rqMail').value.trim(),shop:$('rqS').value.trim(),city:$('rqC').value.trim(),ed:$('rqE').value,ver:$('rqV').value.trim(),msg:$('rqM').value.trim()}).then(function(o){
   b.disabled=false;if(!o.ok)return say(r,o.err||DOWN,1);say(r,'✓ وصل طلبك، وسنتواصل معك على الرقم الذي كتبته.');
   if(/^https:\/\/drive\.google\.com\//.test(o.url||'')){var a=document.createElement('a');a.className='button';a.href=o.url;a.textContent='تنزيل النسخة التجريبية';r.appendChild(document.createElement('br'));r.appendChild(a)}
   $('rq').reset();type()}).catch(function(){b.disabled=false;say(r,DOWN,1)})}}

/* خدمة الطوارئ */
if($('sos')){
 var act=function(){$('sosW').hidden=$('sosA').value!=='wipe';$('sosOk').required=$('sosA').value==='wipe'};$('sosA').onchange=act;act();
 $('sos').onsubmit=function(e){e.preventDefault();var r=$('sosR'),b=$('sosG');b.disabled=true;say(r,'جارٍ التنفيذ…');
  call({a:'sos',email:$('sosE').value.trim(),code:$('sosC').value.trim(),act:$('sosA').value}).then(function(o){b.disabled=false;say(r,o.ok?'✓ '+o.msg:o.err||DOWN,!o.ok);if(o.ok)$('sosC').value=''}).catch(function(){b.disabled=false;say(r,DOWN,1)})}}

if(document.querySelector('[data-editions],[data-contact],#shots,#rqE'))call({a:'data'}).then(function(d){if(!d||d.err)return;editions(d);shots(d);contact(d)}).catch(function(){});
})();
