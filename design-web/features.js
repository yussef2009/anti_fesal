/* ===== Anti-Fesal extra features: AI Chat, Admin, Delivery, Seller AI ===== */
(function(){
"use strict";

/* ===== 1. i18n extensions (AR + EN parity) ===== */
var EXTRA_AR={
  sellToSellerHint:"محتاج صياغة إعلان جذابة أو تجربة الرد التلقائي على المشترين؟",
  sellToSellerBtn:"مساعد البائع بالـAI",
  menuSeller:"مساعد البائع (AI)",
  menuAdmin:"لوحة الأدمن (عرض)",
  menuDelivery:"لوحة الديليفري (عرض)",

  /* chat */
  chatFabAria:"افتح المساعد",
  chatFabLbl:"المساعد",
  chatTitle:"مساعد آنتي فصال (تجريبي)",
  chatSub:"بيبحث ويقارن في الإعلانات التجريبية فقط",
  chatCloseAria:"اقفل الشات",
  chatInputPh:"اسأل عن منتج أو قارن بين اتنين…",
  chatInputAria:"اكتب رسالتك للمساعد",
  chatSendAria:"إرسال",
  chatTyping:"المساعد بيكتب…",
  chatWelcome:"أهلًا بيك! أنا مساعد العرض التجريبي لآنتي فصال. أقدر أبحث في الـ <b>17 إعلان تجريبي</b>، أقارن بين منتجين، أرشحلك أحسن قيمة، أو أشرحلك الشراء والسعر الثابت وحد الثقة 0.80.",
  chatChipCompare:"قارن أرخص موبايلين",
  chatChipBudget:"موبايل تحت 5000",
  chatChipValue:"أحسن قيمة",
  chatChipArea:"حاجة في المنتزه",
  chatChipHow:"الشرا شغال إزاي؟",
  chatFallback:"معرفتش أفهم سؤالك بالكامل. جرّب مثلًا:",
  chatFallbackEx1:"«قارن أرخص موبايلين» أو «قارن بين هودي وجاكيت»",
  chatFallbackEx2:"«موبايل تحت 5000» أو «حاجة في المنتزه»",
  chatFallbackEx3:"«أحسن قيمة» أو «ليه مفيش فصال؟» أو «إيه حد 0.80؟»",
  chatGreeting:"أهلًا بيك! تحب تدور على منتج معين، تقارن بين اتنين، ولا تعرف إزاي السعر بيتحسب؟",
  chatCmpTitle:"مقارنة سريعة (دوس على أي منتج لفتحه):",
  chatCmpPrice:"السعر الثابت",
  chatCmpGrade:"الدرجة",
  chatCmpDefect:"العيوب",
  chatCmpArea:"المنطقة",
  chatCmpStatus:"الحالة",
  chatCmpWinner:"الأفضل قيمة",
  chatCmpVerdictLbl:"الخلاصة: ",
  chatCmpNotEnough:"ملقيتش منتجين مختلفين كفاية للمقارنة. جرّب تكتب «قارن أرخص موبايلين» أو اسم منتجين محددين.",
  chatAvail:"متاح",
  chatDetailIntro:"دي تفاصيل الإعلان المطابق لسؤالك (دوس عليه عشان تفتحه):",
  chatNoResults:"ملقيتش إعلانات مطابقة للفلتر ده دلوقتي. جرّب ترفع الميزانية أو تغيّر المنطقة أو الكلمة.",
  chatListIntro:"دي أقرب الإعلانات المتاحة لسؤالك (دوس على أي إعلان لفتحه):",
  chatValueIntro:"دي أعلى 3 صفقات قيمة من الإعلانات المتاحة (حسب نسبة الخصم عن سعر الجديد ودرجة الحالة):",
  chatWhyFixed:"<b>ليه السعر ثابت ومفيش فصال؟</b><br>عشان السعر بيتحسب بشفافية من سعر الجديد التقريبي ودرجة الحالة (A–D) والعيوب الظاهرة في الصور. البائع والمشتري بيشوفوا نفس التفكيك قبل المقابلة — كده مفيش إحراج ولا تفاوض ولا مفاجآت.",
  chatWhyHow:"<b>البيع والشرا ماشيين إزاي؟</b><ul><li>البائع يرفع صور من كذا زاوية (منها صورة العيب).</li><li>التقييم يطلع درجة حالة وسعر ثابت وتفكيك واضح.</li><li>لو الثقة تحت <b>0.80</b> الإعلان يروح مراجعة بشرية وميظهرش في الرئيسية.</li><li>المشتري يقابل البائع في مكان عام، يعاين، وبعدين يدفع (ولو مختلف يرفض مجانًا).</li></ul>",
  chatWhyGate:"<b>إيه حد الثقة 0.80 والمراجعة البشرية؟</b><br>لما التقييم يطلع بثقة أقل من <b>0.80</b> (مثلًا بسبب صور قليلة أو إضاءة ضعيفة)، الإعلان مش بيتنشر فورًا. بيتحط في طابور المراجعة البشرية في لوحة الأدمن، ومبيظهرش على الرئيسية غير بعد ما مراجع يأكد الدرجة والسعر.",
  chatWhyGrades:"<b>معنى درجات الحالة (A–D):</b><ul><li><b>A</b>: شبه جديدة، استعمال خفيف ومفيش عيوب باينة.</li><li><b>B</b>: حالة كويسة، علامات استعمال بسيطة.</li><li><b>C</b>: مستهلكة شوية بس شغالة وسليمة.</li><li><b>D</b>: فيها عيب واضح مذكور في الإعلان ومحسوب في السعر.</li></ul>",

  /* admin */
  adminTitle:"لوحة الأدمن",
  adminSub:"إدارة الإعلانات وطابور المراجعة البشرية",
  adminDemoNote:"لوحة عرض تجريبية — الإحصائيات والطلبات والعناصر التجريبية محفوظة في الذاكرة فقط ومفيش سيرفر فعلي.",
  admStatTotal:"إجمالي الإعلانات",
  admStatAvail:"متاح على الرئيسية",
  admStatPending:"بانتظار المراجعة",
  admStatOrders:"الطلبات",
  admStatusChartTitle:"توزيع الإعلانات حسب الحالة",
  admGradeChartTitle:"توزيع درجات الحالة (A–D)",
  admQueueTitle:"طابور المراجعة البشرية (تحت 0.80)",
  admResetQueue:"إعادة ضبط العينات",
  admQueueHint:"أي إعلان ثقة تقييمه أقل من 0.80 بيتوقف هنا ومش بيظهر على الرئيسية غير بعد الموافقة.",
  admPendingEmpty:"<b>الطابور فاضي</b>مفيش إعلانات مستنية مراجعة دلوقتي. تقدر تعيد ضبط عينات العرض من الزرار فوق.",
  admOrdersTitle:"نظرة عامة على الطلبات",
  admStAvail:"متاح",
  admStReserved:"محجوز",
  admStSold:"اتباع",
  admStPending:"قيد المراجعة",
  admApproveBtn:"موافقة ونشر",
  admRejectBtn:"رفض وحذف",
  admDemoBadge:"عينة عرض",
  admUserBadge:"إعلان من التطبيق",
  admConfLbl:"الثقة",
  admToastApproved:"تمت الموافقة على <b>",
  admToastApprovedEnd:"</b> — ظهر دلوقتي على الرئيسية!",
  admToastRejected:"اترفض واتشال من الطابور: <b>",
  admToastReset:"اتعادت عينات طابور المراجعة التجريبية",
  admOrdersDemoHint:"دي صفوف طلبات تجريبية للعرض فقط (لما تعمل طلب من صفحة الشراء هيظهر هنا تلقائيًا).",
  admGradeRow:"درجة ",

  /* delivery */
  delivTitle:"الديليفري / المندوب",
  delivSub:"لوحة متابعة وتوزيع الطلبات التجريبية",
  delivDemoNote:"محاكاة عرض تجريبية — المندوبين والمسارات والأرقام للعرض فقط ومفيش تتبع فعلي.",
  delivStatActive:"نشط الآن (عرض)",
  delivStatDone:"اتسلّم النهارده (عرض)",
  delivStatPending:"قيد التعيين (عرض)",
  delivMapTitle:"خريطة المناطق (تمثيل بصري تجريبي)",
  delivMapAria:"خريطة توضيحية لمناطق الإسكندرية",
  delivRetryTitle:"ملاحظة محاكاة إعادة المحاولة:",
  delivRetryNote:"في حالة فشل تحديث موقع المندوب، النظام التجريبي بيفترض محاولتين تلقائيتين لإعادة الاتصال (بعد 3 ثوانٍ ثم 6 ثوانٍ) قبل تحويل الحالة للمراجعة اليدوية — نص توضيحي للعرض فقط.",
  delivBoardTitle:"لوحة توزيع الطلبات",
  delivResetBtn:"إعادة ضبط اللوحة",
  delivStage0:"تم التعيين",
  delivStage1:"تم الاستلام",
  delivStage2:"في الطريق",
  delivStage3:"تم التسليم",
  delivAdvanceBtn:"ترقية المرحلة ← ",
  delivDoneBtn:"اكتمل التسليم",
  delivDriverLbl:"المندوب",
  delivFromLbl:"من",
  delivToLbl:"إلى",
  delivToastAdv:"اتحدثت حالة طلب <b>",
  delivToastAdvMid:"</b> إلى: <b>",
  delivToastReset:"اتعادت لوحة الديليفري التجريبية لحالتها الأولى",
  delivAlexLabel:"ساحل الإسكندرية (تمثيل تقريبي — عرض)",

  /* seller AI */
  sellerAiTitle:"مساعد البائع",
  sellerAiSub:"توليد إعلان صادق ومُحاكاة الرد التلقائي بالسعر الثابت",
  sellerDemoNote:"نسخة محاكاة تجريبية — الصياغات والردود بتتولد محليًا من بيانات الإعلان بدون إرسال حقيقي أو مبالغة.",
  sellerPickLbl:"اختار الإعلان",
  sellerTabsAria:"أدوات مساعد البائع",
  sellerTabMkt:"مولّد التسويق",
  sellerTabReply:"صندوق الرد التلقائي",
  sellerMineTag:"إعلانك",
  mktHead:"توليد نص إعلاني صادق",
  mktVariantsHint:"3 صياغات مختلفة",
  mktDesc:"المساعد بيكتب الإعلان من الدرجة والسعر والعيوب الحقيقية المسجلة في الإعلان — من غير وعود زيادة أو تغيير في السعر الثابت.",
  mktGenBtn:"ولّد الإعلان",
  mktRegenBtn:"صياغة تانية",
  mktCopyBtn:"نسخ الإعلان",
  mktLoadingTxt:"المساعد بيجهز صياغة صادقة للإعلان...",
  mktEmptyTitle:"لسه مولّدتش إعلان للمنتج ده",
  mktEmptyDesc:"دوس «ولّد الإعلان» وهنطلعلك عنوان جذاب، نص متوازن، هاشتاجات، و3 نصايح للنشر.",
  mktHonestTag:"ملتزم بالدرجة والعيوب الحقيقية",
  mktTitleLbl:"العنوان المقترح",
  mktBodyLbl:"نص الإعلان",
  mktTagsLbl:"الهاشتاجات",
  mktTipsLbl:"3 نصايح للنشر",
  mktVariantPrefix:"صياغة ",
  mktToastCopied:"اتنسخ نص الإعلان للحافظة",
  mktToastCopyFail:"مقدرش ينسخ تلقائيًا — حدد النص وانسخه يدويًا",

  /* auto-reply */
  arSimNotice:"محاكاة فقط — الأسئلة افتراضية ومفيش أي رسالة بتتبعت فعليًا. الردود بتحافظ على السعر الثابت بأدب.",
  arToggleLbl:"الرد التلقائي",
  arToggleAria:"تفعيل الرد التلقائي",
  arStateOn:"شغّال",
  arStateOff:"مقفول",
  arModeLbl:"وضع الرد",
  arModeReview:"مراجعة قبل الإرسال",
  arModeAuto:"إرسال تلقائي",
  arSimBuyerBtn:"محاكاة سؤال مشتري",
  arThreadEmpty:"<b>مفيش رسائل لسه</b>فعّل «الرد التلقائي» أو دوس «محاكاة سؤال مشتري» لتجربة ردود المساعد.",
  arDraftTitle:"مسودة رد المساعد — راجعها وعدّلها قبل الإرسال",
  arReviewTag:"وضع المراجعة",
  arSendDraftBtn:"ابعت الرد",
  arDiscardBtn:"تجاهل",
  arBuyerLbl:"مشتري (محاكاة)",
  arSellerLbl:"مساعد البائع",
  arBadgeAuto:"اترسل تلقائي (محاكاة)",
  arBadgeReviewed:"اتراجع واترسل (محاكاة)",
  arOffNote:"الرد التلقائي مقفول حاليًا. فعّله فوق عشان المساعد يجهز رد تلقائي أو مسودة للمراجعة.",
  arToggleOnToast:"اتفعّل «الرد التلقائي» (محاكاة) — هيوصل سؤال مشتري تجريبي دلوقتي",
  arToggleOffToast:"اتقفل «الرد التلقائي»",
  arSentToast:"اتنشر الرد في المحاكاة (مفيش رسالة حقيقية اتبعتت)",
  arDraftEmptyErr:"اكتب ردًا قبل الإرسال"
};

var EXTRA_EN={
  sellToSellerHint:"Need honest ad copy or want to try fixed-price auto-replies?",
  sellToSellerBtn:"Seller AI Assistant",
  menuSeller:"Seller AI Assistant",
  menuAdmin:"Admin dashboard (demo)",
  menuDelivery:"Delivery board (demo)",

  /* chat */
  chatFabAria:"Open assistant",
  chatFabLbl:"Assistant",
  chatTitle:"Anti-Fesal Assistant (Demo)",
  chatSub:"Searches & compares demo listings only",
  chatCloseAria:"Close chat",
  chatInputPh:"Ask about an item or compare two…",
  chatInputAria:"Type a message for the assistant",
  chatSendAria:"Send",
  chatTyping:"Assistant is typing…",
  chatWelcome:"Hi! I'm the Anti-Fesal demo assistant. I can search the <b>17 demo listings</b>, compare two items, suggest the best value, or explain buying, fixed pricing, and the 0.80 gate.",
  chatChipCompare:"Compare cheapest two phones",
  chatChipBudget:"Phone under 5000",
  chatChipValue:"Best value",
  chatChipArea:"Something in Montaza",
  chatChipHow:"How buying works?",
  chatFallback:"I didn't quite catch that. Try something like:",
  chatFallbackEx1:'"compare the two cheapest phones" or "compare hoodie vs jacket"',
  chatFallbackEx2:'"phone under 5000" or "something in Montaza"',
  chatFallbackEx3:'"best value", "why fixed price?", or "what is the 0.80 gate?"',
  chatGreeting:"Hello! Want to search for a listing, compare two items, or learn how fixed pricing works?",
  chatCmpTitle:"Quick comparison (click any item to open):",
  chatCmpPrice:"Fixed price",
  chatCmpGrade:"Grade",
  chatCmpDefect:"Defects",
  chatCmpArea:"Area",
  chatCmpStatus:"Status",
  chatCmpWinner:"Best value",
  chatCmpVerdictLbl:"Verdict: ",
  chatCmpNotEnough:"I couldn't find two distinct items to compare. Try \"compare the two cheapest phones\" or name two items.",
  chatAvail:"Available",
  chatDetailIntro:"Here's the listing matching your question (click to open):",
  chatNoResults:"No listings matched those filters right now. Try raising the budget, changing area, or broadening the keyword.",
  chatListIntro:"Here are the closest available listings (click any card to open):",
  chatValueIntro:"Top 3 value picks from available listings (scored by discount vs new price and condition grade):",
  chatWhyFixed:"<b>Why is the price fixed (no haggling)?</b><br>Every price is calculated transparently from the approx. new price, condition grade (A–D), and visible photo defects. Buyer and seller see the exact same breakdown upfront — zero awkward negotiation.",
  chatWhyHow:"<b>How does buying work?</b><ul><li>The seller uploads photos from multiple angles (including defects).</li><li>Evaluation sets a condition grade, fixed price, and breakdown.</li><li>Below <b>0.80</b> confidence, listings wait for human review and stay hidden from Home.</li><li>The buyer meets in a public place, inspects, and pays after (or declines for free).</li></ul>",
  chatWhyGate:"<b>What is the 0.80 gate & human review?</b><br>When evaluation confidence falls below <b>0.80</b> (e.g. too few photos or poor lighting), the listing doesn't publish immediately. It enters the human review queue in Admin and stays hidden from Home until approved.",
  chatWhyGrades:"<b>Condition grades (A–D):</b><ul><li><b>A</b>: Like new, light use with no visible defects.</li><li><b>B</b>: Good condition, minor signs of wear.</li><li><b>C</b>: Noticeable wear, still fully functional.</li><li><b>D</b>: Clear defect noted in listing and factored into the price.</li></ul>",

  /* admin */
  adminTitle:"Admin Dashboard",
  adminSub:"Manage listings & the human-review queue",
  adminDemoNote:"Demo dashboard — stats, orders, and sample review items live in memory only with no real server.",
  admStatTotal:"Total listings",
  admStatAvail:"Live on Home",
  admStatPending:"Pending review",
  admStatOrders:"Orders",
  admStatusChartTitle:"Listings by status",
  admGradeChartTitle:"Grade distribution (A–D)",
  admQueueTitle:"Human-review queue (below 0.80)",
  admResetQueue:"Reset samples",
  admQueueHint:"Any listing with evaluation confidence below 0.80 pauses here and stays hidden from Home until approved.",
  admPendingEmpty:"<b>Queue is empty</b>No listings are awaiting review right now. You can reset the demo samples above.",
  admOrdersTitle:"Orders overview",
  admStAvail:"Available",
  admStReserved:"Reserved",
  admStSold:"Sold",
  admStPending:"Pending review",
  admApproveBtn:"Approve & publish",
  admRejectBtn:"Reject & remove",
  admDemoBadge:"Demo sample",
  admUserBadge:"App listing",
  admConfLbl:"Conf",
  admToastApproved:"Approved <b>",
  admToastApprovedEnd:"</b> — now live on Home!",
  admToastRejected:"Rejected & removed from queue: <b>",
  admToastReset:"Demo human-review samples restored",
  admOrdersDemoHint:"These are demo order rows (orders placed through Checkout appear here automatically).",
  admGradeRow:"Grade ",

  /* delivery */
  delivTitle:"Delivery / Courier",
  delivSub:"Demo dispatcher board & route tracker",
  delivDemoNote:"Demo simulation — drivers, routes, and stats are illustrative only with no real tracking.",
  delivStatActive:"Active now (demo)",
  delivStatDone:"Delivered today (demo)",
  delivStatPending:"Pending assignment (demo)",
  delivMapTitle:"District map (demo visual)",
  delivMapAria:"Illustrative map of Alexandria districts",
  delivRetryTitle:"Retry simulation note:",
  delivRetryNote:"If a courier location update fails, the demo design assumes two automatic retry attempts (after 3s, then 6s) before flagging manual review — illustrative demo text only.",
  delivBoardTitle:"Dispatch board",
  delivResetBtn:"Reset board",
  delivStage0:"Assigned",
  delivStage1:"Picked up",
  delivStage2:"On the way",
  delivStage3:"Delivered",
  delivAdvanceBtn:"Advance to → ",
  delivDoneBtn:"Delivered",
  delivDriverLbl:"Driver",
  delivFromLbl:"From",
  delivToLbl:"To",
  delivToastAdv:"Updated order <b>",
  delivToastAdvMid:"</b> to: <b>",
  delivToastReset:"Demo delivery board reset to initial state",
  delivAlexLabel:"Alexandria Coast (illustrative demo)",

  /* seller AI */
  sellerAiTitle:"Seller AI Assistant",
  sellerAiSub:"Honest ad generator & fixed-price auto-reply simulation",
  sellerDemoNote:"Demo simulation — ad copy and replies are generated locally from listing data with no real sending or exaggeration.",
  sellerPickLbl:"Choose a listing",
  sellerTabsAria:"Seller AI tools",
  sellerTabMkt:"Marketing generator",
  sellerTabReply:"Auto-reply inbox",
  sellerMineTag:"Yours",
  mktHead:"Generate honest ad copy",
  mktVariantsHint:"3 distinct variants",
  mktDesc:"The assistant builds copy from the listing's real grade, fixed price, and disclosed defects — no inflated claims or price changes.",
  mktGenBtn:"Generate ad",
  mktRegenBtn:"Regenerate variant",
  mktCopyBtn:"Copy ad text",
  mktLoadingTxt:"Assistant is drafting honest ad copy...",
  mktEmptyTitle:"No ad copy generated yet",
  mktEmptyDesc:"Click \"Generate ad\" to get a catchy title, honest description, hashtags, and 3 posting tips.",
  mktHonestTag:"Matches real grade & defects",
  mktTitleLbl:"Suggested title",
  mktBodyLbl:"Ad description",
  mktTagsLbl:"Hashtags",
  mktTipsLbl:"3 posting tips",
  mktVariantPrefix:"Variant ",
  mktToastCopied:"Ad text copied to clipboard",
  mktToastCopyFail:"Couldn't copy automatically — please select and copy manually",

  /* auto-reply */
  arSimNotice:"Simulation only — buyer questions are simulated and nothing is really sent. Replies politely hold the fixed price.",
  arToggleLbl:"Auto-reply",
  arToggleAria:"Toggle auto-reply",
  arStateOn:"ON",
  arStateOff:"OFF",
  arModeLbl:"Reply mode",
  arModeReview:"Review before send",
  arModeAuto:"Auto-send",
  arSimBuyerBtn:"Simulate buyer question",
  arThreadEmpty:"<b>No messages yet</b>Turn on \"Auto-reply\" or click \"Simulate buyer question\" to try assistant replies.",
  arDraftTitle:"Assistant draft — review & edit before sending",
  arReviewTag:"Review mode",
  arSendDraftBtn:"Send reply",
  arDiscardBtn:"Discard",
  arBuyerLbl:"Buyer (simulated)",
  arSellerLbl:"Seller AI Assistant",
  arBadgeAuto:"Auto-sent (simulated)",
  arBadgeReviewed:"Reviewed & sent (simulated)",
  arOffNote:"Auto-reply is currently OFF. Toggle it on above so the assistant drafts or auto-sends replies.",
  arToggleOnToast:"Auto-reply enabled (simulation) — a demo buyer question is arriving",
  arToggleOffToast:"Auto-reply turned off",
  arSentToast:"Reply posted in simulation (nothing really sent)",
  arDraftEmptyErr:"Write a reply before sending"
};

Object.assign(UI.ar,EXTRA_AR);
Object.assign(UI.en,EXTRA_EN);

/* ===== 2. Demo seeds & feature state ===== */
function makeAdminSeed(){
  return [
    {id:101,img:"boardgame",imgSrc:window.assetUrl("assets/boardgame.jpg"),cat:"أخرى",grade:"B",status:"pending",conf:0.71,ageH:0.2,demoSeed:true,
     name:"لعبة طاولة استراتيجية كاملة (صور ناقصة)",price:420,newPrice:950,area:"ميامي",age:"من 12 دقيقة",
     defect:"تآكل بسيط على أطراف الكرتونة، القطع كاملة حسب البائع",seller:"طارق ع.",
     note:"اللعبة كاملة بس مرفعتش غير صورة واحدة، فالثقة تحت 0.80.",
     checks:[["الكرتونة ظاهرة وسليمة من بره",1],["صورة واحدة بس مرفوعة — مفيش صور للقطع من جوه",0]],
     reasons:["درجة الحالة B","ثقة منخفضة بسبب قلة الصور"],
     en:{name:"Complete Strategy Board Game (few photos)",age:"12 min ago",defect:"Minor wear on box edges; pieces complete per seller",
         seller:"Tarek A.",note:"All pieces included, only uploaded 1 photo so confidence is below 0.80.",
         checks:["Box looks intact from outside","Only 1 photo uploaded — inner pieces not pictured"],
         reasons:["Grade B condition","Low confidence due to few photos"]}},
    {id:102,img:"headphones",imgSrc:window.assetUrl("assets/headphones.jpg"),cat:"موبايلات وإلكترونيات",grade:"C",status:"pending",conf:0.68,ageH:1.1,demoSeed:true,
     name:"سماعة راس سلكية (إضاءة ضعيفة في الصور)",price:310,newPrice:820,area:"سيدي بشر",age:"من ساعة",
     defect:"تفاصيل وسائد الأذن مش واضحة كفاية في الصورة",seller:"يوسف م.",
     note:"الإضاءة كانت ضعيفة وقت التصوير ومستني مراجعة الدرجة.",
     checks:[["الهيكل العام باين سليم",1],["إضاءة الصورة ضعيفة ومحتاجة تأكيد يدوي للعيوب",0]],
     reasons:["درجة الحالة C التقديرية","ضعف إضاءة الصور"],
     en:{name:"Wired Over-Ear Headphones (low light photo)",age:"1 hr ago",defect:"Ear pad details unclear in dim photo",
         seller:"Youssef M.",note:"Lighting was dim when photographed — awaiting manual review.",
         checks:["Frame looks generally intact","Photo lighting too dim; manual check needed"],
         reasons:["Preliminary Grade C","Poor photo lighting"]}},
    {id:103,img:"sneakers",imgSrc:window.assetUrl("assets/sneakers.jpg"),cat:"أحذية",grade:"C",status:"pending",conf:0.74,ageH:2.5,demoSeed:true,
     name:"سنيكرز قماش رمادي 43 (بدون صورة النعل)",price:380,newPrice:1100,area:"باكوس",age:"من ساعتين ونص",
     defect:"صورة النعل السفلي ناقصة، الباقي شكله نضيف",seller:"ندى س.",
     note:"صورته من الجنب والوش بس ونسيت أصور النعل.",
     checks:[["الجزء العلوي باين سليم",1],["مفيش صورة للنعل السفلي لتأكيد التآكل",0]],
     reasons:["درجة الحالة C التقديرية","غياب صورة النعل"],
     en:{name:"Grey Canvas Sneakers — Size 43 (missing sole photo)",age:"2.5 hrs ago",defect:"Sole photo missing; upper looks clean",
         seller:"Nada S.",note:"Only shot top and side angles — forgot the sole photo.",
         checks:["Upper looks intact","No sole photo to verify tread wear"],
         reasons:["Preliminary Grade C","Missing sole photo"]}}
  ];
}

function makeDeliverySeed(){
  return [
    {id:"DL-201",prodId:1,driverAr:"مصطفى حسن",driverEn:"Mostafa Hassan",initAr:"م",initEn:"M",
     from:"المنتزه",to:"سيدي بشر",stage:2},
    {id:"DL-202",prodId:4,driverAr:"كريم عادل",driverEn:"Karim Adel",initAr:"ك",initEn:"K",
     from:"المندرة",to:"ميامي",stage:1},
    {id:"DL-203",prodId:7,driverAr:"عمر فؤاد",driverEn:"Omar Fouad",initAr:"ع",initEn:"O",
     from:"فلمنج",to:"باكوس",stage:0},
    {id:"DL-204",prodId:14,driverAr:"خالد سامي",driverEn:"Khaled Sami",initAr:"خ",initEn:"K",
     from:"المنتزه",to:"العصافرة",stage:3}
  ];
}

var adminDemoPending=makeAdminSeed();
var deliveries=makeDeliverySeed();
var selectedDeliveryId="DL-201";

/* chat state */
var chatOpen=false, chatBusy=false;
var chatHistory=[{role:"bot",kind:"welcome"}];

/* seller state */
var sellerTab="mkt";
var sellerSelectedId=PRODUCTS[0].id;
var mktVariantIdx=0, mktGenerated=false, mktBusy=false;
var mktTimer=null;
var arEnabled=false, arMode="review", arMessages=[], arQuestionIdx=0, arPendingDraft=null, arTyping=false, arAutoFired=false;
var arTimer=null;

/* ===== 3. Helpers ===== */
function getProdById(id){
  return PRODUCTS.find(function(p){return p.id===id;})||null;
}
function liveProducts(){
  return PRODUCTS.filter(function(p){return p.status!=="pending";});
}
function copyText(txt,okMsg,failMsg){
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(function(){toast(okMsg);}).catch(function(){fallbackCopy(txt,okMsg,failMsg);});
  }else{fallbackCopy(txt,okMsg,failMsg);}
}
function fallbackCopy(txt,okMsg,failMsg){
  try{
    var ta=document.createElement("textarea");
    ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";
    document.body.appendChild(ta);ta.select();
    var ok=document.execCommand("copy");
    document.body.removeChild(ta);
    toast(ok?okMsg:failMsg);
  }catch(e){toast(failMsg);}
}
function delay(ms){return prefersReducedMotion()?80:ms;}

/* ===== 4. AI Chat Assistant ===== */
var chatFab=document.getElementById("chatFab");
var chatPanel=document.getElementById("chatPanel");
var chatCloseBtn=document.getElementById("chatCloseBtn");
var chatMessagesEl=document.getElementById("chatMessages");
var chatSuggestionsEl=document.getElementById("chatSuggestions");
var chatInputEl=document.getElementById("chatInput");
var chatSendBtn=document.getElementById("chatSendBtn");

function setChatOpen(open){
  chatOpen=!!open;
  chatPanel.classList.toggle("open",chatOpen);
  chatPanel.setAttribute("aria-hidden",chatOpen?"false":"true");
  chatFab.setAttribute("aria-expanded",chatOpen?"true":"false");
  chatFab.classList.toggle("hidden-open",chatOpen);
  if(chatOpen){
    renderChatSuggestions();
    renderChatMessages();
    setTimeout(function(){chatInputEl.focus();},120);
  }
}

function renderChatSuggestions(){
  var chips=[
    t("chatChipCompare"),
    t("chatChipBudget"),
    t("chatChipValue"),
    t("chatChipArea"),
    t("chatChipHow")
  ];
  chatSuggestionsEl.innerHTML=chips.map(function(txt){
    return '<button type="button" class="chat-chip" data-chip="'+esc(txt)+'">'+esc(txt)+"</button>";
  }).join("");
  chatSuggestionsEl.querySelectorAll("[data-chip]").forEach(function(b){
    b.addEventListener("click",function(){
      sendChatMessage(b.dataset.chip);
    });
  });
}

function chatCardHTML(p){
  return '<button type="button" class="chat-card" data-chat-open="'+p.id+'">'
    +'<img src="'+esc(p.imgSrc)+'" alt="">'
    +'<div class="chat-card-info"><h5>'+esc(pName(p))+'</h5>'
    +'<div class="chat-card-meta"><span class="tag g'+p.grade+'">'+p.grade+'</span>'
    +'<span>'+esc(trArea(p.area))+'</span>'
    +(p.status!=="available"?'<span>• '+esc(statusLabel(p.status))+'</span>':"")
    +'</div></div>'
    +'<div class="chat-card-price">'+fmtPrice(p.price)+'</div></button>';
}

function valueScore(p){
  var disc=(p.newPrice>p.price)?((p.newPrice-p.price)/p.newPrice):0;
  var gScore={A:4,B:3,C:2,D:1}[p.grade]||1;
  var availBoost=p.status==="available"?12:0;
  return disc*65+gScore*9+availBoost;
}

function compareVerdict(a,b,winner){
  var other=winner.id===a.id?b:a;
  var discW=Math.round(((winner.newPrice-winner.price)/winner.newPrice)*100);
  var discO=Math.round(((other.newPrice-other.price)/other.newPrice)*100);
  if(lang==="en"){
    var reasons=[];
    if(winner.grade!==other.grade&&({A:4,B:3,C:2,D:1}[winner.grade]>({A:4,B:3,C:2,D:1}[other.grade])))reasons.push("higher grade ("+winner.grade+" vs "+other.grade+")");
    if(winner.price<other.price)reasons.push("lower price ("+fmtPrice(winner.price)+" vs "+fmtPrice(other.price)+")");
    if(discW>discO)reasons.push("bigger saving vs new ("+discW+"% vs "+discO+"%)");
    if(winner.status==="available"&&other.status!=="available")reasons.push("available right now");
    return esc(pName(winner))+" — "+(reasons.length?reasons.join(", "):"stronger overall grade-to-price balance")+".";
  }
  var rAr=[];
  if(winner.grade!==other.grade&&({A:4,B:3,C:2,D:1}[winner.grade]>({A:4,B:3,C:2,D:1}[other.grade])))rAr.push("درجة أعلى ("+winner.grade+" مقابل "+other.grade+")");
  if(winner.price<other.price)rAr.push("سعر أقل ("+fmtPrice(winner.price)+" مقابل "+fmtPrice(other.price)+")");
  if(discW>discO)rAr.push("وفر أكبر عن الجديد ("+discW+"% مقابل "+discO+"%)");
  if(winner.status==="available"&&other.status!=="available")rAr.push("متاح فورًا للشراء");
  return esc(pName(winner))+" — "+(rAr.length?rAr.join("، "):"توازن أفضل بين الحالة والسعر")+".";
}

function renderCompareHTML(items){
  var a=items[0],b=items[1];
  var winner=valueScore(a)>=valueScore(b)?a:b;
  var col=function(p){
    var isWin=p.id===winner.id;
    var st=p.status==="available"?t("chatAvail"):statusLabel(p.status);
    return '<div class="chat-cmp-col'+(isWin?" winner":"")+'">'
      +(isWin?'<span class="chat-win-tag">'+t("chatCmpWinner")+'</span>':"")
      +'<button type="button" class="chat-cmp-open" data-chat-open="'+p.id+'">'
      +'<img src="'+esc(p.imgSrc)+'" alt="">'
      +'<strong>'+esc(pName(p))+'</strong>'
      +'<span class="chat-cmp-price">'+fmtPrice(p.price)+'</span></button>'
      +'<div class="chat-cmp-rows">'
      +'<div><span>'+t("chatCmpGrade")+'</span><b>'+esc(gradeLabel(p.grade))+'</b></div>'
      +'<div><span>'+t("chatCmpDefect")+'</span><b>'+esc(pDefect(p))+'</b></div>'
      +'<div><span>'+t("chatCmpArea")+'</span><b>'+esc(trArea(p.area))+'</b></div>'
      +'<div><span>'+t("chatCmpStatus")+'</span><b>'+esc(st)+'</b></div>'
      +'</div></div>';
  };
  return '<div class="chat-bubble">'+t("chatCmpTitle")+'</div>'
    +'<div class="chat-compare"><div class="chat-cmp-grid">'+col(a)+col(b)+'</div>'
    +'<div class="chat-verdict"><b>'+t("chatCmpVerdictLbl")+'</b>'+compareVerdict(a,b,winner)+'</div></div>';
}

function renderChatMessages(){
  chatMessagesEl.innerHTML=chatHistory.map(function(m){
    if(m.role==="user"){
      return '<div class="chat-msg user"><div class="chat-bubble">'+esc(m.text)+'</div></div>';
    }
    if(m.kind==="welcome")return '<div class="chat-msg bot"><div class="chat-bubble">'+t("chatWelcome")+'</div></div>';
    if(m.kind==="text")return '<div class="chat-msg bot"><div class="chat-bubble">'+t(m.key)+'</div></div>';
    if(m.kind==="combined")return '<div class="chat-msg bot"><div class="chat-bubble">'+m.keys.map(function(k){return t(k);}).join("<br><br>")+'</div></div>';
    if(m.kind==="fallback"){
      return '<div class="chat-msg bot"><div class="chat-bubble">'+t("chatFallback")
        +'<ul><li>'+t("chatFallbackEx1")+'</li><li>'+t("chatFallbackEx2")+'</li><li>'+t("chatFallbackEx3")+'</li></ul></div></div>';
    }
    if(m.kind==="compare"){
      var items=m.ids.map(getProdById).filter(Boolean);
      if(items.length<2)return '<div class="chat-msg bot"><div class="chat-bubble">'+t("chatCmpNotEnough")+'</div></div>';
      return '<div class="chat-msg bot">'+renderCompareHTML(items)+'</div>';
    }
    if(m.kind==="list"||m.kind==="detail"||m.kind==="value"){
      var list=m.ids.map(getProdById).filter(Boolean);
      if(!list.length)return '<div class="chat-msg bot"><div class="chat-bubble">'+t("chatNoResults")+'</div></div>';
      var intro=m.kind==="detail"?t("chatDetailIntro"):m.kind==="value"?t("chatValueIntro"):t("chatListIntro");
      var extra=(m.kind==="value")
        ?list.map(function(p){
          var pct=Math.round(((p.newPrice-p.price)/p.newPrice)*100);
          var note=lang==="en"?("Saves "+pct+"% vs new • Grade "+p.grade):("وفر "+pct+"% عن الجديد • درجة "+p.grade);
          return chatCardHTML(p)+'<div class="hint" style="font-size:11px;margin:-3px 4px 3px">'+esc(note)+'</div>';
        }).join("")
        :list.map(chatCardHTML).join("");
      return '<div class="chat-msg bot"><div class="chat-bubble">'+intro+'</div><div class="chat-cards">'+extra+'</div></div>';
    }
    return "";
  }).join("");

  if(chatBusy){
    var typing=document.createElement("div");
    typing.className="chat-msg bot";
    typing.innerHTML='<div class="chat-typing"><span class="typing-dots"><i></i><i></i><i></i></span><span>'+esc(t("chatTyping"))+'</span></div>';
    chatMessagesEl.appendChild(typing);
  }
  chatMessagesEl.querySelectorAll("[data-chat-open]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var id=parseInt(btn.dataset.chatOpen,10);
      setChatOpen(false);
      openProduct(id);
    });
  });
  chatMessagesEl.scrollTop=chatMessagesEl.scrollHeight;
}

