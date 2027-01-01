
/* ===== canonical data ===== */
var PAGES=[["home","الرئيسية","Home"],["product","الإعلان","Listing"],["sell","بيع","Sell"],["result","نتيجة التقييم","Evaluation"],
["checkout","الشراء","Checkout"],["orders","طلباتي","Orders"],["favorites","المفضلة","Favorites"],["profile","حسابي","Profile"],["login","الدخول","Sign in"],
["admin","الأدمن","Admin"],["delivery","الديليفري","Delivery"],["seller","مساعد البائع","Seller AI"]];

var CATS=["الكل","ملابس","أحذية","موبايلات وإلكترونيات","شنط واكسسوارات","حاجات بيت","أخرى"];
var CAT_EN={"الكل":"All","ملابس":"Clothing","أحذية":"Shoes","موبايلات وإلكترونيات":"Phones & Electronics",
"شنط واكسسوارات":"Bags & Accessories","حاجات بيت":"Home Goods","أخرى":"Other"};

var AREA_EN={"كل المناطق":"All Areas","المنتزه":"Montaza","المندرة":"Mandara","العصافرة":"Asafra",
"ميامي":"Miami","أبو قير":"Abu Qir","سيدي بشر":"Sidi Bishr","باكوس":"Bakos","فلمنج":"Fleming"};

var MEET={"المنتزه":"عند مدخل محطة المنتزه","المندرة":"قدام محطة المندرة","العصافرة":"عند محطة العصافرة",
"ميامي":"على الكورنيش عند بير مسعود","أبو قير":"قدام محطة أبو قير","سيدي بشر":"عند محطة سيدي بشر",
"باكوس":"قدام محطة باكوس","فلمنج":"عند محطة فلمنج"};
var MEET_EN={"المنتزه":"At Montaza Station entrance","المندرة":"In front of Mandara Station","العصافرة":"At Asafra Station",
"ميامي":"On the Corniche at Bir Masoud","أبو قير":"In front of Abu Qir Station","سيدي بشر":"At Sidi Bishr Station",
"باكوس":"In front of Bakos Station","فلمنج":"At Fleming Station"};

/* status: available | sold | reserved | pending */
var PRODUCTS=[
{id:1,img:"phone",cat:"موبايلات وإلكترونيات",grade:"B",status:"available",conf:0.81,splits:[0.62,0.23],ageH:0.4,tenure:"عمل عمليتين قبل كده (بيانات عرض)",
 name:"iPhone 11 Pro للبيع — 256 وبطارية 87%",
 price:8250,newPrice:14800,area:"المنتزه",age:"من 23 دقيقة",defect:"خدش بسيط في الإطار، من غير علبة ومعاه الشاحن",
 seller:"أحمد",note:"بعد 5 عند محطة المنتزه. ببيعه عشان جبت غيره، والخدش باين في الصورة التالتة.",
 checks:[["الشاشة سليمة ومفيش كسر باين",1],["خدش واضح في ركن الإطار، متصور عن قرب",0],["الشاحن موجود في الصورة، العلبة مش موجودة",0],["البطارية 87% حسب لقطة الشاشة",1]],
 reasons:["حالة الاستعمال الظاهرة في الصور","خدش الإطار","غياب العلبة"]},
{id:2,img:"sneakers",cat:"أحذية",grade:"C",status:"available",conf:0.97,ageH:2,photos:["main","defect"],
 name:"كوتشي أبيض 42",
 price:450,newPrice:1350,area:"المنتزه",age:"من ساعتين",defect:"اصفرار واتساخ باين، النعل لسه ماسك",
 seller:"كريم",note:"محتاج غسلة. عند المحطة.",
 checks:[["النعل مش متآكل من تحت بشكل واضح",1],["اصفرار واتساخ على المقدمة",0],["الرباط موجود وكامل",1]],
 reasons:["درجة الحالة C والاصفرار الظاهر في الصور"]},
{id:3,img:"hoodie",cat:"ملابس",grade:"B",status:"available",conf:0.80,split:0.58,ageH:20,
 name:"هودي برتقالي M — لبسته شتا واحد",
 price:395,newPrice:780,area:"المنتزه",age:"امبارح بالليل",defect:"بهتان لون بسيط من الغسيل",
 seller:"سامح",note:"لونه بهت سنة بس لسه تقيل وبيدفي. لو عايز تقيسه قبل ما تدفع مفيش مشكلة، أنا قريب من المحطة.",
 checks:[["اللون أفتح سنة من الأصلي",0],["مفيش قطع باين",1]],
 reasons:["حالة الاستعمال الظاهرة في الصور","بهتان اللون من الغسيل"]},
{id:4,img:"earbuds",cat:"موبايلات وإلكترونيات",grade:"B",status:"available",conf:0.83,ageH:4,photos:["main"],
 name:"سماعات Anker بعلبتها",
 price:625,newPrice:1250,area:"المندرة",age:"من 4 ساعات",defect:"خدوش على علبة الشحن، بطاريتها بتكمل يومين",
 seller:"مريم",note:"جربيها قبل ما تدفعي عادي.",
 checks:[["السماعتين موجودين في العلبة",1],["خدوش سطحية على جسم العلبة",0],["مفيش كسر في المفصلة باين",1]],
 reasons:["حالة الاستعمال وخدوش علبة الشحن"]},
{id:5,img:"jeans",cat:"ملابس",grade:"C",status:"available",conf:0.92,ageH:288,
 name:"جينز أزرق 32",
 price:295,newPrice:720,area:"العصافرة",age:"من 12 يوم",defect:"اللون بهت عند الركب",
 seller:"عمر",note:"بقى ضيق عليا بعد ما تخنت شوية، فمركون من فترة. لو المقاس مش مظبوط متاخدوش، عادي جدًا ومفيش أي إحراج.",
 checks:[["بهتان واضح عند الركب",0]],
 reasons:["درجة الحالة C وبهتان اللون عند الركب"]},
{id:6,img:"backpack",cat:"شنط واكسسوارات",grade:"C",status:"available",conf:0.81,splits:[0.58,0.27],ageH:336,photos:["main","detail"],reducedFrom:325,
 name:"شنطة ضهر كبيرة (سوستة بتعلق)",
 price:275,newPrice:680,area:"باكوس",age:"من أسبوعين",defect:"سوستة الجيب الصغير بتعلق أوقات",
 seller:"حسن",note:"معايا من سنتين ولسه بتستحمل. نزلت سعرها عشان أخلص منها.",
 checks:[["الشنطة واقفة وشكلها متماسك",1],["سوستة الجيب الصغير بتعلق، مذكورة في الوصف",0],["الحمالات سليمة ومفيش قطع باين",1]],
 reasons:["درجة الحالة C من الصور","مشكلة سوستة الجيب الصغير","سنتين استعمال"]},
{id:7,img:"jacket",cat:"ملابس",grade:"B",status:"available",conf:0.95,ageH:48,tenure:"باع حاجة واحدة قبل كده (بيانات عرض)",
 name:"جاكيت أسود L تقيل وبكابيشو",
 price:650,newPrice:1450,area:"فلمنج",age:"من يومين",defect:"مفيش عيب باين، اتلبس مرات قليلة",
 seller:"سارة",note:"تقيل وبيدفي بجد بس كبير عليا. تعالي قيسيه الأول.",
 checks:[["القماش سليم ومفيش بقع باينة",1],["الكابيشو والسوستة موجودين",1],["علامات استعمال خفيفة على الكم",0]],
 reasons:["حالة الاستعمال الظاهرة في الصور"]},
{id:8,img:"laptop",cat:"موبايلات وإلكترونيات",grade:"C",status:"available",conf:0.80,splits:[0.61,0.24],ageH:144,
 name:"Lenovo IdeaPad 15 — للمذاكرة والشغل الخفيف",
 price:7250,newPrice:16500,area:"المنتزه",age:"من 6 أيام",defect:"بطارية ساعة ونص وعلامات استيكرات على الجسم",
 seller:"محمود",note:"ينفع مذاكرة وشغل خفيف، مش ألعاب خالص. شغله قدامك قبل ما تدفع.",
 checks:[["الشاشة والكيبورد سليمين في الصورة",1],["علامات استيكرات قديمة على الجسم",0],["الشاحن مش باين في الصور، اسأل البائع",0],["البطارية ساعة ونص حسب كلام البائع",0]],
 reasons:["درجة الحالة C من الصور","ضعف البطارية","علامات الجسم وغياب الشاحن من الصور"]},
{id:9,img:"headphones",cat:"موبايلات وإلكترونيات",grade:"C",status:"available",conf:0.89,split:0.83,ageH:26,photos:["main","defect"],
 name:"Sony سودا، صوتها نضيف",
 price:475,newPrice:1100,area:"العصافرة",age:"امبارح",defect:"جلد الودن الشمال مقشر",
 seller:"زياد",note:"الصوت نضيف والجلد مقشر زي الصورة بالظبط.",
 checks:[["جسم السماعة سليم ومفيش كسر",1],["تقشير واضح في جلد الودن الشمال",0],["الطوق متماسك ومش مرخي",1]],
 reasons:["درجة الحالة C من الصور","تقشير جلد وسادة الودن"]},
{id:10,img:"watch",cat:"موبايلات وإلكترونيات",grade:"D",status:"available",conf:0.96,splits:[0.55,0.30],ageH:120,
 name:"Amazfit على حالتها",
 price:700,newPrice:2100,area:"المندرة",age:"من 5 أيام",defect:"الشاشة مخدوشة جامد ومن غير شاحن، اللمس شغال",
 seller:"نور",note:"على حالتها. الشاحن ضاع، لو عندك شاحنها هتنفعك.",
 checks:[["اللمس شغال حسب كلام البائع",1],["خدوش جامدة على الشاشة، متصورة عن قرب",0],["الشاحن مش موجود",0]],
 reasons:["درجة الحالة D من الصور","خدوش الشاشة","غياب الشاحن"]},
{id:11,img:"tablet",cat:"موبايلات وإلكترونيات",grade:"D",status:"available",conf:0.98,ageH:72,tenure:"عمل 3 عمليات قبل كده (بيانات عرض)",
 name:"Galaxy Tab A8 — كسر في الركن",
 price:2750,newPrice:7200,area:"فلمنج",age:"من 3 أيام",defect:"كسر في ركن الشاشة الشمال، بيشتغل عادي",
 seller:"هبة",note:"الكسر في الركن بس واللمس شغال. جربه براحتك.",
 checks:[["كسر باين في ركن الشاشة",0],["مفيش شرخ ممتد لوسط الشاشة",1]],
 reasons:["درجة الحالة D وكسر ركن الشاشة"]},
{id:12,img:"bike",cat:"أخرى",grade:"D",status:"available",conf:0.84,split:0.59,ageH:432,photos:["main","detail"],
 name:"عجلة 26 محتاجة شغل",
 price:1400,newPrice:3800,area:"أبو قير",age:"من 18 يوم",defect:"محتاجة كاوتش خلفي وصيانة فرامل",
 seller:"السيد",note:"واقفة من فترة ومحتاجة شغل. الاستلام من أبو قير، تقيلة ومش هعرف أنقلها.",
 checks:[["الهيكل سليم ومفيش لحام باين",1],["الكاوتش الخلفي تعبان والفرامل محتاجة ضبط",0],["الكرسي والجادون موجودين",1]],
 reasons:["درجة الحالة D من الصور","الصيانة المطلوبة قبل الاستعمال"]},
{id:13,img:"fan",cat:"حاجات بيت",grade:"C",status:"sold",conf:0.86,ageH:72,tenure:"باع المروحة دي هنا (بيانات عرض)",
 name:"مروحة عمودية 3 سرعات",
 price:675,newPrice:1500,area:"المنتزه",age:"من 3 أيام",defect:"الشبك محتاج تنضيف",
 seller:"أم كريم",note:"جبنا تكييف فمش محتاجينها.",
 checks:[["تراب واضح على الشبك",0],["مفيش كسر في الريش باين",1]],
 reasons:["درجة الحالة C وحالة الشبك"]},
{id:14,img:"handbag",cat:"شنط واكسسوارات",grade:"B",status:"available",conf:0.88,split:0.69,ageH:48,photos:["main","defect"],
 name:"شنطة يد جلد بني، واسعة",
 price:450,newPrice:1050,area:"المنتزه",age:"من يومين",defect:"علامات استعمال خفيفة على اليد",
 seller:"دينا",note:"تنفع شغل وجامعة. شوفيها على الطبيعة الأول.",
 checks:[["جسم الشنطة متماسك والقفل شغال",1],["علامات استعمال على اليد",0],["مفيش قطع في البطانة باين",1]],
 reasons:["حالة الاستعمال الظاهرة في الصور","علامات الاستعمال على اليد"]},
{id:15,img:"crackedphone",cat:"موبايلات وإلكترونيات",grade:"D",status:"available",conf:0.99,ageH:96,
 name:"iPhone 11 ضهره مكسور",
 price:3825,newPrice:8900,area:"العصافرة",age:"من 4 أيام",defect:"الضهر الإزاز مكسور والشاشة سليمة، 64 جيجا",
 seller:"إسلام",note:"وقع مني والضهر اتكسر. الشاشة والكاميرا شغالين، جرب كل حاجة قدامي.",
 checks:[["الشاشة سليمة حسب الصور وكلام البائع",1],["كسر منتشر في الضهر الإزاز",0],["الكاميرات باينة وسليمة من بره",1]],
 reasons:["درجة الحالة D وكسر الضهر الإزاز"]},
{id:17,img:"kidshoes",cat:"أحذية",grade:"B",status:"reserved",conf:0.91,split:0.85,ageH:28,photos:["main","detail"],
 name:"كوتشي أطفال أحمر 28",
 price:175,newPrice:420,area:"المندرة",age:"امبارح",defect:"اتساخ بسيط في المقدمة، اتلبس فصل دراسي واحد",
 seller:"رنا",note:"ابني كبر عليه بسرعة.",
 checks:[["النعل لسه فيه رسمة ومش ممسوح",1],["اتساخ بسيط على المقدمة البيضا",0],["اللزق شغال في الفردتين",1]],
 reasons:["حالة الاستعمال الظاهرة في الصور","الاتساخ البسيط في المقدمة"]},
{id:18,img:"cap",cat:"ملابس",grade:"A",status:"available",conf:0.81,ageH:0.7,photos:["main"],
 name:"كاب بيج شبه جديد",
 price:90,newPrice:240,area:"ميامي",age:"من 40 دقيقة",defect:"مفيش عيب باين، اتلبس مرتين بالكتير",
 seller:"طارق",note:"جالي هدية ومش بلبس كابات أصلًا.",
 checks:[["القماش نضيف ومفيش بقع باينة",1]],
 reasons:["حالة الاستعمال الظاهرة في الصور"]}
];

