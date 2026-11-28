var OWNER_USERNAME="UltraMine";
var USERS_KEY="ultramine_users_v4", ORDERS_KEY="ultramine_orders_v3", TICK_KEY="ultramine_tickets_v3", SET_KEY="ultramine_settings_v3", SES_KEY="ultramine_session_v2", STAFF_KEY="ultramine_staff_v1";
var _ptab="profile";
var ROLE_ORDER={creator:100,owner:92,coowner:88,management:85,manager:82,shopmanager:78,headadmin:75,admin:70,moderator:60,supporter:52,helper:45,leadbuilder:40,builder:30,member:10};

function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function normRole(r,n){if(n===OWNER_USERNAME)return"creator";if(!r)return"member";r=String(r).toLowerCase().trim();if(r==="creator")return"creator";if(r==="owner")return"owner";if(r==="coowner"||r==="co-owner"||r==="co_owner"||r==="co owner")return"coowner";if(r==="manager")return"manager";if(r==="management")return"management";if(r==="headadmin"||r==="head_admin"||r==="head-admin")return"headadmin";if(r==="admin")return"admin";if(r==="moderator"||r==="moderetor"||r==="mod")return"moderator";if(r==="shopmanager"||r==="shop_manager"||r==="shop-manager"||r==="shop_manger")return"shopmanager";if(r==="supporter")return"supporter";if(r==="helper")return"helper";if(r==="leadbuilder"||r==="lead_builder"||r==="lead_bilder")return"leadbuilder";if(r==="builder"||r==="bilder")return"builder";if(r==="member")return"member";if(ROLE_ORDER[r]!==undefined)return r;return"member"}
function getUsers(){try{var u=JSON.parse(localStorage.getItem(USERS_KEY));if(u&&Object.keys(u).length)return u;}catch(e){}var src={};try{src=JSON.parse(localStorage.getItem("ultramine_users_v3"))||{}}catch(e){}try{if(!Object.keys(src).length)src=JSON.parse(localStorage.getItem("ultramine_users_v2"))||{}}catch(e){}var nu={};for(var k in src){var old=src[k];var rr=old.role?normRole(old.role,k):(k===OWNER_USERNAME?"creator":"member");nu[k]={pass:old.pass,role:rr,rank:old.rank||"None",coins:old.coins||0,banned:!!old.banned,created:old.created||Date.now()};}if(nu[OWNER_USERNAME])nu[OWNER_USERNAME].role="creator";localStorage.setItem(USERS_KEY,JSON.stringify(nu));return nu}
function saveUsers(o){localStorage.setItem(USERS_KEY,JSON.stringify(o))}
function getOrders(){try{return JSON.parse(localStorage.getItem(ORDERS_KEY))||[]}catch(e){return[]}}
function saveOrders(o){localStorage.setItem(ORDERS_KEY,JSON.stringify(o))}
function getTickets(){try{return JSON.parse(localStorage.getItem(TICK_KEY))||[]}catch(e){return[]}}
function saveTickets(o){localStorage.setItem(TICK_KEY,JSON.stringify(o))}
function getSettings(){try{var s=JSON.parse(localStorage.getItem(SET_KEY));if(s&&s.ip)return s;}catch(e){}return{ip:"play.ultramine.ir",announce:"فصل ۴ Ultra Mine باز شد | ایونت جمعه ساعت ۱۸",online:1248,rules:["🚫 چیت = بن دائم","🚫 فحاشی = میوت","🚫 گریف در بقا ممنوع","✅ ریپورت با /report"]}}
function saveSettings(s){localStorage.setItem(SET_KEY,JSON.stringify(s))}

// --- ذخیره و بازیابی لیست ادمین‌ها ---
function getStaff(){try{var s=JSON.parse(localStorage.getItem(STAFF_KEY));if(s&&s.length)return s;}catch(e){}
    return [
        {n:"Mahan",    r:"creator"},
        {n:"Benamin",  r:"owner"},
        {n:"Parham",   r:"coowner"},
        {n:"Mohammad", r:"management"},
        {n:"Bardia",   r:"management"},
        {n:"-",        r:"manager"},
        {n:"-",        r:"shopmanager"},
        {n:"-",        r:"headadmin"},
        {n:"-",        r:"admin"},
        {n:"-",        r:"moderator"},
        {n:"-",        r:"helper"},
        {n:"-",        r:"supporter"},
        {n:"-",        r:"leadbuilder"},
        {n:"-",        r:"builder"}
    ];
}
function saveStaff(s){localStorage.setItem(STAFF_KEY,JSON.stringify(s))}
// ---------------------------------------------

