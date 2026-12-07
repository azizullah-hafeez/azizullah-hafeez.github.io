(() => {
 'use strict';
 const form=document.getElementById('invite-form');
 const speaking=document.getElementById('speaking-fields');
 const research=document.getElementById('research-fields');
 const budget=document.getElementById('budget-status');
 const amount=document.getElementById('budget-amount');
 const status=document.getElementById('invite-status');
 const submit=form.querySelector('button[type=submit]');
 const dict={
  en:['Invitations and collaboration','Invite me to speak or propose a research collaboration. I’ll reply using the email you provide.','Request type','Speaking invitation','Research collaboration','Name (required)','Email (required)','Organisation','Topic (required)','Brief description','About the event','Proposed date','Format','Select (optional)','Online','In person','Hybrid','Audience and location (if in person)','About the collaboration','Type of collaboration','Deadline','Honorarium','Budget available','Negotiable','No budget','Amount and currency (optional)','Relevant link (optional)','Formspree processes these details so I can respond. Please don’t include confidential material. Submitting a request does not confirm an invitation or commitment.','Send request','Or contact me by email','Research budget','Sending…','Your request was received. This does not confirm a commitment.','Your request could not be submitted. Your details are still here. Try again or contact me by email.','Online submissions are not available yet. Please contact me by email.'],
  fa:['دعوت و همکاری','برای دعوت به سخنرانی یا پیشنهاد همکاری پژوهشی، این فرم را پر کنید. پاسخ به نشانی ایمیلی که وارد می‌کنید فرستاده می‌شود.','نوع درخواست','دعوت برای سخنرانی','همکاری پژوهشی','نام (ضروری)','ایمیل (ضروری)','نام نهاد','موضوع (ضروری)','توضیح کوتاه','جزئیات برنامه','تاریخ پیشنهادی','شیوۀ برگزاری','انتخاب کنید (اختیاری)','آنلاین','حضوری','ترکیبی','مخاطبان و محل برگزاری (اگر حضوری است)','جزئیات همکاری','نوع همکاری','مهلت','حق‌الزحمه','بودجه مشخص است','قابل مذاکره','بدون بودجه','مبلغ و واحد پول (اختیاری)','لینک مرتبط (اختیاری)','اطلاعات این فرم از طریق Formspree برایم فرستاده می‌شود تا بتوانم پاسخ بدهم. لطفاً معلومات محرمانه نفرستید. ارسال فرم به معنای پذیرش دعوت یا تعهد نیست.','ارسال درخواست','یا از طریق ایمیل تماس بگیرید','بودجۀ پژوهش','در حال ارسال…','درخواست شما دریافت شد. این پیام به معنای پذیرش درخواست نیست.','درخواست ارسال نشد. اطلاعات واردشده هنوز در فرم است. دوباره تلاش کنید یا ایمیل بفرستید.','ارسال آنلاین هنوز فعال نیست. لطفاً ایمیل بفرستید.'],
  ps:['بلنه او همکاري','د وینا بلنې یا څېړنیزې همکارۍ لپاره دا فورمه ډکه کړئ. ځواب به هغه برېښنالیک ته درولېږم چې تاسې یې لیکئ.','د غوښتنې ډول','د وینا بلنه','څېړنیزه همکاري','نوم (اړین)','برېښنالیک (اړین)','د ادارې نوم','موضوع (اړینه)','لنډ وضاحت','د غونډې جزیات','وړاندیز شوې نېټه','د غونډې بڼه','وټاکئ (اختیاري)','انلاین','حضوري','ګډه','ګډونوال او ځای (که حضوري وي)','د همکارۍ جزیات','د همکارۍ ډول','وروستۍ نېټه','حق‌الزحمه','بودجه ټاکل شوې','د خبرو وړ','بودجه نشته','مبلغ او د پیسو واحد (اختیاري)','اړوند لینک (اختیاري)','د فورمې معلومات د Formspree له لارې رارسېږي، څو ځواب درکړم. مهرباني وکړئ محرم معلومات مه لېږئ. د فورمې لېږل د بلنې منل نه دي.','غوښتنه ولېږئ','یا برېښنالیک راولېږئ','څېړنیزه بودجه','د لېږلو په حال کې…','غوښتنه مو ترلاسه شوه. دا د غوښتنې منل نه دي.','غوښتنه ونه لېږل شوه. معلومات مو په فورمه کې پاتې دي. بیا هڅه وکړئ یا برېښنالیک راولېږئ.','انلاین لېږل لا فعال نه دي. مهرباني وکړئ برېښنالیک راولېږئ.'],
  ar:['الدعوات والتعاون','استخدم هذا النموذج لتوجيه دعوة لإلقاء محاضرة أو اقتراح تعاون بحثي. سأردّ عبر البريد الإلكتروني الذي تذكره.','نوع الطلب','دعوة لإلقاء محاضرة','تعاون بحثي','الاسم (إلزامي)','البريد الإلكتروني (إلزامي)','المؤسسة','الموضوع (إلزامي)','وصف مختصر','تفاصيل الفعالية','التاريخ المقترح','طريقة المشاركة','اختر (اختياري)','عن بُعد','حضوري','مختلط','الجمهور والمكان (لللقاء الحضوري)','تفاصيل التعاون','نوع التعاون','الموعد النهائي','المكافأة','الميزانية محددة','قابلة للتفاوض','لا توجد ميزانية','المبلغ والعملة (اختياري)','رابط ذو صلة (اختياري)','تُرسل بيانات النموذج عبر Formspree كي أتمكن من الرد. يرجى عدم إدراج معلومات سرية. إرسال الطلب لا يعني قبول الدعوة أو الالتزام بها.','إرسال الطلب','أو تواصل عبر البريد الإلكتروني','ميزانية البحث','جارٍ الإرسال…','تم استلام طلبك. لا يعني ذلك قبوله.','تعذّر إرسال الطلب. ما زالت بياناتك في النموذج. أعد المحاولة أو تواصل عبر البريد الإلكتروني.','الإرسال عبر الموقع غير متاح بعد. يرجى التواصل بالبريد الإلكتروني.']
 };
 const keys='title intro kind speak research name email org topic details aboutSpeak date format choose online person hybrid audience aboutResearch collab deadline fee confirmed negotiable none amount link privacy send fallback researchBudget sending received error unavailable'.split(' ');
 let resultKey='';
 function selectedLang(){return dict[document.documentElement.lang] ? document.documentElement.lang : 'en';}
 function copy(key){return dict[selectedLang()][keys.indexOf(key)];}
 function sync(){
  const isResearch=form.elements.request_type.value==='Research collaboration';
  speaking.hidden=speaking.disabled=isResearch;
  research.hidden=research.disabled=!isResearch;
  document.getElementById('budget-label').textContent=copy(isResearch?'researchBudget':'fee');
  amount.hidden=budget.value!=='Confirmed budget';
  amount.querySelector('input').disabled=amount.hidden;
  if(resultKey) status.textContent=copy(resultKey);
 }
 function translate(){
  document.querySelectorAll('[data-invite]').forEach(element=>{element.textContent=copy(element.dataset.invite);});
  document.title=copy('title')+' | Azizullah Hafeez';
  sync();
 }
 const endpoint=form.dataset.endpoint;
 const configured=/^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoint);
 submit.disabled=!configured;
 if(!configured)resultKey='unavailable';
 form.addEventListener('change',sync);
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 translate();
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!configured||submit.disabled||!form.reportValidity())return;
  submit.disabled=true;resultKey='sending';sync();
  const payload=new FormData(form);
  payload.set('form_language',selectedLang());
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{Accept:'application/json'},body:payload});
   if(!response.ok)throw new Error('Submission failed');
   form.reset();resultKey='received';
  }catch{resultKey='error';}
  finally{submit.disabled=false;sync();}
 });
})();
