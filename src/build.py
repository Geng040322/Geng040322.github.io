"""Dependency-free static builder. Run python3 src/build.py from any directory."""
from pathlib import Path
import json, html

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'src'
CHAPTERS = json.loads((SRC / 'projects.json').read_text())
META = {
 'video': ('Video production', '把真实故事，转化为有温度的影像。', '现场拍摄、叙事剪辑与动态表达。'),
 'aigc': ('AIGC & creative film', '让想象，拥有可见的场景。', '以生命与自然为主题的学生创意影像。'),
 'brand': ('Brand identity', '从一个标志，到一套系统。', '宠物用品与酒店品牌的视觉探索。'),
 'visual': ('Visual design', '让情绪与文化，被看见。', '主题视觉、字体、海报与文化文创。'),
 'practice': ('Communication', '在真实传播中，完成表达。', '宣传采风、电视采访与署名稿件。'),
 'photography': ('Photography', '把观察，留在画面里。', 'Nikon D750，光线、结构与日常。'),
 'honors': ('Recognition', '用作品，回应专业训练。', '竞赛获奖记录与专业能力认证。'),
}
ORDER = [('index','封面'),('about','关于我'),('contents','目录')] + [(c['slug'],c['name']) for c in CHAPTERS] + [('contact','联系我')]
E = lambda x: html.escape(str(x), quote=True)

def icon(name='next'):
 paths={'next':'m5 12h14m-6-6 6 6-6 6','back':'m19 12H5m6-6-6 6 6 6','open':'M7 17 17 7M7 7h10v10','close':'m6 6 12 12M6 18 18 6','play':'m9 6 9 6-9 6Z','zoom':'M15 15l5 5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z'}
 return f'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{paths[name]}"/></svg>'

def header(active='', prefix=''):
 return f'''<header class="site-header shell"><a class="wordmark" href="{prefix}index.html" aria-label="耿王璟作品集封面">耿王璟<span>Geng Wangjing</span></a><nav aria-label="主导航">{''.join(f'<a href="{prefix}{s}.html"'+(' aria-current="page"' if s==active else '')+'>'+n+'</a>' for s,n in [('about','关于我'),('contents','作品目录'),('contact','联系我')])}</nav></header>'''

def page(title, body, cls='', active='', prefix='', description='耿王璟的影视制作、AIGC影像、品牌视觉与视觉设计作品集。南京审计大学金审学院视觉传达设计，2027届。', extra=''):
 return f'''<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{E(title)}｜耿王璟作品集</title><meta name="description" content="{E(description)}"><meta name="theme-color" content="#0a0d10"><meta property="og:title" content="{E(title)}｜耿王璟作品集"><meta property="og:description" content="{E(description)}"><meta property="og:image" content="https://geng040322.github.io/assets/new/cover-1280.webp"><link rel="icon" href="{prefix}favicon.svg"><link rel="stylesheet" href="{prefix}portfolio.css?v=20261130-4">{extra}<script src="{prefix}portfolio-app.js?v=20261130-4" defer></script></head><body class="{cls}"><a class="skip-link" href="#main">跳到主要内容</a>{header(active,prefix)}{body}<div class="sr-only" role="status" id="announcer"></div></body></html>'''

def footer(slug):
 i=[x[0] for x in ORDER].index(slug)
 prev=ORDER[i-1] if i else ORDER[0];nxt=ORDER[min(i+1,len(ORDER)-1)]
 return f'''<footer class="chapter-footer shell"><a href="{prev[0]}.html">{icon('back')}<span><small>上一章节</small>{prev[1]}</span></a><a class="footer-index" href="contents.html">作品目录</a><a href="{nxt[0]}.html"><span><small>下一章节</small>{nxt[1]}</span>{icon()}</a></footer>'''

def cover(p):
 return p.get('cover') or p.get('poster') or p['slides'][0]['src']