function curName(){return localStorage.getItem(SES_KEY)}
function curData(){var n=curName();if(!n)return null;var u=getUsers()[n];return u||null}
function isCreator(){return curName()===OWNER_USERNAME}
function myRole(){var u=curData();if(!u)return"member";if(curName()===OWNER_USERNAME)return"creator";return normRole(u.role,curName())}
function myLevel(){return ROLE_ORDER[myRole()]||0}
function targetLevel(t){var us=getUsers();if(!us[t])return 0;return ROLE_ORDER[normRole(us[t].role,t)]||0}
function canActOn(t){if(isCreator())return true;return myLevel()>targetLevel(t)}
function canManageUsers(){var r=myRole();return r==="creator"||r==="owner"||r==="coowner"||r==="management"||r==="manager"}
function canViewUsers(){var r=myRole();return r==="creator"||r==="owner"||r==="coowner"||r==="management"||r==="manager"||r==="headadmin"||r==="admin"||r==="moderator"||r==="helper"||r==="supporter"}
function canOrders(){var r=myRole();return r==="creator"||r==="owner"||r==="coowner"||r==="management"||r==="manager"||r==="shopmanager"}
function canTickets(){var r=myRole();return r==="creator"||r==="owner"||r==="coowner"||r==="management"||r==="manager"||r==="headadmin"||r==="admin"||r==="moderator"||r==="helper"||r==="supporter"}
function canSettings(){var r=myRole();return r==="creator"||r==="owner"||r==="management"||r==="manager"}

function roleFa(r){r=normRole(r,"");if(r==="creator")return"👑 Creator";if(r==="owner")return"💎 Owner";if(r==="coowner")return"🔱 Co-Owner";if(r==="manager")return"💼 Manager";if(r==="management")return"📋 Management";if(r==="shopmanager")return"🛒 Shop_Manager";if(r==="headadmin")return"🛡️ Head_Admin";if(r==="admin")return"⚔️ Admin";if(r==="moderator")return"🔨 Moderator";if(r==="helper")return"🤝 Helper";if(r==="supporter")return"🎧 Supporter";if(r==="leadbuilder")return"🏗️ Lead_Builder";if(r==="builder")return"🧱 Builder";return"👤 Member"}
function badge(r){r=normRole(r,"");return '<span class="badge b-'+r+'">'+roleFa(r)+'</span>'}
function showToast(t){var e=document.getElementById("toast");e.textContent=t;e.style.display="block";setTimeout(function(){e.style.display="none"},2600)}
function toggleMenu(){document.getElementById("navLinks").classList.toggle("open")}
function copyIp(){var ip=document.getElementById("serverIp").innerText;navigator.clipboard.writeText(ip).then(function(){showToast("✅ آی‌پی کپی شد")})}
function openAuth(){document.getElementById("authModal").classList.add("show")}
function closeAuth(){document.getElementById("authModal").classList.remove("show")}
function switchTab(w){document.getElementById("tabLogin").classList.toggle("active",w==="login");document.getElementById("tabRegister").classList.toggle("active",w==="register");document.getElementById("formLogin").style.display=w==="login"?"block":"none";document.getElementById("formRegister").style.display=w==="register"?"block":"none"}
function validUser(u){return /^[A-Za-z0-9_]{3,16}$/.test(u)}

function doRegister(){var u=document.getElementById("regUser").value.trim();var p=document.getElementById("regPass").value;var p2=document.getElementById("regPass2").value;var m=document.getElementById("authMsg");if(!validUser(u)){m.textContent="❌ یوزرنیم انگلیسی 3 تا 16 حرف";return}if(p.length<4){m.textContent="❌ رمز حداقل ۴ کاراکتر";return}if(p!==p2){m.textContent="❌ رمزها یکی نیست";return}var us=getUsers();if(us[u]){m.textContent="❌ این اسم قبلا ثبت شده";return}var role=(u===OWNER_USERNAME)?"creator":"member";us[u]={pass:p,role:role,rank:"None",coins:100,banned:false,created:Date.now()};saveUsers(us);localStorage.setItem(SES_KEY,u);m.textContent="✅ ساخته شد! خوش اومدی "+u;renderAll();setTimeout(function(){closeAuth();openPanel()},700)}
function doLogin(){var u=document.getElementById("loginUser").value.trim();var p=document.getElementById("loginPass").value;var m=document.getElementById("authMsg");var us=getUsers();if(!us[u]){m.textContent="❌ اکانت پیدا نشد";return}if(us[u].banned){m.textContent="⛔ این اکانت بن شده";return}if(us[u].pass!==p){m.textContent="❌ رمز اشتباه است";return}if(u===OWNER_USERNAME){us[u].role="creator";saveUsers(us)}localStorage.setItem(SES_KEY,u);m.textContent="✅ خوش برگشتی "+u;renderAll();setTimeout(closeAuth,600)}
function logout(){localStorage.removeItem(SES_KEY);renderAll();closePanel()}

function renderAll(){
    var us = getUsers();
    var defaultAdmins = [
        {n:"Mahan",    r:"creator",    p:"123456"},
        {n:"Benamin",  r:"owner",      p:"123456"},
        {n:"Parham",   r:"coowner",    p:"123456"},
        {n:"Mohammad", r:"management", p:"123456"},
        {n:"Bardia",   r:"management", p:"123456"}
    ];
    var changed = false;
    for(var i=0; i<defaultAdmins.length; i++){
        if(!us[defaultAdmins[i].n]){
            us[defaultAdmins[i].n] = {pass: defaultAdmins[i].p, role: defaultAdmins[i].r, rank: "None", coins: 100, banned: false, created: Date.now()};
            changed = true;
        }
    }
    if(changed) saveUsers(us);
    renderAuthArea(); applySettings(); renderLeader();
}