/* NLU parser over live PRODUCTS */
var CAT_SYNONYMS=[
  {cat:"موبايلات وإلكترونيات",words:["موبايل","موبايلات","هاتف","تليفون","فون","ايفون","iphone","phone","phones","smartphone","لابتوب","laptop","lenovo","تابلت","tablet","galaxy","سماعه","سماعات","earbuds","headphones","sony","anker","ساعه","watch","amazfit","الكترونيات","electronics"]},
  {cat:"ملابس",words:["ملابس","هدوم","هودي","hoodie","جاكيت","jacket","جينز","jeans","بنطلون","كاب","cap","clothing","clothes"]},
  {cat:"أحذية",words:["كوتشي","حذاء","احذيه","شوز","sneakers","shoes","shoe","kids"]},
  {cat:"شنط واكسسوارات",words:["شنطه","شنط","حقيبه","ضهر","يد","backpack","handbag","bag","bags"]},
  {cat:"حاجات بيت",words:["بيت","مروحه","fan","home"]},
  {cat:"أخرى",words:["عجله","دراجه","bike","bicycle","لعبه","boardgame","board","game"]}
];

function detectArea(nq){
  var keys=Object.keys(AREA_EN);
  for(var i=0;i<keys.length;i++){
    var ar=keys[i];
    if(ar==="كل المناطق")continue;
    if(nq.indexOf(norm(ar))>-1||nq.indexOf(norm(AREA_EN[ar]))>-1)return ar;
  }
  return "";
}
function detectCat(nq){
  for(var i=0;i<CAT_SYNONYMS.length;i++){
    var entry=CAT_SYNONYMS[i];
    for(var j=0;j<entry.words.length;j++){
      if(nq.indexOf(norm(entry.words[j]))>-1)return entry.cat;
    }
  }
  return "";
}
function detectIsPhoneOnly(nq){
  return /(موبايل|موبايلين|ايفون|\biphone\b|\bphones?\b|تليفون|فون|smartphone)/.test(nq);
}
function isPhoneProduct(p){
  return p.img==="phone"||p.img==="crackedphone"||/(?:\biphone\b|\bphone\b|ايفون|موبايل|هاتف|تليفون)/i.test(p.name);
}
function detectBudget(nq){
  var m=nq.match(/(?:تحت|اقل من|بحد اقصي|ميزانيه|under|below|less than|max|budget)\s*(\d{2,6})/);
  if(m)return parseInt(m[1],10);
  var m2=nq.match(/(\d{2,6})\s*(?:جنيه|ج\b|egp|le\b)/);
  if(m2)return parseInt(m2[1],10);
  return null;
}
function detectGrade(nq){
  var m=nq.match(/(?:درجه|grade)\s*([abcd])\b/);
  return m?m[1].toUpperCase():"";
}
function productMatchScore(p,tokens){
  var e=pEn(p);
  var hay=norm(p.name+" "+p.cat+" "+p.area+" "+p.defect+" "+p.seller+" "+
    (CAT_EN[p.cat]||"")+" "+(AREA_EN[p.area]||"")+" "+p.img+" "+
    (e?(e.name+" "+e.defect+" "+e.seller):""));
  var s=0;
  tokens.forEach(function(tok){
    if(tok.length<2)return;
    if(hay.indexOf(tok)>-1)s+=(norm(p.name).indexOf(tok)>-1||norm(e&&e.name||"").indexOf(tok)>-1)?3:1;
  });
  return s;
}
var STOP_WORDS=["قارن","مقارنه","الفرق","بين","وبين","و","مع","او","في","من","علي","عن","عايز","محتاج","حاجة","حاجه","ابحث","دور","تحت","اقل","بحد","اقصي","سعر","ارخص","اغلي","احسن","افضل","قيمه","ممكن","ايه","ازاي","ليه","compare","between","and","vs","versus","with","the","two","cheapest","cheap","best","value","under","below","in","for","me","find","show","something","item","items","please","how","what","why","is","a","an"];