featured=[]
for slug,ident in [('video','video-1'),('aigc','life-chorus'),('brand','pet-brand'),('visual','healing'),('photography','photo-1')]:
 chapter=next(c for c in CHAPTERS if c['slug']==slug);p=next(p for p in chapter['projects'] if p['id']==ident)
 featured.append({'id':ident,'title':p['title'],'kind':chapter['name'],'src':'assets/new/feature-'+ident+'.webp','thumb':'assets/new/thumb-'+ident+'.webp','href':'cases/'+ident+'.html'})

def carousel(items, cls=''):
 cards=''.join(f'''<a class="feature-card slot-{i if i<=2 else i-len(items)}" data-feature-card="{i}" href="{E(p['href'])}" aria-label="查看{E(p['title'])}" tabindex="{0 if i==0 else -1}"><img src="{E(p['src'])}" alt="{E(p['title'])}" width="960" height="600" decoding="async" {'fetchpriority="high"' if i==0 else 'loading="lazy"'}><span class="feature-card-label">{E(p['title'])}</span><span class="focus-corners" aria-hidden="true"></span></a>''' for i,p in enumerate(items))
 thumbs=''.join(f'<button type="button" data-feature-select="{i}" aria-label="选择{E(p["title"])}" aria-pressed="{str(i==0).lower()}"><img src="{E(p.get("thumb",p["src"]))}" alt="" width="64" height="40" loading="lazy"></button>' for i,p in enumerate(items))
 data=json.dumps(items,ensure_ascii=False).replace('</','<\\/')
 return f'''<div class="feature-carousel {cls}" aria-label="精选作品浏览" aria-roledescription="轮播图"><div class="carousel-stage">{cards}</div><div class="carousel-bottom shell"><a id="feature-caption" href="{E(items[0]['href'])}"><span id="feature-number">01 / {len(items):02}</span><span><small id="feature-kind">{E(items[0]['kind'])}</small><strong id="feature-title">{E(items[0]['title'])}</strong></span>{icon('open')}</a><div class="feature-thumbnails" aria-label="选择精选作品">{thumbs}</div><div class="feature-controls"><button type="button" data-feature-prev aria-label="上一件作品">{icon('back')}</button><button type="button" data-feature-next aria-label="下一件作品">{icon()}</button></div></div></div><script type="application/json" id="featured-data">{data}</script>'''

home='''<main id="main" class="home-main"><div class="home-masthead shell"><div class="cover-chapters"><a href="video.html">01<span>视频创作</span></a><a href="aigc.html">02<span>AIGC 影像</span></a><a href="brand.html">03<span>品牌视觉</span></a><a href="visual.html">04<span>视觉设计</span></a></div><div class="cover-identity"><h1>GENG</h1><p>耿王璟 · 影像与视觉设计</p></div><div class="cover-meta"><p>影视制作 / 视觉 / AIGC</p><span>Selected work<br>2026</span></div></div>'''+carousel(featured)+'''<div class="home-end shell"><p>从想法，到画面。</p><a class="primary-action" href="contents.html">进入作品目录 '''+icon()+'''</a></div></main>'''
(ROOT/'index.html').write_text(page('从想法，到画面',home,'home-page'))

directory='<main id="main" class="directory shell"><div class="directory-heading"><h1>作品目录<span>Selected work</span></h1><p>从记录真实，到构建想象。<br>选择一个章节，走进作品。</p></div><div class="directory-layout"><figure class="directory-preview"><img id="directory-image" src="assets/new/cover-800.webp" width="800" height="484" alt="江面与桥摄影作品"><figcaption id="directory-caption">摄影精选 / 江面与桥</figcaption></figure><div class="directory-list">'
for i,c in enumerate(CHAPTERS):
 p=c['projects'][0];en,_,sub=META[c['slug']]
 directory+=f'''<a class="directory-row" href="{c['slug']}.html" data-preview="{E(cover(p))}" data-caption="{E(c['name']+' / '+p['title'])}"><span class="sequence">{i+1:02}</span><span class="directory-label">{c['name']}<small>{en}</small></span><span class="row-count">{len(c['projects'])} 项</span>{icon()}</a>'''
directory+='</div></div><div class="directory-colophon"><a href="about.html">前言 / 关于我</a><a href="contact.html">后记 / 联系我</a></div></main>'+footer('contents')
(ROOT/'contents.html').write_text(page('作品目录',directory,'directory-page','contents'))

