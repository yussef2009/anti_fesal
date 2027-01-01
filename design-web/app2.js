
/* sell: real file picker with bilingual slot labels & preserved previews */
var uploadsEl=document.getElementById("uploads"),uploadBtns=[],uploadInputs=[];
function initUploadSlots(){
  uploadsEl.innerHTML="";uploadBtns=[];uploadInputs=[];
  var lbls=uploadLabels();
  lbls.forEach(function(l,i){
    var b=document.createElement("button");
    b.className="up";b.type="button";
    var input=document.createElement("input");
    input.type="file";input.accept="image/*";input.style.display="none";
    input.setAttribute("aria-label",l[0]);
    b.innerHTML='<svg class="ic"><use href="#i-camera"/></svg><span>'+l[0]+"</span><small>"+l[1]+"</small>";
    b.appendChild(input);
    uploadBtns.push(b);uploadInputs.push(input);
    b.addEventListener("click",function(){input.click();});
    input.addEventListener("change",function(){
      var f=input.files&&input.files[0];
      if(!f)return;
      if(sellPhotos[i])URL.revokeObjectURL(sellPhotos[i]);
      sellPhotos[i]=URL.createObjectURL(f);
      paintUploadSlot(i);
      var n=sellPhotos.filter(Boolean).length;
      toast(t("toastUploadPrefix")+n+t("toastUploadMid"));
    });
    uploadsEl.appendChild(b);
  });
}
function paintUploadSlot(i){
  var b=uploadBtns[i],inp=uploadInputs[i],l=uploadLabels()[i];
  inp.setAttribute("aria-label",l[0]);
  if(sellPhotos[i]){
    b.classList.add("done");
    b.innerHTML='<img src="'+sellPhotos[i]+'" alt=""><span class="up-lbl">'+l[0]+"</span>";
  }else{
    b.classList.remove("done");
    b.innerHTML='<svg class="ic"><use href="#i-camera"/></svg><span>'+l[0]+"</span><small>"+l[1]+"</small>";
  }
  b.appendChild(inp);
}
function refreshUploadLabels(){
  uploadBtns.forEach(function(_,i){paintUploadSlot(i);});
}
initUploadSlots();

function resetUploads(){
  sellPhotos=sellPhotos.map(function(u){if(u)URL.revokeObjectURL(u);return null;});
  uploadInputs.forEach(function(inp){inp.value="";});
  refreshUploadLabels();
}
function resetSellForm(){
  document.getElementById("sellName").value="";
  document.getElementById("sellNew").value="";
  ["sellCat","sellArea","sellUsage","sellDefect","sellAcc"].forEach(function(id){
    document.getElementById(id).selectedIndex=0;
  });
  lastSellErrKey="";
  document.getElementById("sellErr").classList.remove("show");
  resetUploads();
  lastEval=null;
  document.getElementById("resultEmpty").style.display="block";
  document.getElementById("resultContent").style.display="none";
}

function evalLocalized(ev){
  var usageAr={light:"استعمال خفيف حسب كلامك",mid:"استعمال متوسط حسب كلامك",heavy:"استعمال تقيل حسب كلامك"}[ev.usage];
  var usageEn={light:"Light use per seller",mid:"Moderate use per seller",heavy:"Heavy use per seller"}[ev.usage];
  var defAr={none:"قلت مفيش عيوب باينة",minor:"قلت فيه خدوش أو علامات بسيطة",major:"قلت فيه عيب واضح"}[ev.defect];
  var defEn={none:"No visible defects reported",minor:"Minor scratches or marks reported",major:"Clear defect reported"}[ev.defect];
  var accAr={full:"العلبة والملحقات كاملة",partial:"جزء من الملحقات موجود",none:"العلبة والملحقات مش موجودة"}[ev.acc];
  var accEn={full:"Box & accessories complete",partial:"Partial accessories included",none:"Box & accessories missing"}[ev.acc];
  var rAr=["درجة الحالة "+ev.grade+" من إجاباتك وعدد الصور"];
  var rEn=["Condition grade "+ev.grade+" from your answers & photos"];
  if(ev.defect==="major"){rAr.push("العيب الواضح اللي ذكرته");rEn.push("Clear defect you reported");}
  else if(ev.defect==="minor"){rAr.push("الخدوش والعلامات البسيطة");rEn.push("Minor scratches & marks");}
  if(ev.acc==="none"){rAr.push("غياب العلبة والملحقات");rEn.push("Missing box & accessories");}
  else if(ev.acc==="partial"){rAr.push("نقص جزء من الملحقات");rEn.push("Missing some accessories");}
  return {
    reasonsAr:rAr,reasonsEn:rEn,
    checksAr:[[usageAr,ev.usage!=="heavy"],[defAr,ev.defect==="none"],[accAr,ev.acc==="full"],
      ["رفعت "+ev.photos+(ev.photos===1?" صورة":" صور")+" من 4",ev.photos>=3]],
    checksEn:[[usageEn,ev.usage!=="heavy"],[defEn,ev.defect==="none"],[accEn,ev.acc==="full"],
      ["Uploaded "+ev.photos+" of 4 photo"+(ev.photos===1?"":"s"),ev.photos>=3]]
  };
}

