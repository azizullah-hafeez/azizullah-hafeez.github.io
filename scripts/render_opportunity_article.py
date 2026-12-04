"""Render the four supplied/translated texts into the site's article template."""

from pathlib import Path
from html import escape, unescape
from html.parser import HTMLParser
import json
import re


ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content' / 'make-your-own-opportunity'
TARGET = ROOT / 'templates' / 'pages' / 'article-make-your-own-opportunity.html'
URL = 'https://azizullah-hafeez.github.io/article-make-your-own-opportunity.html'
SOURCE_URL = 'https://www.facebook.com/share/p/1dhXvXhHKh/'
DATE = '2026-12-04'

META = {
    'fa': {
        'title': 'خطاب به جوانان: منتظر فرصت نمانید، خودتان فرصت بسازید!',
        'description': 'ترجمۀ فارسی مقالۀ دکتر عبدالکریم بکار دربارۀ آغاز کسب‌وکار کوچک، ایده‌های عملی، برندهای الهام‌بخش، برنامۀ ۳۰ روزه و خطاهای رایج.',
        'category': 'کارآفرینی · رشد فردی',
        'back': '← همه مقاله‌ها',
        'byline': 'نویسنده: دکتر عبدالکریم بکار',
        'translator': 'ترجمۀ فارسی: عزیزالله حفیظ',
        'source': 'متن اصلی عربی',
        'date': '۴ دسامبر ۲۰۲۶',
        'visual': 'از ایده تا آزمون در بازار',
        'visual_sub': 'شش گام کوتاه در سی روز؛ گام‌ها در متن مقاله توضیح داده شده‌اند.',
        'excerpt': 'از ایده‌های کوچک تا آزمون واقعی بازار؛ راهنمایی برای جوانانی که می‌خواهند فرصت خود را بسازند.',
    },
    'en': {
        'title': "To young people: Don't wait for an opportunity—create one for yourselves",
        'description': "An English translation of Dr Abdul Karim Bakkar's article on small ventures, practical ideas, a 30-day plan, and mistakes to avoid.",
        'category': 'Entrepreneurship · Personal Growth',
        'back': '← All articles',
        'byline': 'Author: Dr Abdul Karim Bakkar',
        'translator': 'Translation: Azizullah Hafeez',
        'source': 'Original Arabic post',
        'date': '4 December 2026',
        'visual': 'From an idea to a market test',
        'visual_sub': 'Six short stages over thirty days, explained in the article.',
        'excerpt': 'Practical ideas, familiar business stories, and a 30-day route from thought to a real market test.',
    },
    'ps': {
        'title': 'ځوانانو ته: د فرصت په تمه مه کېنئ، خپل فرصت پخپله جوړ کړئ',
        'description': 'د ډاکټر عبدالکریم بکار د مقالې پښتو ژباړه: د کوچني کاروبار نظرونه، دېرش ورځنی پلان او هغه تېروتنې چې باید ترې ډډه وشي.',
        'category': 'کاروبار · شخصي وده',
        'back': '← ټولې مقالې',
        'byline': 'لیکوال: ډاکټر عبدالکریم بکار',
        'translator': 'ژباړه: عزیزالله حفیظ',
        'source': 'اصلي عربي لیکنه',
        'date': '۴ دسمبر ۲۰۲۶',
        'visual': 'له نظره تر بازار ازموینې',
        'visual_sub': 'په دېرشو ورځو کې شپږ لنډ پړاوونه؛ تفصیل یې په لیکنه کې دی.',
        'excerpt': 'کوچني نظرونه، د کاروبار پېژندل شوې کیسې او بازار ته د رسېدو دېرش ورځنی پلان.',
    },
    'ar': {
        'title': 'إلى الشباب: لا تنتظروا أن تأتيكم الفرصة، اصنعوا لأنفسكم فرصة',
        'description': 'مقال الدكتور عبد الكريم بكار الأصلية عن المشاريع الصغيرة، والأفكار العملية، وخطة الثلاثين يومًا، والأخطاء التي ينبغي تجنبها.',
        'category': 'ريادة الأعمال · تطوير الذات',
        'back': '← جميع المقالات',
        'byline': 'الكاتب: د. عبد الكريم بكار',
        'translator': 'النص العربي الأصلي',
        'source': 'المنشور الأصلي',
        'date': '٤ ديسمبر ٢٠٢٦',
        'visual': 'من الفكرة إلى اختبار السوق',
        'visual_sub': 'ست مراحل قصيرة خلال ثلاثين يومًا؛ تفصيلها في المقال.',
        'excerpt': 'أفكار عملية وقصص علامات تجارية وخطة من ثلاثين يومًا لتجربة مشروع حقيقي.',
    },
}


