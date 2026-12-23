// Full numbered season, verified against the broadcaster's public YouTube videos.
const QARAR_EPISODES = [
  {
    "n": 1,
    "id": "srUPd3uejnU",
    "title": "بیایید خودرا فریب ندهیم",
    "translations": {
      "en": "Let us not deceive ourselves",
      "ps": "راځئ ځانونه ونه غولوو",
      "ar": "دعونا لا نخدع أنفسنا"
    }
  },
  {
    "n": 2,
    "id": "WG7w-uSDQdc",
    "title": "بیایید زبان خودرا کنترول کنیم!",
    "translations": {
      "en": "Let us control our tongue",
      "ps": "راځئ خپله ژبه کنټرول کړو",
      "ar": "لِنضبط ألسنتنا"
    }
  },
  {
    "n": 3,
    "id": "JBbP79Is7zI",
    "title": "چگونه به خواسته‌های دیگران نه بگوییم؟!",
    "translations": {
      "en": "How to say no to others’ requests",
      "ps": "څنګه د نورو غوښتنو ته نه ووایو؟",
      "ar": "كيف نقول لا لطلبات الآخرين؟"
    }
  },
  {
    "n": 4,
    "id": "GjQWDAvi5GQ",
    "title": "دانستن بدون عمل کافی نیست",
    "translations": {
      "en": "Knowledge without action is not enough",
      "ps": "له عمل پرته پوهه کافي نه ده",
      "ar": "العلم بلا عمل لا يكفي"
    }
  },
  {
    "n": 5,
    "id": "xYXPZ-MsfbY",
    "title": "چگونه خشم خودرا کنترول کنیم؟!",
    "translations": {
      "en": "How to control our anger",
      "ps": "څنګه خپله غوسه کنټرول کړو؟",
      "ar": "كيف نضبط غضبنا؟"
    }
  },
  {
    "n": 6,
    "id": "i-SjmMWdIYk",
    "title": "چگونه خواسته‌های خودرا اولویت‌بندی کنیم؟!",
    "translations": {
      "en": "How to prioritize our desires",
      "ps": "څنګه خپلو غوښتنو ته لومړیتوب ورکړو؟",
      "ar": "كيف نرتب رغباتنا حسب الأولوية؟"
    }
  },
  {
    "n": 7,
    "id": "-qJwvUGc3U8",
    "title": "چگونه از عادات منفی فاصله بگیرم؟!",
    "translations": {
      "en": "How to move away from negative habits",
      "ps": "څنګه له منفي عادتونو ځان لرې کړو؟",
      "ar": "كيف نبتعد عن العادات السلبية؟"
    }
  },
  {
    "n": 8,
    "id": "-v8pSup-Lu4",
    "title": "تاثیر تقویت اراده در تقویت ایمان",
    "translations": {
      "en": "How strengthening willpower strengthens faith",
      "ps": "د ارادې پیاوړتیا د ایمان په پیاوړتیا کې",
      "ar": "أثر تقوية الإرادة في تقوية الإيمان"
    }
  },
  {
    "n": 9,
    "id": "r8WDA9B5xpo",
    "title": "استفادۀ مفید از زمان و جلوگیری از وقت‌کُشی",
    "translations": {
      "en": "Making good use of time without wasting it",
      "ps": "له وخت څخه ګټوره استفاده او د وخت له ضایع کولو ډډه",
      "ar": "استثمار الوقت وتجنب إضاعته"
    }
  },
  {
    "n": 10,
    "id": "jHtxavtysyI",
    "title": "شخصیت من بعد از رمضان چگونه خواهد بود ؟!",
    "translations": {
      "en": "What will my character be like after Ramadan?",
      "ps": "له رمضان وروسته به زما شخصیت څنګه وي؟",
      "ar": "كيف ستكون شخصيتي بعد رمضان؟"
    }
  },
  {
    "n": 11,
    "id": "v_3GX_nrITs",
    "title": "خودداری از ضایع‌ساختن حقوق مردم",
    "translations": {
      "en": "Avoid violating other people’s rights",
      "ps": "د خلکو د حقونو له ضایع کولو ډډه",
      "ar": "تجنب إضاعة حقوق الناس"
    }
  },
  {
    "n": 12,
    "id": "_MZpKcqoedk",
    "title": "چرا و چگونه شنونده خوبی باشیم؟!",
    "translations": {
      "en": "Why and how to become a good listener",
      "ps": "ولې او څنګه ښه اورېدونکی شو؟",
      "ar": "لماذا وكيف نكون مستمعين جيدين؟"
    }
  },
  {
    "n": 13,
    "id": "YuV2CEaYkmg",
    "title": "از قضاوت‌های بی‌جا و عجولانه خودداری کنید!",
    "translations": {
      "en": "Avoid unwarranted and hasty judgments",
      "ps": "له ناسم او بیړني قضاوت څخه ډډه وکړئ",
      "ar": "تجنبوا الأحكام المتسرعة وغير المبررة"
    }
  },
  {
    "n": 14,
    "id": "yV7mg4afqGY",
    "title": "ارزش احترام به مردم در جامعه",
    "translations": {
      "en": "The value of respecting people in society",
      "ps": "په ټولنه کې خلکو ته د درناوي ارزښت",
      "ar": "قيمة احترام الناس في المجتمع"
    }
  },
  {
    "n": 15,
    "id": "XUQG1ZUivxc",
    "title": "رعایت اخلاق در خانواده",
    "translations": {
      "en": "Upholding ethics in the family",
      "ps": "په کورنۍ کې د اخلاقو رعایت",
      "ar": "مراعاة الأخلاق في الأسرة"
    }
  },
  {
    "n": 16,
    "id": "zRmHsH8-8BA",
    "title": "روش‌های مناسب کمک به نیازمندان",
    "translations": {
      "en": "Appropriate ways to help people in need",
      "ps": "له اړمنو سره د مرستې مناسبې لارې",
      "ar": "الطرق المناسبة لمساعدة المحتاجين"
    }
  },
  {
    "n": 17,
    "id": "SG9wQRtKf_I",
    "title": "با جامعه قرار می‌گذارم تا به وعدۀ خود وفا کنم.",
    "translations": {
      "en": "My commitment to society: keeping my promises",
      "ps": "له ټولنې سره ژمنه کوم چې پر خپله ژمنه وفا وکړم",
      "ar": "أتعهّد للمجتمع بالوفاء بوعدي"
    }
  },
  {
    "n": 18,
    "id": "TF2C8ve3YeY",
    "title": "روش‌های موثر موعظه",
    "translations": {
      "en": "Effective methods of giving advice",
      "ps": "د نصیحت اغېزمنې لارې",
      "ar": "أساليب الموعظة الفعّالة"
    }
  },
  {
    "n": 19,
    "id": "HG48AjAcotQ",
    "title": "بیایید به دیدگاه دیگران احترام بگذاریم؟!",
    "translations": {
      "en": "Let us respect others’ viewpoints",
      "ps": "راځئ د نورو نظرونو ته درناوی وکړو",
      "ar": "لنحترم وجهات نظر الآخرين"
    }
  },
  {
    "n": 20,
    "id": "uMejJoHKvxk",
    "title": "بیاییم از حسادت‌ورزی دوری کنیم!",
    "translations": {
      "en": "Let us avoid envy",
      "ps": "راځئ له حسد څخه ډډه وکړو",
      "ar": "لنتجنب الحسد"
    }
  },
  {
    "n": 21,
    "id": "pCfrPMSUHxY",
    "title": "نباید مرگ را فراموش کنیم؟!",
    "translations": {
      "en": "We must not forget death",
      "ps": "مرګ باید هېر نه کړو",
      "ar": "لا ينبغي أن ننسى الموت"
    }
  },
  {
    "n": 22,
    "id": "KTetWtaU3V0",
    "title": "هدف رفتار و گفتار ما باید رضایت خداوند متعال باشد.",
    "translations": {
      "en": "Seeking God’s pleasure in our actions and words",
      "ps": "زموږ د کړنو او خبرو موخه باید د الله رضا وي",
      "ar": "ينبغي أن يكون رضا الله غاية أقوالنا وأفعالنا"
    }
  },
  {
    "n": 23,
    "id": "ADUinRz5lIc",
    "title": "قلب‌ها با ذکر و دعا زنده می‌مانند.",
    "translations": {
      "en": "Hearts stay alive through remembrance and prayer",
      "ps": "زړونه په ذکر او دعا ژوندي پاتې کېږي",
      "ar": "تحيا القلوب بالذكر والدعاء"
    }
  },
  {
    "n": 24,
    "id": "B_L86OnhIUQ",
    "title": "ارزش توبه صادقانه و از عمق دل",
    "translations": {
      "en": "The value of sincere, heartfelt repentance",
      "ps": "د زړه له کومې د رښتینې توبې ارزښت",
      "ar": "قيمة التوبة الصادقة من القلب"
    }
  },
  {
    "n": 25,
    "id": "VtpWWf5JzsA",
    "title": "امید را در زندگی زنده نگه‌ دارید.",
    "translations": {
      "en": "Keep hope alive in life",
      "ps": "په ژوند کې هیله ژوندۍ وساتئ",
      "ar": "أبقوا الأمل حيًا في الحياة"
    }
  },
  {
    "n": 26,
    "id": "dexhqgWkWpU",
    "title": "با خود قرار می‌گذارم که در حل مشکلات جامعه سهم بگیرم!",
    "translations": {
      "en": "My commitment: contributing to solving social problems",
      "ps": "له ځان سره ژمنه کوم چې د ټولنې د ستونزو په حل کې برخه واخلم",
      "ar": "أتعهد لنفسي بالمساهمة في حل مشكلات المجتمع"
    }
  },
  {
    "n": 27,
    "id": "ZewrSHwVUMY",
    "title": "راه‌های موثر تزکیۀ نفس",
    "translations": {
      "en": "Effective ways to purify the soul",
      "ps": "د نفس د تزکیې اغېزمنې لارې",
      "ar": "الطرق الفعالة لتزكية النفس"
    }
  },
  {
    "n": 28,
    "id": "pRGbCrpuyao",
    "title": "توکل واقعی چگونه تاثیر می‌گذارد؟!",
    "translations": {
      "en": "How genuine trust in God makes a difference",
      "ps": "رښتینی توکل څنګه اغېز کوي؟",
      "ar": "كيف يؤثر التوكل الحقيقي؟"
    }
  },
  {
    "n": 29,
    "id": "ZUmfdA_YTF0",
    "title": "دور نگهداشتن اعمال از ریا",
    "translations": {
      "en": "Keeping our deeds free of ostentation",
      "ps": "له ریا څخه د اعمالو ساتنه",
      "ar": "إبعاد الأعمال عن الرياء"
    }
  },
  {
    "n": 30,
    "id": "fONI-3jgtgw",
    "title": "بخشش؛ راز ایجاد محبت و دوستی",
    "translations": {
      "en": "Giving: the secret of love and friendship",
      "ps": "بخښنه؛ د مینې او ملګرتیا راز",
      "ar": "العطاء: سر المحبة والصداقة"
    }
  }
];
(function(){
 const player=document.getElementById('qarar-player'), list=document.getElementById('qarar-episode-list');
 if(!player||!list)return;
 const locale={
 en:{heading:'Episodes',help:'Choose any of the 30 episodes to watch here.',episode:'Episode',source:'Eslah TV · Season 7',num:'en'},
 fa:{heading:'فهرست قسمت‌ها',help:'هرکدام از ۳۰ قسمت را انتخاب کنید تا همین‌جا پخش شود.',episode:'قسمت',source:'تلویزیون اصلاح · فصل هفتم',num:'fa'},
 ps:{heading:'د برخو لړلیک',help:'له ۳۰ برخو څخه یوه وټاکئ او دلته یې وګورئ.',episode:'برخه',source:'اصلاح تلویزیون · اووم فصل',num:'fa'},
 ar:{heading:'قائمة الحلقات',help:'اختر أيًا من الحلقات الثلاثين لمشاهدتها هنا.',episode:'الحلقة',source:'تلفزيون الإصلاح · الموسم السابع',num:'ar'}
 };
 let selected=QARAR_EPISODES[0], language='fa';
 function label(ep){const l=locale[language];return l.episode+' '+new Intl.NumberFormat(l.num).format(ep.n)}
 function current(){
  const l=locale[language];
  document.getElementById('qarar-current-number').textContent=label(selected)+' / '+new Intl.NumberFormat(l.num).format(30);
  document.getElementById('qarar-current-title').textContent=selected.title;
  const translation=document.getElementById('qarar-current-translation');
  translation.textContent=selected.translations[language]||'';translation.hidden=language==='fa';translation.lang=language;
  document.getElementById('qarar-watch-link').href='https://youtu.be/'+selected.id;
  player.title=selected.translations[language]||selected.title;
  list.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.episode===String(selected.n)?'true':'false'));
 }
 function choose(ep){
  if(ep.id!==selected.id){selected=ep;player.src='https://www.youtube-nocookie.com/embed/'+ep.id+'?autoplay=1';}
  current();
  if(window.matchMedia('(max-width:760px)').matches)document.getElementById('qarar-main').scrollIntoView({behavior:'smooth',block:'start'});
 }
 function render(){
  language=locale[document.documentElement.lang]?document.documentElement.lang:'fa';
  document.getElementById('qarar-list-heading').textContent=locale[language].heading;
  document.getElementById('qarar-list-help').textContent=locale[language].help;
  document.getElementById('qarar-source').textContent=locale[language].source;
  list.replaceChildren(...QARAR_EPISODES.map(ep=>{
    const li=document.createElement('li'),button=document.createElement('button'),num=document.createElement('span'),body=document.createElement('span'),title=document.createElement('strong');
    button.type='button';button.dataset.episode=ep.n;button.className='qarar-episode';button.setAttribute('aria-label',label(ep)+': '+(ep.translations[language]||ep.title));num.className='qarar-episode-number';num.textContent=new Intl.NumberFormat(locale[language].num).format(ep.n);body.className='qarar-episode-body';title.lang='fa';title.dir='rtl';title.textContent=ep.title;body.append(title);
    if(language!=='fa'){const translated=document.createElement('small');translated.lang=language;translated.textContent=ep.translations[language];body.append(translated)}
    button.append(num,body);button.addEventListener('click',()=>choose(ep));li.append(button);return li;
  }));current();
 }
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 render();
})();
