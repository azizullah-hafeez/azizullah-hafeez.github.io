"""Render Dr Bakkar's article on youth thinking in all four site languages."""

from pathlib import Path
from html import escape
import json

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content' / 'how-young-people-think'
TARGET = ROOT / 'templates' / 'pages' / 'article-how-young-people-think.html'
URL = 'https://azizullah-hafeez.github.io/article-how-young-people-think.html'
SOURCE = 'https://www.facebook.com/share/p/1Ceg67PpdZ/'
DATE = '2026-12-06'

META = {
 'fa': {'title':'جوانان امروز چگونه می‌اندیشند؟','description':'ترجمۀ مقالۀ دکتر عبدالکریم بکار دربارۀ آرزوها، نگرانی‌ها و نیازهای جوانان؛ از شتاب برای موفقیت تا جست‌وجوی معنا و نیاز به راهنمایی.','category':'جوانان · تربیت · تفکر','date':'۶ دسامبر ۲۰۲۶','back':'← همه مقاله‌ها','author':'نویسنده: دکتر عبدالکریم بکار','translator':'ترجمۀ فارسی: عزیزالله حفیظ','source':'متن اصلی عربی','map':'پنج محور برای فهم دنیای جوانان','excerpt':'پیش از داوری دربارۀ نسل جوان، به آرزوها، ترس‌ها و پرسش‌های آنان گوش بدهیم.'},
 'en': {'title':'How Do Young People Think Today?','description':"An English translation of Dr Abdul Karim Bakkar's reflections on young people's ambitions, fears, search for meaning, and need for thoughtful guidance.",'category':'Youth · Education · Thought','date':'6 December 2026','back':'← All articles','author':'Author: Dr Abdul Karim Bakkar','translator':'Translation: Azizullah Hafeez','source':'Original Arabic post','map':'Five themes for understanding young minds','excerpt':'Listen to young people’s ambitions, fears, and questions before judging a generation.'},
 'ps': {'title':'ننني ځوانان څنګه فکر کوي؟','description':'د ډاکټر عبدالکریم بکار د لیکنې پښتو ژباړه؛ د ځوانانو د هیلو، وېرو، د مانا لټون او د لارښوونې اړتیا په اړه.','category':'ځوانان · روزنه · فکر','date':'۶ دسمبر ۲۰۲۶','back':'← ټولې مقالې','author':'لیکوال: ډاکټر عبدالکریم بکار','translator':'ژباړه: عزیزالله حفیظ','source':'اصلي عربي لیکنه','map':'د ځوانانو د فکر د پوهېدو پنځه محورونه','excerpt':'پر یوه نسل تر قضاوت مخکې د ځوانانو هیلو، وېرو او پوښتنو ته غوږ ونیسو.'},
 'ar': {'title':'كيف يفكر الشباب اليوم؟','description':'مقال الدكتور عبد الكريم بكار عن طموحات الشباب ومخاوفهم وبحثهم عن المعنى وحاجتهم إلى التقدير والتوجيه والحوار.','category':'الشباب · التربية · التفكير','date':'٦ ديسمبر ٢٠٢٦','back':'← جميع المقالات','author':'الكاتب: د. عبد الكريم بكار','translator':'النص العربي الأصلي','source':'المنشور الأصلي','map':'خمسة محاور لفهم عقول الشباب','excerpt':'قبل أن نحكم على جيل كامل، لنفهم طموحاته ومخاوفه وأسئلته.'},
}

AR_HEADINGS = (
 'الرغبة في النجاح السريع',
 'جيل يمتلك المعلومات ويبحث عن المعنى',
 'الحاجة إلى التقدير والخوف من الفشل',
 'بين الاستقلالية والحاجة إلى التوجيه',
 'ما الذي يحتاج إليه الشباب؟',
 'كلمة أخيرة',
)


def blocks(lang):
 text = (CONTENT / ('ar.txt' if lang == 'ar' else lang + '.md')).read_text(encoding='utf-8-sig')
 return [part.strip() for part in text.split('\n\n') if part.strip()]


def render_body(lang, content):
 headings = [part[3:] for part in content if part.startswith('## ')] if lang != 'ar' else [part for part in content if part in AR_HEADINGS]
 assert len(headings) == 6, (lang, headings)
 assert content[-1] in {'د. عبد الكريم بكار','دکتر عبدالکریم بکار','Dr Abdul Karim Bakkar','ډاکټر عبدالکریم بکار'}
 out = []
 for index, part in enumerate(content):
  if part.startswith('## ') or (lang == 'ar' and part in AR_HEADINGS):
   heading = part[3:] if part.startswith('## ') else part
   number = headings.index(heading) + 1
   out.append(f'<h2 id="{lang}-theme-{number}" class="youth-heading"><span aria-hidden="true">{number:02}</span>{escape(heading)}</h2>')
   continue
  if index == len(content)-1:
   klass = 'youth-signature'
  elif index < 2:
   klass = 'youth-lead'
  elif any(phrase in part for phrase in ('فالمستقبل لا يُبنى', 'آینده را نه جوانان', 'The future is built neither', 'راتلونکې یوازې ځوانان')):
   klass = 'youth-closing'
  elif any(phrase in part for phrase in ('إن العقول الشابة ليست', 'ذهن‌های جوان مشکلی نیستند', 'Young minds are not a problem', 'ځوان ذهنونه داسې ستونزه نه ده')):
   klass = 'youth-quote'
  elif any(phrase in part for phrase in ('إن الخطأ جزء من التعلم', 'اشتباه بخشی از یادگیری', 'Mistakes are part of learning', 'تېروتنه د زده‌کړې برخه ده')):
   klass = 'youth-insight'
  else:
   klass = 'youth-paragraph'
  out.append(f'<p class="{klass}">{escape(part)}</p>')
 links = ''.join(f'<a href="/article-how-young-people-think.html?lang={lang}#{lang}-theme-{i}"><span>{i:02}</span>{escape(label)}</a>' for i,label in enumerate(headings[:5],1))
 map_html = f'<nav class="youth-map" aria-label="{escape(META[lang]["map"],quote=True)}"><div class="youth-map-title">{escape(META[lang]["map"])}</div><div class="youth-map-grid">{links}</div></nav>'
 # The source order and paragraph text stay intact; the map is supplementary navigation.
 return '\n'.join(out[:2] + [map_html] + out[2:])


