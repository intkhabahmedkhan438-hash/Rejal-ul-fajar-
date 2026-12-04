const $ = id => document.getElementById(id);
const prayerNames = ["Fajr","Zuhr","Asr","Maghrib","Isha"];
let mode = "register";
let language = "en";
let currentUser = null;
let users = JSON.parse(localStorage.getItem("rf_users") || "[]");
let records = JSON.parse(localStorage.getItem("rf_records") || "{}");

function saveAll(){localStorage.setItem("rf_users",JSON.stringify(users));localStorage.setItem("rf_records",JSON.stringify(records));}
function t(en,ur){return language==="ur"?ur:en}
function setLanguage(){
  document.documentElement.lang=language;
  document.body.classList.toggle("urdu",language==="ur");
  document.querySelectorAll("[data-en]").forEach(el=>{el.innerHTML=el.dataset[language]});
  $("langBtn").textContent=language==="en"?"اردو":"English";
  $("authTitle").textContent=mode==="register"?t("Create your account","اپنا اکاؤنٹ بنائیں"):t("Welcome back","خوش آمدید");
  $("authSubmit").textContent=mode==="register"?t("Create account","اکاؤنٹ بنائیں"):t("Log in","لاگ اِن");
  renderPrayerGrid();
}
function showAuth(nextMode){mode=nextMode;$("authPanel").classList.remove("hidden");$("welcome").classList.add("hidden");$("dashboard").classList.add("hidden");$("authError").textContent="";$("fullName").parentElement.classList.toggle("hidden",mode==="login");$("authTitle").textContent=mode==="register"?t("Create your account","اپنا اکاؤنٹ بنائیں"):t("Welcome back","خوش آمدید");$("authSubmit").textContent=mode==="register"?t("Create account","اکاؤنٹ بنائیں"):t("Log in","لاگ اِن");}
function showWelcome(){$("authPanel").classList.add("hidden");$("dashboard").classList.add("hidden");$("welcome").classList.remove("hidden");$("logoutBtn").classList.add("hidden");}
function key(){return currentUser.email.toLowerCase()}
function today(){return new Date().toISOString().slice(0,10)}
function renderPrayerGrid(){
  $("prayerGrid").innerHTML=prayerNames.map((p,i)=>`<div class="prayer"><label><input type="checkbox" id="prayer${i}"><span>${language==="ur"?["فجر","ظہر","عصر","مغرب","عشاء"][i]:p}</span></label><small>${t("Completed","مکمل")} / ${t("Jamaat","جماعت")}</small><label class="check-row"><input type="checkbox" id="jamaat${i}"><span>${t("Jamaat","جماعت")}</span></label></div>`).join("");
  prayerNames.forEach((_,i)=>{const c=$(`prayer${i}`);if(c)c.addEventListener("change",updateStats);const j=$(`jamaat${i}`);if(j)j.addEventListener("change",()=>{if(j.checked)$(`prayer${i}`).checked=true;updateStats()})});
}
function getRecord(){return (records[key()]||{})[today()]||{}}
function loadRecord(){
 const r=getRecord();prayerNames.forEach((_,i)=>{$(`prayer${i}`).checked=!!(r.prayers||[])[i];$(`jamaat${i}`).checked=!!(r.jamaat||[])[i]});
 $("quranDone").checked=!!r.quran;$("reflection").value=r.reflection||"";$("fajrWake").checked=!!r.fajrWake;$("sleepTarget").checked=!!r.sleepTarget;$("screenDiscipline").checked=!!r.screenDiscipline;$("dailyNote").value=r.note||"";updateStats();
}
function updateStats(){const count=prayerNames.filter((_,i)=>$(`prayer${i}`)?.checked).length;$("prayerCount").textContent=`${count}/5`;$("quranStat").textContent=$("quranDone").checked?t("Yes","ہاں"):t("No","نہیں");}
function renderHistory(){
 const list=Object.entries(records[key()]||{}).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,7);
 $("historyList").innerHTML=list.length?list.map(([date,r])=>`<div class="history-item"><span>${date}</span><strong>${(r.prayers||[]).filter(Boolean).length}/5 ${t("prayers","نمازیں")} · ${r.quran?t("Qur’an done","قرآن مکمل"):t("Qur’an pending","قرآن باقی")}</strong></div>`).join(""):`<p class="muted">${t("No updates yet.","ابھی کوئی رپورٹ نہیں۔")}</p>`;
 $("daysRecorded").textContent=Object.keys(records[key()]||{}).length;
}
function openDashboard(user){
 currentUser=user;$("welcome").classList.add("hidden");$("authPanel").classList.add("hidden");$("dashboard").classList.remove("hidden");$("logoutBtn").classList.remove("hidden");$("memberName").textContent=user.name.split(" ")[0];$("dayNumber").textContent="1";renderPrayerGrid();loadRecord();renderHistory();
}
$("showRegister").onclick=()=>showAuth("register");$("showLogin").onclick=()=>showAuth("login");$("closeAuth").onclick=showWelcome;
$("langBtn").onclick=()=>{language=language==="en"?"ur":"en";setLanguage();if(currentUser){loadRecord();renderHistory()}};
$("logoutBtn").onclick=()=>{currentUser=null;showWelcome()};
$("authForm").onsubmit=e=>{
 e.preventDefault();const name=$("fullName").value.trim(),email=$("email").value.trim().toLowerCase(),password=$("password").value;
 if(mode==="register"){
  if(users.some(u=>u.email===email)){$("authError").textContent=t("An account with this email already exists.","اس ای میل سے اکاؤنٹ پہلے سے موجود ہے۔");return}
  const user={name,email,password};users.push(user);saveAll();openDashboard(user);
 }else{
  const user=users.find(u=>u.email===email&&u.password===password);
  if(!user){$("authError").textContent=t("Email or password is incorrect.","ای میل یا پاس ورڈ درست نہیں۔");return}openDashboard(user);
 }
 $("authForm").reset();
};
$("dailyForm").onsubmit=e=>{
 e.preventDefault();const entry={prayers:prayerNames.map((_,i)=>$(`prayer${i}`).checked),jamaat:prayerNames.map((_,i)=>$(`jamaat${i}`).checked),quran:$("quranDone").checked,reflection:$("reflection").value.trim(),fajrWake:$("fajrWake").checked,sleepTarget:$("sleepTarget").checked,screenDiscipline:$("screenDiscipline").checked,note:$("dailyNote").value.trim(),updatedAt:new Date().toISOString()};
 if(!records[key()])records[key()]={};records[key()][today()]=entry;saveAll();renderHistory();$("saveStatus").textContent=t("Saved on this device.","اس ڈیوائس پر محفوظ ہو گیا۔");updateStats();
};
$("quranDone").onchange=updateStats;
setLanguage();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