/* English product dictionary matching all 17 listings */
var EN_PRODUCTS={
1:{name:"iPhone 11 Pro — 256GB, 87% Battery",age:"23 min ago",tenure:"2 past deals (demo data)",
   defect:"Minor frame scratch, no box, charger included",seller:"Ahmed",
   note:"After 5 PM at Montaza Station. Selling because I upgraded; the scratch shows clearly in photo 3.",
   checks:["Screen intact with no visible cracks","Clear scratch on frame corner, photographed up close","Charger shown in photo; box missing","Battery at 87% per screenshot"],
   reasons:["Visible wear in photos","Frame scratch","Missing box"]},
2:{name:"White Sneakers — Size 42",age:"2 hrs ago",
   defect:"Visible yellowing and dirt; sole still solid",seller:"Karim",
   note:"Just needs a wash. Meet at the station.",
   checks:["Sole shows no heavy wear underneath","Yellowing and dirt on the toe box","Laces present and intact"],
   reasons:["Grade C and visible yellowing in photos"]},
3:{name:"Orange Hoodie M — Worn One Winter",age:"Last night",
   defect:"Slight color fade from washing",seller:"Sameh",
   note:"Faded slightly, still thick and warm. You're welcome to try it on before paying — I'm near the station.",
   checks:["Color slightly lighter than original","No visible tears"],
   reasons:["Visible wear in photos","Color fade from washing"]},
4:{name:"Anker Earbuds with Case",age:"4 hrs ago",
   defect:"Scratches on charging case; battery lasts two days",seller:"Mariam",
   note:"Feel free to test them before you pay.",
   checks:["Both earbuds present in case","Surface scratches on charging case","No visible crack on the hinge"],
   reasons:["General wear and scratches on charging case"]},
5:{name:"Blue Jeans — Size 32",age:"12 days ago",
   defect:"Color faded at the knees",seller:"Omar",
   note:"Got too tight after I gained a little weight, so they've been sitting around. No problem at all if the fit isn't right.",
   checks:["Clear fading at the knees"],
   reasons:["Grade C and knee fading"]},
6:{name:"Large Backpack (Sticking Zipper)",age:"2 weeks ago",
   defect:"Small front pocket zipper occasionally sticks",seller:"Hassan",
   note:"Had it two years and it still holds up well. Lowered the price to clear it out.",
   checks:["Bag stands upright and keeps its shape","Small pocket zipper sticks, noted in description","Straps intact with no visible tears"],
   reasons:["Grade C from photos","Small pocket zipper issue","Two years of use"]},
7:{name:"Black Heavy Hooded Jacket — Size L",age:"2 days ago",tenure:"1 past sale (demo data)",
   defect:"No visible defect, worn only a few times",seller:"Sara",
   note:"Really warm and thick, just too big for me. Try it on first.",
   checks:["Fabric intact with no visible stains","Hood and zipper present","Light signs of wear on sleeve"],
   reasons:["Visible wear in photos"]},
8:{name:"Lenovo IdeaPad 15 — Study & Light Work",age:"6 days ago",
   defect:"1.5-hour battery and sticker marks on chassis",seller:"Mahmoud",
   note:"Great for studying and light office work, not gaming. Test it in front of me before paying.",
   checks:["Screen and keyboard look intact in photo","Old sticker marks on the body","Charger not visible in photos — ask seller","Battery lasts ~1.5 hours per seller"],
   reasons:["Grade C from photos","Weak battery life","Body marks and charger not shown in photos"]},
9:{name:"Black Sony Headphones — Clean Sound",age:"Yesterday",
   defect:"Left ear pad leather peeling",seller:"Ziad",
   note:"Sound is clean and the ear pad is peeled exactly as pictured.",
   checks:["Headphone body intact with no cracks","Visible peeling on left ear pad leather","Headband sturdy and not loose"],
   reasons:["Grade C from photos","Peeling ear pad leather"]},
10:{name:"Amazfit Watch — As Is",age:"5 days ago",tenure:"",
    defect:"Heavily scratched screen, no charger; touch works",seller:"Nour",
    note:"Sold as is. Lost the charger — great if you already have one.",
    checks:["Touch works per seller","Heavy scratches on screen, photographed up close","Charger missing"],
    reasons:["Grade D from photos","Screen scratches","Missing charger"]},
11:{name:"Galaxy Tab A8 — Cracked Corner",age:"3 days ago",tenure:"3 past deals (demo data)",
    defect:"Crack in left screen corner; works normally",seller:"Heba",
    note:"Crack is only in the corner and touch works fine. Test it thoroughly.",
    checks:["Visible crack in screen corner","No crack extending to center of screen"],
    reasons:["Grade D and cracked screen corner"]},
12:{name:"Size 26 Bike — Needs Work",age:"18 days ago",
    defect:"Needs rear tire and brake service",seller:"El-Sayed",
    note:"Been parked a while and needs maintenance. Pickup from Abu Qir — too heavy for me to transport.",
    checks:["Frame intact with no visible welds","Rear tire worn and brakes need tuning","Seat and handlebars present"],
    reasons:["Grade D from photos","Maintenance required before riding"]},
13:{name:"3-Speed Stand Fan",age:"3 days ago",tenure:"Sold this fan here (demo data)",
    defect:"Grille needs cleaning",seller:"Om Karim",
    note:"We got an AC so we no longer need it.",
    checks:["Visible dust on grille","No visible cracks on blades"],
    reasons:["Grade C and grille condition"]},
14:{name:"Spacious Brown Leather Handbag",age:"2 days ago",
    defect:"Light signs of wear on handle",seller:"Dina",
    note:"Good for work and university. Check it out in person first.",
    checks:["Bag holds shape and clasp works","Light wear on the handle","No visible tears in lining"],
    reasons:["Visible wear in photos","Handle wear marks"]},
15:{name:"iPhone 11 — Cracked Back Glass",age:"4 days ago",
    defect:"Back glass cracked, screen intact, 64GB",seller:"Eslam",
    note:"Dropped it and the back cracked. Screen and camera work fine — test everything with me.",
    checks:["Screen intact per photos and seller","Widespread cracking on back glass","Cameras look intact from outside"],
    reasons:["Grade D and cracked back glass"]},
17:{name:"Red Kids Sneakers — Size 28",age:"Yesterday",
    defect:"Light dirt on toe box, worn one school term",seller:"Rana",
    note:"My son outgrew them quickly.",
    checks:["Outsole tread still clear, not worn flat","Light dirt on the white toe box","Velcro works on both shoes"],
    reasons:["Visible wear in photos","Light dirt on toe box"]},
18:{name:"Beige Cap — Almost New",age:"40 min ago",
    defect:"No visible defect, worn twice at most",seller:"Tarek",
    note:"Got it as a gift and I don't really wear caps.",
    checks:["Fabric clean with no visible stains"],
    reasons:["Visible wear in photos"]}
};