function renderAuthArea(){var a=document.getElementById("authArea");var n=curName();if(!n){a.innerHTML='<button class="btn btn-neon" onclick="openAuth()">ورود / ثبت‌نام</button>';return}var r=myRole();a.innerHTML='<span class="user-chip">'+esc(n)+' '+badge(r)+'</span> <button class="btn btn-neon" onclick="openPanel()">پنل</button> <button class="mini m-gray" onclick="logout()">خروج</button>'}
function applySettings(){var s=getSettings();document.getElementById("serverIp").innerText=s.ip;document.getElementById("announceText").innerText=s.announce;document.getElementById("onlineCount").innerText=Number(s.online).toLocaleString("en");var g=document.getElementById("rulesGrid");var h="";for(var i=0;i<s.rules.length;i++){h+="<div>"+esc(s.rules[i])+"</div"}g.innerHTML=h}

// --- نمایش جدول ادمین ها در صفحه اصلی (فقط خواندنی برای همه) ---
function renderLeader(){
    var arr = getStaff();
    var h = "";
    for(var i=0; i<arr.length; i++){
        h += "<tr><td>" + (i+1) + "</td><td>" + arr[i].n + "</td><td>" + badge(arr[i].r) + "</td></tr>";
    }
    document.getElementById("leaderBody").innerHTML = h;
}

function openPanel(){if(!curName()){openAuth();showToast("اول وارد شو");return}document.getElementById("panelModal").classList.add("show");_ptab="profile";renderPanel()}
function closePanel(){document.getElementById("panelModal").classList.remove("show")}
function switchP(t){_ptab=t;renderPanel()}