for ci,c in enumerate(CHAPTERS):
 slug=c['slug'];projects=c['projects'];featured=projects[0];en,thesis,sub=META[slug]
 rows=''
 for i,p in enumerate(projects):
  subtitle=' / '.join(p.get('tags',[])[:2]) or p['eyebrow'].split(' / ')[0]
  rows+=f'''<a class="project-row" href="cases/{p['id']}.html" data-preview="{E(cover(p))}" data-caption="{E(p['title'])}" data-case="{p['id']}"><span class="sequence">{i+1:02}</span><span><h2>{E(p['title'])}</h2><small>{E(subtitle)}</small></span>{icon('open')}</a>'''
 body=f'''<main class="chapter-main shell" id="main"><div class="chapter-heading"><div><a class="back-link" href="contents.html">{icon('back')}作品目录</a><h1>{c['name']}<span>{en}</span></h1></div><p>{thesis}<small>{sub}</small></p></div><div class="chapter-layout"><a class="featured-work" href="cases/{featured['id']}.html" id="featured-link"><figure><div class="featured-image"><img id="chapter-image" src="{E(cover(featured))}" alt="{E(featured['title'])}" decoding="async"></div><figcaption><span id="chapter-caption">{E(featured['title'])}</span><span>查看作品 {icon('open')}</span></figcaption></figure></a><div class="project-index" aria-label="{c['name']}项目">{rows}</div></div></main>{footer(slug)}'''
 (ROOT/(slug+'.html')).write_text(page(c['name'],body,'chapter-page','contents' if slug!='honors' else ''))
 for pi,p in enumerate(projects):
  prefix='../';title=E(p['title']);desc=E(p['desc']);url=lambda v:prefix+v.removeprefix('./')
  if p.get('video'):
   w,h=p.get('dimensions',[720,406]);media=f'''<div class="media-stage video-stage {'portrait-video' if h>w else ''}" id="media-stage" style="--media-ratio:{w}/{h}"><video hidden controls playsinline preload="none" width="{w}" height="{h}" tabindex="0" poster="{url(p['poster'])}" aria-label="{title}完整视频"><source src="{url(p['video'])}" type="video/mp4"></video><button class="video-play" type="button" data-play-video aria-label="播放{title}完整视频"><img src="{url(p['poster'])}" width="{w}" height="{h}" alt="{title}视频画面"><span>{icon('play')}播放完整视频</span></button><p class="media-error" hidden>视频暂时无法加载。<a href="{url(p['video'])}">直接打开视频</a></p></div>'''
   media+=f'<div class="media-toolbar"><span>完整成片 · 保留原始画幅</span><a href="{url(p["video"])}" target="_blank" rel="noopener">单独播放 {icon("open")}</a></div>'
  else:
   slide=p['slides'][0];media=f'''<div class="media-stage image-stage" id="media-stage"><button class="stage-open" type="button" data-open-work aria-label="放大查看：{E(slide['alt'])}"><img id="case-image" src="{url(slide['src'])}" width="{slide.get('width',1200)}" height="{slide.get('height',800)}" alt="{E(slide['alt'])}" decoding="async"><span class="zoom-label">{icon('zoom')}放大查看</span></button></div><div class="media-toolbar"><span id="image-caption">{E(slide['alt'])}</span><div class="switch-controls"><button type="button" data-image-prev aria-label="上一张作品图片">{icon('back')}</button><span id="image-count">1 / {len(p['slides'])}</span><button type="button" data-image-next aria-label="下一张作品图片">{icon()}</button></div></div>'''
   if len(p['slides'])>1:
    media+='<div class="image-thumbnails" aria-label="选择作品图片">'+''.join(f'<button type="button" data-image="{i}" aria-label="第{i+1}张：{E(x["alt"])}" aria-pressed="{str(i==0).lower()}"><img src="{url(x["src"])}" alt="" loading="lazy"></button>' for i,x in enumerate(p['slides']))+'</div>'
  credits=' / '.join(p.get('tags',[]))
  proof='<button class="secondary-action" type="button" data-open-proofs>查看制作与发布证明 '+icon('open')+'</button>' if p.get('proofs') else ''
  links=''.join(f'<a class="publication-link" href="{E(x["href"])}" target="_blank" rel="noopener noreferrer">{E(x["label"])} {icon("open")}</a>' for x in p.get('links',[]))
  prev=projects[pi-1] if pi else None;nxt=projects[pi+1] if pi+1<len(projects) else None
  nextlink=f'<a href="{nxt["id"]}.html"><span><small>下一作品</small>{E(nxt["title"])}</span>{icon()}</a>' if nxt else f'<a href="../{ORDER[ci+4][0]}.html"><span><small>下一章节</small>{ORDER[ci+4][1]}</span>{icon()}</a>'
  prevlink=f'<a href="{prev["id"]}.html">{icon("back")}<span><small>上一作品</small>{E(prev["title"])}</span></a>' if prev else f'<a href="../{slug}.html">{icon("back")}<span><small>返回章节</small>{c["name"]}</span></a>'
  payload=json.dumps(p,ensure_ascii=False).replace('</','<\\/')
  credits_markup=f'<span>创作内容</span><p>{E(credits)}</p>' if credits else ''
  note_markup='<p class="project-note">'+E(p.get('note',''))+'</p>' if p.get('note') else ''
  notes=f'<div class="case-notes"><div>{credits_markup}{note_markup}</div><div class="case-evidence">{proof}{links}</div></div>' if credits or note_markup or proof or links else ''
  body=f'''<main id="main" class="case-main shell"><a class="back-link" href="../{slug}.html">{icon('back')}{c['name']}</a><div class="case-heading"><div><h1>{title}</h1><p class="project-context">{E(p['eyebrow'])}</p></div><p class="case-abstract">{desc}</p></div>{media}{notes}</main><footer class="case-footer shell">{prevlink}<a href="../{slug}.html" class="footer-index">本章全部作品</a>{nextlink}</footer><dialog id="viewer" aria-labelledby="viewer-title"><div class="viewer-bar"><h2 id="viewer-title">作品大图</h2><div><button type="button" id="viewer-size">原尺寸查看</button><button type="button" id="viewer-close" aria-label="关闭大图">关闭 {icon('close')}</button></div></div><div class="viewer-content" id="viewer-content"><img id="viewer-image" alt=""></div><div class="viewer-bottom"><button type="button" id="viewer-prev" aria-label="上一张大图">{icon('back')}上一张</button><span id="viewer-count"></span><button type="button" id="viewer-next" aria-label="下一张大图">下一张{icon()}</button></div></dialog><script type="application/json" id="project-data">{payload}</script>'''
  (ROOT/'cases').mkdir(exist_ok=True)
  (ROOT/'cases'/(p['id']+'.html')).write_text(page(p['title'],body,'case-page','contents',prefix,description=p['desc']))

