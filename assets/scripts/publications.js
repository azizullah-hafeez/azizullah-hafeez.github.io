document.getElementById('year').textContent = new Date().getFullYear();
const publicationsRoute = location.pathname.split('/').filter(Boolean)[0];
if (!['en','fa','ps','ar'].includes(publicationsRoute)) {
  document.querySelectorAll('#siteNav [data-lang]').forEach(button => {
    button.addEventListener('click', () => {
      const language=button.dataset.lang;
      if (!['en','fa','ps','ar'].includes(language)) return;
      try { localStorage.setItem('hafeez-language', language); } catch (_) {}
      location.assign('/'+language+'/publications.html');
    });
  });
}