function parseChatQuery(raw){
  var nq=norm(raw).trim();
  if(!nq)return {kind:"fallback"};

  /* explanations */
  var explainKeys=[];
  if(/(0\.80|0\.8|ثقه|مراجعه|بشريه|gate|confidence|human review|review queue|threshold)/.test(nq))explainKeys.push("chatWhyGate");
  if(/(درجات|درجه الحاله|grade|grades|a-d|a - d)/.test(nq))explainKeys.push("chatWhyGrades");
  if(/(فصال|ثابت|تفاوض|hagg|negoti|fixed price)/.test(nq))explainKeys.push("chatWhyFixed");
  if(/(الشرا|اشتري|شغال ازاي|طريقه الشراء|معاينه|how buying|how does buying|buying work|meetup|inspect)/.test(nq))explainKeys.push("chatWhyHow");
  if(explainKeys.length===1)return {kind:"text",key:explainKeys[0]};
  if(explainKeys.length>1)return {kind:"combined",keys:explainKeys};

  var pool=liveProducts();
  var area=detectArea(nq);
  var cat=detectCat(nq);
  var budget=detectBudget(nq);
  var grade=detectGrade(nq);
  var phoneOnly=detectIsPhoneOnly(nq);

  /* compare intent */
  if(/(قارن|مقارنه|الفرق|compare|\bvs\b|versus|difference|مقابل|موبايلين)/.test(nq)){
    if(/(ارخص|cheapest|lowest|two cheapest)/.test(nq)){
      var sub=pool.slice();
      if(phoneOnly){
        var phones=sub.filter(isPhoneProduct);
        sub=phones.length>=2?phones:sub.filter(function(p){return p.cat==="موبايلات وإلكترونيات";});
      }else if(cat){
        var byCat=sub.filter(function(p){return p.cat===cat;});
        if(byCat.length>=2)sub=byCat;
      }
      sub.sort(function(a,b){return a.price-b.price;});
      return {kind:"compare",ids:sub.slice(0,2).map(function(p){return p.id;})};
    }
    /* try splitting X vs/and/و Y (supports both "هودي و جاكيت" and "هودي وجاكيت") */
    var parts=raw.split(/\s+(?:وبين|vs\.?|versus|and|or|مقابل)\s+|\s+و(?=\S)|\s*,\s*/i).map(function(s){
      return norm(s).replace(/^(?:قارن|قارنلي|مقارنه|بين|الفرق|compare|between)\s+/g,"").trim();
    }).filter(function(s){return s.length>=2;});
    if(parts.length>=2){
      var picked=[];
      parts.forEach(function(part){
        var toks=part.split(/\s+/).filter(function(w){return w.length>=2&&STOP_WORDS.indexOf(w)===-1;});
        if(!toks.length)return;
        var best=null,bestScore=0;
        pool.forEach(function(p){
          if(picked.indexOf(p.id)>-1)return;
          var sc=productMatchScore(p,toks);
          if(sc>bestScore){bestScore=sc;best=p;}
        });
        if(best&&bestScore>0)picked.push(best.id);
      });
      if(picked.length===2)return {kind:"compare",ids:picked};
      if(picked.length===1){
        var first=getProdById(picked[0]);
        var buddy=pool.filter(function(p){return p.id!==first.id&&p.cat===first.cat;})[0]||
                  pool.filter(function(p){return p.id!==first.id;})[0];
        if(buddy)return {kind:"compare",ids:[first.id,buddy.id]};
      }
    }
    /* fallback compare in detected category */
    var cmpPool=phoneOnly
      ?pool.filter(isPhoneProduct)
      :(cat?pool.filter(function(p){return p.cat===cat;}):pool);
    if(cmpPool.length<2)cmpPool=pool;
    cmpPool=cmpPool.slice().sort(function(a,b){return a.price-b.price;});
    return {kind:"compare",ids:cmpPool.slice(0,2).map(function(p){return p.id;})};
  }

  /* best value / recommend */
  if(/(قيمه|صفقه|رشح|ترشح|انصح|احسن|افضل|best value|best deal|recommend|top pick|worth)/.test(nq)){
    var vPool=pool.filter(function(p){
      if(p.status!=="available")return false;
      if(area&&p.area!==area)return false;
      if(cat&&p.cat!==cat)return false;
      if(budget!==null&&p.price>budget)return false;
      if(phoneOnly&&!isPhoneProduct(p))return false;
      return true;
    });
    vPool.sort(function(a,b){return valueScore(b)-valueScore(a);});
    return {kind:"value",ids:vPool.slice(0,3).map(function(p){return p.id;})};
  }

  /* greeting */
  if(/^(هاي|اهلا|سلام|مرحبا|صباح|مساء|ازيك|hi|hello|hey|salam)\b/.test(nq)&&!cat&&!area&&budget===null){
    return {kind:"text",key:"chatGreeting"};
  }

  /* search / filter / specific listing lookup */
  var tokens=nq.split(/\s+/).filter(function(w){
    return w.length>=2&&!/^\d+$/.test(w)&&STOP_WORDS.indexOf(w)===-1;
  });
  var filtered=pool.filter(function(p){
    if(area&&p.area!==area)return false;
    if(budget!==null&&p.price>budget)return false;
    if(grade&&p.grade!==grade)return false;
    if(phoneOnly){
      if(!isPhoneProduct(p))return false;
    }else if(cat&&p.cat!==cat)return false;
    return true;
  });

  var genericCatWords=["موبايل","موبايلات","هاتف","تليفون","فون","phone","phones","الكترونيات","electronics","ملابس","هدوم","clothing","clothes","احذيه","shoes","شنط","bags","بيت","home","اخرى","other"];
  var specificTokens=tokens.filter(function(w){return genericCatWords.indexOf(w)===-1;});
  if(specificTokens.length&&!area&&budget===null&&!grade){
    var scored=pool.map(function(p){return {p:p,s:productMatchScore(p,specificTokens)};})
      .filter(function(x){return x.s>0;})
      .sort(function(a,b){return b.s-a.s;});
    if(scored.length===1||(scored.length>1&&scored[0].s>=scored[1].s+2)){
      return {kind:"detail",ids:[scored[0].p.id]};
    }
    if(scored.length){
      return {kind:"list",ids:scored.slice(0,5).map(function(x){return x.p.id;})};
    }
    if(!cat)return {kind:"fallback"};
  }

  if(area||cat||budget!==null||grade||phoneOnly){
    if(budget!==null)filtered.sort(function(a,b){return a.price-b.price;});
    else filtered.sort(function(a,b){return (a.status==="available"?0:1)-(b.status==="available"?0:1)||a.price-b.price;});
    return {kind:"list",ids:filtered.slice(0,5).map(function(p){return p.id;})};
  }

  return {kind:"fallback"};
}