function renderPanel(){
    var n=curName();var u=curData();if(!u){closePanel();return}
    if(isCreator()&&u.role!=="creator"){var us0=getUsers();us0[n].role="creator";saveUsers(us0);u=us0[n]}
    var mr=myRole();
    document.getElementById("panelUserName").innerText=n;
    document.getElementById("panelRoleBadge").innerHTML=badge(mr)+' <span class="small">| 🏅 '+u.rank+' | 🪙 '+(u.coins||0)+'</span>';
    
    var side=[["profile","👤 پروفایل"],["mypass","🔑 تغییر رمز من"],["myorders","🧾 خریدهای من"],["mytickets","🎫 تیکت‌های من"]];
    if(isCreator()) side.push(["staff","🛡️ مدیریت ادمین‌ها"]); // <--- تب جدید برای کریتیو
    if(canViewUsers())side.push(["users","👥 کاربران"]);
    if(canOrders())side.push(["orders","📦 فروشگاه"]);
    if(canTickets())side.push(["tickets","🎫 پشتیبانی"]);
    if(canSettings())side.push(["settings","⚙️ تنظیمات + قوانین"]);
    
    var sh="";for(var i=0;i<side.length;i++){sh+='<button class="'+(_ptab===side[i][0]?"active":"")+'" onclick="switchP(\''+side[i][0]+'\')">'+side[i][1]+'</button>'}
    document.getElementById("panelSide").innerHTML=sh;
    var c=document.getElementById("panelContent");
    
    if(_ptab==="profile"){
        var all=getUsers();
        c.innerHTML='<div class="stat-grid"><div class="stat"><b>'+Object.keys(all).length+'</b>کاربر</div><div class="stat"><b>'+(u.coins||0)+'</b>سکه من</div><div class="stat"><b>'+u.rank+'</b>رنک من</div><div class="stat"><b>'+roleFa(mr)+'</b>نقش</div></div><div class="row-card">سلام <b>'+esc(n)+'</b>! نقش تو '+badge(mr)+' است.<br><span class="small">🔑 رمز فعلی من: <b dir="ltr">'+esc(u.pass)+'</b></span>'+(isCreator()?"<br><br>👑 تو <b>Creator</b> هستی. حذف، نقش دادن، تغییر یوزرنیم، دیدن و تغییر رمز همه، تایید فروشگاه، پشتیبانی، تنظیمات سرور و قوانین با توست.":"")+'<br><br><span class="small">سطح‌ها: Creator > Owner > Co-Owner > Management > Manager > Shop_Manager > Head_Admin > Admin > Moderator > Supporter > Helper > Lead_Builder > Builder > Member</span></div>'
    }else if(_ptab==="mypass"){
        c.innerHTML='<h3>🔑 تغییر رمز من (نامحدود)</h3><br><input id="oldP" type="password" placeholder="رمز فعلی"><input id="newP" type="password" placeholder="رمز جدید"><button class="btn btn-big-neon full" onclick="changeMyPass()">ذخیره</button><p class="msg" id="pmsg"></p>'
    }else if(_ptab==="myorders"){
        var os=getOrders().filter(function(o){return o.user===n});var h="<h3>🧾 خریدهای من</h3><br>";if(!os.length)h+="<p class='small'>خریدی نداری</p>";for(var j=os.length-1;j>=0;j--){var st=os[j].status==="pending"?'<span class="st-pending">در انتظار تایید</span>':os[j].status==="approved"?'<span class="st-approved">تایید شد ✅</span>':'<span class="st-rejected">رد شد</span>';h+='<div class="row-card">🏅 '+esc(os[j].rank)+' — '+esc(os[j].price)+' — '+st+'</div>'}c.innerHTML=h
    }else if(_ptab==="mytickets"){
        c.innerHTML='<h3>🎫 تیکت جدید پشتیبانی</h3><br><input id="tickSub" placeholder="موضوع مثلا: خریدم فعال نشد"><textarea id="tickMsg" placeholder="متن مشکلت را بنویس..."></textarea><button class="btn btn-big-neon full" onclick="createTicket()">ارسال تیکت</button><br><br><div id="myTickList"></div>';renderMyTickets()
    }else if(_ptab==="staff"){ // <--- نمایش مدیریت ادمین‌ها در پنل
        if(!isCreator()){c.innerHTML="⛔ دسترسی نداری";return}
        renderStaffPanel(c);
    }else if(_ptab==="users"){
        if(!canViewUsers()){c.innerHTML="⛔ دسترسی نداری";return}if(canManageUsers()){c.innerHTML='<h3>👥 مدیریت کاربران</h3><p class="small">حذف، نقش، تغییر یوزرنیم، دیدن و تغییر رمز، بن، رنک — مخصوص Creator و Owner و Co-Owner و Management و Manager. فقط Creator می‌تواند نقش‌های بالا بدهد.</p><br><input id="uSearch" placeholder="جست‌وجو..." oninput="renderUsersList()"><div id="uList"></div>';renderUsersList()}else{c.innerHTML='<h3>👥 لیست کاربران (فقط مشاهده)</h3><p class="small">نقش تو: '+roleFa(mr)+' — فقط مشاهده</p><br><input id="uSearch" placeholder="جست‌وجو..." oninput="renderUsersView()"><div id="uListView"></div>';renderUsersView()}
    }else if(_ptab==="orders"){
        if(!canOrders()){c.innerHTML="⛔ فقط تیم فروشگاه و مدیران ارشد";return}var allO=getOrders();var oh="<h3>📦 رسیدگی به فروشگاه ("+allO.length+")</h3><p class='small'>تایید یا رد سفارش‌ها — مخصوص Creator ،Owner ،Co-Owner ،Management ،Manager و Shop_Manager</p><p class='small'>⚠️ هر سفارش فقط <b>یک بار</b> قابل بررسی است. بعد از تایید یا رد، دکمه‌ها حذف می‌شوند و تمام می‌شود.</p><br>";for(var k=allO.length-1;k>=0;k--){var oo=allO[k];var st2=oo.status==="pending"?'<span class="st-pending">pending</span>':oo.status==="approved"?'<span class="st-approved">تایید شد</span>':'<span class="st-rejected">رد شد</span>';oh+='<div class="row-card">👤 '+esc(oo.user)+' — 🏅 '+esc(oo.rank)+' — '+esc(oo.price)+' — '+st2;if(oo.status==="pending"){oh+='<div class="action-row"><button class="mini m-green" onclick="approveOrder('+oo.id+',this)">تایید ✅</button><button class="mini m-red" onclick="rejectOrder('+oo.id+',this)">رد ❌</button></div>';}else{oh+='<div class="small">✔ نهایی شد — قابل تغییر نیست</div>';}oh+='</div>';}if(!allO.length)oh+="<p class='small'>سفارشی نیست</p>";c.innerHTML=oh
    }else if(_ptab==="tickets"){
        if(!canTickets()){c.innerHTML="⛔ دسترسی نداری";return}var allT=getTickets();var th="<h3>🎫 رسیدگی به پشتیبانی ("+allT.length+")</h3><br>";for(var t=allT.length-1;t>=0;t--){th+=ticketCard(allT[t])}if(!allT.length)th+="<p class='small'>تیکتی نیست</p>";c.innerHTML=th
    }else if(_ptab==="settings"){
        if(!canSettings()){c.innerHTML="⛔ فقط Creator و Owner و Management و Manager";return}var s=getSettings();c.innerHTML='<h3>⚙️ تنظیمات سرور + قوانین</h3><br><label class="small">آی‌پی</label><input id="setIp" value="'+esc(s.ip)+'"><label class="small">متن بالای سایت</label><input id="setAnn" value="'+esc(s.announce)+'"><label class="small">عدد آنلاین</label><input id="setOn" value="'+s.online+'"><label class="small">قوانین (هر خط یک قانون)</label><textarea id="setRules">'+esc(s.rules.join("\n"))+'</textarea><button class="btn btn-big-neon full" onclick="saveSet()">ذخیره</button>'
    }
}

