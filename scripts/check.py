#!/usr/bin/env python3
from pathlib import Path
from html.parser import HTMLParser
from html import unescape
import re
root=Path(__file__).resolve().parents[1]
class Tags(HTMLParser):
 def __init__(self,text):super().__init__();self.tags=[];self.feed(text)
 def handle_starttag(self,tag,attrs):self.tags.append((tag,dict(attrs)))
count=0
for p in root.glob('*.html'):
 text=p.read_text();tags=Tags(text).tags
 assert sum(a.get('id')=='siteNav' for _,a in tags)==1,p
 assert 'assets/scripts/site.js?v=' in text and 'assets/styles/site.css?v=' in text,p
 assert text.count('data-cf-beacon=')==1,p
 assert text.count('data-lang-init')==1,p
 assert 'a1492f2f8a81419e9808279096ab7b60' in text,p
 assert '{{ include:' not in text,p
 for tag,a in tags:
  path=a.get('src') if tag=='script' else a.get('href') if tag=='link' and a.get('rel')=='stylesheet' else None
  if path and not path.startswith(('https:','http:','data:')):assert (root/path.split('?')[0]).is_file(),(p,path)
 if p.name.startswith('article-'):
  assert {a['data-panel'] for _,a in tags if 'data-panel' in a}=={'en','fa','ps','ar'},p
  assert text.count('data-share-tools')==1,p
  if 'data-article-media' in text:
   assert text.count('data-article-media')==1,p
   assert 'assets/styles/article-base.css' in text,p
   assert 'assets/scripts/article.js' in text,p
 count+=1
article_script=(root/'assets/scripts/article.js').read_text()
assert 'placeArticleMedia' in article_script
assert "panel.querySelector('p')" in article_script
assert "insertAdjacentElement('afterend',media)" in article_script
home=(root/'index.html').read_text()
assert 'id="latestPosts"' in home and 'id="latestActivities"' in home
assert home.index('posts.js?v=') < home.index('assets/scripts/index.js?v=')
assert home.index('assets/scripts/activities-data.js?v=') < home.index('assets/scripts/index.js?v=')
activities=(root/'activities.html').read_text()
assert activities.index('assets/scripts/activities-data.js?v=') < activities.index('assets/scripts/activities.js?v=')
research_activity=(root/'activity-herat-domestic-products-research.html').read_text()
research_tags=Tags(research_activity).tags
assert {a['data-panel'] for _,a in research_tags if 'data-panel' in a}=={'en','fa','ps','ar'}
assert research_activity.count('https://forms.gle/fAHUjYHxm2pcVFji9')==4
assert research_activity.count('target="_blank" rel="noopener noreferrer"')==4
assert 'activity-herat-domestic-products-research.html' in (root/'sitemap.xml').read_text()
conference_activity=(root/'activity-marghinani-conference-2026.html').read_text()
conference_tags=Tags(conference_activity).tags
assert {a['data-panel'] for _,a in conference_tags if 'data-panel' in a}=={'en','fa','ps','ar'}
assert 'د امام برهان‌الدین مرغیناني --رحمه الله-- په فقهي منهج کې عرف او معاصر تطبیقات: د "الهدایه" پر بنسټ تحلیلي څېړنه' in conference_activity
assert 'activity-marghinani-conference-2026.html' in (root/'sitemap.xml').read_text()
imsic_activity=(root/'activity-imsic-2026-comparative-religion.html').read_text()
imsic_tags=Tags(imsic_activity).tags
assert {a['data-panel'] for _,a in imsic_tags if 'data-panel' in a}=={'en','fa','ps','ar'}
assert imsic_activity.count('class="framework-step"')==16
assert 'activity-imsic-2026-comparative-religion.html' in (root/'sitemap.xml').read_text()

problems_article=(root/'article-how-to-rise-beyond-problems.html').read_text()
assert problems_article.count('class="rescue-step"')==24
assert problems_article.count('data-article-media')==1
assert problems_article.count('data-alt-fa=')==1 and problems_article.count('data-alt-en=')==1
assert problems_article.count('https://www.facebook.com/reel/967230175671241')==5
assert problems_article.count('class="source-note"')==4
assert (root/'assets/images/rising-beyond-problems.webp').stat().st_size < 250_000
assert 'article-how-to-rise-beyond-problems.html' in (root/'sitemap.xml').read_text()

advice_article=(root/'article-etiquette-of-advice-in-islam.html').read_text()
assert advice_article.count('class="advice-step"')==24
assert advice_article.count('class="verse-card"')==4
assert advice_article.count('class="hazm-quote"')==4
assert advice_article.count('https://dorar.net/files/alakhlaq.pdf')==5
assert advice_article.count('target="_blank" rel="noopener noreferrer"')==8
assert 'article-etiquette-of-advice-in-islam.html' in (root/'sitemap.xml').read_text()

opportunity=(root/'article-make-your-own-opportunity.html').read_text()
assert opportunity.count('class="opportunity-plan"')==4
assert opportunity.count('class="opportunity-hero"')==4
assert opportunity.count('https://www.facebook.com/share/p/1dhXvXhHKh/')==9
assert opportunity.count('ترجمۀ فارسی: عزیزالله حفیظ')==1
assert opportunity.count('ابدأ صغيرًا، وتعلّم بجدية، ولا تخاطر بما لا تستطيع تحمّل خسارته.')==1
assert 'article-make-your-own-opportunity.html' in (root/'sitemap.xml').read_text()
assert (root/'posts.js').read_text().count('"id":"make-your-own-opportunity"')==1

