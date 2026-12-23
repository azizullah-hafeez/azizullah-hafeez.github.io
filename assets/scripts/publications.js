document.getElementById('year').textContent = new Date().getFullYear();
// Keep the selected bibliography section when switching between languages.
document.addEventListener('click', event => {
  const button=event.target.closest?.('#siteNav [data-lang]');
  const language=button?.dataset.lang;
  if (!['en','fa','ps','ar'].includes(language)) return;
  const section=location.hash.match(/^#(journal|proceedings|conference)-(?:en|fa|ps|ar)$/)?.[1];
  const destination='/'+language+'/publications.html'+(section?'#'+section+'-'+language:'');
  event.preventDefault();
  event.stopImmediatePropagation();
  try { localStorage.setItem('hafeez-language',language); } catch (_) {}
  if(location.pathname+location.hash!==destination)location.assign(destination);
},true);