// --- توابع مربوط به مدیریت ادمین‌ها در پنل ---
function renderStaffPanel(c){
    var arr = getStaff();
    var h = "<h3>🛡️ مدیریت لیست ادمین‌ها</h3><p class='small'>اینجا می‌توانید اسم‌ها را تغییر دهید، نقش بدهید، ترتیب را عوض کنید (با فلش‌ها) و ادمین جدید اضافه یا حذف کنید.</p><br>";
    h += "<div class='leader-box'><table class='tbl'><thead><tr><th>ردیف</th><th>اسم ادمین</th><th>نقش</th><th>عملیات</th></tr></thead><tbody>";
    
    for(var i=0; i<arr.length; i++){
        var btnUp = "<button class='mini m-gray' onclick='moveStaffUp("+i+")' "+(i===0?"disabled style='opacity:0.3;cursor:not-allowed'":"style='cursor:pointer'")+">⬆️</button>";
        var btnDown = "<button class='mini m-gray' onclick='moveStaffDown("+i+")' "+(i===arr.length-1?"disabled style='opacity:0.3;cursor:not-allowed'":"style='cursor:pointer'")+">⬇️</button>";
        
        h += "<tr>"+
            "<td>" + (i+1) + "</td>" +
            "<td><input type='text' id='staff-name-"+i+"' value='"+esc(arr[i].n)+"' style='width:120px; padding:8px; border-radius:6px; background:#0a0a13; color:#fff; border:1px solid #333; text-align:center;'></td>" +
            "<td><select id='staff-role-"+i+"' style='padding:8px; border-radius:6px; background:#0a0a13; color:#fff; border:1px solid #333;'>"+
                '<option value="creator" '+(arr[i].r==='creator'?'selected':'')+'>Creator</option>'+
                '<option value="owner" '+(arr[i].r==='owner'?'selected':'')+'>Owner</option>'+
                '<option value="coowner" '+(arr[i].r==='coowner'?'selected':'')+'>Co-Owner</option>'+
                '<option value="management" '+(arr[i].r==='management'?'selected':'')+'>Management</option>'+
                '<option value="manager" '+(arr[i].r==='manager'?'selected':'')+'>Manager</option>'+
                '<option value="shopmanager" '+(arr[i].r==='shopmanager'?'selected':'')+'>Shop_Manager</option>'+
                '<option value="headadmin" '+(arr[i].r==='headadmin'?'selected':'')+'>Head_Admin</option>'+
                '<option value="admin" '+(arr[i].r==='admin'?'selected':'')+'>Admin</option>'+
                '<option value="moderator" '+(arr[i].r==='moderator'?'selected':'')+'>Moderator</option>'+
                '<option value="helper" '+(arr[i].r==='helper'?'selected':'')+'>Helper</option>'+
                '<option value="supporter" '+(arr[i].r==='supporter'?'selected':'')+'>Supporter</option>'+
                '<option value="leadbuilder" '+(arr[i].r==='leadbuilder'?'selected':'')+'>Lead_Builder</option>'+
                '<option value="builder" '+(arr[i].r==='builder'?'selected':'')+'>Builder</option>'+
            "</select></td>" +
            "<td style='white-space:nowrap;'>" + btnUp + " " + btnDown + " <button class='mini m-green' onclick='saveStaffMember("+i+")'>💾 ذخیره</button> <button class='mini m-red' onclick='deleteStaffMember("+i+")'>🗑️ حذف</button></td>" +
        "</tr>";
    }
    
    h += "<tr style='background:rgba(0,204,255,0.1)'>"+
        "<td>+</td>" +
        "<td><input type='text' id='staff-new-name' placeholder='اسم جدید' style='width:120px; padding:8px; border-radius:6px; background:#0a0a13; color:#fff; border:1px solid #333; text-align:center;'></td>" +
        "<td><select id='staff-new-role' style='padding:8px; border-radius:6px; background:#0a0a13; color:#fff; border:1px solid #333;'>"+
            '<option value="creator">Creator</option><option value="owner">Owner</option><option value="coowner">Co-Owner</option><option value="management" selected>Management</option><option value="manager">Manager</option><option value="shopmanager">Shop_Manager</option><option value="headadmin">Head_Admin</option><option value="admin">Admin</option><option value="moderator">Moderator</option><option value="helper">Helper</option><option value="supporter">Supporter</option><option value="leadbuilder">Lead_Builder</option><option value="builder">Builder</option>'+
        "</select></td>" +
        "<td><button class='mini m-blue' onclick='addStaffMember()'>➕ افزودن</button></td>" +
    "</tr>";
    h += "</tbody></table></div>";
    c.innerHTML = h;
}

function moveStaffUp(i){
    if(!isCreator()) return;
    var arr = getStaff();
    if(i > 0){
        var temp = arr[i]; arr[i] = arr[i-1]; arr[i-1] = temp;
        saveStaff(arr); renderLeader(); 
        var c = document.getElementById("panelContent"); if(c) renderStaffPanel(c);
        showToast("⬆️ رفت بالا");
    }
}
function moveStaffDown(i){
    if(!isCreator()) return;
    var arr = getStaff();
    if(i < arr.length - 1){
        var temp = arr[i]; arr[i] = arr[i+1]; arr[i+1] = temp;
        saveStaff(arr); renderLeader(); 
        var c = document.getElementById("panelContent"); if(c) renderStaffPanel(c);
        showToast("⬇️ رفت پایین");
    }
}
function saveStaffMember(i){
    if(!isCreator()) return;
    var arr = getStaff();
    var newName = document.getElementById("staff-name-"+i).value.trim();
    var newRole = document.getElementById("staff-role-"+i).value;
    if(!newName) { showToast("اسم نمی‌تونه خالی باشه"); return; }
    arr[i].n = newName; arr[i].r = newRole;
    saveStaff(arr); renderLeader(); 
    var c = document.getElementById("panelContent"); if(c) renderStaffPanel(c);
    showToast("✅ ذخیره شد");
}
function deleteStaffMember(i){
    if(!isCreator()) return;
    if(!confirm("حذف این ادمین از لیست؟")) return;
    var arr = getStaff(); arr.splice(i, 1); saveStaff(arr); renderLeader(); 
    var c = document.getElementById("panelContent"); if(c) renderStaffPanel(c);
    showToast("🗑️ حذف شد");
}
function addStaffMember(){
    if(!isCreator()) return;
    var newName = document.getElementById("staff-new-name").value.trim();
    var newRole = document.getElementById("staff-new-role").value;
    if(!newName) { showToast("اسم نمی‌تونه خالی باشه"); return; }
    var arr = getStaff(); arr.push({n:newName, r:newRole}); saveStaff(arr); renderLeader(); 
    var c = document.getElementById("panelContent"); if(c) renderStaffPanel(c);
    showToast("✅ افزوده شد");
}
// --------------------------------------------------

