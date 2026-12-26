const $=id=>document.getElementById(id);
let atHome=true;
function go(id,push=true){
 document.querySelectorAll('.page').forEach(p=>p.classList.remove('show'));
 $(id).classList.add('show');
 document.querySelectorAll('nav div').forEach(n=>n.classList.remove('active'));
 let n=$('nav-'+id);if(n)n.classList.add('active');
 window.scrollTo(0,0);
 if(push){
  if(atHome&&id!='homePage')history.pushState({},'','#'+id);
  else history.replaceState({},'','#'+id);
 }
 atHome=(id=='homePage');
}
window.onpopstate=()=>{$('ayaBox').classList.remove('show');go('homePage',false)};
history.replaceState({},'','#home');

const azkarData={
morning:{title:'أذكار الصباح 🌅',list:[
["أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",1],
["اللهم بك أصبحنا، وبك أمسينا، وبك نحيا، وبك نموت، وإليك النشور",1],
["سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي، وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت",1],
["رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً",3],
["بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم",3],
["سبحان الله وبحمده",100],
["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",10],
["أستغفر الله وأتوب إليه",100]]},
evening:{title:'أذكار المساء 🌙',list:[
["أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",1],
["اللهم بك أمسينا، وبك أصبحنا، وبك نحيا، وبك نموت، وإليك المصير",1],
["سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي، وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت",1],
["رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً",3],
["بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم",3],
["أعوذ بكلمات الله التامات من شر ما خلق",3],
["سبحان الله وبحمده",100],
["أستغفر الله وأتوب إليه",100]]},
prayer:{title:'أذكار بعد الصلاة 🕌',list:[
["أستغفر الله",3],
["اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام",1],
["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، اللهم لا مانع لما أعطيت، ولا معطي لما منعت، ولا ينفع ذا الجد منك الجد",1],
["سبحان الله",33],["الحمد لله",33],["الله أكبر",33],
["لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",1]]}};

function openAzkar(type){
 $('azkarTitle').innerText=azkarData[type].title;
 document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('on'));
 $('tab-'+type).classList.add('on');
 $('azkarList').innerHTML=azkarData[type].list.map(z=>
 `<div class="zekr" onclick="tapZekr(this)"><p>${z[0]}</p><div class="count" data-left="${z[1]}">${z[1]}</div></div>`).join('');
 updateProgress();go('azkarPage');
}
function tapZekr(el){
 let c=el.querySelector('.count'),left=Number(c.dataset.left);
 if(left<=0)return;
 left--;c.dataset.left=left;
 c.innerText=left==0?'تم بحمد الله ✓':left;
 if(left==0)el.classList.add('done');
 if(navigator.vibrate)navigator.vibrate(30);
 updateProgress();
}
function updateProgress(){
 let all=document.querySelectorAll('.zekr').length;
 let done=document.querySelectorAll('.zekr.done').length;
 $('progressBar').style.width=(all?done/all*100:0)+'%';
 $('progressText').innerText=done==all&&all?'خلصت الأذكار كلها، تقبل الله 🤲':'خلصت '+done+' من '+all;
}
function openAya(){
 $('ayaBox').classList.add('show');
 if(atHome){history.pushState({},'','#aya');atHome=false}
 else history.replaceState({},'','#aya');
}
function closeAya(){
 if(!$('ayaBox').classList.contains('show'))return;
 $('ayaBox').classList.remove('show');go('homePage');
}

