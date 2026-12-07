
document.getElementById('year').textContent=new Date().getFullYear();
const originals={};document.querySelectorAll('[data-i18n]').forEach(e=>originals[e.dataset.i18n]=e.textContent);document.querySelectorAll('[data-i18n-html]').forEach(e=>originals[e.dataset.i18nHtml]=e.innerHTML);
const t={
fa:{media:'رسانه',menu:'فهرست',home:'خانه',blog:'بلاگ',activities:'فعالیت‌ها',publications:'آثار',contact:'ارتباط',eyebrow:'مقالات · تحلیل · دانش عمومی',title:'یادداشت‌هایی برای جهانی <em>اندیشمندتر.</em>',intro:'نوشته‌هایی درباره دین، جامعه، پژوهش، هوش مصنوعی، تاریخ و پرسش‌های دشواری که به پاسخی فراتر از یک جواب فوری نیاز دارند.',latest:'تازه‌ترین نوشته‌ها',count:'۱۳ مقاله',emptyTitle:'نخستین مقاله در حال آماده‌سازی است.',emptyCopy:'این صفحه آماده است. مقاله‌های تازه همراه با تاریخ انتشار، زبان، دسته‌بندی، خلاصه و پیوند متن کامل در اینجا قرار می‌گیرند.',topic1:'دین و جامعه',topic2:'هوش مصنوعی و فرهنگ',topic3:'پژوهش',topic4:'تاریخ',topic5:'رشد انسانی',cta:'پرسشی دارید که ارزش بررسی دارد؟',write:'برایم بنویسید ←',place:'هرات · افغانستان · جهان'},
ps:{media:'رسنۍ',menu:'غورنۍ',home:'کور',blog:'بلاګ',activities:'فعالیتونه',publications:'آثار',contact:'اړیکه',eyebrow:'مقالې · شننه · عامه پوهه',title:'د یوې لا <em>هوښیارې نړۍ</em> لپاره یادښتونه.',intro:'د دین، ټولنې، څېړنې، مصنوعي ځیرکتیا، تاریخ او هغو سختو پوښتنو په اړه لیکنې چې له چټک ځواب څخه ډېر څه غواړي.',latest:'تازه لیکنې',count:'۱۳ مقالې',emptyTitle:'لومړۍ مقاله د چمتو کېدو په حال کې ده.',emptyCopy:'دا پاڼه چمتو ده. نوې مقالې به دلته د خپرېدو له نېټې، ژبې، برخې، لنډیز او بشپړ متن سره راښکاره شي.',topic1:'دین او ټولنه',topic2:'مصنوعي ځیرکتیا او کلتور',topic3:'څېړنه',topic4:'تاریخ',topic5:'انساني وده',cta:'د څېړلو وړ پوښتنه لرئ؟',write:'ماته ولیکئ ←',place:'هرات · افغانستان · نړۍ'},
ar:{media:'الإعلام',menu:'القائمة',home:'الرئيسية',blog:'المدونة',activities:'الأنشطة',publications:'المؤلفات',contact:'تواصل',eyebrow:'مقالات · تحليل · معرفة عامة',title:'ملاحظات من أجل عالم <em>أكثر وعيًا.</em>',intro:'كتابات في الدين والمجتمع والبحث والذكاء الاصطناعي والتاريخ والأسئلة الصعبة التي تستحق أكثر من إجابة سريعة.',latest:'أحدث الكتابات',count:'١٣ مقالة',emptyTitle:'المقالة الأولى قيد الإعداد.',emptyCopy:'هذه الصفحة جاهزة. ستظهر المقالات الجديدة هنا مع تاريخ النشر واللغة والتصنيف والملخص ورابط النص الكامل.',topic1:'الدين والمجتمع',topic2:'الذكاء الاصطناعي والثقافة',topic3:'البحث',topic4:'التاريخ',topic5:'التنمية الإنسانية',cta:'هل لديك سؤال يستحق البحث؟',write:'راسلني ←',place:'هرات · أفغانستان · العالم'}};
function renderPosts(l){const q=BLOG_POSTS[0].title[l]?l:'en',labels={en:'Read article →',fa:'خواندن مقاله ←',ps:'مقاله ولولئ ←',ar:'اقرأ المقال ←'};document.getElementById('posts').innerHTML=BLOG_POSTS.map(p=>`<a class="card" href="/${l}/article-${p.id}.html"><span class="meta">${p.date} · ${p.category[q]}</span><h3>${p.title[q]}</h3><p>${p.excerpt[q]}</p><span class="byline">${{en:"By Azizullah Hafeez",fa:"نویسنده: عزیزالله حفیظ",ps:"لیکوال: عزیزالله حفیظ",ar:"بقلم: عزيز الله حفيظ"}[q]}</span><span class="read">${labels[q]}</span></a>`).join('')}function setLang(l){const w=t[l]||originals;document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=w[e.dataset.i18n]??originals[e.dataset.i18n]);document.querySelectorAll('[data-i18n-html]').forEach(e=>e.innerHTML=w[e.dataset.i18nHtml]??originals[e.dataset.i18nHtml]);document.documentElement.lang=l;document.documentElement.dir=l==='en'?'ltr':'rtl';document.querySelectorAll('.lang').forEach(b=>b.classList.toggle('active',b.dataset.lang===l));try{localStorage.setItem('hafeez-language',l)}catch(_){}renderPosts(l)}document.querySelectorAll('.lang').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));const initial=document.documentElement.lang;setLang(['en','fa','ps','ar'].includes(initial)?initial:'en');

/* The total is derived from the post index so new posts never require manual count edits. */
function syncArticleCount(){const l=document.documentElement.lang,n=BLOG_POSTS.length,d=n.toLocaleString(l==='fa'?'fa-IR':l==='ps'?'fa-AF':l==='ar'?'ar-EG':'en');document.querySelector('[data-i18n="count"]').textContent=l==='en'?`${d} articles`:l==='ar'?`${d} مقالة`:l==='ps'?`${d} مقالې`:`${d} مقاله`}
document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>queueMicrotask(syncArticleCount)));syncArticleCount();

/* Users can copy or reload the selected language without relying on local storage. */
function archiveLanguageUrl(href,lang){
 const url=new URL(href);
 url.pathname='/'+lang+'/blog.html';
 url.searchParams.delete('lang');
 return url.href;
}
document.addEventListener('click',event=>{
 const button=event.target.closest?.('#siteNav [data-lang]');
 const lang=button?.dataset.lang;
 if(!event.isTrusted||!['en','fa','ps','ar'].includes(lang))return;
 event.preventDefault();
 event.stopImmediatePropagation();
 const dest=archiveLanguageUrl(location.href,lang);
 if(dest!==location.href)location.assign(dest);
},true);