function evaluate(){
  var name=document.getElementById("sellName").value.trim();
  var cat=document.getElementById("sellCat").value;
  var area=document.getElementById("sellArea").value;
  var newPrice=parseInt(document.getElementById("sellNew").value.replace(/[^\d]/g,""),10);
  var usage=document.getElementById("sellUsage").value;
  var defect=document.getElementById("sellDefect").value;
  var acc=document.getElementById("sellAcc").value;
  var photos=sellPhotos.filter(Boolean).length;
  var err=document.getElementById("sellErr");
  var key="";
  if(!name)key="sellErrName";
  else if(!newPrice||newPrice<20)key="sellErrPrice";
  else if(!cat||!area||!usage||!defect||!acc)key="sellErrSelects";
  else if(photos<1)key="sellErrPhoto";
  lastSellErrKey=key;
  if(key){err.textContent=t(key);err.classList.add("show");return null;}
  err.classList.remove("show");
  var score={light:3,mid:2,heavy:1}[usage]+{none:1,minor:0,major:-1}[defect];
  var grade=score>=4?"A":score===3?"B":score===2?"C":"D";
  var factor={A:0.68,B:0.55,C:0.42,D:0.28}[grade];
  if(acc==="partial")factor-=0.04;
  if(acc==="none")factor-=0.08;
  var raw=newPrice*factor;
  var price=raw>=1000?Math.round(raw/25)*25:Math.round(raw/5)*5;
  price=Math.max(15,price);
  var photosForConf=scenarioPhotos!==null?scenarioPhotos:photos;
  var conf=Math.min(0.95,Math.round((0.60+photosForConf*0.075+(defect!=="none"?0.02:0))*100)/100);
  return {name:name,cat:cat,area:area,newPrice:newPrice,grade:grade,price:price,conf:conf,
    split:0.68,splits:[0.62,0.24],photos:photos,usage:usage,defect:defect,acc:acc};
}