const tasbeehList=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','اللهم صلِّ على محمد','سبحان الله وبحمده'];
let tIndex=Number(localStorage.getItem('tIndex')||0);
let tTarget=Number(localStorage.getItem('tTarget')||33);
let tCounts={};
try{tCounts=JSON.parse(localStorage.getItem('tCounts')||'{}')}catch(e){tCounts={}}
function saveT(){
 localStorage.setItem('tIndex',tIndex);
 localStorage.setItem('tTarget',tTarget);
 localStorage.setItem('tCounts',JSON.stringify(tCounts));
}
function renderT(){
 $('zekrChips').innerHTML=tasbeehList.map((z,i)=>
 `<button class="${i==tIndex?'on':''}" onclick="setZekr(${i})">${z}</button>`).join('');
 let c=tCounts[tIndex]||0;
 $('tasbeehName').innerText=tasbeehList[tIndex];
 $('tasbeehCount').innerText=c;
 $('tasbeehTarget').innerText=tTarget?'من '+tTarget:'دوس على الدايرة وسبّح';
 $('tasbeehCircle').style.setProperty('--p',(tTarget?Math.min(100,c/tTarget*100):0)+'%');
 [33,100,0].forEach(t=>$('target-'+t).className=(t==tTarget?'on':''));
}
function setZekr(i){tIndex=i;$('tasbeehMsg').innerText='';saveT();renderT()}
function setTarget(t){tTarget=t;$('tasbeehMsg').innerText='';saveT();renderT()}
function tapTasbeeh(){
 let c=(tCounts[tIndex]||0)+1;
 tCounts[tIndex]=c;
 if(navigator.vibrate)navigator.vibrate(25);
 if(tTarget&&c==tTarget){
  $('tasbeehMsg').innerText='تم بحمد الله، تقبل الله 🤲';
  if(navigator.vibrate)navigator.vibrate([100,60,100]);
 }else if(tTarget&&c>tTarget)$('tasbeehMsg').innerText='زودت عن الهدف، ربنا يباركلك 🤲';
 else $('tasbeehMsg').innerText='';
 saveT();renderT();
}
function resetTasbeeh(){tCounts[tIndex]=0;$('tasbeehMsg').innerText='';saveT();renderT()}
renderT();

let adhanOn=localStorage.getItem('adhanOn')=='1',adhanPlayed=false;
function updateAdhanBtn(){
 $('adhanBtn').className=adhanOn?'on':'';
 $('adhanBtn').innerText=adhanOn?'🔊 صوت الأذان مفعّل':'🔇 تفعيل صوت الأذان';
 $('adhanBtn2').innerText=adhanOn?'🔊 صوت الأذان مفعّل، دوس للإيقاف':'🔇 تفعيل صوت الأذان';
}
function toggleAdhan(){
 let a=$('adhanAudio');
 if(adhanOn){adhanOn=false;a.pause();a.currentTime=0}
 else{
  adhanOn=true;
  a.play().then(()=>setTimeout(()=>{a.pause();a.currentTime=0},1500))
  .catch(()=>alert('مش لاقي ملف صوت الأذان'));
 }
 localStorage.setItem('adhanOn',adhanOn?'1':'0');updateAdhanBtn();
}
function testAdhan(){
 let a=$('adhanAudio');a.currentTime=0;
 a.play().catch(()=>alert('مش لاقي ملف صوت الأذان'));
}
updateAdhanBtn();

$('hijri').innerText=new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(new Date());
$('greg').innerText=new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
$('prayerDate').innerText=$('greg').innerText+' | '+$('hijri').innerText;

let savedCity=localStorage.getItem('city');
if(savedCity&&savedCity.includes('|'))$('citySelect').value=savedCity;
$('methodSelect').value=localStorage.getItem('method')||'4';
function setCityLabel(n){$('cityName').innerText=n;$('prayerCity').innerText=n}
function saveSettings(){
 localStorage.setItem('city',$('citySelect').value);
 localStorage.setItem('method',$('methodSelect').value);
 adhanPlayed=false;startPrayer();
 alert('اتحفظت الإعدادات ✓');
}
$('citySelect').addEventListener('change',saveSettings);
$('methodSelect').addEventListener('change',saveSettings);

