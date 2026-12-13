// Shared helpers for the Kitchen staff app pages (menu, tasks).
// Login is shared with stock.html through the same session key.
(function(){
const SKEY='bf-stockcount-session',NKEY='bf-staff-name';
const enc=new TextEncoder(),dec=new TextDecoder();
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function b64(u8){let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
function unb64(b){return Uint8Array.from(atob(b.replace(/\s/g,'')),c=>c.charCodeAt(0))}
// "Fryer filter 炸爐濾油" -> ["Fryer filter","炸爐濾油"]
function split(n){n=n||'';const i=n.search(/[㐀-鿿]/);return i>0?[n.slice(0,i).trim(),n.slice(i).trim()]:i===0?['',n.trim()]:[n,'']}

let gh=null;
async function unlock(code){
  const C=window.STOCK_CONFIG;
  const base=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:unb64(C.salt),iterations:C.iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(C.iv)},key,unb64(C.data))));
}
function getSession(){try{return JSON.parse(sessionStorage.getItem(SKEY)||localStorage.getItem(SKEY))}catch(e){return null}}
function setSession(s,remember){try{(remember?localStorage:sessionStorage).setItem(SKEY,JSON.stringify(s))}catch(e){}}
function clearSession(){try{localStorage.removeItem(SKEY);sessionStorage.removeItem(SKEY)}catch(e){}}

async function api(path,opt){
  opt=opt||{};const accept=opt.accept||'application/vnd.github+json';
  const url='https://api.github.com/repos/'+gh.repo+'/contents/'+path.split('/').map(encodeURIComponent).join('/')+(opt.method?'':'?ref='+encodeURIComponent(gh.branch));
  const r=await fetch(url,{method:opt.method||'GET',body:opt.body,cache:'no-store',headers:{Authorization:'Bearer '+gh.token,Accept:accept}});
  if(r.status===401)throw Object.assign(new Error('登入已失效'),{auth:true});
  return r;
}
async function getJson(path){
  const r=await api(path);if(r.status===404)return null;if(!r.ok)throw new Error('GitHub '+r.status);
  const j=await r.json();return {data:JSON.parse(dec.decode(unb64(j.content))),sha:j.sha};
}
async function putRaw(path,content64,sha,msg){
  const r=await api(path,{method:'PUT',body:JSON.stringify({message:msg||('Update '+path),content:content64,branch:gh.branch,sha:sha||undefined})});
  if(r.status===409||r.status===422)throw Object.assign(new Error('conflict'),{conflict:true});
  if(!r.ok)throw new Error('GitHub '+r.status);
  return (await r.json()).content.sha;
}
const putJson=(path,data,sha,msg)=>putRaw(path,b64(enc.encode(JSON.stringify(data,null,1))),sha,msg);
// Read-modify-write with retry, so two phones editing the same file don't overwrite each other.
async function updateJson(path,init,fn,msg){
  for(let i=0;i<4;i++){
    const cur=await getJson(path);const data=cur?cur.data:init();fn(data);
    try{await putJson(path,data,cur&&cur.sha,msg);return data}
    catch(e){if(!e.conflict||i===3)throw e;await new Promise(r=>setTimeout(r,400+Math.random()*600))}
  }
}
async function getBlob(path){const r=await api(path,{accept:'application/vnd.github.raw'});if(!r.ok)throw new Error('GitHub '+r.status);return r.blob()}

// Business day: work after midnight (before 05:00) still counts as the previous day.
const CUTOFF_HOUR=5;
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
function bizDate(now){const d=new Date(now||Date.now());if(d.getHours()<CUTOFF_HOUR)d.setDate(d.getDate()-1);d.setHours(12,0,0,0);return d}
function weekStart(d){const x=new Date(d);const wd=(x.getDay()+6)%7;x.setDate(x.getDate()-wd);return x} // Monday
const weekday=d=>(d.getDay()+6)%7+1; // Mon=1 … Sun=7
const DAYS=['','星期一','星期二','星期三','星期四','星期五','星期六','星期日'];
const DAYS_EN=['','Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

// Login card wiring; calls onReady() once a GitHub session is available.
function initLogin(onReady){
  if(!window.STOCK_CONFIG){$('loginMsg').textContent='系統未連接 GitHub，請先用 setup.html 設定。';$('loginBtn').disabled=true;return}
  const go=async()=>{try{await onReady()}catch(err){console.error(err);if(err.auth){clearSession();gh=null}
    $('vLogin').classList.remove('hidden');$('loginMsg').textContent=err.auth?'登入已失效，請重新輸入密碼。':'載入失敗：'+err.message+'。請檢查網絡後重試。'}};
  $('loginBtn').onclick=async()=>{
    const code=$('code').value;if(!code){$('code').focus();return}
    $('loginBtn').disabled=true;$('loginMsg').textContent='驗證中…';
    try{gh=await unlock(code)}catch(e){gh=null}
    $('loginBtn').disabled=false;
    if(!gh){$('loginMsg').textContent='密碼錯誤';$('code').select();return}
    setSession(gh,!$('remember')||$('remember').checked);$('code').value='';$('loginMsg').textContent='';go();
  };
  $('code').onkeydown=e=>{if(e.key==='Enter')$('loginBtn').click()};
  gh=getSession();if(gh&&gh.local){clearSession();gh=null}
  if(gh)go();
}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2400)}
function staffName(){try{return localStorage.getItem(NKEY)||''}catch(e){return ''}}
function setStaffName(n){try{localStorage.setItem(NKEY,n)}catch(e){}}

window.BF={$,esc,b64,unb64,split,unlock,getSession,setSession,clearSession,api,getJson,putRaw,putJson,updateJson,getBlob,
  bizDate,weekStart,weekday,ymd,pad,DAYS,DAYS_EN,initLogin,toast,staffName,setStaffName,logout(){clearSession();location.reload()}};
})();
