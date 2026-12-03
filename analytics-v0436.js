const bamtiAnalytics = (() => {
 const consent=document.getElementById('analyticsConsent');
 const setting=document.getElementById('analyticsSettings');
 const endpoint=typeof analyticsEndpoint==='string' ? analyticsEndpoint.replace(/\/$/,'') : '';
 const consentKey='bamti-analytics-photo-consent';
 const dailyKey='bamti-analytics-daily';
 setting.hidden=!endpoint;
 try{consent.checked=localStorage.getItem(consentKey)==='yes';}catch{}
 let daily;
 consent.onchange=()=>{
  if(!consent.checked)daily=null;
  try{
   localStorage.setItem(consentKey,consent.checked?'yes':'no');
   if(!consent.checked)localStorage.removeItem(dailyKey);
  }catch{}
 };
 function installationForToday(){
  const day=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
  if(daily?.day===day)return daily.id;
  try{daily=JSON.parse(localStorage.getItem(dailyKey));}catch{}
  if(daily?.day===day)return daily.id;
  daily={day,id:crypto.randomUUID()};
  try{localStorage.setItem(dailyKey,JSON.stringify(daily));}catch{}
  return daily.id;
 }
 async function post(url,type,body,keepalive=false){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  try{
   const response=await fetch(url,{
    method:'POST',credentials:'omit',keepalive,referrerPolicy:'no-referrer',redirect:'error',
    headers:{'Content-Type':type},body,signal:controller.signal
   });
   return {status:response.status};
  }catch{
   return {problem:controller.signal.aborted?'응답 시간 초과':'연결 또는 응답 오류'};
  }finally{clearTimeout(timeout);}
 }
 async function encode(image){
  const scale=Math.min(1,1600/Math.max(image.naturalWidth,image.naturalHeight));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
  canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
  return new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.84));
 }
 function responseDescription(result){
  return result.problem || 'HTTP '+result.status;
 }
 async function record(kind,result,outcome,image,report=()=>{}){
  const failed=kind!=='manual' && outcome!=='confirmed';
  const eligible=kind==='first' && (outcome==='uncertain'||outcome==='no_result') && image;
  if(failed && !eligible){
   if(kind==='retake')report('미전송 (재촬영 사진은 수집하지 않음)');
   else report('미전송 (사진을 읽을 수 없음)');
  }
  if(!endpoint || !consent.checked || !globalThis.crypto?.randomUUID){
   if(eligible)report(!endpoint?'미전송 (수집 서버 설정 없음)':!consent.checked?
    '미전송 (사용 통계 설정에서 동의하지 않음)':'미전송 (브라우저에서 전송 기능을 사용할 수 없음)');
   return;
  }
  if(eligible)report('인식 결과 전송 중…');
  const id=crypto.randomUUID();
  const event=await post(endpoint,'application/json',JSON.stringify({
   id,device:installationForToday(),kind,outcome,version:'0.4.36',
   map:result?.filter?.map??null,lord:result?.filter?.lord??null
  }),true);
  if(!eligible)return;
  if(event.status!==204){
   report('미전송 (인식 결과 접수 확인 실패: '+responseDescription(event)+')');
   return;
  }
  if(!consent.checked){report('미전송 (수집 동의 해제)');return;}
  let jpeg;
  try{jpeg=await encode(image);}catch{}
  if(!consent.checked){report('미전송 (수집 동의 해제)');return;}
  if(!jpeg || !jpeg.size){report('미전송 (사진 변환 실패)');return;}
  if(jpeg.size>2*1024*1024){report('미전송 (사진이 2MB를 초과함)');return;}
  report('사진 전송 중…');
  const photo=await post(endpoint+'/'+id+'/photo','image/jpeg',jpeg);
  if(photo.status===204)report('NAS 저장 확인');
  else report('NAS 저장 미확인 ('+responseDescription(photo)+')');
 }
 return {record};
})();