const prayerNames={Fajr:['الفجر','🌙'],Sunrise:['الشروق','🌅'],Dhuhr:['الظهر','☀️'],Asr:['العصر','🌤️'],Maghrib:['المغرب','🌇'],Isha:['العشاء','🌙']};
let nextPrayer=null,prevTime=null;
function fmt(t){
 let [h,m]=t.split(':').map(Number),ap=h>=12?'م':'ص';
 return (h%12||12)+':'+String(m).padStart(2,'0')+' '+ap;
}
function showTimes(t){
 let now=new Date();nextPrayer=null;let prev=null;
 $('times').innerHTML=Object.keys(prayerNames).map(k=>{
  let [h,m]=t[k].split(':').map(Number),d=new Date();
  d.setHours(h,m,0);
  let isNext=false;
  if(d<=now)prev=d;
  if(!nextPrayer&&d>now&&k!='Sunrise'){nextPrayer={k:k,d:d};isNext=true}
  return `<div class="${isNext?'now':''}"><span>${prayerNames[k][1]}</span>${prayerNames[k][0]}<b>${fmt(t[k])}</b></div>`;
 }).join('');
 if(!nextPrayer){
  let [h,m]=t.Fajr.split(':').map(Number),d=new Date();
  d.setDate(d.getDate()+1);d.setHours(h,m,0);
  nextPrayer={k:'Fajr',d:d};
 }
 $('prayerList').innerHTML=Object.keys(prayerNames).map(k=>
 `<div class="${nextPrayer.k==k?'now':''}"><span>${prayerNames[k][1]} ${prayerNames[k][0]}${nextPrayer.k==k?'<small>الصلاة القادمة</small>':''}</span><b>${fmt(t[k])}</b></div>`).join('');
 prevTime=prev||new Date(now.getTime()-3*3600000);
 $('nextName').innerText=prayerNames[nextPrayer.k][0];
 $('prayerNextName').innerText=prayerNames[nextPrayer.k][0]+' '+fmt(t[nextPrayer.k]);
 $('adhanTime').innerText=fmt(t[nextPrayer.k]);
 tick();
}
function tick(){
 if(!nextPrayer)return;
 let diff=nextPrayer.d-new Date();
 if(diff<=0){
  if(!adhanPlayed){
   adhanPlayed=true;
   $('countdown').innerText='حان وقت الصلاة 🕌';
   $('prayerCountdown').innerText='حان وقت الصلاة 🕌';
   let a=$('adhanAudio');
   if(adhanOn)a.play().catch(()=>{});
   a.onended=()=>location.reload();
   setTimeout(()=>{if(a.paused)location.reload()},300000);
  }
  return;
 }
 let h=Math.floor(diff/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
 let txt=[h,m,s].map(x=>String(x).padStart(2,'0')).join(':');
 $('countdown').innerText=txt;
 $('prayerCountdown').innerText=txt;
 $('ringTime').innerText=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
 let done=100-(diff/(nextPrayer.d-prevTime)*100);
 $('ring').style.setProperty('--p',Math.min(100,Math.max(0,done))+'%');
}
setInterval(tick,1000);
function loadPrayer(lat,lon){
 fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=${$('methodSelect').value}`)
 .then(r=>r.json()).then(d=>showTimes(d.data.timings))
 .catch(()=>{$('times').innerHTML='<div>مش قادر أجيب المواقيت</div>'});
}
async function startPrayer(){
 let v=$('citySelect').value;
 if(v!='auto'){
  let p=v.split('|');setCityLabel(p[2]);loadPrayer(p[0],p[1]);
  return;
 }
 setCityLabel('مكانك الحالي');
 try{
  let G=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Geolocation;
  if(G){
   await G.requestPermissions();
   let p=await G.getCurrentPosition({enableHighAccuracy:true,timeout:15000});
   loadPrayer(p.coords.latitude,p.coords.longitude);
   return;
  }
 }catch(e){}
 if(navigator.geolocation){
  navigator.geolocation.getCurrentPosition(
   p=>loadPrayer(p.coords.latitude,p.coords.longitude),
   ()=>{setCityLabel('القاهرة، مصر');loadPrayer(30.0444,31.2357)});
 }else{setCityLabel('القاهرة، مصر');loadPrayer(30.0444,31.2357)}
}
startPrayer();