function ticketCard(t){var h='<div class="row-card"><b>#'+t.id+'</b> 👤 '+esc(t.user)+' — '+esc(t.subject)+' ';h+=t.status==="open"?'<span class="st-open">باز</span>':t.status==="answered"?'<span class="st-answered">جواب داده شد</span>':'<span class="st-closed">بسته</span>';h+='<div class="small">'+new Date(t.date).toLocaleString("fa-IR")+'</div><div class="ticket-replies">';for(var i=0;i<t.replies.length;i++){h+='<div><b>'+esc(t.replies[i].by)+':</b> '+esc(t.replies[i].text)+'</div>'}h+='</div><div class="action-row"><input id="reply-'+t.id+'" placeholder="جواب بنویس..." style="flex:1;min-width:160px;margin:0"><button class="mini m-blue" onclick="replyTicket('+t.id+')">ارسال جواب</button>';if(canTickets()||t.user===curName()){h+='<button class="mini m-gray" onclick="toggleTicket('+t.id+')">'+(t.status==="closed"?"باز کردن":"بستن")+'</button>'}if(canManageUsers()){h+='<button class="mini m-red" onclick="delTicket('+t.id+')">حذف</button>'}h+='</div></div>';return h}
function renderMyTickets(){var n=curName();var all=getTickets().filter(function(t){return t.user===n});var box=document.getElementById("myTickList");if(!box)return;var h="<h3>تیکت‌های من ("+all.length+")</h3><br>";for(var i=all.length-1;i>=0;i--){h+=ticketCard(all[i])}if(!all.length)h+="<p class='small'>هنوز تیکتی نساختی</p>";box.innerHTML=h}
function createTicket(){var s=document.getElementById("tickSub").value.trim();var m=document.getElementById("tickMsg").value.trim();if(s.length<3){showToast("موضوع کوتاه است");return}if(m.length<5){showToast("متن تیکت کوتاه است");return}var all=getTickets();var t={id:Date.now(),user:curName(),subject:s,replies:[{by:curName(),text:m,date:Date.now()}],status:"open",date:Date.now()};all.push(t);saveTickets(all);showToast("✅ تیکت ارسال شد");renderPanel()}
function replyTicket(id){var inp=document.getElementById("reply-"+id);var txt=inp.value.trim();if(!txt){showToast("متن خالی است");return}var all=getTickets();for(var i=0;i<all.length;i++){if(all[i].id===id){if(all[i].status==="closed"&&!canManageUsers()){showToast("تیکت بسته است");return}all[i].replies.push({by:curName(),text:txt,date:Date.now()});all[i].status=(all[i].user===curName()&&!canTickets())?"open":"answered";break}}saveTickets(all);renderPanel()}
function toggleTicket(id){var all=getTickets();for(var i=0;i<all.length;i++){if(all[i].id===id){all[i].status=all[i].status==="closed"?"open":"closed";break}}saveTickets(all);renderPanel()}
function delTicket(id){if(!canManageUsers()){showToast("⛔ فقط مدیران ارشد");return}var all=getTickets().filter(function(t){return t.id!==id});saveTickets(all);renderPanel()}

function renderUsersView(){var q="";var inp=document.getElementById("uSearch");if(inp)q=inp.value.trim().toLowerCase();var us=getUsers();var box=document.getElementById("uListView");if(!box)return;var h='<table class="tbl"><thead><tr><th>یوزر</th><th>نقش</th><th>رنک</th><th>وضعیت</th></tr></thead><tbody>';for(var name in us){if(q&&name.toLowerCase().indexOf(q)<0)continue;h+="<tr><td>"+esc(name)+"</td><td>"+badge(normRole(us[name].role,name))+"</td><td>"+esc(us[name].rank)+"</td><td>"+(us[name].banned?"⛔ بن":"✅ سالم")+"</td></tr>"}h+="</tbody></table>";box.innerHTML=h}