/* ===== i18n dictionary ===== */
var UI={
ar:{
  title:"آنتي فصال",
  logo:"ف",
  brandName:'آنتي <span>فصال</span>',
  brandSub:"سعر ثابت، مفيش فصال — حاجات مستعملة متقيّمة",
  demoBar:"نسخة للعرض — البيانات والصور تجريبية ولسه مفيش بيع فعلي",
  navMainAria:"التنقل الرئيسي",
  navHome:"الرئيسية",
  navFavs:"المفضلة",
  navSell:"بيع بالـAI",
  navSellAria:"بيع وتقييم بالذكاء الاصطناعي",
  navOrders:"طلباتي",
  navProfile:"حسابي",
  langBtn:"EN",
  langBtnAria:"Switch to English",
  themeDark:"ليلي",
  themeLight:"نهاري",
  themeToDarkAria:"تفعيل الوضع الليلي",
  themeToLightAria:"تفعيل الوضع النهاري",
  toolsOpen:"أدوات العرض ▴",
  toolsClosed:"أدوات العرض ▾",
  presenterAria:"أدوات العرض",
  presenterPages:"الصفحات:",
  presenterScenarios:"سيناريوهات العرض:",
  scenarioGroupAria:"سيناريو عدد الصور",
  scenarioFull:"سيناريو: صور كاملة",
  scenarioLow:"سيناريو: صور ناقصة",
  presenterHint:"أداة عرض برّه التطبيق: بتحاكي أثر عدد الصور على ثقة التقييم (دوس تاني عشان تلغيها). تحت حد القبول 0.80 الإعلان بيستنى مراجعة بشرية.",
  appMainAria:"تطبيق آنتي فصال",
  heroTitle:"حاجات مستعملة متصورة ومتقيمة، وسعرها باين من الأول",
  heroDesc:"كل منتج اتقيّم من الصور: الشكل والعيوب الظاهرة ودرجة الحالة من A لـ D. بتشوف السعر وتفكيكه قبل ما تقابل البائع، والدفع بعد المعاينة.",
  searchPh:"دور على كوتشي 42، موبايل، شنطة…",
  searchAria:"ابحث عن منتج",
  sortLabel:"رتب حسب",
  sortNew:"الأحدث",
  sortPriceAsc:"السعر من الأقل",
  sortPriceDesc:"السعر من الأعلى",
  areaFilterAria:"فلتر المنطقة",
  emptyGrid:"<b>مفيش حاجة مطابقة</b>جرّب كلمة تانية، أو شيل الفلتر وشوف الكل.",
  howTitle:"البيع والشرا هنا ماشيين إزاي؟",
  howStep1:"البائع يصوّر الحاجة من كذا زاوية، <b>ومنها صورة للعيب</b> لو فيه.",
  howStep2:"التقييم بيطلع درجة حالة وسعر، ولو الثقة تحت <b>0.80</b> الإعلان بيستنى مراجعة بشرية.",
  howStep3:"المشتري يقابل البائع في مكان عام، يعاين، وبعدين يدفع.",
  backAria:"رجوع",
  prodPageTitle:"تفاصيل الإعلان",
  prodPayHint:"الدفع بعد المعاينة في المقابلة. لو الحاجة مش زي الصور والوصف، تقدر ترفض ومش هتدفع حاجة.",
  prodWhyPrice:"ليه السعر ده؟",
  prodBreakHint:"الحساب ده طالع من سعر الجديد التقريبي ودرجة الحالة والعيوب الظاهرة في الصور، وهو نفس الحساب اللي البائع شافه قبل النشر.",
  prodVisibleChecks:"اللي باين من الصور",
  sellerNoteLbl:"كلام البائع",
  newSellerSub:"بائع جديد — لسه مفيش عمليات بيع",
  buyBtn:"اشتري وقابل البائع",
  soldBtn:"الإعلان ده اتباع خلاص",
  reservedBtn:"محجوز لحد ما المقابلة تتم",
  pendingBtn:"مستني المراجعة البشرية",
  favAdd:"ضيف للمفضلة",
  favRemove:"في المفضلة — دوس عشان تشيله",
  favHeartAria:"ضيف للمفضلة",
  favUnheartAria:"إزالة من المفضلة",
  currency:"جنيه",
  reducedFrom:"نزل سعره من",
  newPriceShort:"جديد",
  newPriceApprox:"سعر الجديد تقريبًا",
  bdNew:"سعر الجديد التقريبي",
  bdNewSell:"سعر الجديد اللي كتبته",
  bdDeduct:"خصم: ",
  bdFinal:"السعر اللي هتدفعه بعد المعاينة",
  bdFinalSell:"السعر اللي هيظهر في الإعلان",
  shotMain:"الصورة الرئيسية",
  shotDetail:"تفاصيل",
  shotDefect:"العيب عن قرب",
  shotSide:"من الجنب",
  shotNone:"من غير صورة",
  sellTitle:"بيع حاجة عندك",
  sellSub:"ابدأ بالصور، وبعدين كام سؤال على السريع",
  sellPhotosTitle:"صور الحاجة",
  sellPhotosHint:"صوّر في نور كويس ومن غير فلاتر. صورة العيب مهمة زي الصورة الرئيسية، وكل صورة بتزوّد ثقة التقييم. دوس على أي خانة واختار صورة من جهازك.",
  sellAboutTitle:"عن الحاجة",
  sellNameLbl:"اسم الحاجة",
  sellNamePh:"مثال: كوتشي مقاس 42، أو موبايل بموديله",
  sellNameSub:"اكتب المقاس أو الموديل لو ينفع، ده بيساعد المشتري يقرر بسرعة.",
  sellCatLbl:"التصنيف",
  sellCatPh:"اختار التصنيف",
  catClothing:"ملابس",catShoes:"أحذية",catElec:"موبايلات وإلكترونيات",catBags:"شنط واكسسوارات",catHome:"حاجات بيت",catOther:"أخرى",
  sellAreaLbl:"منطقتك",
  sellAreaPh:"اختار منطقتك",
  areaMontaza:"المنتزه",areaMandara:"المندرة",areaAsafra:"العصافرة",areaMiami:"ميامي",
  areaAbuQir:"أبو قير",areaSidiBishr:"سيدي بشر",areaBakos:"باكوس",areaFleming:"فلمنج",
  sellNewLbl:"سعرها جديدة تقريبًا (جنيه)",
  sellNewPh:"مثال: 900",
  sellNewSub:"ده أساس حساب السعر، فخليه قريب من الحقيقي.",
  sellUsageLbl:"استعمالها قد إيه؟",
  sellUsagePh:"اختار الأقرب لحالتها",
  usageLight:"استعمال خفيف، شبه جديدة",
  usageMid:"استعمال متوسط، باين عليها شوية",
  usageHeavy:"استعمال تقيل، مستهلكة",
  sellDefectLbl:"فيه عيوب باينة؟",
  sellDefectPh:"اختار الأقرب",
  defNone:"مفيش عيوب باينة",
  defMinor:"خدوش أو علامات بسيطة",
  defMajor:"عيب واضح (كسر، قطع، بقعة)",
  sellAccLbl:"العلبة والملحقات",
  sellAccPh:"اختار الأقرب",
  accFull:"موجودة وكاملة",
  accPartial:"موجود جزء منها",
  accNone:"مش موجودة",
  evalBtn:"قيّمها واحسب السعر",
  sellFooterHint:"إنت مش هتكتب سعر البيع. السعر بيتحسب من إجاباتك والصور، وهنوريك تفكيكه قبل ما تنشر.",
  sellErrName:"اكتب اسم الحاجة الأول.",
  sellErrPrice:"اكتب سعرها جديدة تقريبًا، رقم أكبر من 20 جنيه، عشان نقدر نحسب السعر.",
  sellErrSelects:"كمّل الاختيارات اللي فوق: التصنيف والمنطقة والاستعمال والعيوب والملحقات.",
  sellErrPhoto:"ارفع صورة واحدة على الأقل عشان نقدر نقيّم. صورة العيب عن قرب بتفرق كتير لو فيه عيب.",
  resTitle:"نتيجة التقييم",
  resSub:"راجعها قبل ما الإعلان ينزل",
  resEmptyTitle:"لسه مقيّمتش حاجة — ابدأ من بيع",
  resEmptyDesc:"ارفع صورة واحدة على الأقل وجاوب كام سؤال، وهنطلعلك تقدير أولي للدرجة والسعر هنا.",
  resEmptyBtn:"بيع حاجة وقيّمها",
  repHead:"تقدير أولي من إجاباتك والصور",
  stampLbl:"درجة الحالة",
  confLbl:"ثقة التقييم",
  repDisclaimer:"ده تقدير أولي، والمراجعة البشرية بتأكد الدرجة قبل النشر لو الثقة قليلة.",
  reviewTitle:"الإعلان هيستنى مراجعة بشرية",
  resChecksTitle:"اللي اتبنى عليه التقييم",
  resEditBtn:"ارجع عدّل الصور أو الإجابات",
  pubLowBtn:"ابعت للمراجعة البشرية",
  pubNormalPrefix:"انشر الإعلان بسعر ",
  coTitle:"تأكيد الشراء",
  coSub:"مفيش دفع دلوقتي، الدفع بعد المعاينة",
  coSummary:"ملخص الطلب",
  coSeller:"البائع",
  coDelivery:"رسوم توصيل",
  coDeliveryVal:"مفيش — مقابلة مباشرة",
  coMeeting:"المقابلة",
  coMeetDesc:"مكان عام وقريب من البائع. اختار معاد، وقابله وعاين الحاجة بنفسك.",
  coMeetTimeLbl:"المعاد اللي يناسب البائع",
  coRules:"قواعد المعاينة والرفض",
  coRule1:"عندك حوالي 10 دقايق تعاين وتجرب الحاجة قدام البائع.",
  coRule2:"لو الحاجة مختلفة عن الصور والوصف، ارفض ومش هتدفع أي حاجة.",
  coRule3:"مفيش توصيل في التجربة دي، فمفيش رسوم توصيل على حد فيكم.",
  coRule4:"لو البائع مجاش في المعاد، الطلب بيتلغي من غير غرامة على أي طرف.",
  coPayLater:"هتدفع بعد المعاينة",
  coConfirmBtn:"أكد المقابلة",
  coBackBtn:"ارجع للإعلانات",
  coUnavailablePrefix:"الإعلان ده ",
  coUnavailableSuffix:"، فمش متاح للشراء دلوقتي.",
  ordersTitle:"طلباتي",
  ordersSub:"المقابلات اللي اتفقت عليها",
  ordersEmpty:"<b>لسه مفيش طلبات</b>أول ما تأكد شراء حاجة، هتلاقي معاد المقابلة ومكانها هنا.",
  browseBtn:"شوف الإعلانات",
  orderLabel:"طلب ",
  orderTime:"المعاد",
  orderPlace:"المكان",
  orderPaid:"دفعت بعد المعاينة",
  orderWillPay:"هتدفع بعد المعاينة",
  orderWaiting:"بانتظار المقابلة",
  orderDone:"تمت المقابلة والدفع",
  orderDoneHint:"خلصت على خير، والإعلان اتعلم عليه إنه اتباع.",
  orderWaitHint:"لو الحاجة مش زي الوصف، ارفض في المقابلة ومش هتدفع حاجة. ولو خلصت، أكد هنا عشان تتسجل في حسابك.",
  completeBtn:"تمت المقابلة والدفع",
  favsTitle:"المفضلة",
  favsSubEmpty:"الحاجات اللي علمت عليها عشان ترجعلها",
  favsEmpty:"<b>المفضلة فاضية</b>دوس على القلب في أي إعلان وهيظهر هنا.",
  profileDefault:"حسابك",
  profileSub:"نسخة عرض تجريبية",
  statBought:"اشتريت",
  statSold:"إعلاناتي",
  statRating:"تقييم",
  statRatingVal:"لسه مفيش",
  profileHintUser:"أرقامك بتتحدث مع كل عملية بتتم هنا، واشتريت بتزيد بس لما تأكد إن المقابلة والدفع تموا.",
  profileHintGuest:"إنت بتتصفح كضيف دلوقتي. سجل دخولك عشان إعلاناتك وطلباتك تتسجل باسمك.",
  gradeGuideTitle:"درجات الحالة معناها إيه؟",
  gradeDescA:"شبه جديدة، استعمال خفيف ومفيش عيوب باينة",
  gradeDescB:"حالة كويسة، علامات استعمال بسيطة",
  gradeDescC:"مستهلكة شوية، بس شغالة وسليمة في الأساس",
  gradeDescD:"فيها عيب واضح مذكور في الإعلان والسعر واخده في حسابه",
  pendingTitle:"إعلانات قيد المراجعة البشرية",
  pendingHint:"دي مش ظاهرة في الرئيسية، ومش هتظهر غير لما المراجعة تأكد الدرجة والسعر.",
  pendingEmpty:"مفيش إعلانات قيد المراجعة.",
  menuOrders:"طلباتي والمقابلات",
  menuFavs:"المفضلة",
  menuSell:"بيع حاجة جديدة",
  menuLogout:"تسجيل الخروج",
  loginTitle:"أهلًا بيك في آنتي فصال",
  loginDesc:"ادخل برقم موبايلك. هنبعتلك كود تأكيد، ومش هنطلب منك أي دفع مقدم في أي مرحلة.",
  tabLogin:"عندي حساب",
  tabSignup:"حساب جديد",
  loginNameLbl:"اسمك",
  loginNamePh:"الاسم الأول يكفي",
  loginPhoneLbl:"رقم الموبايل",
  loginPhoneSub:"11 رقم وبيبدأ بـ 01.",
  loginOtpLbl:"كود التأكيد",
  loginOtpSub:"في نسخة العرض دي اكتب أي 4 أرقام.",
  otpAria1:"رقم 1",otpAria2:"رقم 2",otpAria3:"رقم 3",otpAria4:"رقم 4",
  loginBtnIn:"ادخل",
  loginBtnUp:"اعمل حسابي",
  guestBtn:"اتفرج من غير حساب",
  loginErrName:"اكتب اسمك الأول عشان نعرف نناديك بإيه.",
  loginErrPhone:"رقم الموبايل مش مظبوط: لازم 11 رقم وبيبدأ بـ 01.",
  loginErrOtp:"اكتب كود التأكيد كامل، 4 أرقام.",
  toastFavRemoved:"اتشال من المفضلة",
  toastFavAdded:"اتضاف للمفضلة، هتلاقيه في تبويب <b>المفضلة</b> فوق",
  toastScenarioOff:"اتلغى السيناريو، الثقة هتتحسب من صورك الفعلية",
  toastScenarioFull:"سيناريو العرض: <b>صور كاملة</b> — الثقة هتعلى",
  toastScenarioLow:"سيناريو العرض: <b>صور ناقصة</b> — الثقة هتقل وممكن تروح لمراجعة بشرية",
  toastUploadPrefix:"اترفعت الصورة (",
  toastUploadMid:" من 4). كل صورة بتزوّد ثقة التقييم",
  toastPubLow:"اتبعت للمراجعة البشرية، ومش هيظهر في الرئيسية لحد ما يتوافق عليه. هتلاقيه في <b>حسابي</b>",
  toastPubOk1:"اتنشر إعلانك بسعر <b>",
  toastPubOk2:"</b>، وهو أول واحد في الرئيسية",
  toastOrderDone:"مبروك، اتسجلت في حسابك إنك <b>اشتريت</b> والإعلان بقى اتباع",
  toastLogout:"خرجت من حسابك، وإنت دلوقتي بتتصفح <b>كضيف</b>"
},
en:{
  title:"Anti-Fesal",
  logo:"F",
  brandName:'Anti-<span>Fesal</span>',
  brandSub:"Fixed price, no haggling — graded pre-owned items",
  demoBar:"Demo version — data and photos are trial samples, no real sales yet",
  navMainAria:"Main navigation",
  navHome:"Home",
  navFavs:"Favorites",
  navSell:"AI Sell",
  navSellAria:"Sell and evaluate with AI",
  navOrders:"Orders",
  navProfile:"Profile",
  langBtn:"عربي",
  langBtnAria:"التبديل إلى العربية",
  themeDark:"Dark",
  themeLight:"Light",
  themeToDarkAria:"Enable dark mode",
  themeToLightAria:"Enable light mode",
  toolsOpen:"Presenter tools ▴",
  toolsClosed:"Presenter tools ▾",
  presenterAria:"Presenter tools",
  presenterPages:"Pages:",
  presenterScenarios:"Demo scenarios:",
  scenarioGroupAria:"Photo count scenario",
  scenarioFull:"Scenario: Full photos",
  scenarioLow:"Scenario: Few photos",
  presenterHint:"Presenter tool outside the app: simulates how photo count affects evaluation confidence (click again to clear). Below the 0.80 threshold, the listing goes to human review.",
  appMainAria:"Anti-Fesal app",
  heroTitle:"Pre-owned items photographed, graded, and fairly priced upfront",
  heroDesc:"Every listing is evaluated from photos: overall look, visible defects, and condition grade A–D. See the price breakdown before you meet, and pay after inspecting.",
  searchPh:"Search sneakers 42, iPhone, backpack…",
  searchAria:"Search listings",
  sortLabel:"Sort by",
  sortNew:"Newest",
  sortPriceAsc:"Price: Low to High",
  sortPriceDesc:"Price: High to Low",
  areaFilterAria:"Area filter",
  emptyGrid:"<b>No matching listings</b>Try another keyword, or clear the filters to view all.",
  howTitle:"How buying and selling work here",
  howStep1:"The seller takes photos from several angles, <b>including a close-up of any defect</b>.",
  howStep2:"Evaluation gives a grade and price; below <b>0.80</b> confidence it waits for human review.",
  howStep3:"The buyer meets the seller in a public place, inspects, then pays.",
  backAria:"Back",
  prodPageTitle:"Listing Details",
  prodPayHint:"Pay after inspecting in person. If the item doesn't match the photos and description, you can decline and pay nothing.",
  prodWhyPrice:"Why this price?",
  prodBreakHint:"Calculated from the estimated new price, condition grade, and visible defects — the exact breakdown shown to the seller before publishing.",
  prodVisibleChecks:"What's visible in photos",
  sellerNoteLbl:"Seller's note",
  newSellerSub:"New seller — no completed sales yet",
  buyBtn:"Buy & meet seller",
  soldBtn:"This item is already sold",
  reservedBtn:"Reserved until meetup",
  pendingBtn:"Awaiting human review",
  favAdd:"Add to favorites",
  favRemove:"Saved — tap to remove",
  favHeartAria:"Add to favorites",
  favUnheartAria:"Remove from favorites",
  currency:"EGP",
  reducedFrom:"Reduced from",
  newPriceShort:"New",
  newPriceApprox:"Approx. new price",
  bdNew:"Estimated new price",
  bdNewSell:"New price you entered",
  bdDeduct:"Deduction: ",
  bdFinal:"Price paid after inspection",
  bdFinalSell:"Price shown on listing",
  shotMain:"Main photo",
  shotDetail:"Details",
  shotDefect:"Defect close-up",
  shotSide:"Side view",
  shotNone:"No photo",
  sellTitle:"Sell an item",
  sellSub:"Start with photos, then answer a few quick questions",
  sellPhotosTitle:"Item photos",
  sellPhotosHint:"Shoot in good lighting without filters. A close-up of any defect matters as much as the main photo, and each photo raises confidence. Tap any slot to upload.",
  sellAboutTitle:"About the item",
  sellNameLbl:"Item name",
  sellNamePh:"e.g. Sneakers size 42, or phone model",
  sellNameSub:"Include size or model when possible to help buyers decide fast.",
  sellCatLbl:"Category",
  sellCatPh:"Choose a category",
  catClothing:"Clothing",catShoes:"Shoes",catElec:"Phones & Electronics",catBags:"Bags & Accessories",catHome:"Home Goods",catOther:"Other",
  sellAreaLbl:"Your area",
  sellAreaPh:"Choose your area",
  areaMontaza:"Montaza",areaMandara:"Mandara",areaAsafra:"Asafra",areaMiami:"Miami",
  areaAbuQir:"Abu Qir",areaSidiBishr:"Sidi Bishr",areaBakos:"Bakos",areaFleming:"Fleming",
  sellNewLbl:"Approx. price when new (EGP)",
  sellNewPh:"e.g. 900",
  sellNewSub:"This is the baseline for the price calculation — keep it realistic.",
  sellUsageLbl:"How much has it been used?",
  sellUsagePh:"Pick the closest match",
  usageLight:"Light use, like new",
  usageMid:"Moderate use, minor signs of wear",
  usageHeavy:"Heavy use, well-worn",
  sellDefectLbl:"Any visible defects?",
  sellDefectPh:"Pick the closest match",
  defNone:"No visible defects",
  defMinor:"Minor scratches or marks",
  defMajor:"Clear defect (crack, tear, stain)",
  sellAccLbl:"Box & accessories",
  sellAccPh:"Pick the closest match",
  accFull:"Included & complete",
  accPartial:"Partially included",
  accNone:"Not included",
  evalBtn:"Evaluate & calculate price",
  sellFooterHint:"You don't type the selling price. It's calculated from your answers and photos, and you'll see the full breakdown before publishing.",
  sellErrName:"Please enter the item name first.",
  sellErrPrice:"Enter an approximate new price greater than 20 EGP so we can calculate the value.",
  sellErrSelects:"Please complete all dropdowns: category, area, usage, defects, and accessories.",
  sellErrPhoto:"Upload at least 1 photo to evaluate. A close-up of any defect makes a big difference.",
  resTitle:"Evaluation Result",
  resSub:"Review before your listing goes live",
  resEmptyTitle:"Nothing evaluated yet — start from Sell",
  resEmptyDesc:"Upload at least one photo and answer a few questions to get an initial grade and price estimate here.",
  resEmptyBtn:"Sell & evaluate an item",
  repHead:"Initial estimate from your answers & photos",
  stampLbl:"Condition",
  confLbl:"Confidence",
  repDisclaimer:"This is a preliminary estimate; human review confirms the grade before publishing when confidence is low.",
  reviewTitle:"Listing will wait for human review",
  resChecksTitle:"What the evaluation is based on",
  resEditBtn:"Go back & edit photos or answers",
  pubLowBtn:"Send for human review",
  pubNormalPrefix:"Publish listing at ",
  coTitle:"Confirm Purchase",
  coSub:"No payment now — pay after inspection",
  coSummary:"Order summary",
  coSeller:"Seller",
  coDelivery:"Delivery fee",
  coDeliveryVal:"None — direct meetup",
  coMeeting:"Meetup",
  coMeetDesc:"A public place near the seller. Pick a time, meet up, and inspect the item yourself.",
  coMeetTimeLbl:"Seller's available times",
  coRules:"Inspection & decline rules",
  coRule1:"You have about 10 minutes to inspect and test the item in front of the seller.",
  coRule2:"If it differs from the photos and description, decline and pay nothing.",
  coRule3:"There is no shipping in this demo, so no delivery fees for either side.",
  coRule4:"If the seller doesn't show up, the order is cancelled with no penalty.",
  coPayLater:"Pay after inspection",
  coConfirmBtn:"Confirm meetup",
  coBackBtn:"Back to listings",
  coUnavailablePrefix:"This listing is ",
  coUnavailableSuffix:", so it isn't available to buy right now.",
  ordersTitle:"My Orders",
  ordersSub:"Meetups you've scheduled",
  ordersEmpty:"<b>No orders yet</b>Once you confirm a purchase, your meetup time and location will appear here.",
  browseBtn:"Browse listings",
  orderLabel:"Order ",
  orderTime:"Time",
  orderPlace:"Location",
  orderPaid:"Paid after inspection",
  orderWillPay:"Pay after inspection",
  orderWaiting:"Awaiting meetup",
  orderDone:"Completed & paid",
  orderDoneHint:"All done! The listing has been marked as sold.",
  orderWaitHint:"If the item doesn't match the description, decline at the meetup and pay nothing. Once done, confirm here to record it.",
  completeBtn:"Mark meetup & payment complete",
  favsTitle:"Favorites",
  favsSubEmpty:"Items you saved to revisit later",
  favsEmpty:"<b>No favorites yet</b>Tap the heart on any listing to save it here.",
  profileDefault:"Your account",
  profileSub:"Demo preview mode",
  statBought:"Bought",
  statSold:"My listings",
  statRating:"Rating",
  statRatingVal:"None yet",
  profileHintUser:"Your stats update with every action here. Bought count only increases when you mark a meetup & payment complete.",
  profileHintGuest:"You're browsing as a guest. Sign in to keep your listings and orders under your name.",
  gradeGuideTitle:"What do the condition grades mean?",
  gradeDescA:"Like new — light use with no visible defects",
  gradeDescB:"Good condition — minor signs of wear",
  gradeDescC:"Noticeable wear, still fully functional",
  gradeDescD:"Clear defect noted in listing and factored into the price",
  pendingTitle:"Listings awaiting human review",
  pendingHint:"These stay hidden from Home until a reviewer confirms the grade and price.",
  pendingEmpty:"No listings awaiting review.",
  menuOrders:"My orders & meetups",
  menuFavs:"Favorites",
  menuSell:"Sell a new item",
  menuLogout:"Log out",
  loginTitle:"Welcome to Anti-Fesal",
  loginDesc:"Sign in with your phone number. We'll send a verification code, and we never ask for upfront payment.",
  tabLogin:"Sign in",
  tabSignup:"New account",
  loginNameLbl:"Your name",
  loginNamePh:"First name is enough",
  loginPhoneLbl:"Phone number",
  loginPhoneSub:"11 digits starting with 01.",
  loginOtpLbl:"Verification code",
  loginOtpSub:"In this demo, enter any 4 digits.",
  otpAria1:"Digit 1",otpAria2:"Digit 2",otpAria3:"Digit 3",otpAria4:"Digit 4",
  loginBtnIn:"Sign in",
  loginBtnUp:"Create account",
  guestBtn:"Browse as guest",
  loginErrName:"Please enter your first name so we know what to call you.",
  loginErrPhone:"Invalid phone number: must be 11 digits starting with 01.",
  loginErrOtp:"Enter the full 4-digit verification code.",
  toastFavRemoved:"Removed from favorites",
  toastFavAdded:"Saved! Find it under <b>Favorites</b>",
  toastScenarioOff:"Scenario cleared — confidence now uses your uploaded photos",
  toastScenarioFull:"Demo scenario: <b>Full photos</b> — confidence will increase",
  toastScenarioLow:"Demo scenario: <b>Few photos</b> — confidence drops and may trigger human review",
  toastUploadPrefix:"Photo uploaded (",
  toastUploadMid:" of 4). Every photo boosts evaluation confidence",
  toastPubLow:"Sent for human review — hidden from Home until approved. Find it in <b>Profile</b>",
  toastPubOk1:"Published at <b>",
  toastPubOk2:"</b> — now first on Home!",
  toastOrderDone:"Nice! Recorded under <b>Bought</b> and marked as sold",
  toastLogout:"Logged out — you are now browsing as a <b>guest</b>"
}
};