function renderResult(ev){
  lastEval=ev;
  var loc=evalLocalized(ev);
  var reasons=lang==="en"?loc.reasonsEn:loc.reasonsAr;
  var checks=lang==="en"?loc.checksEn:loc.checksAr;
  document.getElementById("resultEmpty").style.display="none";
  document.getElementById("resultContent").style.display="block";
  document.getElementById("resGrade").textContent=ev.grade;
  document.getElementById("repDate").textContent=trArea(ev.area)+" • "+trCat(ev.cat);
  document.getElementById("resName").textContent=ev.name;
  document.getElementById("resMeta").textContent=trCat(ev.cat)+" • "+trArea(ev.area)+" • "+
    (lang==="en"?(ev.photos+" of 4 photos"):(ev.photos+" من 4 صور"));
  var rows=[[t("bdNewSell"),fmtPrice(ev.newPrice),0]];
  var amounts=deductionAmounts(ev.newPrice-ev.price,{reasons:reasons,split:ev.split,splits:ev.splits});
  reasons.forEach(function(r,i){rows.push([t("bdDeduct")+r,"− "+fmtPrice(amounts[i]),0]);});
  rows.push([t("bdFinalSell"),fmtPrice(ev.price),2]);
  document.getElementById("resRows").innerHTML=rows.map(function(r){
    return '<div class="kv'+(r[2]===2?" total":"")+'"><span>'+esc(r[0])+
      '</span><b class="'+(r[2]===2?"o":"")+'">'+r[1]+"</b></div>";
  }).join("");
  document.getElementById("confVal").textContent=ev.conf.toFixed(2);
  document.getElementById("confBar").style.width=Math.round(ev.conf*100)+"%";
  document.getElementById("confWhy").textContent=scenarioPhotos!==null
    ?(lang==="en"
      ?"This number comes from the presenter scenario outside the app, simulating "+(scenarioPhotos===4?"full photos":"few photos")+" on confidence."
      :"الرقم ده من سيناريو العرض اللي برّه التطبيق، بيحاكي أثر "+(scenarioPhotos===4?"صور كاملة":"صور ناقصة")+" على الثقة.")
    :(ev.photos>=3
      ?(lang==="en"?"High confidence because you uploaded enough clear photos and answers.":"الثقة عالية عشان عدد الصور كفاية والإجابات واضحة.")
      :(lang==="en"?"Lower confidence due to fewer photos. Each extra photo raises it.":"الثقة قليلة عشان عدد الصور ناقص. كل صورة زيادة بترفعها."));
  var low=ev.conf<0.80;
  document.getElementById("reviewBox").classList.toggle("show",low);
  document.getElementById("reviewText").textContent=lang==="en"
    ?("Evaluation confidence is "+ev.conf.toFixed(2)+", below the 0.80 threshold, so this listing won't publish immediately. A reviewer will check your photos and confirm the grade and price, updating status in your Profile (notifications coming soon). This prevents unfair pricing for both sides."+
      (ev.photos<4?" Uploading more photos — especially a defect close-up — may raise confidence above 0.80.":""))
    :("ثقة التقييم "+ev.conf.toFixed(2)+" وهي تحت حد القبول 0.80، فالإعلان مش هينزل على طول. حد من الفريق هيراجع الصور بنفسه ويأكد الدرجة والسعر، وهنحدّث الحالة هنا في حسابك (قريبًا هنبعت إشعارات). كده بنقلل فرصة إن حاجة تنزل بسعر غلط يظلمك أو يظلم المشتري."+
      (ev.photos<4?" لو رفعت صور أكتر، خصوصًا صورة العيب عن قرب، ممكن الثقة تعلى وتعدي الحد.":""));
  document.getElementById("resChecks").innerHTML=checks.map(function(c){
    return '<li><span class="tick'+(c[1]?"":" warn")+'">'+
      (c[1]?'<svg class="ic"><use href="#i-check"/></svg>':"!")+"</span>"+esc(c[0])+"</li>";
  }).join("");
  var pub=document.getElementById("publishBtn");
  pub.textContent=low?t("pubLowBtn"):(t("pubNormalPrefix")+fmtPrice(ev.price));
  pub.className="btn"+(low?" black":"");
}

document.getElementById("evalBtn").addEventListener("click",function(){
  var ev=evaluate();
  if(!ev)return;
  renderResult(ev);
  go("result");
});