function renderUsersList(){var q="";var inp=document.getElementById("uSearch");if(inp)q=inp.value.trim().toLowerCase();var us=getUsers();var box=document.getElementById("uList");if(!box)return;var h="";for(var name in us){if(q&&name.toLowerCase().indexOf(q)<0)continue;var d=us[name];var dr=normRole(d.role,name);var passLine=isCreator()?'<br><span class="small">🔑 رمز: <b dir="ltr">'+esc(d.pass)+'</b></span>':'<br><span class="small">🔑 رمز: *****</span>';h+='<div class="row-card"><b>'+esc(name)+'</b> '+badge(dr)+' <span class="small">🏅 '+esc(d.rank)+' | 🪙 '+(d.coins||0)+(d.banned?' | <span class="banned">⛔ بن</span>':"")+'</span>'+passLine+'<div class="action-row"><select id="role-'+esc(name)+'">'+'<option value="creator">Creator</option>'+'<option value="owner">Owner</option>'+'<option value="coowner">Co-Owner</option>'+'<option value="management">Management</option>'+'<option value="manager">Manager</option>'+'<option value="shopmanager">Shop_Manager</option>'+'<option value="headadmin">Head_Admin</option>'+'<option value="admin">Admin</option>'+'<option value="moderator">Moderator</option>'+'<option value="helper">Helper</option>'+'<option value="supporter">Supporter</option>'+'<option value="leadbuilder">Lead_Builder</option>'+'<option value="builder">Builder</option>'+'<option value="member">Member</option>'+'</select><button class="mini m-purple" onclick="adminSetRole(\''+esc(name)+'\')">دادن نقش</button></div><div class="action-row"><input id="rn-'+esc(name)+'" placeholder="یوزرنیم جدید برای '+esc(name)+'" style="max-width:200px;margin:0"><button class="mini m-blue" onclick="adminRename(\''+esc(name)+'\')">تغییر یوزرنیم</button></div><div class="action-row"><input id="np-'+esc(name)+'" placeholder="رمز جدید" style="max-width:200px;margin:0"><button class="mini m-green" onclick="adminSetPass(\''+esc(name)+'\')">تغییر رمز</button></div><div class="action-row"><select id="rank-'+esc(name)+'"><option>VIP</option><option>MVP</option><option>LEGEND</option><option>None</option></select><button class="mini m-green" onclick="adminSetRank(\''+esc(name)+'\')">رنک</button><input id="coin-'+esc(name)+'" placeholder="سکه" style="max-width:90px;margin:0"><button class="mini m-blue" onclick="adminAddCoin(\''+esc(name)+'\')">سکه+</button><button class="mini '+(d.banned?"m-green":"m-red")+'" onclick="adminBan(\''+esc(name)+'\')">'+(d.banned?"آن‌بن":"بن")+'</button><button class="mini m-gray" onclick="adminDel(\''+esc(name)+'\')">حذف</button></div></div>'}if(!h)h="<p class='small'>کاربری نیست</p>";box.innerHTML=h;for(var nn in us){var sel=document.getElementById("role-"+nn);if(sel)sel.value=normRole(us[nn].role,nn);var sel2=document.getElementById("rank-"+nn);if(sel2)sel2.value=us[nn].rank||"None"}}

function changeMyPass(){var o=document.getElementById("oldP").value;var nw=document.getElementById("newP").value;var m=document.getElementById("pmsg");var us=getUsers();var n=curName();if(us[n].pass!==o){m.textContent="❌ رمز فعلی اشتباه است";return}if(nw.length<4){m.textContent="❌ رمز جدید حداقل ۴ حرف";return}us[n].pass=nw;saveUsers(us);m.textContent="✅ رمزت عوض شد"}
function adminRename(oldN){if(!canManageUsers()){showToast("⛔ فقط مدیران ارشد");return}if(oldN===OWNER_USERNAME){showToast("⛔ اسم Creator را نمی‌شود عوض کرد");return}var inp=document.getElementById("rn-"+oldN);if(!inp){showToast("خطا");return}var nn=inp.value.trim();if(!validUser(nn)){showToast("❌ یوزرنیم جدید باید انگلیسی 3 تا 16 حرف باشد");return}var us=getUsers();if(us[nn]){showToast("❌ این اسم قبلا گرفته شده");return}if(!us[oldN]){showToast("❌ کاربر پیدا نشد");return}if(!isCreator()&&!canActOn(oldN)){showToast("⛔ به این کاربر دسترسی نداری");return}us[nn]=us[oldN];delete us[oldN];saveUsers(us);var os=getOrders();var ch=false;for(var i=0;i<os.length;i++){if(os[i].user===oldN){os[i].user=nn;ch=true}}if(ch)saveOrders(os);var ts=getTickets();var ch2=false;for(var j=0;j<ts.length;j++){if(ts[j].user===oldN){ts[j].user=nn;ch2=true}for(var k=0;k<ts[j].replies.length;k++){if(ts[j].replies[k].by===oldN){ts[j].replies[k].by=nn;ch2=true}}}if(ch2)saveTickets(ts);if(curName()===oldN){localStorage.setItem(SES_KEY,nn)}renderAll();renderPanel();showToast("✅ اسم عوض شد: "+oldN+" به "+nn)}
function adminSetRole(t){if(!canManageUsers()){showToast("⛔ فقط مدیران ارشد");return}var v=document.getElementById("role-"+t).value;var us=getUsers();if(t===OWNER_USERNAME&&v!=="creator"){showToast("⛔ نقش خودت را نمی‌توانی بگیری");return}if(!isCreator()&&(v==="creator"||v==="owner"||v==="coowner"||v==="management"||v==="manager")){showToast("⛔ فقط Creator می‌تواند این نقش را بدهد");return}if(!isCreator()&&!canActOn(t)){showToast("⛔ به این کاربر دسترسی نداری");return}if(!isCreator()&&(ROLE_ORDER[v]||0)>=myLevel()){showToast("⛔ نمی‌توانی هم‌سطح یا بالاتر از خودت بدهی");return}us[t].role=v;saveUsers(us);renderAll();renderPanel();showToast("نقش "+t+" شد "+v)}
function adminSetPass(t){if(!canManageUsers()){showToast("⛔ فقط مدیران ارشد");return}if(!isCreator()&&!canActOn(t)){showToast("⛔ به این کاربر دسترسی نداری");return}var v=document.getElementById("np-"+t).value;if(v.length<4){showToast("رمز حداقل ۴ حرف");return}var us=getUsers();us[t].pass=v;saveUsers(us);showToast("✅ رمز "+t+" عوض شد به: "+v);renderUsersList()}
function adminSetRank(t){if(!canManageUsers())return;if(!isCreator()&&!canActOn(t))return;var v=document.getElementById("rank-"+t).value;var us=getUsers();us[t].rank=v;saveUsers(us);renderPanel()}
function adminAddCoin(t){if(!canManageUsers())return;if(!isCreator()&&!canActOn(t))return;var v=parseInt(document.getElementById("coin-"+t).value)||0;var us=getUsers();us[t].coins=(us[t].coins||0)+v;saveUsers(us);renderPanel()}
function adminBan(t){if(!canManageUsers())return;if(t===OWNER_USERNAME){showToast("⛔ خودت را نمی‌توانی بن کنی");return}if(!isCreator()&&!canActOn(t)){showToast("⛔ دسترسی نداری");return}var us=getUsers();us[t].banned=!us[t].banned;saveUsers(us);renderUsersList()}
function adminDel(t){if(!canManageUsers())return;if(t===OWNER_USERNAME){showToast("⛔ Creator حذف نمی‌شود");return}if(!isCreator()&&!canActOn(t)){showToast("⛔ دسترسی نداری");return}if(!confirm("حذف "+t+"؟"))return;var us=getUsers();delete us[t];saveUsers(us);renderAll();renderPanel()}