photos=next(c for c in CHAPTERS if c['slug']=='photography')['projects']
photo_items=[{'id':p['id'],'title':p['title'],'kind':'摄影精选 / Nikon D750','src':cover(p),'href':'cases/'+p['id']+'.html'} for p in photos]
photo_body='''<main class="photography-main" id="main"><div class="chapter-heading shell"><div><a class="back-link" href="contents.html">'''+icon('back')+'''作品目录</a><h1>摄影精选<span>Photography / Nikon D750</span></h1></div><div class="gallery-view"><button type="button" data-gallery-view="space" aria-pressed="true">空间</button><button type="button" data-gallery-view="grid" aria-pressed="false">平铺</button></div></div>'''+carousel(photo_items,'photo-carousel')+'</main>'+footer('photography')
(ROOT/'photography.html').write_text(page('摄影精选',photo_body,'photography-page','contents'))

about='''<main id="main" class="about-main shell"><div class="about-heading"><h1>关于我<span>About me</span></h1><p>从内容创作，<br>到视觉表达。</p></div><div class="about-layout"><figure class="portrait"><img src="portrait.webp" width="720" height="1002" alt="耿王璟个人照片"><figcaption>耿王璟 / Geng Wangjing</figcaption></figure><div class="about-content"><h2>在真实的创作中，<br>把想法变成作品。</h2><p>我是耿王璟，南京审计大学金审学院视觉传达设计专业，2027届。以新媒体视频为起点，在省级新媒体与电视节目制作实践中，连接影像、视觉设计与动态表达。</p><div class="experience"><article><time>2026.11—至今</time><div><h3>江苏广播电视总台</h3><p>AIGC 动画制作实习</p><small>参与节目相关视觉素材与 VCR 动效协作，完成画面修整、版本迭代和后期素材交付。</small></div></article><article><time>2025.09—2026.09</time><div><h3>共青团江苏省委新媒体中心</h3><p>新媒体编辑实习</p><small>参与制作视频30余条，独立完成7条视频的拍摄与后期，制作海报及封面10余张。</small></div></article><article><time>2026.10—2027.10</time><div><h3>高校新媒体人才培训</h3><p>江苏大学“小博青媒”暨镇江高校新媒体人才培训 · 朋辈导师</p></div></article></div><dl class="account-stats"><div><dt>个人账号粉丝</dt><dd>11.9<small>万</small></dd></div><div><dt>累计播放量</dt><dd>1000<small>万+</small></dd></div><div><dt>累计获赞</dt><dd>73.1<small>万</small></dd></div></dl><p class="data-source">个人账号运营数据，来自作品集记录。</p><p class="toolset">Premiere / After Effects / Photoshop / Illustrator / Lightroom / 剪映</p></div></div></main>'''+footer('about')
(ROOT/'about.html').write_text(page('关于我',about,'about-page','about'))