def clean_markdown(value):
    value = value.replace('\\.', '.')
    return re.sub(r'\*\*(.*?)\*\*', lambda m: '<strong>' + escape(m.group(1)) + '</strong>', escape(value).replace('**', '**'))


def plain(value):
    return re.sub(r'\*\*|^#+\s*', '', value).replace('\\.', '.')


class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, data):
        self.parts.append(data)


def render_body(lang, source):
    original_blocks = [b.strip() for b in re.split(r'\n\s*\n', source.strip()) if b.strip()]
    blocks = []
    for block in original_blocks:
        blocks.extend(line.strip() for line in block.splitlines() if line.strip())
    assert blocks and plain(blocks[0]).strip() == META[lang]['title']
    output = []
    rendered_blocks = []
    section = 0
    in_list = False
    list_kind = ''

    def close_list():
        nonlocal in_list
        if in_list:
            output.append('</' + list_kind + '>')
            in_list = False

    for index, block in enumerate(blocks):
        if index == 0:
            rendered_blocks.append(META[lang]['title'])
            continue
        lines = block.splitlines()
        line = lines[0]
        heading = re.match(r'^##\s*(.+)', line)
        arabic_heading = lang == 'ar' and re.match(r'^(?:أولًا|ثانيًا|ثالثًا|رابعًا|خامسًا|وأخيرًا)', line)
        if heading or arabic_heading:
            close_list()
            section += 1
            value = plain(heading.group(1) if heading else line)
            output.append(f'<h2 class="section-title section-{section}">{escape(value)}</h2>')
            rendered_blocks.append(value)
            if section == 3:
                m = META[lang]
                output.append('<figure class="opportunity-plan" role="img" aria-label="' + escape(m['visual_sub'], quote=True) + '"><figcaption><strong>' + escape(m['visual']) + '</strong><span>' + escape(m['visual_sub']) + '</span></figcaption><div class="plan-track" aria-hidden="true"><span>01–05</span><span>06–10</span><span>11–15</span><span>16–20</span><span>21–25</span><span>26–30</span></div></figure>')
            continue
        if re.match(r'^\*\*.+\*\*$', line) and (re.match(r'^\*\*[0-9۰-۹]', line) or (section == 3 and lang == 'fa')):
            close_list()
            value = plain(line)
            output.append(f'<h3 class="subheading section-{section}">{escape(value)}</h3>')
            rendered_blocks.append(value)
            continue
        if lang == 'ar' and re.match(r'^\d+\.\s', line) and section in (1, 2):
            close_list()
            output.append(f'<h3 class="subheading section-{section}">{escape(line)}</h3>')
            rendered_blocks.append(line)
            continue
        bullet = re.match(r'^-\s+(.+)$', line)
        numbered = re.match(r'^(\d+)(?:\\)?\.\s+(.+)$', line)
        if bullet or numbered:
            kind = 'ul' if bullet else 'ol'
            if not in_list or list_kind != kind:
                close_list()
                klass = 'plan-steps' if section == 3 else 'opportunity-list'
                output.append(f'<{kind} class="{klass} section-{section}">')
                in_list = True
                list_kind = kind
            content = bullet.group(1) if bullet else numbered.group(2)
            output.append('<li>' + clean_markdown(content) + '</li>')
            rendered_blocks.append(('- ' if bullet else numbered.group(1) + '. ') + plain(content))
            continue
        close_list()
        if index == len(blocks) - 1:
            css = 'signature'
        elif any(key in line for key in ('ابدأ صغيرًا، وتعلّم بجدية', 'کوچک آغاز کنید، جدی بیاموزید', 'Start small, learn seriously', 'کوچنی پیل وکړئ، په جدي توګه')):
            css = 'opportunity-quote'
        else:
            css = 'opportunity-paragraph'
        output.append(f'<p class="{css}">{clean_markdown(line)}</p>')
        rendered_blocks.append(plain(line))
    close_list()
    result = '\n'.join(output)
    # The rendered article must carry the source's words in their original order.
    visible = VisibleText()
    visible.feed('<h1>' + escape(META[lang]['title']) + '</h1>' + result)
    normalized = lambda s: re.sub(r'\s+', ' ', s).strip()
    source_plain = normalized(' '.join(plain(b) for b in blocks))
    rendered_plain = normalized(' '.join(rendered_blocks))
    assert source_plain == rendered_plain, f'{lang} source changed during rendering'
    return result