function saveSet(){if(!canSettings())return;var rules=document.getElementById("setRules").value.split("\n").filter(function(x){return x.trim().length>0});var s={ip:document.getElementById("setIp").value.trim()||"play.ultramine.ir",announce:document.getElementById("setAnn").value.trim(),online:parseInt(document.getElementById("setOn").value)||1200,rules:rules.length?rules:["قوانین سرور"]};saveSettings(s);applySettings();showToast("ذخیره شد")}
function buyRank(rank){var n=curName();if(!n){openAuth();showToast("اول وارد شو");return}var price=rank==="VIP"?"89,000":rank==="MVP"?"189,000":"349,000";var os=getOrders();os.push({id:Date.now(),user:n,rank:rank,price:price,status:"pending",date:Date.now()});saveOrders(os);if(document.getElementById("panelModal").classList.contains("show"))renderPanel();showToast("✅ سفارش ثبت شد، منتظر تایید");setTimeout(function(){window.open("https://www.zarinpal.com/pg/StartPay/XXXXXX?rank="+rank+"&user="+encodeURIComponent(n),"_blank")},600)}
function approveOrder(id,btn){if(!canOrders())return;if(btn){btn.disabled=true;btn.textContent="...";try{var sibs=btn.parentNode.querySelectorAll("button");for(var b=0;b<sibs.length;b++){sibs[b].disabled=true}}catch(e){}}var os=getOrders();var us=getUsers();for(var i=0;i<os.length;i++){if(os[i].id===id){if(os[i].status!=="pending"){showToast("⛔ این سفارش قبلا بررسی شده");renderPanel();return}os[i].status="approved";if(us[os[i].user]){us[os[i].user].rank=os[i].rank;us[os[i].user].coins=(us[os[i].user].coins||0)+100}break}}saveOrders(os);saveUsers(us);renderAll();renderPanel();showToast("تایید شد ✅ تمام شد")}
function rejectOrder(id,btn){if(!canOrders())return;if(btn){btn.disabled=true;btn.textContent="...";try{var sibs2=btn.parentNode.querySelectorAll("button");for(var b2=0;b2<sibs2.length;b2++){sibs2[b2].disabled=true}}catch(e){}}var os=getOrders();for(var i=0;i<os.length;i++){if(os[i].id===id){if(os[i].status!=="pending"){showToast("⛔ این سفارش قبلا بررسی شده");renderPanel();return}os[i].status="rejected";break}}saveOrders(os);renderPanel();showToast("رد شد ❌ تمام شد")}
function voteDaily(){var n=curName();if(!n){openAuth();return}var k="ultramine_vote_"+n;var last=parseInt(localStorage.getItem(k)||"0");if(Date.now()-last<86400000){showToast("⏳ فردا دوباره");return}localStorage.setItem(k,String(Date.now()));var us=getUsers();us[n].coins=(us[n].coins||0)+50;saveUsers(us);document.getElementById("voteInfo").innerText="✅ +۵۰ سکه گرفتی!";renderAll();if(document.getElementById("panelModal").classList.contains("show"))renderPanel()}

document.addEventListener("DOMContentLoaded",function(){
    renderAll();
    var base=getSettings().online;
    setInterval(function(){
        base+=Math.floor(Math.random()*11)-5;
        if(base<800)base=800;
        var el=document.getElementById("onlineCount");
        if(el)el.innerText=base.toLocaleString("en")
    },3000);
    document.getElementById("authModal").addEventListener("click",function(e){if(e.target===this)closeAuth()});
    document.getElementById("panelModal").addEventListener("click",function(e){if(e.target===this)closePanel()})
});