(()=>{
  const root=document.querySelector('.project-stage');if(!root)return;
  const viewport=root.querySelector('.stage-viewport'),slider=root.querySelector('input');
  const video=document.createElement('video');
  video.className='stage-film';video.muted=true;video.playsInline=true;video.preload='auto';
  video.poster='assets/workspace-poster.jpg';
  // Buffer this small film locally so seeking works even when the CDN ignores Range.
  let filmUrl=null;
  fetch('assets/workspace-film.mp4').then(response=>{if(!response.ok)throw new Error('Film unavailable');return response.blob();}).then(blob=>{filmUrl=URL.createObjectURL(blob);video.src=filmUrl;}).catch(()=>{root.querySelector('.stage-meta p').textContent='Preview unavailable. Explore the projects below.';slider.disabled=true;});
  addEventListener('pagehide',event=>{if(!event.persisted&&filmUrl)URL.revokeObjectURL(filmUrl);});
  video.setAttribute('aria-label','Project screens assembling into a floating workspace');
  viewport.replaceChildren(video);viewport.removeAttribute('aria-hidden');
  const heading=root.querySelector('h2'),description=root.querySelector('.stage-meta p'),counter=root.querySelector('.stage-counter');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let target=.5,current=.5,raf=0,dragging=false,startX=0,startValue=0,ready=false;
  slider.max='1000';slider.value='500';slider.setAttribute('aria-label','Animation timeline');
  root.querySelector('.stage-open').textContent='Explore the work';
  root.querySelector('.stage-open').addEventListener('click',()=>{document.getElementById('work').scrollIntoView({behavior:motion.matches?'instant':'smooth'});});
  function label(){const phase=current<.33?0:current<.7?1:2;heading.textContent=['From moving parts.','To working systems.','Built to work together.'][phase];description.textContent='Five real projects. One continuous scene.';counter.textContent=Math.round(current*100)+'%';slider.setAttribute('aria-valuetext',Math.round(target*100)+' percent of animation');}
  function tick(){raf=0;if(!ready||document.hidden)return;current=motion.matches?target:current+(target-current)*.2;
    if(!video.seeking){const time=current*Math.max(0,video.duration-.04);if(Math.abs(video.currentTime-time)>.018)video.currentTime=time;}
    label();if(Math.abs(current-target)>.002||Math.abs(video.currentTime-current*(video.duration-.04))>.04)raf=requestAnimationFrame(tick);
  }
  function set(value){target=Math.max(0,Math.min(1,value));slider.value=String(target*1000);root.style.setProperty('--scrub',`${target*100}%`);if(!raf)raf=requestAnimationFrame(tick);}
  video.addEventListener('loadeddata',()=>{ready=true;set(target);});
  video.addEventListener('seeked',()=>{if(!raf&&Math.abs(video.currentTime-target*(video.duration-.04))>.04)raf=requestAnimationFrame(tick);});
  video.addEventListener('error',()=>{description.textContent='Preview unavailable. Explore the projects below.';slider.disabled=true;});
  viewport.addEventListener('pointerdown',e=>{if(e.button!==0)return;dragging=true;startX=e.clientX;startValue=target;viewport.setPointerCapture(e.pointerId);});
  viewport.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!motion.matches){const box=viewport.getBoundingClientRect();set((e.clientX-box.left)/box.width);}else if(dragging){set(startValue+(e.clientX-startX)/viewport.clientWidth);}});
  viewport.addEventListener('pointerup',()=>{dragging=false;});viewport.addEventListener('pointercancel',()=>{dragging=false;});
  slider.addEventListener('input',()=>set(Number(slider.value)/1000));
  slider.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();set(target+(e.key==='ArrowRight'?.05:-.05));}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else set(target);});
  motion.addEventListener('change',()=>set(target));label();set(target);
})();