function sendChatMessage(raw){
  var text=(raw||"").trim();
  if(!text||chatBusy)return;
  chatInputEl.value="";
  chatHistory.push({role:"user",text:text});
  chatBusy=true;
  renderChatMessages();
  var wait=delay(650+Math.floor(Math.random()*220));
  setTimeout(function(){
    var reply=parseChatQuery(text);
    reply.role="bot";
    chatBusy=false;
    chatHistory.push(reply);
    renderChatMessages();
  },wait);
}

chatFab.addEventListener("click",function(){setChatOpen(!chatOpen);});
chatCloseBtn.addEventListener("click",function(){setChatOpen(false);});
chatSendBtn.addEventListener("click",function(){sendChatMessage(chatInputEl.value);});
chatInputEl.addEventListener("keydown",function(e){
  if(e.key==="Enter"){e.preventDefault();sendChatMessage(chatInputEl.value);}
});

/* ===== 5. Admin Dashboard ===== */
function getPendingQueue(){
  var realPending=PRODUCTS.filter(function(p){return p.status==="pending";});
  return realPending.concat(adminDemoPending);
}

function renderBarList(elId,rows,maxVal){
  var el=document.getElementById(elId);
  if(!el)return;
  var denom=Math.max(1,maxVal);
  el.innerHTML=rows.map(function(r){
    var pct=Math.round((r.count/denom)*100);
    return '<div class="bar-row"><div class="bar-lbl"><span>'+esc(r.label)+'</span><b>'+r.count+' ('+pct+'%)</b></div>'
      +'<div class="bar-track"><i class="bar-fill '+r.cls+'" data-pct="'+pct+'"></i></div></div>';
  }).join("");
  requestAnimationFrame(function(){
    requestAnimationFrame(function(){
      el.querySelectorAll(".bar-fill").forEach(function(bar){
        bar.style.width=bar.getAttribute("data-pct")+"%";
      });
    });
  });
}

