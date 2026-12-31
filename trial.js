/* كِنان — النسخة التجريبية: بعد موافقة المطوّر يسلّم الخادم ملف الإصدار ورقم الشركة وتاريخ أول تنزيل، وهنا تُضاف إليه شركة فارغة باسم المحل.
   رقم الشركة خاص بالطلب فلا يفتح ترخيص نسخة غيرها، والتاريخ ثابت فإعادة التنزيل لا تجدد الأسبوع.
   الصيغة هي صيغة ملف الشركة نفسها (pack.rs): [البرنامج][الحمولة][طولها 8 بايت][KINANPK1]. لا كلمات ولا مفاتيح توقيع هنا. */
(function(){
var enc=new TextEncoder();
var b64=function(u){var s='';for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
var hex=function(u){return Array.prototype.map.call(u,function(x){return('0'+x.toString(16)).slice(-2)}).join('')};
var rnd=function(n){return crypto.getRandomValues(new Uint8Array(n))};
var pipe=function(data,t){return new Response(new Blob([data]).stream().pipeThrough(t)).arrayBuffer().then(function(b){return new Uint8Array(b)})};
var gz=function(s){return pipe(enc.encode(s),new CompressionStream('gzip'))};
var clean=function(s){return String(s||'').replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim().slice(0,60).trim()};
async function seal(raw,plain){var n=rnd(12),k=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt']);
 var c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:n},k,plain)),o=new Uint8Array(12+c.length);o.set(n);o.set(c,12);return o}
/* حمولة شركة جديدة: defUsers يمنع إنشاء الحسابات الجاهزة، فيُنشئ الزبون حساب المالك بكلمته عند أول فتح */
async function payload(ed,name,id,t){
 var key=rnd(32),iso=new Date().toISOString();
 var db={meta:{ver:4,app:'KINAN',created:iso,dataId:hex(rnd(12)),simple:true,defUsers:1,defaultsScanned:1,trial:t},users:[]};
 var body=await seal(key,await gz(JSON.stringify({db:db,kv:{edition:ed,trial:t},dz:{}})));
 var lock={u:null,p:b64(key),d:[b64(rnd(16)),b64(rnd(60))],r:null,e:null};
 return gz(JSON.stringify({v:1,id:id,name:name,created:iso,ed:ed,lock:lock,body:b64(body)}))}
function join(base,p){var tail=new Uint8Array(16);new DataView(tail.buffer).setUint32(0,p.length,true);tail.set(enc.encode('KINANPK1'),8);return[base,p,tail]}
var unb64=function(t){var b=atob(t),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
/* o: رد الخادم بعد الموافقة {z,ed,shop,cid,day} */
window.kinanTrial={
 ok:function(){return typeof CompressionStream==='function'&&typeof DecompressionStream==='function'&&!!(window.crypto&&crypto.subtle)},
 make:async function(o){var b=await pipe(unb64(o.z),new DecompressionStream('gzip'));if(b[0]!==77||b[1]!==90||b.length<1e5)throw new Error('file');
  var name=clean(o.shop)||'نسخة تجريبية';
  return{name:'Kinan_'+name.replace(/[\\\/:*?"<>|.]+/g,' ').trim().replace(/\s+/g,'_')+'.exe',blob:new Blob(join(b,await payload(o.ed,name,o.cid,o.day)),{type:'application/octet-stream'})}}};
})();