document.getElementById("publishBtn").addEventListener("click",function(){
  if(!lastEval)return;
  var ev=lastEval,low=ev.conf<0.80,loc=evalLocalized(ev);
  var id=Math.max.apply(null,PRODUCTS.map(function(p){return p.id;}))+1;
  var firstPhoto=sellPhotos.filter(Boolean)[0];
  var slotKeys=["main","side","detail","defect"];
  var slotShots=sellPhotos.map(function(s,i){return s?[s,slotKeys[i]]:null;}).filter(Boolean);
  var defAr=ev.defect==="major"?"فيه عيب واضح":ev.defect==="minor"?"خدوش بسيطة":"مفيش عيب باين";
  var defEn=ev.defect==="major"?"Clear defect":ev.defect==="minor"?"Minor scratches":"No visible defect";
  var p={
    id:id,img:"placeholder",imgSrc:firstPhoto||window.assetUrl("assets/no-photo.svg"),
    split:ev.split,splits:ev.splits,
    shots:slotShots.length?slotShots:[[window.assetUrl("assets/no-photo.svg"),"none"]],
    cat:ev.cat,grade:ev.grade,status:low?"pending":"available",conf:ev.conf,ageH:0,mine:true,
    name:ev.name,price:ev.price,newPrice:ev.newPrice,area:ev.area,age:"لسه نازل",
    defect:defAr,seller:userName||"إنت",
    note:"المقابلة "+(MEET[ev.area]||"في مكان عام قريب")+". عاين براحتك قبل ما تدفع.",
    checks:loc.checksAr,reasons:loc.reasonsAr,
    en:{
      name:ev.name,age:"Just posted",defect:defEn,seller:userName||"You",
      note:"Meetup: "+(MEET_EN[ev.area]||"a nearby public place")+". Inspect freely before paying.",
      checks:loc.checksEn.map(function(c){return c[0];}),reasons:loc.reasonsEn
    }
  };
  PRODUCTS.unshift(p);
  if(typeof window.onFeatureDataChange==="function")window.onFeatureDataChange();
  myListings++;renderProfile(false);
  curCat="الكل";curArea="كل المناطق";curSort="new";
  document.getElementById("sortSelect").value="new";
  document.getElementById("searchInput").value="";
  renderCats();renderAreaChips();renderGrid(true,180);
  if(low)toast(t("toastPubLow"));
  else toast(t("toastPubOk1")+fmtPrice(ev.price)+t("toastPubOk2"));
  go("home");
});

/* meeting times localized per language */
function meetTimes(p){
  var poolsAr=[
    ["النهارده 5:30 مساءً","بكره 11:00 صباحًا","بكره 8:00 مساءً"],
    ["النهارده 7:00 مساءً","بكره 1:00 ظهرًا","بعد بكره 6:00 مساءً"],
    ["بكره 10:30 صباحًا","بكره 5:00 مساءً","بعد بكره 12:30 ظهرًا"],
    ["النهارده 8:30 مساءً","بكره 4:00 عصرًا","بكره 9:00 مساءً"],
    ["بكره 12:00 ظهرًا","بعد بكره 5:30 مساءً","بعد بكره 8:00 مساءً"]];
  var poolsEn=[
    ["Today 5:30 PM","Tomorrow 11:00 AM","Tomorrow 8:00 PM"],
    ["Today 7:00 PM","Tomorrow 1:00 PM","In 2 days 6:00 PM"],
    ["Tomorrow 10:30 AM","Tomorrow 5:00 PM","In 2 days 12:30 PM"],
    ["Today 8:30 PM","Tomorrow 4:00 PM","Tomorrow 9:00 PM"],
    ["Tomorrow 12:00 PM","In 2 days 5:30 PM","In 2 days 8:00 PM"]];
  var seed=p.id+(p.seller?p.seller.charCodeAt(0):0);
  return (lang==="en"?poolsEn:poolsAr)[seed%poolsAr.length];
}