/* ===== app state ===== */
var lang="ar", curPage="home";
var favs=new Set(), orders=[], curCat="الكل", curArea="كل المناطق", curSort="new", curProduct=PRODUCTS[0];
var scenarioPhotos=null, sellPhotos=[null,null,null,null], lastEval=null, orderSeq=1;
var userName="", boughtCount=0, myListings=0, signup=false;
var lastSellErrKey="", lastLoginErrKey="";
var skelTimer=null, searchDebounce=null, toastTimer=null;
var toastEl=document.getElementById("toast");

PRODUCTS.forEach(function(p){p.imgSrc=window.assetUrl("assets/"+p.img+".jpg");});

/* ===== helpers ===== */
function t(k){return (UI[lang]&&UI[lang][k]!==undefined)?UI[lang][k]:(UI.ar[k]||k);}
function cur(){return UI[lang].currency;}
function fmt(n){return n.toLocaleString("en-US");}
function fmtPrice(n){return fmt(n)+" "+cur();}
function trCat(c){return lang==="en"?(CAT_EN[c]||c):c;}
function trArea(a){return lang==="en"?(AREA_EN[a]||a):a;}
function trMeet(a){return lang==="en"?(MEET_EN[a]||("Public place in "+trArea(a))):(MEET[a]||("مكان عام في "+a));}
function pEn(p){return p.en||EN_PRODUCTS[p.id]||null;}
function pName(p){var e=pEn(p);return (lang==="en"&&e&&e.name)?e.name:p.name;}
function pAge(p){var e=pEn(p);return (lang==="en"&&e&&e.age)?e.age:p.age;}
function pDefect(p){var e=pEn(p);return (lang==="en"&&e&&e.defect)?e.defect:p.defect;}
function pSeller(p){var e=pEn(p);return (lang==="en"&&e&&e.seller)?e.seller:p.seller;}
function pTenure(p){var e=pEn(p);return (lang==="en"&&e&&e.tenure)?e.tenure:p.tenure;}
function pNote(p){var e=pEn(p);return (lang==="en"&&e&&e.note)?e.note:p.note;}
function pChecks(p){
  var e=pEn(p);
  if(lang==="en"&&e&&e.checks&&e.checks.length===p.checks.length){
    return p.checks.map(function(c,i){return [e.checks[i],c[1]];});
  }
  return p.checks;
}
function pReasons(p){
  var e=pEn(p);
  if(lang==="en"&&e&&e.reasons&&e.reasons.length===p.reasons.length)return e.reasons;
  return p.reasons;
}
function gradeLabel(g){
  return lang==="en"
    ?{A:"A — Like new",B:"B — Good",C:"C — Fair wear",D:"D — Clear defect"}[g]
    :{A:"A — شبه جديدة",B:"B — حالة كويسة",C:"C — مستهلكة شوية",D:"D — فيها عيب واضح"}[g];
}
function statusLabel(s){
  return lang==="en"
    ?({sold:"Sold",reserved:"Reserved",pending:"Human review"}[s]||"")
    :({sold:"اتباع",reserved:"محجوز",pending:"قيد المراجعة البشرية"}[s]||"");
}
function statusLabelLong(s){
  return lang==="en"
    ?({sold:"already sold",reserved:"reserved until meetup",pending:"awaiting human review"}[s]||"")
    :({sold:"اتباع خلاص",reserved:"محجوز لحد ما المقابلة تتم",pending:"مستني المراجعة البشرية"}[s]||"");
}
function shotLabel(key){
  if(key==="main")return t("shotMain");
  if(key==="detail")return t("shotDetail");
  if(key==="defect")return t("shotDefect");
  if(key==="side")return t("shotSide");
  return t("shotNone");
}
function uploadLabels(){
  return lang==="en"
    ?[["Main photo","Whole item visible"],["Side view","Another angle"],["Details","Close-up of fabric/screen"],["Defect close-up","Show any flaw here"]]
    :[["الصورة الرئيسية","الحاجة كلها باينة"],["من الجنب","زاوية تانية"],["التفاصيل","قرب على الخامة أو الشاشة"],["العيب عن قرب","لو فيه عيب، صوره هنا"]];
}
function norm(s){return String(s).toLowerCase()
  .replace(/[\u064B-\u0652\u0640]/g,"")
  .replace(/[إأآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")
  .replace(/ؤ/g,"و").replace(/ئ/g,"ي")
  .replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d);});}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function prefersReducedMotion(){
  try{return !!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);}catch(e){return false;}
}
function toast(msg){
  toastEl.innerHTML=msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){toastEl.classList.remove("show");},2800);
}

