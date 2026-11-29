(()=>{
  'use strict';
  const data=JSON.parse(document.querySelector('#chapter-data').textContent);
  const $=s=>document.querySelector(s);
  const stage=$('#media-stage'),modal=$('#work-modal');
  let selected=0,imageIndex=0,previousFocus;
  const information=$('#project-information');
  const desktop=matchMedia('(min-width: 801px)');
  information.open=desktop.matches;
  desktop.addEventListener('change',event=>{if(event.matches)information.open=true;});
  const text=(selector,value)=>{$(selector).textContent=value||'';};
  function showModal(images,title){
    previousFocus=document.activeElement;text('#modal-title',title);$('#modal-images').replaceChildren();
    images.forEach(item=>{const figure=document.createElement('figure');const image=new Image();image.src=item.full||item.src;image.alt=item.alt||title;const caption=document.createElement('figcaption');caption.textContent=item.alt||title;figure.append(image,caption);$('#modal-images').append(figure);});
    modal.showModal();
  }
  $('#close-modal').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',event=>{if(event.target===modal)modal.close();});
  modal.addEventListener('close',()=>{$('#modal-images').replaceChildren();previousFocus?.focus({preventScroll:true});});
  function showMedia(){
    const project=data.projects[selected];stage.querySelector('video')?.pause();stage.replaceChildren();
    const controls=$('#image-controls');
    if(project.video){
      const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='none';video.poster=project.poster||'';video.setAttribute('aria-label',project.title+'完整视频');const source=document.createElement('source');source.src=project.video;source.type='video/mp4';video.append(source);stage.append(video);controls.hidden=true;text('#media-caption',project.title);
    }else{
      const slide=project.slides[imageIndex];const button=document.createElement('button');button.className='stage-image-button';button.type='button';button.setAttribute('aria-label','放大查看：'+slide.alt);const image=new Image();image.src=slide.src;image.alt=slide.alt;image.decoding='async';button.append(image);button.addEventListener('click',()=>showModal([slide],slide.alt));stage.append(button);controls.hidden=project.slides.length<2;text('#image-count',(imageIndex+1)+' / '+project.slides.length);text('#media-caption',slide.alt);
    }
  }
  function selectProject(id,updateHistory=false){
    const index=data.projects.findIndex(p=>p.id===id);selected=index<0?0:index;imageIndex=0;const p=data.projects[selected];
    document.querySelectorAll('.project-switch').forEach(button=>{const active=button.dataset.project===p.id;button.setAttribute('aria-pressed',String(active));button.classList.toggle('selected',active);});
    text('#project-context',p.eyebrow);text('#project-title',p.title);text('#project-copy',p.desc);text('#project-note',p.note);
    $('#project-tags').replaceChildren();(p.tags||[]).forEach(tag=>{const li=document.createElement('li');li.textContent=tag;$('#project-tags').append(li);});
    $('#project-links').replaceChildren();(p.links||[]).forEach(link=>{const a=document.createElement('a');a.href=link.href;a.textContent=link.label;a.target='_blank';a.rel='noopener noreferrer';$('#project-links').append(a);});
    $('#proof-button').hidden=!(p.proofs?.length);showMedia();document.title=p.title+'｜耿王璟作品集';
    if(updateHistory){const url=new URL(location.href);url.searchParams.set('project',p.id);history.pushState({project:p.id},'',url);}
  }
  document.querySelectorAll('.project-switch').forEach(button=>button.addEventListener('click',()=>selectProject(button.dataset.project,true)));
  $('#previous-image').addEventListener('click',()=>{const n=data.projects[selected].slides.length;imageIndex=(imageIndex+n-1)%n;showMedia();});
  $('#next-image').addEventListener('click',()=>{const n=data.projects[selected].slides.length;imageIndex=(imageIndex+1)%n;showMedia();});
  $('#proof-button').addEventListener('click',()=>{const p=data.projects[selected];showModal(p.proofs,p.title+'｜制作与发布证明');});
  window.addEventListener('popstate',()=>selectProject(new URLSearchParams(location.search).get('project')));
  selectProject(new URLSearchParams(location.search).get('project'));
})();