function renderAdmin(){
  var queue=getPendingQueue();
  var allForStats=PRODUCTS.concat(adminDemoPending);
  var avail=PRODUCTS.filter(function(p){return p.status==="available";}).length;
  var reserved=PRODUCTS.filter(function(p){return p.status==="reserved";}).length;
  var sold=PRODUCTS.filter(function(p){return p.status==="sold";}).length;
  var pending=queue.length;
  var ordersCount=orders.length;

  countUp(document.getElementById("admStatTotal"),allForStats.length);
  countUp(document.getElementById("admStatAvail"),avail);
  countUp(document.getElementById("admStatPending"),pending);
  countUp(document.getElementById("admStatOrders"),ordersCount);

  renderBarList("admStatusBars",[
    {label:t("admStAvail"),count:avail,cls:"c-green"},
    {label:t("admStReserved"),count:reserved,cls:"c-orange"},
    {label:t("admStSold"),count:sold,cls:"c-dark"},
    {label:t("admStPending"),count:pending,cls:"c-amber"}
  ],allForStats.length);

  var gCounts={A:0,B:0,C:0,D:0};
  allForStats.forEach(function(p){if(gCounts[p.grade]!=null)gCounts[p.grade]++;});
  renderBarList("admGradeBars",[
    {label:t("admGradeRow")+"A",count:gCounts.A,cls:"c-green"},
    {label:t("admGradeRow")+"B",count:gCounts.B,cls:"c-orange"},
    {label:t("admGradeRow")+"C",count:gCounts.C,cls:"c-amber"},
    {label:t("admGradeRow")+"D",count:gCounts.D,cls:"c-red"}
  ],allForStats.length);

  /* pending queue */
  document.getElementById("admPendingBadge").textContent=queue.length;
  var qEl=document.getElementById("admPendingList");
  document.getElementById("admPendingEmpty").style.display=queue.length?"none":"block";
  qEl.innerHTML=queue.map(function(p){
    var badge=p.demoSeed?t("admDemoBadge"):t("admUserBadge");
    return '<div class="queue-card">'
      +'<img src="'+esc(p.imgSrc)+'" alt="">'
      +'<div class="queue-info"><h4>'+esc(pName(p))+'</h4>'
      +'<p>'+esc(trCat(p.cat))+' • '+esc(trArea(p.area))+' • '+fmtPrice(p.price)+' • '+esc(pDefect(p))+'</p>'
      +'<div class="queue-meta">'
      +'<span class="tag g'+p.grade+'">'+p.grade+'</span>'
      +'<span class="conf-pill">'+t("admConfLbl")+' '+p.conf.toFixed(2)+'</span>'
      +'<span class="demo-pill">'+esc(badge)+'</span>'
      +'</div></div>'
      +'<div class="queue-actions">'
      +'<button type="button" class="btn-approve" data-adm-approve="'+p.id+'" data-demo="'+(p.demoSeed?1:0)+'">'+t("admApproveBtn")+'</button>'
      +'<button type="button" class="btn-reject" data-adm-reject="'+p.id+'" data-demo="'+(p.demoSeed?1:0)+'">'+t("admRejectBtn")+'</button>'
      +'</div></div>';
  }).join("");

  qEl.querySelectorAll("[data-adm-approve]").forEach(function(b){
    b.addEventListener("click",function(){approveQueueItem(+b.dataset.admApprove,b.dataset.demo==="1");});
  });
  qEl.querySelectorAll("[data-adm-reject]").forEach(function(b){
    b.addEventListener("click",function(){rejectQueueItem(+b.dataset.admReject,b.dataset.demo==="1");});
  });

  /* orders overview */
  var oEl=document.getElementById("admOrdersList");
  var demoRows=orders.length?null:[
    {code:"AF-DEMO-1",item:pName(PRODUCTS[0]),area:trArea(PRODUCTS[0].area),price:PRODUCTS[0].price,status:t("orderWaiting"),demo:true},
    {code:"AF-DEMO-2",item:pName(PRODUCTS[12]),area:trArea(PRODUCTS[12].area),price:PRODUCTS[12].price,status:t("orderDone"),demo:true}
  ];
  document.getElementById("admOrdersBadge").textContent=orders.length||0;
  if(orders.length){
    oEl.innerHTML=orders.map(function(o){
      return '<div class="adm-order-row"><div class="adm-order-main"><strong>'+esc(o.code)+' — '+esc(pName(o.product))+'</strong>'
        +'<span>'+esc(trArea(o.product.area))+' • '+esc(pSeller(o.product))+'</span></div>'
        +'<div class="adm-order-right"><b>'+fmtPrice(o.product.price)+'</b>'
        +'<span class="status">'+(o.statusKey==="done"?t("orderDone"):t("orderWaiting"))+'</span></div></div>';
    }).join("");
  }else{
    oEl.innerHTML='<p class="hint" style="margin:0 0 8px">'+t("admOrdersDemoHint")+'</p>'+demoRows.map(function(r){
      return '<div class="adm-order-row"><div class="adm-order-main"><strong>'+esc(r.code)+' — '+esc(r.item)+'</strong>'
        +'<span>'+esc(r.area)+'</span></div>'
        +'<div class="adm-order-right"><span class="demo-pill">'+t("admDemoBadge")+'</span>'
        +'<b>'+fmtPrice(r.price)+'</b><span class="status">'+esc(r.status)+'</span></div></div>';
    }).join("");
  }
}