/* image fade-in helper with safety fallback */
function enhanceImages(root){
  if(!root)return;
  var imgs=root.querySelectorAll("img");
  imgs.forEach(function(img){
    if(prefersReducedMotion()){img.classList.remove("img-pending");return;}
    if(!img.complete||img.naturalWidth===0){
      img.classList.add("img-pending");
      var reveal=function(){img.classList.remove("img-pending");};
      img.addEventListener("load",reveal,{once:true});
      img.addEventListener("error",reveal,{once:true});
      setTimeout(reveal,700);
    }else{
      img.classList.remove("img-pending");
    }
  });
}

/* count-up animation for stat numbers */
function countUp(el,target,formatFn){
  if(!el)return;
  var fmtOut=formatFn||function(v){return String(v);};
  if(prefersReducedMotion()||target<=0){el.textContent=fmtOut(target);return;}
  var start=0,dur=420,t0=null;
  if(el._raf)cancelAnimationFrame(el._raf);
  function step(ts){
    if(t0===null)t0=ts;
    var p=Math.min(1,(ts-t0)/dur);
    var eased=1-Math.pow(1-p,3);
    el.textContent=fmtOut(Math.round(start+(target-start)*eased));
    if(p<1)el._raf=requestAnimationFrame(step);
    else el.textContent=fmtOut(target);
  }
  el._raf=requestAnimationFrame(step);
}