/* checkout */
function renderCheckout(keepTimeIdx){
  var p=curProduct,el=document.getElementById("checkoutBody");
  if(p.status!=="available"){
    el.innerHTML='<div class="panel ink"><h3>'+esc(pName(p))+"</h3><p class='hint'>"+t("coUnavailablePrefix")+
      statusLabelLong(p.status)+t("coUnavailableSuffix")+"</p></div>"+
      '<button class="btn ghost" id="coBack">'+t("coBackBtn")+"</button>";
    document.getElementById("coBack").addEventListener("click",function(){go("home");});
    return;
  }
  var times=meetTimes(p);
  el.innerHTML=
    '<div class="receipt"><div class="r-head"><b>'+t("coSummary")+'</b><span>'+esc(trArea(p.area))+" • "+esc(pAge(p))+"</span></div>"
    +'<div class="order-item"><img src="'+esc(p.imgSrc)+'" alt=""><div><h4>'+esc(pName(p))+"</h4><p>"+
    gradeLabel(p.grade)+" • "+t("coSeller")+": "+esc(pSeller(p))+"</p></div></div>"
    +breakdownHTML(p)
    +'<div class="kv"><span>'+t("coDelivery")+"</span><b>"+t("coDeliveryVal")+"</b></div></div>"
    +'<div class="panel"><h3>'+t("coMeeting")+'</h3><div class="meet"><div class="mic"><svg class="ic"><use href="#i-pin"/></svg></div>'
    +"<div><h4>"+esc(trMeet(p.area))+"</h4><p>"+t("coMeetDesc")+"</p></div></div>"
    +'<div class="field" style="margin:15px 0 0"><label for="meetTime">'+t("coMeetTimeLbl")+'</label><select id="meetTime">'
    +times.map(function(tm,idx){return '<option value="'+idx+'">'+tm+"</option>";}).join("")+"</select></div></div>"
    +'<div class="panel"><h3>'+t("coRules")+'</h3><ul class="check">'
    +'<li><span class="tick"><svg class="ic"><use href="#i-check"/></svg></span>'+t("coRule1")+"</li>"
    +'<li><span class="tick"><svg class="ic"><use href="#i-check"/></svg></span>'+t("coRule2")+"</li>"
    +'<li><span class="tick"><svg class="ic"><use href="#i-check"/></svg></span>'+t("coRule3")+"</li>"
    +'<li><span class="tick"><svg class="ic"><use href="#i-check"/></svg></span>'+t("coRule4")+"</li>"
    +"</ul></div>"
    +'<div class="sticky-bar"><div class="tot"><span>'+t("coPayLater")+"</span><b>"+fmtPrice(p.price)+"</b></div>"
    +'<button id="confirmBtn">'+t("coConfirmBtn")+"</button></div>";
  if(typeof keepTimeIdx==="number")document.getElementById("meetTime").selectedIndex=keepTimeIdx;
  enhanceImages(el);
  document.getElementById("confirmBtn").addEventListener("click",function(){
    var timeIdx=document.getElementById("meetTime").selectedIndex;
    var timeText=meetTimes(p)[timeIdx];
    orders.unshift({code:"AF-"+String(orderSeq++).padStart(4,"0"),product:p,timeIdx:timeIdx,statusKey:"waiting"});
    p.status="reserved";
    renderGridNow(false);
    toast(lang==="en"
      ?("Meetup confirmed for <b>"+timeText+"</b> — "+esc(trMeet(p.area))+". Listing reserved for you.")
      :("اتأكدت المقابلة <b>"+timeText+"</b> "+esc(trMeet(p.area))+"، والإعلان بقى محجوز ليك"));
    go("orders");
  });
}

/* orders */
function renderOrders(){
  var el=document.getElementById("ordersList");
  document.getElementById("ordersEmpty").style.display=orders.length?"none":"block";
  el.innerHTML=orders.map(function(o){
    var p=o.product,done=o.statusKey==="done";
    var timeTxt=meetTimes(p)[o.timeIdx||0];
    var statusTxt=done?t("orderDone"):t("orderWaiting");
    return '<div class="receipt"><div class="r-head"><b>'+t("orderLabel")+o.code+'</b><span class="status">'+statusTxt+"</span></div>"
      +'<div class="order-item"><img src="'+esc(p.imgSrc)+'" alt=""><div><h4>'+esc(pName(p))+"</h4><p>"+
      gradeLabel(p.grade)+" • "+t("coSeller")+": "+esc(pSeller(p))+"</p></div></div>"
      +'<div class="kv" style="margin-top:8px"><span>'+t("orderTime")+"</span><b>"+esc(timeTxt)+"</b></div>"
      +'<div class="kv"><span>'+t("orderPlace")+"</span><b>"+esc(trMeet(p.area))+"</b></div>"
      +'<div class="kv total"><span>'+(done?t("orderPaid"):t("orderWillPay"))+'</span><b class="o">'+fmtPrice(p.price)+"</b></div>"
      +(done?'<p class="hint" style="margin:9px 0 0">'+t("orderDoneHint")+"</p>"
        :'<p class="hint" style="margin:9px 0 0">'+t("orderWaitHint")+"</p>"
        +'<button class="complete-btn" data-complete="'+o.code+'">'+t("completeBtn")+"</button>")
      +"</div>";
  }).join("");
  enhanceImages(el);
  el.querySelectorAll("[data-complete]").forEach(function(b){
    b.addEventListener("click",function(){
      var o=orders.find(function(x){return x.code===b.dataset.complete;});
      if(!o||o.statusKey==="done")return;
      o.statusKey="done";
      o.product.status="sold";
      boughtCount++;
      renderProfile(true);renderOrders();renderGridNow(false);
      toast(t("toastOrderDone"));
    });
  });
}

