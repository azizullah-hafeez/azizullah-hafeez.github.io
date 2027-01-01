#!/usr/bin/env python3
"""Read-only whole-site regression check; no external browsing or form submission.
Run after scripts/build.py and scripts/check.py. Optional --baseline Git ref checks
content and SEO invariance against a locally available commit. Browser and field
metrics are deliberately outside this static/HTTP audit.
"""
from pathlib import Path
from html.parser import HTMLParser
from collections import Counter
from urllib.parse import urlsplit, unquote, parse_qs
import argparse, contextlib, hashlib, http.server, json, re, subprocess, threading, urllib.request, xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[2]
LANGS=('fa','ps','ar','en')
DOMAINS={'azhafeez.com','azizullah-hafeez.github.io','www.azhafeez.com'}
PROTECTED={'h1','h2','h3','h4','h5','h6','p','title'}
VOID={'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
def norm(s):return ' '.join(s.split())
class Page(HTMLParser):
 def __init__(self,text):
  super().__init__(convert_charrefs=True)
  self.tags=[];self.stack=[];self.captures=[];self.content=[];self.forms=[];self.label_for=set();self.controls=[]
  self.schema=[];self.inline_scripts=[];self.nav_links=[];self.main=[];self.feed(text)
 def handle_startendtag(self,t,attrs):
  self.handle_starttag(t,attrs)
  if t not in VOID:self.handle_endtag(t)
 def handle_starttag(self,t,attrs):
  a=dict(attrs);self.tags.append((t,a));classes=(a.get('class') or '').split()
  if t=='main':self.main.append(a)
  if t=='form':self.forms.append((a.get('method','get'),a.get('action',''),a.get('data-endpoint','')))
  if t=='label' and a.get('for'):self.label_for.add(a['for'])
  if t in ('input','select','textarea') and a.get('type')!='hidden':
   self.controls.append((a,any(x[0]=='label' for x in self.stack)))
  if t=='a' and any(x[1].get('id')=='unifiedLinks' for x in self.stack):self.nav_links.append(a.get('data-site-label'))
  if t in PROTECTED or t=='script' and not a.get('src'):
   self.captures.append([t,a,[]])
  if t not in VOID:self.stack.append((t,a))
 def handle_data(self,d):
  for c in self.captures:c[2].append(d)
 def handle_endtag(self,t):
  for i in range(len(self.captures)-1,-1,-1):
   if self.captures[i][0]==t:
    tag,a,ch=self.captures.pop(i);text=''.join(ch)
    if tag in PROTECTED:self.content.append((tag,norm(text)))
    elif a.get('type')=='application/ld+json':self.schema.append(text)
    elif a.get('type','') in ('','text/javascript','application/javascript','module'):self.inline_scripts.append(text)
    break
  for i in range(len(self.stack)-1,-1,-1):
   if self.stack[i][0]==t:self.stack=self.stack[:i];break
 def attrs(self,t):return [a for tag,a in self.tags if tag==t]
 def seo(self):return [(a.get('rel'),a.get('hreflang'),a.get('href')) for a in self.attrs('link') if a.get('rel') in ('canonical','alternate')]
 def controls_signature(self):
  return [(a.get('name'),a.get('id'),a.get('type'),a.get('required'),a.get('autocomplete')) for a,_ in self.controls]
 def external(self):
  out=set()
  for tag,a in self.tags:
   for field in ('src','href','action','data-endpoint'):
    value=a.get(field)
    if value:
     try:u=urlsplit(value)
     except ValueError:continue
     if u.scheme in ('http','https') and u.hostname not in DOMAINS:out.add(u.scheme+'://'+u.netloc)
  return out
def main():
 args=argparse.ArgumentParser()
 args.add_argument('--baseline',help='Locally available Git ref before this work')
 args.add_argument('--json',type=Path,help='Optional write report to this path')
 cfg=args.parse_args()
 tracked=[p for sub in ('.',*LANGS) for p in sorted((ROOT/sub).glob('*.html'))]
 parsed={p.relative_to(ROOT).as_posix():Page(p.read_text()) for p in tracked}
 errors={};warnings={};counts=Counter()
 def fail(kind,detail):errors.setdefault(kind,[]).append(str(detail))
 def warn(kind,detail):warnings.setdefault(kind,[]).append(str(detail))
 def check(kind,condition,detail):
  counts[kind]+=1
  if not condition:fail(kind,detail)
 expected_nav=['home','works','blog','courses','activities','media','contact']
 all_external=set();base_external=set()
 root_names={p.name for p in (ROOT/'.').glob('*.html')}
 for lang in LANGS:
  check('locale_inventory',{p.name for p in (ROOT/lang).glob('*.html')}==root_names,lang)
 for name,doc in parsed.items():
  part=name.split('/')[0];a=doc.attrs('html')[0];expected=part if part in LANGS else a.get('lang')
  check('language_direction',expected in LANGS and a.get('lang')==expected and a.get('dir')==('ltr' if expected=='en' else 'rtl'),name)
  check('navigation',doc.nav_links==expected_nav,name)
  ids=[a['id'] for _,a in doc.tags if a.get('id')]
  check('unique_ids',len(ids)==len(set(ids)),name)
  skip=[a for a in doc.attrs('a') if set((a.get('class') or '').split()) & {'site-skip','skip','preview-skip'}]
  skip_path=urlsplit(skip[0].get('href','')) if len(skip)==1 else urlsplit('')
  target_path='/' if name=='index.html' else '/'+name
  check('landmarks',len(doc.main)==1 and len(skip)==1 and skip_path.path==target_path and skip_path.fragment in ids,name)
  themes=[a.get('content') for a in doc.attrs('meta') if a.get('name')=='theme-color']
  check('theme_metadata',themes==['#ffffff'],name)
  for img in doc.attrs('img'):
   check('image_alt','alt' in img,name)
   check('image_dimensions',all(str(img.get(k,'')).isdigit() and int(img[k])>0 for k in ('width','height')),name)
  for tag,a in doc.tags:
   for field in ('href','src'):
    v=a.get(field)
    if not v or v.startswith('#'):continue
    try:u=urlsplit(v)
    except ValueError:
     fail('valid_url',name+': '+v);continue
    if u.scheme not in ('','https','http') or u.hostname and u.hostname not in DOMAINS:continue
    target=unquote(u.path.lstrip('/')) or 'index.html'
    if target.endswith('/'):target+='index.html'
    check('internal_links',(ROOT/target).is_file(),name+' → '+target)
    if target.startswith('assets/') and target.endswith(('.css','.js')) or target in ('posts.js','fonts.css'):
     if (ROOT/target).is_file():
      ver=hashlib.sha256((ROOT/target).read_bytes()).hexdigest()[:12]
      check('asset_cache_versions',parse_qs(u.query).get('v')==[ver],name+' → '+target)
  for a,nested in doc.controls:
   ok=bool(nested or a.get('aria-label') or a.get('aria-labelledby') or a.get('id') in doc.label_for)
   if not ok:warn('manual_form_label_review',name+' '+str(a.get('name') or a.get('id')))
  canon=[x[2] for x in doc.seo() if x[0]=='canonical']
  check('canonical_format',len(canon)==1 and canon[0].startswith('https://azhafeez.com/'),name)
  for raw in doc.schema:
   try:json.loads(raw);check('structured_data',True,name)
   except Exception as e:fail('structured_data',name+': '+str(e))
  all_external |= doc.external()
  if cfg.baseline:
   raw=subprocess.check_output(['git','show',cfg.baseline+':'+name],cwd=ROOT,text=True)
   previous=Page(raw)
   check('protected_content',doc.content==previous.content,name)
   check('canonical_hreflang_unchanged',doc.seo()==previous.seo(),name)
   check('form_contract_unchanged',doc.forms==previous.forms and doc.controls_signature()==previous.controls_signature(),name)
   check('structured_data_unchanged',doc.schema==previous.schema,name)
   base_external|=previous.external()
 tree=ET.parse(ROOT/'sitemap.xml')
 urls=[e.text for e in tree.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
 for url in urls:
  u=urlsplit(url);target=u.path.lstrip('/') or 'index.html'
  if target.endswith('/'):target+='index.html'
  check('sitemap_routes',u.hostname=='azhafeez.com' and (ROOT/target).is_file(),url)
 check('sitemap_unique',len(urls)==len(set(urls)),len(urls))
 if cfg.baseline:
  for name in ('sitemap.xml','robots.txt','CNAME','posts.js'):
   old=subprocess.check_output(['git','show',cfg.baseline+':'+name],cwd=ROOT)
   check('critical_files_unchanged',(ROOT/name).read_bytes()==old,name)
  check('external_origins_unchanged',all_external==base_external,all_external-base_external)
 for match in re.finditer(r'url\(["\']?([^)"\']+\.woff2)["\']?\)',(ROOT/'fonts.css').read_text()):
  check('self_hosted_fonts',(ROOT/match[1]).is_file(),match[1])
 # Run a real, isolated loopback HTTP server in this process. Do not query
 # third-party hosts or browser APIs; verify the bytes served, not just file names.
 class Handler(http.server.SimpleHTTPRequestHandler):
  def __init__(self,*a,**kw):super().__init__(*a,directory=str(ROOT),**kw)
  def log_message(self,*args):pass
 with http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler) as server:
  worker=threading.Thread(target=server.serve_forever,daemon=True);worker.start()
  try:
   for p in tracked:
    name=p.relative_to(ROOT).as_posix()
    try:
     with urllib.request.urlopen(f'http://127.0.0.1:{server.server_port}/{name}',timeout=5) as r:
      check('local_http',r.status==200 and r.read()==p.read_bytes(),name)
    except Exception as e:fail('local_http',name+': '+str(e))
  finally:server.shutdown();worker.join()
 result={'pages':len(tracked),'sitemap_urls':len(urls),'checks':dict(counts),'errors':errors,'warnings':warnings,
         'limitations':['Static and local HTTP checks only; not a browser rendering, full WCAG audit, external-link check or field performance measurement.','Dynamic fragment targets and actual interaction require separate browser QA.']}
 print(json.dumps(result,ensure_ascii=False,indent=2))
 if cfg.json:cfg.json.write_text(json.dumps(result,ensure_ascii=False,indent=2))
 if errors:raise SystemExit(1)
if __name__=='__main__':main()