/* scroll-reveal for home sections */
function initScrollReveal(){
  var nodes=document.querySelectorAll(".reveal");
  if(!nodes.length)return;
  if(prefersReducedMotion()||!("IntersectionObserver" in window)){
    nodes.forEach(function(n){n.classList.add("revealed");});
    return;
  }
  nodes.forEach(function(n){
    if(!n.classList.contains("revealed"))n.classList.add("reveal-init");
  });
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        en.target.classList.add("revealed");
        io.unobserve(en.target);
      }
    });
  },{threshold:0.08,rootMargin:"0px 0px -24px 0px"});
  nodes.forEach(function(n){io.observe(n);});
  setTimeout(function(){
    nodes.forEach(function(n){n.classList.add("revealed");});
  },900);
}

/* price breakdown */
function deductionAmounts(total,p){
  var n=p.reasons.length;
  if(n<=1)return [total];
  if(n===2){var f=Math.round(total*(p.split||0.7));return [f,total-f];}
  var sp=p.splits||[0.6,0.25];
  var a=Math.round(total*sp[0]),b=Math.round(total*sp[1]);
  return [a,b,total-a-b];
}
function breakdown(p){
  var amounts=deductionAmounts(p.newPrice-p.price,p);
  var reasons=pReasons(p);
  var rows=[[t("bdNew"),fmtPrice(p.newPrice),0]];
  reasons.forEach(function(r,i){rows.push([t("bdDeduct")+r,"− "+fmtPrice(amounts[i]),0]);});
  rows.push([t("bdFinal"),fmtPrice(p.price),1]);
  return rows;
}
function breakdownHTML(p){
  return breakdown(p).map(function(r){
    return '<div class="kv'+(r[2]?" total":"")+'"><span>'+esc(r[0])+'</span><b class="'+(r[2]?"o":"")+'">'+r[1]+"</b></div>";
  }).join("");
}

