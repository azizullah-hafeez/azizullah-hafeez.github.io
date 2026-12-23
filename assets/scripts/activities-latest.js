ACTIVITIES.unshift({
  year:'2026',date:'2026-11-12',status:'completed',type:'conference',url:'activity-imsic-2026-comparative-religion.html',
  title:{
    en:'Paper Presented at IMSIC 2026 on Teaching Comparative Religion',
    fa:'ارائه مقاله در IMSIC 2026 دربارهٔ تدریس ادیان تطبیقی',
    ps:'په IMSIC 2026 کې د تطبیقي ادیانو د تدریس په اړه د مقالې وړاندې کول',
    ar:'عرض بحث في IMSIC 2026 حول تدريس مقارنة الأديان'
  },
  desc:{
    en:'I presented an English-language paper proposing a four-principle framework for balancing faith commitment and academic objectivity when teaching comparative religion in Islamic higher education.',
    fa:'مقاله‌ای انگلیسی ارائه کردم که چارچوبی چهاراصلی برای ایجاد توازن میان تعهد ایمانی و عینیت علمی در تدریس ادیان تطبیقی در آموزش عالی اسلامی پیشنهاد می‌کند.',
    ps:'ما یوه انګلیسي مقاله وړاندې کړه چې په اسلامي لوړو زده کړو کې د تطبیقي ادیانو د تدریس پر مهال د ایماني ژمنتیا او علمي عینیت ترمنځ د توازن لپاره څلوراصلي چوکاټ وړاندیز کوي.',
    ar:'قدمت بحثاً باللغة الإنجليزية يقترح إطاراً من أربعة مبادئ للموازنة بين الالتزام الإيماني والموضوعية الأكاديمية في تدريس مقارنة الأديان بالتعليم العالي الإسلامي.'
  }
});

// The activity date is the event date, not the date the website record was added.
ACTIVITIES.sort((a,b)=>String(b.date||b.year||'').localeCompare(String(a.date||a.year||'')));
