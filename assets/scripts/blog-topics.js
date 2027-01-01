/* Topic-based reading paths for the existing multilingual archive.
   Original article titles, dates, categories, authors and links remain intact. */
(() => {
  const root = document.getElementById('blogTopicFilter');
  const posts = document.getElementById('posts');
  if (!root || !posts || typeof BLOG_POSTS === 'undefined') return;
  const groups = [
    { id:'religion', match:/religion|islamic|christianity|faith|ethics/i },
    { id:'education', match:/education|parenting|family|learning|youth/i },
    { id:'research', match:/research|\bai\b|digital|technology/i },
    { id:'growth', match:/personal|growth|writing|entrepreneurship|strategic thinking|leadership|renewal/i },
    { id:'society', match:/society|relations|relationship|consumer|lifestyle|modern life|etiquette|peace|health|human/i },
    { id:'thought', match:/history|books|memory|thought|reflection/i }
  ];
  const labels = {
    en:{label:'Browse by topic',all:'All',religion:'Religion & ethics',education:'Education & family',research:'Research & technology',growth:'Personal development',society:'Society & relationships',thought:'History & reflection',count:n=>n+' articles'},
    fa:{label:'نوشته‌ها بر اساس موضوع',all:'همه',religion:'دین و اخلاق',education:'تربیت و خانواده',research:'پژوهش و فناوری',growth:'رشد فردی',society:'جامعه و روابط',thought:'تاریخ و تأملات',count:n=>n+' مقاله'},
    ps:{label:'لیکنې د موضوع له مخې',all:'ټولې',religion:'دین او اخلاق',education:'روزنه او کورنۍ',research:'څېړنه او ټکنالوژي',growth:'فردي وده',society:'ټولنه او اړیکې',thought:'تاریخ او تأملات',count:n=>n+' مقالې'},
    ar:{label:'تصفّح حسب الموضوع',all:'الكل',religion:'الدين والأخلاق',education:'التربية والأسرة',research:'البحث والتقنية',growth:'التنمية الشخصية',society:'المجتمع والعلاقات',thought:'التاريخ والتأملات',count:n=>n+' مقالة'}
  };
  const valid = new Set(['all',...groups.map(g=>g.id)]);
  let selected = new URLSearchParams(location.search).get('topic') || 'all';
  if (!valid.has(selected)) selected = 'all';
  const matches=(post,groupId)=>groupId==='all' || Boolean(groups.find(g=>g.id===groupId)?.match.test(post.category?.en || ''));
  const buttons = root.querySelector('.topic-filter-buttons');
  const count = document.querySelector('[data-i18n="count"]');
  const byId = new Map(BLOG_POSTS.map(post=>[post.id,post]));
  const language=()=>labels[document.documentElement.lang] ? document.documentElement.lang : 'en';
  const apply = () => {
    const l=language();let visible=0;
    for (const card of posts.querySelectorAll('a.card')) {
      const id=card.getAttribute('href')?.match(/article-([^/?#]+)\.html/)?.[1];
      const post=byId.get(id);
      card.hidden=Boolean(post && !matches(post,selected));
      if (!card.hidden) visible++;
    }
    root.querySelector('#blogTopicFilterLabel').textContent=labels[l].label;
    for(const button of buttons.querySelectorAll('button')){
      const key=button.dataset.topic;
      const n=BLOG_POSTS.filter(post=>matches(post,key)).length;
      button.textContent=labels[l][key];
      button.setAttribute('aria-pressed',String(key===selected));
      button.hidden=n===0;
    }
    if(count){const locale={fa:'fa-IR',ps:'fa-AF',ar:'ar-EG',en:'en'}[l];
      count.textContent=labels[l].count(visible.toLocaleString(locale));}
  };
  for(const id of valid){
    const b=document.createElement('button');b.type='button';b.dataset.topic=id;
    b.addEventListener('click',()=>{
      selected=id;
      try {
        const url=new URL(location.href);
        if(id==='all')url.searchParams.delete('topic');else url.searchParams.set('topic',id);
        history.replaceState(null,'',url);
      } catch (_) {}
      apply();
    });
    buttons.append(b);
  }
  root.hidden=false;
  new MutationObserver(apply).observe(posts,{childList:true});
  new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  apply();
})();