def main():
    texts = {lang: (CONTENT / ('ar.txt' if lang == 'ar' else lang + '.md')).read_text(encoding='utf-8-sig') for lang in META}
    seo = {lang: {'title': data['title'] + ' — Azizullah Hafeez', 'ogTitle': data['title'], 'description': data['description']} for lang, data in META.items()}
    post = {'id': 'make-your-own-opportunity', 'date': DATE,
            'title': {lang: data['title'] for lang, data in META.items()},
            'category': {lang: data['category'] for lang, data in META.items()},
            'excerpt': {lang: data['excerpt'] for lang, data in META.items()}}
    schema = {'@context': 'https://schema.org', '@type': 'Article', 'headline': META['ar']['title'],
              'description': META['fa']['description'], 'datePublished': DATE, 'dateModified': DATE,
              'inLanguage': list(META), 'author': {'@type': 'Person', 'name': 'عبد الكريم بكار'},
              'translator': {'@type': 'Person', 'name': 'عزیزالله حفیظ'},
              'publisher': {'@type': 'Person', 'name': 'Azizullah Hafeez'},
              'isBasedOn': SOURCE_URL, 'mainEntityOfPage': URL}
    parts = ['<!doctype html>', '<html lang="fa" dir="rtl"><head>',
             '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
             '<title>' + escape(META['fa']['title']) + ' — عزیزالله حفیظ</title>',
             '<meta name="description" content="' + escape(META['fa']['description'], quote=True) + '">',
             '<meta name="author" content="Dr Abdul Karim Bakkar"><meta name="robots" content="index,follow,max-image-preview:large">',
             '<link rel="canonical" href="' + URL + '">',
             '<meta property="og:type" content="article"><meta property="og:title" content="' + escape(META['fa']['title'], quote=True) + '">',
             '<meta property="og:description" content="' + escape(META['fa']['description'], quote=True) + '">',
             '<meta property="og:url" content="' + URL + '">',
             '<meta property="article:published_time" content="' + DATE + '"><meta property="article:section" content="Entrepreneurship">',
             '<meta name="twitter:card" content="summary">',
             '<script type="application/ld+json">' + json.dumps(schema, ensure_ascii=False, separators=(',', ':')) + '</script>',
             '<script type="application/json" data-article-seo>' + json.dumps(seo, ensure_ascii=False, separators=(',', ':')) + '</script>',
             '<script type="application/json" data-article-index>' + json.dumps(post, ensure_ascii=False, separators=(',', ':')) + '</script>',
             '<link rel="stylesheet" href="assets/styles/article-base.css"><link rel="stylesheet" href="assets/styles/article-opportunity.css"><link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="assets/styles/social-features.css"><link rel="stylesheet" href="assets/styles/social-global-fix.css"><link rel="stylesheet" href="assets/styles/site.css">',
             '</head><body data-article>', '<header>{{ include: navigation.html }}</header><main>']
    for lang in ('fa', 'en', 'ps', 'ar'):
        m = META[lang]
        parts.extend([f'<article class="panel opportunity-article" data-panel="{lang}" lang="{lang}" dir="{"ltr" if lang == "en" else "rtl"}"' + (' hidden>' if lang != 'fa' else '>'),
                      f'<a class="back" href="blog.html?lang={lang}">{escape(m["back"])}</a>',
                      f'<div class="meta"><time datetime="{DATE}">{escape(m["date"])}</time> · {escape(m["category"])}</div>',
                      f'<h1>{escape(m["title"])}</h1>',
                      '<div class="article-credit"><span>' + escape(m['byline']) + '</span><span>' + escape(m['translator']) + '</span><a href="' + SOURCE_URL + '" target="_blank" rel="noopener noreferrer">' + escape(m['source']) + ' ↗</a></div>',
                      '<figure class="opportunity-hero"><img src="assets/images/make-your-own-opportunity.svg" alt="" loading="eager" width="1200" height="580"></figure>',
                      render_body(lang, texts[lang]),
                      '<p class="source"><a href="' + SOURCE_URL + '" target="_blank" rel="noopener noreferrer">' + escape(m['source']) + ' ↗</a></p>',
                      '</article>'])
    parts.extend(['{{ include: article-social.html }}', '</main><script src="assets/scripts/article.js"></script><script src="assets/scripts/site.js"></script></body></html>'])
    TARGET.write_text('\n'.join(parts) + '\n', encoding='utf-8')
    print('Rendered', TARGET.relative_to(ROOT))


if __name__ == '__main__':
    main()