/* navigation */
function updatePageTitle(){
  var entry=PAGES.find(function(x){return x[0]===curPage;});
  if(!entry||curPage==="home")document.title=t("title");
  else document.title=(lang==="en"?entry[2]:entry[1])+" — "+t("title");
}
function go(page){
  curPage=page;
  document.querySelectorAll(".page").forEach(function(p){
    var on=p.dataset.page===page;
    p.classList.toggle("on",on);
    p.classList.toggle("no-nav",on&&page==="login");
  });
  document.querySelectorAll("#chips .chip").forEach(function(c){c.classList.toggle("on",c.dataset.go===page);});
  document.getElementById("topnav").classList.toggle("hidden",page==="login");
  document.querySelectorAll(".topnav button[data-nav]").forEach(function(b){
    var map={product:"home",checkout:"home",result:"sell",seller:"sell",admin:"profile",delivery:"profile"};
    var on=b.dataset.nav===page||b.dataset.nav===map[page];
    b.classList.toggle("on",on);
    if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
  });
  updatePageTitle();
  window.scrollTo(0,0);
  if(page==="home")renderGrid(true,180);
  if(page==="favorites")renderFavs();
  if(page==="orders")renderOrders();
  if(page==="checkout")renderCheckout();
  if(page==="profile"){renderProfile(true);renderMyPending();}
  if(typeof window.onFeaturePage==="function")window.onFeaturePage(page);
}

/* presenter tools toggle (collapsed by default) */
var toolsToggle=document.getElementById("toolsToggle");
function syncToolsToggle(){
  var open=document.getElementById("presenter").classList.contains("open");
  toolsToggle.setAttribute("aria-expanded",open?"true":"false");
  toolsToggle.textContent=open?t("toolsOpen"):t("toolsClosed");
}
toolsToggle.addEventListener("click",function(){
  document.getElementById("presenter").classList.toggle("open");
  syncToolsToggle();
});

var chipsEl=document.getElementById("chips");
function renderChips(){
  chipsEl.innerHTML="";
  PAGES.forEach(function(p,i){
    var b=document.createElement("button");
    b.className="chip"+(curPage===p[0]?" on":"");
    b.dataset.go=p[0];b.type="button";
    b.innerHTML="<i>"+(i+1)+"</i>"+(lang==="en"?p[2]:p[1]);
    b.addEventListener("click",function(){go(p[0]);});
    chipsEl.appendChild(b);
  });
}
document.querySelectorAll("[data-go]").forEach(function(el){
  el.addEventListener("click",function(){go(el.dataset.go);});
});
document.querySelectorAll(".topnav button[data-nav]").forEach(function(b){
  b.addEventListener("click",function(){go(b.dataset.nav);});
});
document.querySelectorAll("[data-scenario]").forEach(function(b){
  b.addEventListener("click",function(){
    var val=parseInt(b.dataset.scenario,10);
    scenarioPhotos=(scenarioPhotos===val)?null:val;
    document.querySelectorAll("[data-scenario]").forEach(function(x){
      x.classList.toggle("on",scenarioPhotos!==null&&parseInt(x.dataset.scenario,10)===scenarioPhotos);
    });
    if(lastEval){
      var photos=scenarioPhotos!==null?scenarioPhotos:lastEval.photos;
      lastEval.conf=Math.min(0.95,Math.round((0.60+photos*0.075+(lastEval.defect!=="none"?0.02:0))*100)/100);
      renderResult(lastEval);
    }
    toast(scenarioPhotos===null?t("toastScenarioOff"):scenarioPhotos===4?t("toastScenarioFull"):t("toastScenarioLow"));
  });
});

/* home: categories, areas, sort, skeleton + staggered grid */
var catsEl=document.getElementById("cats");
function renderCats(){
  catsEl.innerHTML="";
  CATS.forEach(function(c){
    var b=document.createElement("button");
    b.className="cat"+(c===curCat?" on":"");
    b.dataset.cat=c;b.type="button";
    b.textContent=trCat(c);
    b.addEventListener("click",function(){
      curCat=c;
      catsEl.querySelectorAll(".cat").forEach(function(x){x.classList.toggle("on",x.dataset.cat===c);});
      renderGrid(true,180);
    });
    catsEl.appendChild(b);
  });
}
var areaChipsEl=document.getElementById("areaChips");
function renderAreaChips(){
  var areas=["كل المناطق"];
  PRODUCTS.forEach(function(p){
    if(p.status!=="pending"&&areas.indexOf(p.area)===-1)areas.push(p.area);
  });
  if(areas.indexOf(curArea)===-1)curArea="كل المناطق";
  areaChipsEl.innerHTML="";
  areas.forEach(function(a){
    var b=document.createElement("button");
    b.className="area-chip"+(a===curArea?" on":"");
    b.dataset.area=a;b.type="button";
    b.textContent=trArea(a);
    b.addEventListener("click",function(){curArea=a;renderAreaChips();renderGrid(true,180);});
    areaChipsEl.appendChild(b);
  });
}
document.getElementById("sortSelect").addEventListener("change",function(){
  curSort=this.value;renderGrid(true,180);
});

function heartHTML(p){
  return '<button class="heart'+(favs.has(p.id)?" on":"")+'" data-fav="'+p.id+'" aria-label="'+(favs.has(p.id)?t("favUnheartAria"):t("favHeartAria"))+'">'+
    '<svg class="ic"><use href="#i-heart"/></svg></button>';
}
function skeletonHTML(count){
  var out="";
  for(var i=0;i<count;i++){
    out+='<div class="skel-card" aria-hidden="true"><div class="skel-ph"></div>'+
      '<div class="skel-bd"><div class="skel-line w85"></div><div class="skel-line w60"></div><div class="skel-line w45"></div></div></div>';
  }
  return out;
}
function cardHTML(p,featured,idx,animate){
  var nm=pName(p),area=trArea(p.area),age=pAge(p),def=pDefect(p),seller=pSeller(p);
  var st=p.status!=="available"?'<span class="status-tag'+(p.status==="pending"?" pending":"")+'">'+statusLabel(p.status)+"</span>":"";
  var reduced=p.reducedFrom?'<span class="tag reduced">'+t("reducedFrom")+" "+fmt(p.reducedFrom)+"</span>":"";
  var v=p.id%3,meta,tags;
  if(v===1){
    meta=esc(seller)+" • "+esc(area);
    tags='<span class="tag g'+p.grade+'">'+gradeLabel(p.grade)+"</span>"+reduced;
  }else if(v===2){
    meta=esc(age)+" • "+esc(area);
    tags='<span class="tag defect">'+esc(def)+"</span>"+reduced;
  }else{
    meta=esc(area)+" • "+esc(age);
    tags='<span class="tag g'+p.grade+'">'+gradeLabel(p.grade)+"</span>"+
      '<span class="tag defect">'+esc(def)+"</span>"+reduced;
  }
  var old=p.id%4===0?"":'<span class="old-price">'+t("newPriceShort")+" "+fmt(p.newPrice)+"</span>";
  var animCls=animate&&!prefersReducedMotion()?" card-in":"";
  var styleAttr=animate&&!prefersReducedMotion()?' style="--i:'+Math.min(idx,10)+'"':"";
  return '<article class="card'+(featured?" featured":"")+(p.status==="sold"?" sold":"")+animCls+'"'+styleAttr+' data-open="'+p.id+'" role="button" tabindex="0" aria-label="'+esc(nm)+'">'
    +'<div class="ph"><img src="'+esc(p.imgSrc)+'" alt="'+esc(nm)+'" loading="lazy">'+st+heartHTML(p)+"</div>"
    +'<div class="bd"><h4>'+esc(nm)+"</h4>"
    +'<div class="meta">'+meta+"</div>"
    +'<div class="tags">'+tags+"</div>"
    +'<div class="price-row"><span class="price">'+fmtPrice(p.price)+"</span>"+old+"</div></div></article>";
}

function getFilteredProducts(){
  var q=(document.getElementById("searchInput").value||"").trim();
  var tokens=norm(q).split(/\s+/).filter(Boolean);
  var list=PRODUCTS.filter(function(p){
    var e=pEn(p);
    var hay=norm(p.name+" "+p.cat+" "+p.area+" "+p.defect+" "+p.seller+" "+
      (CAT_EN[p.cat]||"")+" "+(AREA_EN[p.area]||"")+" "+
      (e?(e.name+" "+e.defect+" "+e.seller):""));
    return p.status!=="pending"&&(curCat==="الكل"||p.cat===curCat)&&
      (curArea==="كل المناطق"||p.area===curArea)&&
      tokens.every(function(tok){return hay.indexOf(tok)>-1;});
  }).slice();
  if(curSort==="priceAsc")list.sort(function(a,b){return a.price-b.price;});
  else if(curSort==="priceDesc")list.sort(function(a,b){return b.price-a.price;});
  else list.sort(function(a,b){return (a.ageH==null?999:a.ageH)-(b.ageH==null?999:b.ageH);});
  return {list:list,q:q};
}

