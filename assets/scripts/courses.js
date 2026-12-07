
const courses=[
{id:"ARABIC-01",en:["Arabic Language Course","Structured Arabic learning; level, schedule, and curriculum will be announced.","Online","Regional fee confirmed privately after registration"],fa:["آموزش زبان عربی","آموزش منظم زبان عربی؛ سطح، برنامه و نصاب آن به‌زودی اعلام می‌شود.","آنلاین","هزینهٔ متناسب با محل اقامت، پس از ثبت‌نام خصوصی تأیید می‌شود"],ps:["د عربي ژبې زده‌کړه","د عربي ژبې منظم کورس؛ کچه، مهالوېش او نصاب به ژر اعلان شي.","آنلاین","بیه د اوسېدو ځای ته په کتو، له نوم‌لیکنې وروسته خصوصي تاییدېږي"],ar:["دورة اللغة العربية","تعليم منظّم للغة العربية؛ سيُعلن المستوى والجدول والمنهج قريبًا.","عن بُعد","تُؤكد الرسوم المناسبة لمحل الإقامة بصورة خاصة بعد التسجيل"]},
{id:"ENGLISH-01",en:["English Language Course","Practical English learning; level, schedule, and curriculum will be announced.","Online","Regional fee confirmed privately after registration"],fa:["آموزش زبان انگلیسی","آموزش کاربردی انگلیسی؛ سطح، برنامه و نصاب آن به‌زودی اعلام می‌شود.","آنلاین","هزینهٔ متناسب با محل اقامت، پس از ثبت‌نام خصوصی تأیید می‌شود"],ps:["د انګلیسي ژبې زده‌کړه","د انګلیسي ژبې عملي کورس؛ کچه، مهالوېش او نصاب به ژر اعلان شي.","آنلاین","بیه د اوسېدو ځای ته په کتو، له نوم‌لیکنې وروسته خصوصي تاییدېږي"],ar:["دورة اللغة الإنجليزية","تعليم عملي للإنجليزية؛ سيُعلن المستوى والجدول والمنهج قريبًا.","عن بُعد","تُؤكد الرسوم المناسبة لمحل الإقامة بصورة خاصة بعد التسجيل"]},
{id:"PD-PRIVATE",en:["Private Personal Development Consultation","One-to-one guidance for goals, habits, self-discipline, and personal progress.","Online · Private session","Regional hourly fee confirmed privately after registration"],fa:["مشاورهٔ خصوصی توسعهٔ فردی","راهنمایی فردی دربارهٔ هدف‌گذاری، عادت‌ها، خودانضباطی و پیشرفت شخصی.","آنلاین · جلسه خصوصی","هزینهٔ ساعتی متناسب با محل اقامت، پس از ثبت‌نام خصوصی تأیید می‌شود"],ps:["د فردي پرمختګ خصوصي مشوره","د موخو، عادتونو، ځان‌انضباطۍ او شخصي پرمختګ په اړه یو-پر-یو لارښوونه.","آنلاین · خصوصي ناسته","د هرې ناستې بیه د اوسېدو ځای ته په کتو، له نوم‌لیکنې وروسته خصوصي تاییدېږي"],ar:["استشارة خاصة للتطوير الشخصي","إرشاد فردي في الأهداف والعادات والانضباط الذاتي والتقدم الشخصي.","عن بُعد · جلسة خاصة","تُؤكد رسوم الساعة بحسب محل الإقامة بصورة خاصة بعد التسجيل"]},
{id:"RESEARCH-01",en:["Research Methods Course","Beginner-friendly training in research questions, methods, sources, ethics, and academic writing.","Online","Regional fee confirmed privately after registration"],fa:["آموزش روش تحقیق","آموزش مقدماتی پرسش تحقیق، روش‌ها، منابع، اخلاق پژوهش و نگارش علمی.","آنلاین","هزینهٔ متناسب با محل اقامت، پس از ثبت‌نام خصوصی تأیید می‌شود"],ps:["د څېړنې د میتود زده‌کړه","د څېړنې پوښتنې، میتودونو، سرچینو، اخلاقو او علمي لیکنې ابتدايي زده‌کړه.","آنلاین","بیه د اوسېدو ځای ته په کتو، له نوم‌لیکنې وروسته خصوصي تاییدېږي"],ar:["دورة مناهج البحث","تدريب تمهيدي على سؤال البحث والمناهج والمصادر وأخلاقيات البحث والكتابة الأكاديمية.","عن بُعد","تُؤكد الرسوم المناسبة لمحل الإقامة بصورة خاصة بعد التسجيل"]}];
const ui={en:{home:"Home",blog:"Blog",eyebrow:"Learning · Skills · Growth",title:"Courses and private guidance.",intro:"Practical learning experiences led by Assistant Professor Azizullah Hafeez, designed for students, professionals, and lifelong learners.",notice:"Send your registration request on this page. Fees depend on where you live and will be shared after you send the form.",howTitle:"How registration will work",s1t:"1 · Choose",s1:"Choose a course or a private consultation.",s2t:"2 · Register",s2:"Send your contact details using the form on this page.",s3t:"3 · Confirm",s3:"Availability and next steps will be shared using your contact details.",status:"Register now"},fa:{home:"خانه",blog:"بلاگ",eyebrow:"یادگیری · مهارت · رشد",title:"دوره‌ها و راهنمایی خصوصی.",intro:"برنامه‌های کاربردی آموزشی با تدریس پوهنیار عزیزالله حفیظ، برای دانشجویان، متخصصان و علاقه‌مندان یادگیری مادام‌العمر.",notice:"درخواست ثبت‌نام را در همین صفحه بفرستید. هزینه بر اساس محل اقامت تعیین و پس از فرستادن فرم به شما اطلاع داده می‌شود.",howTitle:"روند ثبت‌نام",s1t:"۱ · انتخاب",s1:"دوره یا مشاورۀ خصوصی را انتخاب کنید.",s2t:"۲ · ثبت‌نام",s2:"مشخصات تماس را در فرم همین صفحه بفرستید.",s3t:"۳ · تأیید",s3:"ظرفیت و مراحل بعدی از راه تماسی که درج کرده‌اید اطلاع داده می‌شود.",status:"درخواست ثبت‌نام"},ps:{home:"کور",blog:"بلاګ",eyebrow:"زده‌کړه · مهارت · وده",title:"کورسونه او خصوصي لارښوونه.",intro:"د پوهنیار عزیزالله حفیظ عملي زده‌کړیز پروګرامونه، د محصلانو، مسلکي کسانو او دوامداره زده‌کوونکو لپاره.",notice:"د نوم‌لیکنې غوښتنه په همدې پاڼه کې ولېږئ. بیه د اوسېدو ځای ته په کتو ټاکل کېږي او د فورمې له لېږلو وروسته درته ویل کېږي.",howTitle:"د نوم‌لیکنې بهیر",s1t:"۱ · انتخاب",s1:"کورس یا خصوصي مشوره وټاکئ.",s2t:"۲ · نوم‌لیکنه",s2:"د اړیکې معلومات د همدې پاڼې له فورمې ولېږئ.",s3t:"۳ · تایید",s3:"د ځای او راتلونکو ګامونو په اړه به له تاسې سره اړیکه ونیول شي.",status:"همدا اوس نوم‌لیکنه وکړئ"},ar:{home:"الرئيسية",blog:"المدونة",eyebrow:"تعلّم · مهارة · نمو",title:"الدورات والإرشاد الخاص.",intro:"برامج تعليمية عملية يقدمها الأستاذ المساعد عزيز الله حفيظ للطلاب والمهنيين ومحبي التعلم المستمر.",notice:"أرسل طلب التسجيل في هذه الصفحة. تُحدد الرسوم بحسب محل الإقامة وتُبلّغ بها بعد إرسال النموذج.",howTitle:"خطوات التسجيل",s1t:"١ · الاختيار",s1:"اختر دورة أو استشارة خاصة.",s2t:"٢ · التسجيل",s2:"أرسل بيانات الاتصال عبر النموذج في هذه الصفحة.",s3t:"٣ · التأكيد",s3:"سيتم التواصل معك بشأن توفر الأماكن والخطوات التالية.",status:"سجّل الآن"}};
const registration = {
 en: ['Request course registration','Choose a course and leave your details. Enter an email address or a phone number so you can be contacted.','Course or consultation (required)','Choose a course or consultation','Full name (required)','Email','City and country of residence (required)','Phone or WhatsApp number','Question or note (optional)','Your details are sent to the course organiser through Formspree. No payment is taken here. Submitting a request does not reserve a place.','Send registration request','Or contact me by email','Sending…','Your request was received. Your place is not yet confirmed.','The request could not be sent. Your details are still here; try again or contact me by email.'],
 fa: ['درخواست ثبت‌نام دوره','دوره را انتخاب کنید و مشخصات‌تان را بنویسید. برای دریافت پاسخ، ایمیل یا شمارۀ تماس خود را وارد کنید.','دوره یا مشاوره (ضروری)','دوره یا مشاوره را انتخاب کنید','نام و نام خانوادگی (ضروری)','ایمیل','شهر و کشور محل اقامت (ضروری)','شمارۀ تماس یا واتس‌اپ','پرسش یا توضیح (اختیاری)','معلومات این فرم از طریق Formspree به برگزارکننده فرستاده می‌شود. در این صفحه پرداختی انجام نمی‌شود و ارسال درخواست به معنای تأیید ثبت‌نام نیست.','ارسال درخواست ثبت‌نام','یا از طریق ایمیل تماس بگیرید','در حال ارسال…','درخواست شما دریافت شد. ثبت‌نام هنوز نهایی نشده است.','درخواست ارسال نشد. معلومات واردشده در فرم باقی مانده است. دوباره تلاش کنید یا ایمیل بفرستید.'],
 ps: ['په کورس کې د نوم‌لیکنې غوښتنه','کورس وټاکئ او خپل معلومات ولیکئ. د ځواب لپاره خپله برېښنالیک پته یا د اړیکې شمېره ولیکئ.','کورس یا مشوره (اړین)','کورس یا مشوره وټاکئ','بشپړ نوم (اړین)','برېښنالیک','د اوسېدو ښار او هېواد (اړین)','د اړیکې یا واټس‌اپ شمېره','پوښتنه یا یادښت (اختیاري)','ستاسې معلومات د Formspree له لارې تنظیموونکي ته لېږل کېږي. په دې پاڼه کې پیسې نه اخیستل کېږي او د غوښتنې لېږل د نوم‌لیکنې تایید نه دی.','د نوم‌لیکنې غوښتنه ولېږئ','یا د برېښنالیک له لارې اړیکه ونیسئ','د لېږلو په حال کې…','غوښتنه مو ترلاسه شوه. نوم‌لیکنه لا نه ده تایید شوې.','غوښتنه ونه لېږل شوه. معلومات مو په فورمه کې پاتې دي. بیا هڅه وکړئ یا برېښنالیک ولېږئ.'],
 ar: ['طلب التسجيل في دورة','اختر دورة وأدخل بياناتك. أدخل بريدًا إلكترونيًا أو رقم هاتف للتواصل معك.','الدورة أو الاستشارة (إلزامي)','اختر دورة أو استشارة','الاسم الكامل (إلزامي)','البريد الإلكتروني','مدينة وبلد الإقامة (إلزامي)','رقم الهاتف أو واتساب','سؤال أو ملاحظة (اختياري)','تُرسل بياناتك إلى منظّم الدورة عبر Formspree. لا يتم الدفع هنا، وإرسال الطلب لا يعني حجز مقعد.','إرسال طلب التسجيل','أو تواصل عبر البريد الإلكتروني','جارٍ الإرسال…','تم استلام طلبك. لم يُؤكّد تسجيلك بعد.','تعذّر إرسال الطلب. ما زالت بياناتك في النموذج. أعد المحاولة أو تواصل عبر البريد الإلكتروني.']
};
const keys = 'title intro course choose name email country phone notes privacy send fallback sending received error'.split(' ');
const form = document.getElementById('course-form');
const select = document.getElementById('registration-course');
const status = document.getElementById('registration-status');
const send = form.querySelector('button[type=submit]');
const endpoint = form.dataset.endpoint;
const configured = /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoint);
const contactRequired = {
 en:'Enter an email address or a phone number.',
 fa:'ایمیل یا شمارۀ تماس را وارد کنید.',
 ps:'برېښنالیک یا د اړیکې شمېره ولیکئ.',
 ar:'أدخل بريدًا إلكترونيًا أو رقم هاتف.'
};
const email = form.elements.email;
const phone = form.elements.phone_or_whatsapp;
function checkContact() {
 email.setCustomValidity(email.value.trim() || phone.value.trim() ? '' : contactRequired[lang()]);
}
let resultKey = configured ? '' : 'error';
function lang() { return Object.hasOwn(ui, document.documentElement.lang) ? document.documentElement.lang : 'en'; }
function copy(key) { return registration[lang()][keys.indexOf(key)]; }
function showStatus() { status.textContent = resultKey ? copy(resultKey) : ''; }
function render() {
 const l = lang(), d = ui[l], current = select.value;
 document.querySelectorAll('[data-t]').forEach(el => { el.textContent = d[el.dataset.t]; });
 select.replaceChildren(new Option(copy('choose'), ''), ...courses.map(c => new Option(c[l][0], c.id)));
 select.value = current;
 document.querySelectorAll('[data-register]').forEach(el => { el.textContent = copy(el.dataset.register); });
 document.getElementById('cards').innerHTML = courses.map((c,i) => {
  const x = c[l];
  return '<article class="card"><span class="num">0'+(i+1)+'</span><h2>'+x[0]+'</h2><p>'+x[1]+'</p><ul class="facts"><li>'+x[2]+'</li><li>'+x[3]+'</li></ul><a class="status" data-course="'+c.id+'" href="#registration">'+d.status+' <span aria-hidden="true">↓</span></a></article>';
 }).join('');
 checkContact();
 showStatus();
 const target = new URL(location.href);
 target.hash = 'registration';
 document.querySelectorAll('#cards a[data-course]').forEach(link => { link.href = target.href; });
}
document.getElementById('cards').addEventListener('click', event => {
 const link = event.target.closest('a[data-course]');
 if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
 select.value = link.dataset.course;
 if (!send.disabled) { resultKey = ''; showStatus(); }
 requestAnimationFrame(() => select.focus({preventScroll:true}));
});
send.disabled = !configured;
email.addEventListener('input', checkContact);
phone.addEventListener('input', checkContact);
form.addEventListener('submit', async event => {
 event.preventDefault();
 if (!configured || send.disabled || !form.reportValidity()) return;
 const selected = courses.find(c => c.id === select.value);
 if (!selected) return;
 const payload = new FormData(form);
 if (!email.value.trim()) payload.delete('email');
 payload.set('course_name', selected.en[0]);
 payload.set('form_language', lang());
 send.disabled = true;
 resultKey = 'sending'; showStatus();
 try {
  const response = await fetch(endpoint, {method:'POST',headers:{Accept:'application/json'},body:payload});
  if (!response.ok) throw new Error('Submission failed');
  form.reset(); checkContact();
  resultKey = 'received';
 } catch {
  resultKey = 'error';
 } finally {
  send.disabled = false; showStatus();
 }
});
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
render();
