document.getElementById('year').textContent = new Date().getFullYear();
document.addEventListener('click', event => {
 const button=event.target.closest?.('#siteNav [data-lang]');
 const language=button?.dataset.lang;
 if(!['en','fa','ps','ar'].includes(language))return;
 event.preventDefault(); event.stopImmediatePropagation();
 try{localStorage.setItem('hafeez-language',language)}catch(_){}
 const destination='/'+language+'/contact.html';
 if(location.pathname!==destination)location.assign(destination);
},true);