function approveQueueItem(id,isDemo){
  var item=null;
  if(isDemo){
    var idx=adminDemoPending.findIndex(function(x){return x.id===id;});
    if(idx===-1)return;
    item=adminDemoPending.splice(idx,1)[0];
    item.status="available";item.ageH=0;item.demoSeed=false;
    PRODUCTS.unshift(item);
  }else{
    item=PRODUCTS.find(function(x){return x.id===id&&x.status==="pending";});
    if(!item)return;
    item.status="available";item.ageH=0;
  }
  renderAreaChips();renderGridNow(false);renderMyPending();renderAdmin();renderSellerListingSelect();
  toast(t("admToastApproved")+esc(pName(item))+t("admToastApprovedEnd"));
}

function rejectQueueItem(id,isDemo){
  var item=null;
  if(isDemo){
    var idx=adminDemoPending.findIndex(function(x){return x.id===id;});
    if(idx===-1)return;
    item=adminDemoPending.splice(idx,1)[0];
  }else{
    var rIdx=PRODUCTS.findIndex(function(x){return x.id===id&&x.status==="pending";});
    if(rIdx===-1)return;
    item=PRODUCTS.splice(rIdx,1)[0];
  }
  renderMyPending();renderAdmin();renderSellerListingSelect();
  toast(t("admToastRejected")+esc(pName(item))+"</b>");
}

document.getElementById("admResetQueueBtn").addEventListener("click",function(){
  var seeds=makeAdminSeed();
  seeds.forEach(function(s){
    var existsInProducts=PRODUCTS.some(function(p){return p.id===s.id;});
    var existsInQueue=adminDemoPending.some(function(p){return p.id===s.id;});
    if(!existsInProducts&&!existsInQueue)adminDemoPending.push(s);
  });
  renderAdmin();
  toast(t("admToastReset"));
});

/* ===== 6. Delivery Dispatcher Board ===== */
var DISTRICT_COORDS={
  "فلمنج":{x:95,y:178},
  "باكوس":{x:148,y:210},
  "سيدي بشر":{x:255,y:152},
  "ميامي":{x:340,y:138},
  "العصافرة":{x:428,y:126},
  "المندرة":{x:506,y:112},
  "المنتزه":{x:568,y:98},
  "أبو قير":{x:625,y:66}
};
var STAGE_KEYS=["delivStage0","delivStage1","delivStage2","delivStage3"];

function renderDeliveryMap(){
  var svg=document.getElementById("delivMapSvg");
  var active=deliveries.find(function(d){return d.id===selectedDeliveryId;})||deliveries[0];
  var fromPt=DISTRICT_COORDS[active.from]||DISTRICT_COORDS["المنتزه"];
  var toPt=DISTRICT_COORDS[active.to]||DISTRICT_COORDS["سيدي بشر"];
  var tFrac=[0.08,0.34,0.68,1.0][active.stage]||0.1;
  var cx=fromPt.x+(toPt.x-fromPt.x)*tFrac;
  var cy=fromPt.y+(toPt.y-fromPt.y)*tFrac;

  document.getElementById("delivMapRouteLabel").textContent=
    active.id+" • "+trArea(active.from)+" → "+trArea(active.to);

  var districtNames=Object.keys(DISTRICT_COORDS);
  var roadPts=districtNames.filter(function(n){return n!=="باكوس";}).map(function(n){
    return DISTRICT_COORDS[n].x+","+DISTRICT_COORDS[n].y;
  }).join(" ");

  var nodesSvg=districtNames.map(function(name){
    var pt=DISTRICT_COORDS[name];
    var isFrom=name===active.from, isTo=name===active.to;
    var cls="map-node-dot"+(isFrom?" from":isTo?" to":"");
    var labelY=(name==="باكوس")?pt.y+22:pt.y-14;
    return '<circle class="'+cls+'" cx="'+pt.x+'" cy="'+pt.y+'" r="'+(isFrom||isTo?8:5.5)+'"/>'
      +'<text class="map-node-lbl" x="'+pt.x+'" y="'+labelY+'" text-anchor="middle">'+esc(trArea(name))+'</text>';
  }).join("");

  svg.innerHTML=
    '<rect class="map-water" x="0" y="0" width="680" height="260"/>'
    +'<line class="map-grid-line" x1="0" y1="65" x2="680" y2="65"/>'
    +'<line class="map-grid-line" x1="0" y1="130" x2="680" y2="130"/>'
    +'<line class="map-grid-line" x1="0" y1="195" x2="680" y2="195"/>'
    +'<path class="map-land" d="M0,182 Q130,155 245,142 T495,98 T680,45 L680,260 L0,260 Z"/>'
    +'<polyline class="map-road" points="'+roadPts+'"/>'
    +'<line class="map-road" x1="95" y1="178" x2="148" y2="210"/>'
    +'<line class="map-road" x1="148" y1="210" x2="255" y2="152"/>'
    +'<line class="map-route-line" x1="'+fromPt.x+'" y1="'+fromPt.y+'" x2="'+toPt.x+'" y2="'+toPt.y+'"/>'
    +nodesSvg
    +'<circle class="map-courier-ring" cx="'+cx+'" cy="'+cy+'" r="10"/>'
    +'<circle class="map-courier" cx="'+cx+'" cy="'+cy+'" r="7"/>'
    +'<text class="map-node-lbl" x="18" y="28" opacity="0.72">'+esc(t("delivAlexLabel"))+'</text>';
}

function renderDelivery(){
  var activeCount=deliveries.filter(function(d){return d.stage===1||d.stage===2;}).length;
  var doneCount=deliveries.filter(function(d){return d.stage===3;}).length;
  var pendingCount=deliveries.filter(function(d){return d.stage===0;}).length;

  countUp(document.getElementById("delivStatActive"),activeCount);
  countUp(document.getElementById("delivStatDone"),doneCount);
  countUp(document.getElementById("delivStatPending"),pendingCount);

  renderDeliveryMap();

  var cardsEl=document.getElementById("delivCards");
  cardsEl.innerHTML=deliveries.map(function(d){
    var p=getProdById(d.prodId)||PRODUCTS[0];
    var driver=lang==="en"?d.driverEn:d.driverAr;
    var init=lang==="en"?d.initEn:d.initAr;
    var isSel=d.id===selectedDeliveryId;
    var isDone=d.stage>=3;
    var nextLabel=isDone?t("delivDoneBtn"):(t("delivAdvanceBtn")+t(STAGE_KEYS[d.stage+1]));

    var stepper=STAGE_KEYS.map(function(k,idx){
      var cls="step"+(idx<d.stage?" done":idx===d.stage?" cur":"");
      var dot=idx<d.stage?"✓":(idx+1);
      return '<div class="'+cls+'"><span class="step-dot">'+dot+'</span><small>'+esc(t(k))+'</small></div>';
    }).join("");

    return '<article class="deliv-card'+(isSel?" active":"")+'" data-deliv-sel="'+d.id+'">'
      +'<div class="deliv-top">'
      +'<div class="deliv-avatar">'+esc(init)+'</div>'
      +'<div class="deliv-driver"><strong>'+esc(driver)+'</strong><span>'+t("delivDriverLbl")+' • '+esc(d.id)+'</span></div>'
      +'<span class="status">'+esc(t(STAGE_KEYS[d.stage]))+'</span>'
      +'</div>'
      +'<div class="deliv-route"><span>'+t("delivFromLbl")+': <b>'+esc(trArea(d.from))+'</b></span>'
      +'<span class="r-arr">→</span><span>'+t("delivToLbl")+': <b>'+esc(trArea(d.to))+'</b></span></div>'
      +'<div class="deliv-item"><img src="'+esc(p.imgSrc)+'" alt=""><div><h5>'+esc(pName(p))+'</h5><span>'+fmtPrice(p.price)+'</span></div></div>'
      +'<div class="stepper">'+stepper+'</div>'
      +'<button type="button" class="btn deliv-adv-btn'+(isDone?" ghost":"")+'" data-deliv-adv="'+d.id+'"'+(isDone?" disabled":"")+'>'+esc(nextLabel)+'</button>'
      +'</article>';
  }).join("");

  cardsEl.querySelectorAll("[data-deliv-sel]").forEach(function(card){
    card.addEventListener("click",function(e){
      if(e.target.closest("[data-deliv-adv]"))return;
      selectedDeliveryId=card.dataset.delivSel;
      renderDelivery();
    });
  });
  cardsEl.querySelectorAll("[data-deliv-adv]").forEach(function(btn){
    btn.addEventListener("click",function(e){
      e.stopPropagation();
      var d=deliveries.find(function(x){return x.id===btn.dataset.delivAdv;});
      if(!d||d.stage>=3)return;
      d.stage++;
      selectedDeliveryId=d.id;
      renderDelivery();
      toast(t("delivToastAdv")+esc(d.id)+t("delivToastAdvMid")+esc(t(STAGE_KEYS[d.stage]))+"</b>");
    });
  });
}