function renderGridNow(animateCards){
  var res=getFilteredProducts(),list=res.list,q=res.q;
  var plain=curCat==="الكل"&&curArea==="كل المناطق"&&curSort==="new"&&!q;
  var gridEl=document.getElementById("productGrid");
  gridEl.innerHTML=list.map(function(p,i){
    return cardHTML(p,plain&&i===0,i,animateCards);
  }).join("");
  document.getElementById("emptyGrid").style.display=list.length?"none":"block";
  var countEl=document.getElementById("countLine");
  if(list.length){
    var suffix=lang==="en"
      ?(list.length===1?" listing":" listings")+(curArea!=="كل المناطق"?" in "+trArea(curArea):(curCat==="الكل"?"":" in "+trCat(curCat)))
      :" إعلان"+(curArea!=="كل المناطق"?" في "+curArea:(curCat==="الكل"?"":" في "+curCat));
    if(animateCards)countUp(countEl,list.length,function(v){return v+suffix;});
    else countEl.textContent=list.length+suffix;
  }else{
    countEl.textContent="";
  }
  bindCards(gridEl);
  enhanceImages(gridEl);
}

function renderGrid(withSkeleton,delayMs){
  clearTimeout(skelTimer);
  if(withSkeleton&&!prefersReducedMotion()){
    var gridEl=document.getElementById("productGrid");
    var skelCount=(window.innerWidth<=699)?4:6;
    gridEl.innerHTML=skeletonHTML(skelCount);
    document.getElementById("emptyGrid").style.display="none";
    skelTimer=setTimeout(function(){renderGridNow(true);},delayMs||180);
  }else{
    renderGridNow(false);
  }
}

function bindCards(root){
  root.querySelectorAll("[data-open]").forEach(function(card){
    card.addEventListener("click",function(e){
      if(e.target.closest("[data-fav]"))return;
      openProduct(+card.dataset.open);
    });
    card.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();openProduct(+card.dataset.open);}
    });
  });
  root.querySelectorAll("[data-fav]").forEach(function(h){
    h.addEventListener("click",function(){toggleFav(+h.dataset.fav);});
  });
}

document.getElementById("searchInput").addEventListener("input",function(){
  clearTimeout(searchDebounce);
  searchDebounce=setTimeout(function(){renderGrid(true,160);},120);
});

function toggleFav(id){
  if(favs.has(id)){favs.delete(id);toast(t("toastFavRemoved"));}
  else{favs.add(id);toast(t("toastFavAdded"));}
  var fc=document.getElementById("favCount");
  fc.textContent=favs.size;fc.classList.toggle("show",favs.size>0);
  renderGridNow(false);renderFavs();syncProdFav();
}

/* product detail */
function openProduct(id){
  curProduct=PRODUCTS.find(function(x){return x.id===id;})||PRODUCTS[0];
  renderProduct();
  go("product");
}
function renderProduct(){
  var p=curProduct;
  document.getElementById("prodCat").textContent=trCat(p.cat)+" • "+trArea(p.area)+" • "+pAge(p);
  var img=document.getElementById("prodImg");
  img.src=p.imgSrc;img.alt=pName(p);
  enhanceImages(document.querySelector(".prod-img"));
  var st=document.getElementById("prodStatus");
  st.style.display=p.status==="available"?"none":"block";
  st.textContent=statusLabel(p.status);
  st.className="status-tag"+(p.status==="pending"?" pending":"");
  var allShots={main:[p.imgSrc,"main"],
    detail:[window.assetUrl("assets/"+p.img+"-detail.jpg"),"detail"],
    defect:[window.assetUrl("assets/"+p.img+"-defect.jpg"),"defect"]};
  var shots=p.shots
    ?p.shots.map(function(s){return [s[0],s[1]];})
    :(p.photos?p.photos.map(function(k){return allShots[k];}):[allShots.main,allShots.detail,allShots.defect]);
  document.getElementById("thumbs").innerHTML=shots.map(function(s,i){
    var lbl=p.shots?shotLabel(s[1]):shotLabel(s[1]);
    return '<button type="button" class="'+(i===0?"on":"")+'" data-shot="'+esc(s[0])+'"><img src="'+esc(s[0])+'" alt=""><span>'+esc(lbl)+"</span></button>";
  }).join("");
  document.querySelectorAll("#thumbs [data-shot]").forEach(function(b){
    b.addEventListener("click",function(){
      img.src=b.dataset.shot;
      enhanceImages(document.querySelector(".prod-img"));
      document.querySelectorAll("#thumbs [data-shot]").forEach(function(x){x.classList.toggle("on",x===b);});
    });
  });
  document.getElementById("prodName").textContent=pName(p);
  document.getElementById("prodMeta").textContent=trArea(p.area)+" • "+(lang==="en"?"Posted ":"نزل ")+pAge(p);
  document.getElementById("prodTags").innerHTML=
    '<span class="tag g'+p.grade+'">'+gradeLabel(p.grade)+'</span><span class="tag defect">'+esc(pDefect(p))+"</span>"+
    (p.reducedFrom?'<span class="tag reduced">'+t("reducedFrom")+" "+fmtPrice(p.reducedFrom)+"</span>":"");
  document.getElementById("prodPrice").textContent=fmtPrice(p.price);
  document.getElementById("prodOld").textContent=t("newPriceApprox")+" "+fmtPrice(p.newPrice);
  document.getElementById("breakdown").innerHTML=breakdownHTML(p);
  document.getElementById("prodChecks").innerHTML=pChecks(p).map(function(c){
    return '<li><span class="tick'+(c[1]?"":" warn")+'">'+
      (c[1]?'<svg class="ic"><use href="#i-check"/></svg>':"!")+"</span>"+esc(c[0])+"</li>";
  }).join("");
  document.getElementById("prodConf").textContent=p.status==="pending"
    ?(lang==="en"
      ?"Evaluation confidence is "+p.conf.toFixed(2)+", below the 0.80 threshold, so this listing awaits human review and isn't available to buy yet."
      :"ثقة التقييم "+p.conf.toFixed(2)+"، وهي تحت حد القبول 0.80، فالإعلان مستني مراجعة بشرية ومش متاح للشراء دلوقتي.")
    :(lang==="en"
      ?"Evaluated from photos at "+p.conf.toFixed(2)+" confidence. Evaluation reflects visible details only; in-person inspection is the final call."
      :"اتقيّم من الصور بثقة "+p.conf.toFixed(2)+". التقييم بيوصف اللي باين في الصور بس، والمعاينة في المقابلة هي الحكم الأخير.");
  document.getElementById("sellerNote").innerHTML="<b>"+t("sellerNoteLbl")+"</b>"+esc(pNote(p));
  var sName=pSeller(p);
  document.getElementById("sellerAvatar").textContent=sName.charAt(0);
  document.getElementById("sellerName").textContent=sName+" • "+trArea(p.area);
  document.getElementById("sellerSub").textContent=pTenure(p)||t("newSellerSub");
  var buy=document.getElementById("buyBtn");
  if(p.status==="available"){buy.disabled=false;buy.textContent=t("buyBtn");}
  else{buy.disabled=true;buy.textContent=p.status==="sold"?t("soldBtn"):p.status==="reserved"?t("reservedBtn"):t("pendingBtn");}
  syncProdFav();
}
function syncProdFav(){
  document.getElementById("prodFavBtn").textContent=favs.has(curProduct.id)?t("favRemove"):t("favAdd");
}
document.getElementById("prodFavBtn").addEventListener("click",function(){toggleFav(curProduct.id);});
document.getElementById("buyBtn").addEventListener("click",function(){
  if(curProduct.status!=="available")return;
  go("checkout");
});

/* favorites */
function renderFavs(){
  var list=PRODUCTS.filter(function(p){return favs.has(p.id);});
  var el=document.getElementById("favList");
  el.innerHTML=list.map(function(p){
    return '<div class="fav-row" data-open="'+p.id+'" role="button" tabindex="0"><img src="'+esc(p.imgSrc)+'" alt="">'
      +"<div><h4>"+esc(pName(p))+"</h4><p>"+gradeLabel(p.grade)+" • "+esc(trArea(p.area))+" • "+esc(pAge(p))
      +(p.status!=="available"?" • "+statusLabel(p.status):"")+"</p>"
      +'<span class="price">'+fmtPrice(p.price)+"</span></div>"
      +'<button class="remove" data-unfav="'+p.id+'" aria-label="'+t("favUnheartAria")+'"><svg class="ic"><use href="#i-x"/></svg></button></div>';
  }).join("");
  document.getElementById("favEmpty").style.display=list.length?"none":"block";
  document.getElementById("favSub").textContent=list.length
    ?(lang==="en"?(list.length+(list.length===1?" item saved":" items saved")):(list.length+(list.length===1?" حاجة في مفضلتك":" حاجات في مفضلتك")))
    :t("favsSubEmpty");
  el.querySelectorAll("[data-open]").forEach(function(row){
    row.addEventListener("click",function(e){
      if(e.target.closest("[data-unfav]"))return;
      openProduct(+row.dataset.open);
    });
  });
  el.querySelectorAll("[data-unfav]").forEach(function(b){
    b.addEventListener("click",function(){toggleFav(+b.dataset.unfav);});
  });
  enhanceImages(el);
}