youth=(root/'article-how-young-people-think.html').read_text()
assert youth.count('class="youth-map"')==4
assert youth.count('class="youth-hero"')==4
assert youth.count('class="youth-heading"')==24
assert youth.count('href="/article-how-young-people-think.html?lang=')==20
assert youth.count('https://www.facebook.com/share/p/1Ceg67PpdZ/')==9
assert youth.count('ترجمۀ فارسی: عزیزالله حفیظ')==1
assert 'إن العقول الشابة ليست مشكلة ينبغي أن نتخلص منها' in youth
assert 'article-how-young-people-think.html' in (root/'sitemap.xml').read_text()
assert (root/'posts.js').read_text().count('"id":"how-young-people-think"')==1
for language in ('fa','en','ps','ar'):
 source=(root/'content/how-young-people-think'/('ar.txt' if language=='ar' else language+'.md')).read_text(encoding='utf-8-sig')
 expected=[part.strip().removeprefix('## ') for part in source.split('\n\n') if part.strip()]
 panel=re.search(r'<article class="panel youth-article" data-panel="'+language+r'".*?</article>',youth,re.S).group()
 pairs=re.findall(r'<p class="youth-[^"]+">([^<]*)</p>|<h2[^>]*class="youth-heading"[^>]*><span[^>]*>\d+</span>([^<]*)</h2>',panel)
 actual=[unescape(first or second) for first,second in pairs]
 assert actual==expected,(language,'source text changed')

for language in ('en','fa','ps','ar'):
 publication_page=(root/language/'publications.html').read_text()
 publication_tags=Tags(publication_page).tags
 assert {a['data-pub-lang'] for _,a in publication_tags if 'data-pub-lang' in a}=={'en','fa','ps','ar'},language
 assert publication_page.count('class="pub-entry"')>=4,language
 assert 'href="publications.html" data-site-label="works"' in publication_page,language
 assert '/'+language+'/publications.html' in (root/'sitemap.xml').read_text(),language
assert home.count('class="work"')==3
assert 'class="all-publications" href="publications.html"' in home

# Every generated route must expose the same seven main menu links.
expected_nav=['home','works','blog','courses','activities','media','contact']
for path in list(root.glob('*.html'))+[p for l in ('en','fa','ps','ar') for p in (root/l).glob('*.html')]:
 nav=re.search(r'<nav id="siteNav".*?</nav>',path.read_text(),re.S)
 assert nav,path
 assert re.findall(r'<a[^>]*data-site-label="([^"]+)"',nav[0])==expected_nav,path
 assert 'href="contact.html" data-site-label="contact"' in nav[0],path
for language in ('en','fa','ps','ar'):
 contact=(root/language/'contact.html').read_text()
 assert 'mailto:azizullah.hafeez@ghalib.edu.af' in contact
 assert 'mailto:hafeez.ahia@gmail.com' in contact
 assert '/'+language+'/invitation.html' in contact
 assert '/'+language+'/contact.html' in (root/'sitemap.xml').read_text()

# Original paper headings are invariant across the four localized panels.
ptext=(root/'publications.html').read_text()
panels=re.split(r'(?=<div class="pub-panel" data-pub-lang="(?:en|fa|ps|ar)")',ptext)[1:]
assert len(panels)==4
expected_titles=['مطالعات تطبیقی ادیان و سواد دینی دیپلماتیک از دیدگاه اسلام: ظرفیت\u200cها و محدودیت\u200cها', 'بررسی تطبیقی احکام میراث در اسلام، یهودیت و مسیحیت', 'Teaching Comparative Religion in Islamic Higher Education: Balancing Faith Commitment and Academic Objectivity', 'باورهای جامعۀ افغانی پیرامون زلزله (جامعۀ مورد مطالعه: شهر هرات)', 'تداوم بازخوانی میراث فرهنگی عصر سلطان حسین بایقرا در هویت فرهنگی معاصر هرات: مطالعۀ مروری ـ تحلیلی', 'امیرعلی\u200cشیر نوایی به مثابۀ نخبۀ فرهنگی در حکومت سلطان حسین بایقرا: سنجش دیدگاه پاسخ\u200cدهندگان دربارۀ ابعاد شخصیتی، علمی، ادبی و اجتماعی', 'Teaching Comparative Religion in Islamic Higher Education: Balancing Faith Commitment and Academic Objectivity', 'د امام برهان\u200cالدین مرغیناني --رحمه الله-- په فقهي منهج کې عرف او معاصر تطبیقات: د "الهدایه" پر بنسټ تحلیلي څېړنه']
for panel in panels:
 actual=[unescape(x) for x in re.findall(r'<h3 class="pub-original-title"[^>]*>(.*?)</h3>',panel)]
 assert actual==expected_titles,(actual,expected_titles)
assert home.count('class="original-work-title"')==3

print('Validated',count,'pages.')