function renderMyPending(){
  var list=PRODUCTS.filter(function(p){return p.status==="pending";});
  document.getElementById("pendingHint").style.display=list.length?"block":"none";
  document.getElementById("myPending").innerHTML=list.length?list.map(function(p){
    var confLabel=lang==="en"?("Conf "+p.conf.toFixed(2)):("ثقة "+p.conf.toFixed(2));
    return '<div class="kv"><span>'+esc(pName(p))+'</span><b class="o">'+confLabel+"</b></div>";
  }).join(""):'<p class="hint" style="margin:0">'+t("pendingEmpty")+"</p>";
}

function renderProfile(animateStats){
  var bEl=document.getElementById("statBought"),sEl=document.getElementById("statSold");
  if(animateStats){countUp(bEl,boughtCount);countUp(sEl,myListings);}
  else{bEl.textContent=boughtCount;sEl.textContent=myListings;}
  document.getElementById("profileName").textContent=userName||t("profileDefault");
  document.getElementById("profileAvatar").textContent=userName?userName.charAt(0):(lang==="en"?"?":"؟");
  document.getElementById("profileHint").textContent=userName?t("profileHintUser"):t("profileHintGuest");
}

/* login with real validation */
var tabLogin=document.getElementById("tabLogin"),tabSignup=document.getElementById("tabSignup");
function setTab(s){
  signup=s;
  tabLogin.classList.toggle("on",!s);tabSignup.classList.toggle("on",s);
  document.getElementById("nameField").style.display=s?"block":"none";
  document.getElementById("loginBtn").textContent=s?t("loginBtnUp"):t("loginBtnIn");
}
tabLogin.addEventListener("click",function(){setTab(false);});
tabSignup.addEventListener("click",function(){setTab(true);});
document.querySelectorAll(".otp input").forEach(function(inp,i,all){
  inp.addEventListener("input",function(){
    inp.value=inp.value.replace(/\D/g,"").slice(0,1);
    if(inp.value&&i<all.length-1)all[i+1].focus();
  });
  inp.addEventListener("keydown",function(e){
    if(e.key==="Backspace"&&!inp.value&&i>0)all[i-1].focus();
  });
});
document.getElementById("loginBtn").addEventListener("click",function(){
  var phone=document.getElementById("loginPhone").value.replace(/[\s-]/g,"");
  var code=Array.prototype.map.call(document.querySelectorAll(".otp input"),function(i){return i.value;}).join("");
  var err=document.getElementById("loginErr");
  var key="";
  if(signup&&!document.getElementById("loginName").value.trim())key="loginErrName";
  else if(!/^01\d{9}$/.test(phone))key="loginErrPhone";
  else if(code.length<4)key="loginErrOtp";
  lastLoginErrKey=key;
  if(key){err.textContent=t(key);err.classList.add("show");return;}
  err.classList.remove("show");
  var nm=document.getElementById("loginName").value.trim();
  if(nm)userName=nm;
  renderProfile(true);
  toast(userName?(lang==="en"?("Welcome, <b>"+esc(userName)+"</b>"):("أهلًا بيك يا <b>"+esc(userName)+"</b>"))
    :(lang==="en"?"Welcome to Anti-Fesal":"أهلًا بيك في آنتي فصال"));
  go("profile");
});
document.getElementById("guestBtn").addEventListener("click",function(){go("home");});
document.getElementById("logoutBtn").addEventListener("click",function(){
  orders.forEach(function(o){
    if(o.statusKey!=="done"&&o.product.status==="reserved")o.product.status="available";
  });
  orders=[];favs.clear();boughtCount=0;myListings=0;userName="";orderSeq=1;
  for(var i=PRODUCTS.length-1;i>=0;i--){if(PRODUCTS[i].mine)PRODUCTS.splice(i,1);}
  curProduct=PRODUCTS[0];
  curCat="الكل";curArea="كل المناطق";curSort="new";
  document.getElementById("sortSelect").value="new";
  document.getElementById("searchInput").value="";
  var fc=document.getElementById("favCount");
  fc.textContent="0";fc.classList.remove("show");
  document.getElementById("loginName").value="";
  document.getElementById("loginPhone").value="";
  document.querySelectorAll(".otp input").forEach(function(inp){inp.value="";});
  lastLoginErrKey="";
  document.getElementById("loginErr").classList.remove("show");
  setTab(false);
  resetSellForm();
  renderCats();renderAreaChips();renderGridNow(false);renderFavs();renderOrders();renderProduct();renderProfile(false);
  if(typeof window.onFeatureReset==="function")window.onFeatureReset();
  toast(t("toastLogout"));
  go("login");
});