document.getElementById("delivResetBtn").addEventListener("click",function(){
  deliveries=makeDeliverySeed();
  selectedDeliveryId=deliveries[0].id;
  renderDelivery();
  toast(t("delivToastReset"));
});

/* ===== 7. Seller AI Assistant ===== */
var sellerSelectEl=document.getElementById("sellerListingSelect");
var sellerPreviewEl=document.getElementById("sellerListingPreview");
var tabSellerMkt=document.getElementById("tabSellerMkt");
var tabSellerReply=document.getElementById("tabSellerReply");
var sellerMktPane=document.getElementById("sellerMktPane");
var sellerReplyPane=document.getElementById("sellerReplyPane");

function getSellerProd(){
  return getProdById(sellerSelectedId)||PRODUCTS[0];
}

function renderSellerListingSelect(){
  var sorted=PRODUCTS.slice().sort(function(a,b){return (b.mine?1:0)-(a.mine?1:0);});
  if(!sorted.some(function(p){return p.id===sellerSelectedId;}))sellerSelectedId=sorted[0].id;
  sellerSelectEl.innerHTML=sorted.map(function(p){
    var tag=p.mine?(" ["+t("sellerMineTag")+"]"):"";
    return '<option value="'+p.id+'"'+(p.id===sellerSelectedId?" selected":"")+'>'+esc(pName(p))+" — "+fmtPrice(p.price)+tag+'</option>';
  }).join("");
  renderSellerPreview();
}

function renderSellerPreview(){
  var p=getSellerProd();
  sellerPreviewEl.innerHTML=
    '<img src="'+esc(p.imgSrc)+'" alt="">'
    +'<div class="sp-info"><h4>'+esc(pName(p))+'</h4>'
    +'<p><span class="tag g'+p.grade+'">'+p.grade+'</span> • '+esc(trArea(p.area))+' • '+esc(pDefect(p))+'</p></div>'
    +'<div class="sp-price">'+fmtPrice(p.price)+'</div>';
}

function setSellerTab(tab){
  sellerTab=tab;
  var isMkt=tab==="mkt";
  tabSellerMkt.classList.toggle("on",isMkt);
  tabSellerMkt.setAttribute("aria-selected",isMkt?"true":"false");
  tabSellerReply.classList.toggle("on",!isMkt);
  tabSellerReply.setAttribute("aria-selected",!isMkt?"true":"false");
  sellerMktPane.style.display=isMkt?"block":"none";
  sellerReplyPane.style.display=isMkt?"none":"block";
}

function buildMarketingCopy(p,variant){
  var nm=pName(p), area=trArea(p.area), meet=trMeet(p.area), def=pDefect(p);
  var pct=p.newPrice>p.price?Math.round(((p.newPrice-p.price)/p.newPrice)*100):0;
  var catLbl=trCat(p.cat);
  var hashArea=area.replace(/\s+/g,"_");
  var hashCat=catLbl.replace(/[&\s]+/g,"_");

  if(lang==="en"){
    var titles=[
      nm+" — Honest Grade "+p.grade+" at Fixed "+fmtPrice(p.price),
      "Save "+pct+"% vs New: "+nm+" ("+area+")",
      "Inspect First, Pay After: "+nm+" — Grade "+p.grade
    ];
    var bodies=[
      "Listing "+nm+" in "+area+". Condition grade is "+p.grade+" ("+gradeLabel(p.grade)+").\nDisclosed condition/defect: "+def+".\nFixed price: "+fmtPrice(p.price)+" (approx. new price: "+fmtPrice(p.newPrice)+") — no haggling, price is calculated transparently.\nMeetup: "+meet+". Pay only after inspecting in person.",
      nm+" is available at a fixed price of "+fmtPrice(p.price)+", which is "+pct+"% below the estimated new price of "+fmtPrice(p.newPrice)+".\nRated Grade "+p.grade+". Full honesty on condition: "+def+".\nPickup & inspection at "+meet+" ("+area+"). If it doesn't match the photos, you can walk away with zero cost.",
      "Looking for "+nm+" in "+area+" without back-and-forth haggling?\nReal grade: "+p.grade+". Exact note: "+def+".\nPrice is fixed at "+fmtPrice(p.price)+".\nLet's meet at "+meet+", inspect everything calmly, and pay only if you're happy."
    ];
    var tips=[
      "Upload a clear close-up of the defect ("+def+") to keep buyer trust and evaluation confidence above 0.80.",
      "Suggest a daytime public meetup at "+meet+" so buyers can inspect comfortably.",
      "Keep the fixed price breakdown visible — transparent pricing avoids wasted haggling messages."
    ];
    var tags=["#AntiFesal","#"+hashArea,"#Grade"+p.grade,"#FixedPrice","#"+hashCat];
    return {title:titles[variant],body:bodies[variant],tags:tags,tips:tips};
  }

  var titlesAr=[
    nm+" — درجة "+p.grade+" بسعر ثابت "+fmtPrice(p.price),
    "وفّر "+pct+"% عن الجديد: "+nm+" ("+area+")",
    "عاين الأول وادفع بعدين: "+nm+" — حالة "+p.grade
  ];
  var bodiesAr=[
    "متاح "+nm+" في "+area+" بدرجة حالة "+p.grade+" ("+gradeLabel(p.grade)+").\nحالة الحاجة والعيب بكل صراحة: "+def+".\nالسعر ثابت: "+fmtPrice(p.price)+" (سعر الجديد تقريبًا "+fmtPrice(p.newPrice)+") — مفيش فصال لأن السعر محسوب بتفكيك واضح.\nالمقابلة: "+meet+" والدفع بعد المعاينة.",
    "فرصة واضحة على "+nm+" بسعر ثابت "+fmtPrice(p.price)+" — يعني وفر "+pct+"% عن سعر الجديد التقريبي ("+fmtPrice(p.newPrice)+").\nالتقييم: درجة "+p.grade+". العيوب المذكورة زي الصور: "+def+".\nالاستلام والمعاينة في "+meet+" ("+area+"). لو الحاجة مش زي الوصف ترفض ومش هتدفع حاجة.",
    "لو بتدور على "+nm+" في "+area+" من غير وجع دماغ وفصال:\nالدرجة الحقيقية: "+p.grade+"، والعيب الظاهر: "+def+".\nالسعر نهائي وثابت: "+fmtPrice(p.price)+".\nنتقابل "+meet+" وتعاين براحتك الأول قبل أي دفع."
  ];
  var tipsAr=[
    "حافظ على صورة واضحة للعيب ("+def+") عشان ثقة التقييم تفضل فوق 0.80 والمشتري يطمن.",
    "اقترح ميعاد بالنهار في "+meet+" عشان المعاينة تكون مريحة وواضحة للطرفين.",
    "سيب تفكيك السعر باين في الإعلان — ده بيوفر رسايل الفصال وبيجيب المشتري الجاد."
  ];
  var tagsAr=["#آنتي_فصال","#"+hashArea,"#درجة_"+p.grade,"#سعر_ثابت","#"+hashCat];
  return {title:titlesAr[variant],body:bodiesAr[variant],tags:tagsAr,tips:tipsAr};
}

function renderMarketingOutput(){
  var outEl=document.getElementById("mktOutput");
  var emptyEl=document.getElementById("mktEmpty");
  var regenBtn=document.getElementById("mktRegenBtn");
  var copyBtn=document.getElementById("mktCopyBtn");
  if(!mktGenerated){
    outEl.style.display="none";emptyEl.style.display="block";
    regenBtn.style.display="none";copyBtn.style.display="none";
    return;
  }
  var p=getSellerProd();
  var copy=buildMarketingCopy(p,mktVariantIdx);
  emptyEl.style.display="none";outEl.style.display="grid";
  regenBtn.style.display="inline-flex";copyBtn.style.display="inline-flex";
  document.getElementById("mktVariantBadge").textContent=t("mktVariantPrefix")+(mktVariantIdx+1)+" / 3";
  document.getElementById("mktOutTitle").textContent=copy.title;
  document.getElementById("mktOutBody").textContent=copy.body;
  document.getElementById("mktOutTags").innerHTML=copy.tags.map(function(tg){
    return '<span class="mkt-tag">'+esc(tg)+'</span>';
  }).join("");
  document.getElementById("mktOutTips").innerHTML=copy.tips.map(function(tp){
    return "<li>"+esc(tp)+"</li>";
  }).join("");
}

function triggerMarketingGen(isRegen){
  if(mktBusy)return;
  mktBusy=true;
  if(isRegen)mktVariantIdx=(mktVariantIdx+1)%3;
  document.getElementById("mktEmpty").style.display="none";
  document.getElementById("mktOutput").style.display="none";
  document.getElementById("mktLoading").style.display="grid";
  clearTimeout(mktTimer);
  mktTimer=setTimeout(function(){
    mktBusy=false;
    mktGenerated=true;
    document.getElementById("mktLoading").style.display="none";
    renderMarketingOutput();
  },delay(800));
}

