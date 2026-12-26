async function scheduleAdhan(){
 const LN=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;
 if(!LN||localStorage.getItem('adhanOn')!='1')return;
 try{
  await LN.requestPermissions();
  if(LN.checkExactNotificationSetting){
   let ex=await LN.checkExactNotificationSetting();
   if(ex.exact_alarm!='granted')await LN.changeExactNotificationSetting();
  }
  await LN.createChannel({id:'adhan',name:'الأذان',importance:5,sound:'adhan.mp3',vibration:true});
  let pending=await LN.getPending();
  if(pending.notifications.length)await LN.cancel({notifications:pending.notifications});
  let lat=30.0444,lon=31.2357,v=localStorage.getItem('city');
  if(v&&v.includes('|')){let p=v.split('|');lat=p[0];lon=p[1]}
  else if(navigator.geolocation){
   try{let pos=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej,{timeout:5000}));
   lat=pos.coords.latitude;lon=pos.coords.longitude}catch(e){}
  }
  let method=localStorage.getItem('method')||'5';
  let names={Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
  let list=[],id=1000;
  for(let i=0;i<7;i++){
   let d=new Date();d.setDate(d.getDate()+i);
   let r=await fetch(`https://api.aladhan.com/v1/timings/${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}?latitude=${lat}&longitude=${lon}&method=${method}`);
   let t=(await r.json()).data.timings;
   for(let k in names){
    let [h,m]=t[k].split(':').map(Number);
    let at=new Date(d);at.setHours(h,m,0,0);
    if(at>new Date())list.push({id:id++,title:'حان وقت صلاة '+names[k]+' 🕌',body:'حي على الصلاة، حي على الفلاح',channelId:'adhan',sound:'adhan.mp3',schedule:{at:at,allowWhileIdle:true}});
   }
  }
  if(list.length)await LN.schedule({notifications:list});
 }catch(e){}
}
setTimeout(scheduleAdhan,2000);
document.getElementById('citySelect').addEventListener('change',()=>setTimeout(scheduleAdhan,500));
document.getElementById('methodSelect').addEventListener('change',()=>setTimeout(scheduleAdhan,500));
let oldToggle=toggleAdhan;
toggleAdhan=function(){oldToggle();setTimeout(scheduleAdhan,500)};