contact='''<main class="contact-main shell" id="main"><h1>期待下一次<br>创作。<span>Let’s create something new.</span></h1><div class="contact-copy"><p>耿王璟<br>影视制作 / AIGC 影像 / 品牌视觉</p><div class="contact-links"><a href="mailto:13770422115@163.com"><span>邮件联系</span><strong>13770422115@163.com</strong>'''+icon('open')+'''</a><a href="tel:13770422115"><span>电话联系</span><strong>13770422115</strong>'''+icon('open')+'''</a></div><a class="secondary-action" href="contents.html">返回作品目录 '''+icon('back')+'''</a></div></main><footer class="contact-footer shell"><a href="honors.html">上一章节 / 专业荣誉</a><span>© 2026 耿王璟</span><a href="index.html">返回封面</a></footer>'''
(ROOT/'contact.html').write_text(page('联系我',contact,'contact-page','contact'))
(ROOT/'404.html').write_text(page('页面未找到','<main id="main" class="not-found shell"><h1>这一页暂时找不到。</h1><p>从作品目录继续浏览。</p><a class="primary-action" href="/contents.html">作品目录</a></main>',prefix='/'))
(ROOT/'portfolio.css').write_text((SRC/'styles.css').read_text()+'\n'+(SRC/'exhibition.css').read_text())
(ROOT/'portfolio-app.js').write_text((SRC/'app.js').read_text())
(ROOT/'favicon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="4" fill="#0A0D10"/><path d="M15 18h34v8H23v20h18v-7H31v-8h18v23H15Z" fill="#EEEEE7"/><path d="M41 10h13v13h-7v-6h-6Z" fill="#CEDDA7"/></svg>')
(ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>https://geng040322.github.io/'+p+'</loc></url>' for p in [x[0]+'.html' for x in ORDER]+['cases/'+p['id']+'.html' for c in CHAPTERS for p in c['projects']])+'</urlset>')
print(f'Built {len(ORDER)} chapter pages and {sum(len(c["projects"]) for c in CHAPTERS)} independent case pages.')

# Keep the approved color spatial homepage when rebuilding the legacy case pages.
import shutil
spatial_home = SRC / 'spatial-home'
if spatial_home.is_dir():
 shutil.copytree(spatial_home, ROOT, dirs_exist_ok=True)
 print('Restored the approved color spatial homepage and its runtime assets.')