def main():
 seo = {lang:{'title':m['title']+' — Azizullah Hafeez','ogTitle':m['title'],'description':m['description']} for lang,m in META.items()}
 post = {'id':'how-young-people-think','date':DATE,
         'title':{lang:m['title'] for lang,m in META.items()},
         'category':{lang:m['category'] for lang,m in META.items()},
         'excerpt':{lang:m['excerpt'] for lang,m in META.items()}}
 schema = {'@context':'https://schema.org','@type':'Article','headline':META['ar']['title'],
           'description':META['fa']['description'],'datePublished':DATE,'dateModified':DATE,
           'inLanguage':list(META),'author':{'@type':'Person','name':'عبد الكريم بكار'},
           'translator':{'@type':'Person','name':'عزیزالله حفیظ'},
           'publisher':{'@type':'Person','name':'Azizullah Hafeez'},
           'isBasedOn':SOURCE,'mainEntityOfPage':URL}
 parts = ['<!doctype html>','<html lang="fa" dir="rtl"><head>',
          '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
          '<title>'+escape(META['fa']['title'])+' — عزیزالله حفیظ</title>',
          '<meta name="description" content="'+escape(META['fa']['description'],quote=True)+'">',
          '<meta name="author" content="Dr Abdul Karim Bakkar"><meta name="robots" content="index,follow,max-image-preview:large">',
          '<link rel="canonical" href="'+URL+'">',
          '<meta property="og:type" content="article"><meta property="og:title" content="'+escape(META['fa']['title'],quote=True)+'">',
          '<meta property="og:description" content="'+escape(META['fa']['description'],quote=True)+'">',
          '<meta property="og:url" content="'+URL+'">',
          '<meta property="article:published_time" content="'+DATE+'"><meta property="article:section" content="Youth and Education">',
          '<meta name="twitter:card" content="summary">',
          '<script type="application/ld+json">'+json.dumps(schema,ensure_ascii=False,separators=(',',':'))+'</script>',
          '<script type="application/json" data-article-seo>'+json.dumps(seo,ensure_ascii=False,separators=(',',':'))+'</script>',
          '<script type="application/json" data-article-index>'+json.dumps(post,ensure_ascii=False,separators=(',',':'))+'</script>',
          '<link rel="stylesheet" href="assets/styles/article-base.css"><link rel="stylesheet" href="assets/styles/article-youth-minds.css"><link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="assets/styles/social-features.css"><link rel="stylesheet" href="assets/styles/social-global-fix.css"><link rel="stylesheet" href="assets/styles/site.css">',
          '</head><body data-article>','<header>{{ include: navigation.html }}</header><main>']
 for lang in ('fa','en','ps','ar'):
  m=META[lang]
  parts += [f'<article class="panel youth-article" data-panel="{lang}" lang="{lang}" dir="{"ltr" if lang=="en" else "rtl"}"'+(' hidden>' if lang!='fa' else '>'),
            f'<a class="back" href="blog.html?lang={lang}">{escape(m["back"])}</a>',
            f'<div class="meta"><time datetime="{DATE}">{escape(m["date"])}</time> · {escape(m["category"])}</div>',
            f'<h1>{escape(m["title"])}</h1>',
            '<div class="youth-credit"><span>'+escape(m['author'])+'</span><span>'+escape(m['translator'])+'</span><a href="'+SOURCE+'" target="_blank" rel="noopener noreferrer">'+escape(m['source'])+' ↗</a></div>',
            '<figure class="youth-hero"><img src="assets/images/how-young-people-think.svg" alt="" width="1200" height="600" loading="eager"></figure>',
            render_body(lang,blocks(lang)),
            '<p class="source"><a href="'+SOURCE+'" target="_blank" rel="noopener noreferrer">'+escape(m['source'])+' ↗</a></p>',
            '</article>']
 parts += ['{{ include: article-social.html }}','</main><script src="assets/scripts/article.js"></script><script src="assets/scripts/site.js"></script></body></html>']
 TARGET.write_text('\n'.join(parts)+'\n',encoding='utf-8')
 print('Rendered',TARGET.relative_to(ROOT))


if __name__=='__main__':
 main()