/* theme toggle */
var themeBtn=document.getElementById("themeToggle"),themeManual=false;
function applyTheme(th){
  document.documentElement.setAttribute("data-theme",th);
  document.documentElement.style.colorScheme=th;
  themeBtn.setAttribute("aria-pressed",th==="dark"?"true":"false");
  themeBtn.setAttribute("aria-label",th==="dark"?t("themeToLightAria"):t("themeToDarkAria"));
  document.getElementById("themeColor").setAttribute("content",th==="dark"?"#171310":"#fbf5ec");
}
themeBtn.addEventListener("click",function(){
  themeManual=true;
  applyTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");
});
if(window.matchMedia){
  var mq=window.matchMedia("(prefers-color-scheme: dark)");
  var onScheme=function(e){if(!themeManual)applyTheme(e.matches?"dark":"light");};
  if(mq.addEventListener)mq.addEventListener("change",onScheme);
  else if(mq.addListener)mq.addListener(onScheme);
}

/* language toggle (AR/RTL default <-> EN/LTR) */
var langBtn=document.getElementById("langToggle");
function setLang(newLang){
  lang=(newLang==="en")?"en":"ar";
  document.documentElement.lang=lang;
  document.documentElement.dir=(lang==="en")?"ltr":"rtl";
  updatePageTitle();
  document.getElementById("brandLogo").textContent=t("logo");
  document.getElementById("loginLogo").textContent=t("logo");
  langBtn.textContent=t("langBtn");
  langBtn.setAttribute("aria-label",t("langBtnAria"));

  document.querySelectorAll("[data-i18n]").forEach(function(el){
    el.textContent=t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function(el){
    el.innerHTML=t(el.getAttribute("data-i18n-html"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el){
    el.setAttribute("placeholder",t(el.getAttribute("data-i18n-placeholder")));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function(el){
    el.setAttribute("aria-label",t(el.getAttribute("data-i18n-aria")));
  });

  syncToolsToggle();
  applyTheme(document.documentElement.getAttribute("data-theme")==="dark"?"dark":"light");
  renderChips();
  renderCats();
  renderAreaChips();
  refreshUploadLabels();
  setTab(signup);

  var mtEl=document.getElementById("meetTime");
  var keepIdx=mtEl?mtEl.selectedIndex:0;
  renderGridNow(false);
  renderProduct();
  renderFavs();
  renderOrders();
  if(curPage==="checkout")renderCheckout(keepIdx);
  if(lastEval)renderResult(lastEval);
  renderProfile(false);
  renderMyPending();

  if(lastSellErrKey){
    var se=document.getElementById("sellErr");
    se.textContent=t(lastSellErrKey);se.classList.add("show");
  }
  if(lastLoginErrKey){
    var le=document.getElementById("loginErr");
    le.textContent=t(lastLoginErrKey);le.classList.add("show");
  }
  if(typeof window.onFeatureLang==="function")window.onFeatureLang(lang);
}
langBtn.addEventListener("click",function(){
  setLang(lang==="ar"?"en":"ar");
});

/* sticky header shadow */
var topBar=document.querySelector(".top");
window.addEventListener("scroll",function(){
  topBar.classList.toggle("scrolled",window.scrollY>8);
},{passive:true});

/* init */
applyTheme(document.documentElement.getAttribute("data-theme")==="dark"?"dark":"light");
setLang("ar");
initScrollReveal();
go("home");
renderGrid(true,260);
