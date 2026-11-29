(() => {
 'use strict';
 const $ = s => document.querySelector(s);
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let keyboard = false;
 const activeAnimations = new WeakMap();
 const announce = message => { const node = $('#announcer'); if (node) node.textContent = message; };
 function animate(node, direction = 0) {
  activeAnimations.get(node)?.cancel();
  if (reduced.matches || keyboard) return;
  const effect = node.animate([{opacity: .55, transform: `translateX(${direction * 8}px)`}, {opacity: 1, transform: 'translateX(0)'}], {duration: 160, easing: 'cubic-bezier(.23,1,.32,1)'});
  activeAnimations.set(node, effect);
 }
 try { keyboard = sessionStorage.getItem('portfolio-keyboard') === 'true'; } catch {}
 document.documentElement.classList.toggle('keyboard-navigation', keyboard);
 document.addEventListener('keydown', () => { keyboard = true; document.documentElement.classList.add('keyboard-navigation'); try { sessionStorage.setItem('portfolio-keyboard','true'); } catch {} });
 document.addEventListener('pointerdown', () => { keyboard = false; document.documentElement.classList.remove('keyboard-navigation'); try { sessionStorage.setItem('portfolio-keyboard','false'); } catch {} });
 const pauseAll = () => document.querySelectorAll('video').forEach(v => v.pause());
 addEventListener('pagehide', pauseAll);
 document.addEventListener('visibilitychange', () => { if (document.hidden) pauseAll(); });
 document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (a && a.target !== '_blank') pauseAll(); });

 // Static links remain functional without JavaScript. Old shared links retain their case.
 const legacyProject = new URLSearchParams(location.search).get('project');
 const legacyIDs = new Set(['video-1','video-2','video-3','video-4','posters','behind-scenes','ae-motion','life-chorus','pet-brand','white-noise','healing','type-culture','culture-space','field-visit','writing',...Array.from({length:6},(_,i)=>'photo-'+(i+1)),...Array.from({length:6},(_,i)=>'award-'+(i+1))]);
 if (legacyIDs.has(legacyProject) && !location.pathname.includes('/cases/')) { location.replace('cases/'+legacyProject+'.html'); return; }

 const previewImage = $('#directory-image') || $('#chapter-image');
 if (previewImage && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const caption = $('#directory-caption') || $('#chapter-caption');
  let previewVersion = 0;
  const showPreview = async row => {
   const version = ++previewVersion, loader = new Image(); loader.src = row.dataset.preview;
   try { await loader.decode(); } catch { return; }
   if (version !== previewVersion) return;
   previewImage.src = loader.src; previewImage.alt = row.dataset.caption; caption.textContent = row.dataset.caption;
   if (row.dataset.case) $('#featured-link').href = row.href;
   document.querySelectorAll('.project-row').forEach(x => x.classList.toggle('is-preview', x === row));
   animate(previewImage);
  };
  document.querySelectorAll('[data-preview]').forEach(row => {
   let timer;
   row.addEventListener('pointerenter', () => { timer = setTimeout(() => showPreview(row), 90); });
   row.addEventListener('pointerleave', () => clearTimeout(timer));
   row.addEventListener('focus', () => showPreview(row));
  });
 }

 const featuredPayload = $('#featured-data');
 if (featuredPayload) {
  const items = JSON.parse(featuredPayload.textContent), carousel = $('.feature-carousel');
  const cards = [...document.querySelectorAll('[data-feature-card]')];
  let current = Math.max(0,items.findIndex(x => x.id === new URLSearchParams(location.search).get('work')));
  let swipe, blockClick = false;
  function feature(index, save = true) {
   current = (index + items.length) % items.length;
   cards.forEach((card,i) => {
    const offset = ((i-current+items.length+Math.floor(items.length/2)) % items.length)-Math.floor(items.length/2);
    card.className = 'feature-card slot-'+offset; card.tabIndex = offset===0?0:-1;
    if(offset===0)card.setAttribute('aria-current','true');else card.removeAttribute('aria-current');
   });
   const p=items[current]; $('#feature-caption').href=p.href; $('#feature-title').textContent=p.title; $('#feature-kind').textContent=p.kind;
   $('#feature-number').textContent=`${String(current+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`;
   document.querySelectorAll('[data-feature-select]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));
   if(save){const url=new URL(location.href);url.searchParams.set('work',p.id);history.replaceState(null,'',url);announce(p.kind+'：'+p.title);}
  }
  $('[data-feature-prev]').addEventListener('click',()=>feature(current-1));
  $('[data-feature-next]').addEventListener('click',()=>feature(current+1));
  document.querySelectorAll('[data-feature-select]').forEach(button=>button.addEventListener('click',()=>feature(Number(button.dataset.featureSelect))));
  cards.forEach((card,i)=>card.addEventListener('click',event=>{if(i!==current&&!carousel.classList.contains('is-grid')){event.preventDefault();feature(i);}}));
  carousel.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();feature(current+(event.key==='ArrowLeft'?-1:1));}});
  const stage=carousel.querySelector('.carousel-stage');
  stage.addEventListener('pointerdown',event=>{if(event.pointerType==='touch'&&event.isPrimary)swipe={x:event.clientX,y:event.clientY};});
  stage.addEventListener('pointerup',event=>{if(!swipe)return;const dx=event.clientX-swipe.x,dy=event.clientY-swipe.y;swipe=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){feature(current+(dx<0?1:-1));blockClick=true;setTimeout(()=>{blockClick=false;},300);}});
  stage.addEventListener('pointercancel',()=>{swipe=null;});
  stage.addEventListener('click',event=>{if(blockClick){event.preventDefault();event.stopImmediatePropagation();blockClick=false;}},true);
  document.querySelectorAll('[data-gallery-view]').forEach(button=>button.addEventListener('click',()=>{
   const grid=button.dataset.galleryView==='grid';carousel.classList.toggle('is-grid',grid);
   cards.forEach((card,i)=>{card.tabIndex=grid||i===current?0:-1;});
   document.querySelectorAll('[data-gallery-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   const url=new URL(location.href);url.searchParams.set('view',grid?'grid':'space');history.replaceState(null,'',url);
  }));
  feature(current,false);
  if(new URLSearchParams(location.search).get('view')==='grid')$('[data-gallery-view="grid"]')?.click();
 }
 const payload = $('#project-data');
 if (!payload) return;
 const project = JSON.parse(payload.textContent);
 const slides = project.slides || [];
 const proofs = project.proofs || [];
 const image = $('#case-image');
 const viewer = $('#viewer');
 let slideIndex = 0, mediaVersion = 0, viewerIndex = 0, viewerKind = '', priorFocus, ownsModalHistory = false;
 const asset = path => '../' + path.replace(/^\.\//,'');
 const clamp = (value, count) => { const finite = Number.isFinite(value) ? Math.trunc(value) : 0; return ((finite % count) + count) % count; };
 reduced.addEventListener('change', () => { if (reduced.matches) document.getAnimations().forEach(a => a.cancel()); });

 function renderSlide(index, update = false, direction = 0) {
  if (!slides.length) return;
  slideIndex = clamp(index, slides.length);
  const slide = slides[slideIndex], version = ++mediaVersion;
  image.src = asset(slide.src); image.alt = slide.alt;
  image.closest('button').setAttribute('aria-label', '放大查看：' + slide.alt);
  $('#image-caption').textContent = slide.alt; $('#image-count').textContent = `${slideIndex+1} / ${slides.length}`;
  document.querySelectorAll('[data-image]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.image) === slideIndex)));
  document.querySelectorAll('[data-image-prev],[data-image-next]').forEach(button => { button.disabled = slides.length < 2; });
  image.decode().then(() => { if (version === mediaVersion) animate(image, direction); }).catch(() => announce('图片暂时无法加载，请重新选择图片或刷新页面。'));
  if (update) { const url = new URL(location.href); url.searchParams.set('image', String(slideIndex+1)); history.pushState(null,'',url); announce(`第${slideIndex+1}张，共${slides.length}张：${slide.alt}`); }
 }
 const selectSlide = index => renderSlide(index, true, index < slideIndex ? -1 : 1);
 $('[data-image-prev]')?.addEventListener('click', () => selectSlide(slideIndex-1));
 $('[data-image-next]')?.addEventListener('click', () => selectSlide(slideIndex+1));
 document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => selectSlide(Number(button.dataset.image))));

 function modalItems() { return viewerKind === 'proof' ? proofs : slides; }
 function renderViewer(direction = 0) {
  const items = modalItems();
  if (!items.length) return;
  viewerIndex = clamp(viewerIndex, items.length);
  const item = items[viewerIndex], target = $('#viewer-image');
  target.src = asset(item.full || item.src); target.alt = item.alt;
  $('#viewer-title').textContent = item.alt;
  $('#viewer-count').textContent = `${viewerIndex+1} / ${items.length}`;
  $('#viewer-prev').disabled = $('#viewer-next').disabled = items.length < 2;
  $('#viewer-content').classList.remove('actual-size'); $('#viewer-size').textContent = '原尺寸查看';
  $('#viewer-content').scrollTo(0,0); animate(target,direction);
 }
 function syncViewer() {
  const match = /^#(work|proof)=(\d+)$/.exec(location.hash);
  const items = match?.[1] === 'proof' ? proofs : slides;
  if (match && items.length) {
   viewerKind = match[1]; viewerIndex = Number(match[2]);
   if (!viewer.open) { priorFocus = document.activeElement; viewer.showModal(); if (!reduced.matches && !keyboard) viewer.animate([{opacity:0,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:200,easing:'cubic-bezier(.23,1,.32,1)'}); }
   renderViewer();
  } else if (viewer.open) { viewer.close(); $('#viewer-image').removeAttribute('src'); priorFocus?.focus({preventScroll:true}); }
 }
 function openViewer(kind) {
  if (viewer.open) return;
  ownsModalHistory = true;
  const url = new URL(location.href); url.hash = `${kind}=${kind === 'work' ? slideIndex : 0}`;
  history.pushState(null,'',url); syncViewer();
 }
 function closeViewer() {
  if (!viewer.open) return;
  if (ownsModalHistory) { ownsModalHistory = false; history.back(); }
  else { const url = new URL(location.href); url.hash = ''; history.replaceState(null,'',url); syncViewer(); }
 }
 function moveViewer(direction) {
  const items = modalItems(); if (items.length < 2) return;
  viewerIndex = clamp(viewerIndex+direction,items.length);
  const url = new URL(location.href); url.hash = `${viewerKind}=${viewerIndex}`; history.replaceState(null,'',url); renderViewer(direction);
  announce(`第${viewerIndex+1}张，共${items.length}张`);
 }
 $('[data-open-work]')?.addEventListener('click', () => openViewer('work'));
 $('[data-open-proofs]')?.addEventListener('click', () => openViewer('proof'));
 $('#viewer-close').addEventListener('click',closeViewer);
 viewer.addEventListener('cancel', e => { e.preventDefault(); closeViewer(); });
 viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });
 $('#viewer-prev').addEventListener('click', () => moveViewer(-1));
 $('#viewer-next').addEventListener('click', () => moveViewer(1));
 $('#viewer-size').addEventListener('click', () => { const actual = $('#viewer-content').classList.toggle('actual-size'); $('#viewer-size').textContent = actual ? '适应屏幕' : '原尺寸查看'; });
 document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || ['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
   if (!viewer.open && (!slides.length || e.target.closest('video'))) return;
   e.preventDefault(); const direction = e.key === 'ArrowLeft' ? -1 : 1;
   viewer.open ? moveViewer(direction) : selectSlide(slideIndex+direction);
  }
 });
 // Swipe supplements the visible buttons, while vertical scrolling and pinch zoom stay native.
 let gesture, suppressClick = false;
 const stage = $('#media-stage');
 stage.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && slides.length > 1 && e.isPrimary) gesture = {x:e.clientX,y:e.clientY}; });
 stage.addEventListener('pointerup', e => {
  if (!gesture) return; const dx = e.clientX-gesture.x, dy = e.clientY-gesture.y; gesture = null;
  if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5) { suppressClick=true; selectSlide(slideIndex+(dx<0?1:-1)); setTimeout(()=>{suppressClick=false;},300); }
 });
 stage.addEventListener('pointercancel',()=>{gesture=null;});
 stage.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false;}},true);
 const video = $('video');
 if (video) {
  $('[data-play-video]').addEventListener('click', () => {
   $('[data-play-video]').hidden = true; video.hidden = false;
   video.play().catch(() => { $('.media-error').hidden = false; });
   video.focus({preventScroll:true});
  });
  video.addEventListener('error', () => { $('.media-error').hidden = false; }); video.querySelector('source')?.addEventListener('error', () => { $('.media-error').hidden = false; });
 }
 addEventListener('popstate', () => { renderSlide((Number(new URLSearchParams(location.search).get('image')) || 1)-1); syncViewer(); });
 renderSlide((Number(new URLSearchParams(location.search).get('image')) || 1)-1);
 syncViewer();
})();