/* Auto-reply scenarios */
function getBuyerScenarios(p){
  var lowOffer=Math.max(50,Math.round((p.price*0.82)/25)*25);
  return [
    {
      kind:"haggle",
      qAr:"ممكن آخدها بـ "+fmtPrice(lowOffer)+" وتخلص النهارده؟",
      qEn:"Could you do "+fmtPrice(lowOffer)+" if I pick it up today?",
      aAr:"أهلًا بيك! السعر هنا ثابت عند "+fmtPrice(p.price)+" ومفيش فصال، لأنه محسوب من سعر الجديد التقريبي ("+fmtPrice(p.newPrice)+") ودرجة الحالة "+p.grade+" والعيوب الظاهرة. تقدر تعاين الحاجة في "+trMeet(p.area)+" وتدفع فقط لو عجبتك.",
      aEn:"Thanks for reaching out! The price is fixed at "+fmtPrice(p.price)+" (no haggling), as it's already calculated from the approx. new price ("+fmtPrice(p.newPrice)+"), Grade "+p.grade+", and visible defects. You can inspect it first at "+trMeet(p.area)+" and pay only if you're happy."
    },
    {
      kind:"condition",
      qAr:"إيه حالة الحاجة بالظبط؟ وفيه أي عيوب تانية مش مكتوبة؟",
      qEn:"What's the exact condition? Any other defects not listed?",
      aAr:"الحاجة متقيّمة درجة "+p.grade+" ("+gradeLabel(p.grade)+"). العيوب الظاهرة في الصور: "+p.defect+". التقييم بيعتمد على اللي باين في الصور، والمعاينة في المقابلة هي الحكم الأخير.",
      aEn:"It's rated Grade "+p.grade+" ("+gradeLabel(p.grade)+"). Visible defect from photos: "+pDefect(p)+". Evaluation reflects visible details only, and your in-person inspection is the final call."
    },
    {
      kind:"meet",
      qAr:"الاستلام بيكون فين؟ وفيه توصيل ولا مقابلة؟",
      qEn:"Where is pickup? Is there delivery or only a meetup?",
      aAr:"الاستلام بمقابلة مباشرة في مكان عام: "+trMeet(p.area)+" ("+p.area+"). بتعاين الحاجة حوالي 10 دقايق قبل الدفع، ولو مش زي الصور ترفض ومش هتدفع أي حاجة.",
      aEn:"Pickup is a direct meetup in a public spot: "+trMeet(p.area)+" ("+trArea(p.area)+"). You have about 10 minutes to inspect before paying, and can decline for free if it doesn't match the photos."
    },
    {
      kind:"priceWhy",
      qAr:"ليه السعر "+fmtPrice(p.price)+" بالظبط مش أقل؟",
      qEn:"Why is the price "+fmtPrice(p.price)+" and not lower?",
      aAr:"السعر ده طالع من معادلة ثابتة: سعر الجديد التقريبي "+fmtPrice(p.newPrice)+" مخصوم منه فرق درجة الحالة "+p.grade+" والعيب الظاهر ("+p.defect+"). فالسعر عادل وثابت للطرفين.",
      aEn:"That price comes from a fixed breakdown: estimated new price "+fmtPrice(p.newPrice)+" minus deductions for Grade "+p.grade+" and the visible defect ("+pDefect(p)+"). It's fair and fixed for both sides."
    }
  ];
}

function syncArControls(){
  var sw=document.getElementById("arToggle");
  var pill=document.getElementById("arToggleState");
  sw.classList.toggle("on",arEnabled);
  sw.setAttribute("aria-checked",arEnabled?"true":"false");
  pill.classList.toggle("on",arEnabled);
  pill.textContent=arEnabled?t("arStateOn"):t("arStateOff");
  document.getElementById("arModeReview").classList.toggle("on",arMode==="review");
  document.getElementById("arModeAuto").classList.toggle("on",arMode==="auto");
}

function renderArThread(){
  var el=document.getElementById("arThread");
  var empty=document.getElementById("arThreadEmpty");
  if(!arMessages.length&&!arTyping){
    el.innerHTML="";
    if(empty){empty.style.display="block";el.appendChild(empty);}
    else{
      el.innerHTML='<div id="arThreadEmpty" class="empty" style="display:block">'+t("arThreadEmpty")+'</div>';
    }
    return;
  }
  el.innerHTML=arMessages.map(function(m){
    if(m.role==="system"){
      return '<div class="ar-msg system">'+esc(t(m.key))+'</div>';
    }
    if(m.role==="buyer"){
      return '<div class="ar-msg buyer"><div class="ar-msg-meta"><span>'+esc(t("arBuyerLbl"))+'</span></div><div>'+esc(lang==="en"?m.en:m.ar)+'</div></div>';
    }
    var badge=m.mode==="auto"
      ?'<span class="ar-badge auto">'+esc(t("arBadgeAuto"))+'</span>'
      :'<span class="ar-badge review">'+esc(t("arBadgeReviewed"))+'</span>';
    return '<div class="ar-msg seller"><div class="ar-msg-meta"><span>'+esc(t("arSellerLbl"))+'</span>'+badge+'</div><div>'+esc(m.text)+'</div></div>';
  }).join("");
  if(arTyping){
    var ty=document.createElement("div");
    ty.className="ar-msg seller";
    ty.innerHTML='<div class="ar-msg-meta"><span>'+esc(t("arSellerLbl"))+'</span></div><div class="typing-dots"><i></i><i></i><i></i></div>';
    el.appendChild(ty);
  }
  el.scrollTop=el.scrollHeight;
}

function renderArDraftBox(){
  var box=document.getElementById("arDraftBox");
  if(!arPendingDraft){box.style.display="none";return;}
  box.style.display="block";
  document.getElementById("arDraftInput").value=lang==="en"?arPendingDraft.en:arPendingDraft.ar;
}

function simulateBuyerQuestion(){
  if(arTyping)return;
  var p=getSellerProd();
  var scenarios=getBuyerScenarios(p);
  var sc=scenarios[arQuestionIdx%scenarios.length];
  arQuestionIdx++;
  arMessages.push({role:"buyer",ar:sc.qAr,en:sc.qEn});
  if(!arEnabled){
    arMessages.push({role:"system",key:"arOffNote"});
    renderArThread();
    return;
  }
  arTyping=true;
  arPendingDraft=null;
  renderArDraftBox();
  renderArThread();
  clearTimeout(arTimer);
  arTimer=setTimeout(function(){
    arTyping=false;
    if(arMode==="auto"){
      arMessages.push({role:"seller",mode:"auto",text:lang==="en"?sc.aEn:sc.aAr});
      renderArThread();
      toast(t("arSentToast"));
    }else{
      arPendingDraft={ar:sc.aAr,en:sc.aEn};
      renderArThread();
      renderArDraftBox();
    }
  },delay(750));
}

sellerSelectEl.addEventListener("change",function(){
  sellerSelectedId=+sellerSelectEl.value;
  mktGenerated=false;
  mktVariantIdx=0;
  arPendingDraft=null;
  renderSellerPreview();
  renderMarketingOutput();
  renderArDraftBox();
});
tabSellerMkt.addEventListener("click",function(){setSellerTab("mkt");});
tabSellerReply.addEventListener("click",function(){setSellerTab("reply");});
document.getElementById("mktGenBtn").addEventListener("click",function(){triggerMarketingGen(false);});
document.getElementById("mktRegenBtn").addEventListener("click",function(){triggerMarketingGen(true);});
document.getElementById("mktCopyBtn").addEventListener("click",function(){
  if(!mktGenerated)return;
  var copy=buildMarketingCopy(getSellerProd(),mktVariantIdx);
  copyText(copy.title+"\n\n"+copy.body+"\n\n"+copy.tags.join(" "),t("mktToastCopied"),t("mktToastCopyFail"));
});

document.getElementById("arToggle").addEventListener("click",function(){
  arEnabled=!arEnabled;
  syncArControls();
  if(arEnabled){
    toast(t("arToggleOnToast"));
    if(!arAutoFired||!arMessages.length){
      arAutoFired=true;
      setTimeout(simulateBuyerQuestion,delay(450));
    }
  }else{
    toast(t("arToggleOffToast"));
  }
});
document.getElementById("arModeReview").addEventListener("click",function(){arMode="review";syncArControls();});
document.getElementById("arModeAuto").addEventListener("click",function(){arMode="auto";syncArControls();});
document.getElementById("arSimBuyerBtn").addEventListener("click",simulateBuyerQuestion);
document.getElementById("arSendDraftBtn").addEventListener("click",function(){
  var txt=document.getElementById("arDraftInput").value.trim();
  if(!txt){toast(t("arDraftEmptyErr"));return;}
  arPendingDraft=null;
  renderArDraftBox();
  arMessages.push({role:"seller",mode:"review",text:txt});
  renderArThread();
  toast(t("arSentToast"));
});
document.getElementById("arDiscardDraftBtn").addEventListener("click",function(){
  arPendingDraft=null;
  renderArDraftBox();
});

/* ===== 8. Lifecycle hooks called from app.js / app2.js ===== */
window.onFeaturePage=function(page){
  if(page==="admin")renderAdmin();
  if(page==="delivery")renderDelivery();
  if(page==="seller"){
    renderSellerListingSelect();
    renderMarketingOutput();
    syncArControls();
    renderArThread();
    renderArDraftBox();
  }
};

window.onFeatureLang=function(){
  renderChatSuggestions();
  renderChatMessages();
  renderSellerListingSelect();
  renderMarketingOutput();
  syncArControls();
  renderArThread();
  renderArDraftBox();
  if(curPage==="admin")renderAdmin();
  if(curPage==="delivery")renderDelivery();
};

window.onFeatureDataChange=function(){
  renderSellerListingSelect();
  if(curPage==="admin")renderAdmin();
};

window.onFeatureReset=function(){
  adminDemoPending=makeAdminSeed();
  deliveries=makeDeliverySeed();
  selectedDeliveryId=deliveries[0].id;
  sellerSelectedId=PRODUCTS[0].id;
  mktGenerated=false;mktVariantIdx=0;
  arMessages=[];arPendingDraft=null;arEnabled=false;arAutoFired=false;
  syncArControls();renderArThread();renderArDraftBox();
  renderSellerListingSelect();renderMarketingOutput();
  if(curPage==="admin")renderAdmin();
  if(curPage==="delivery")renderDelivery();
};

/* init all newly added i18n text & widgets */
setLang(lang);
})();
