/* No player UI. Load only visible demos, and keep the still if inline playback is unavailable. */
(() => {
  const videos = document.querySelectorAll('.film video');
  const visible = new Set();
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function sync(video) {
    if (document.hidden || motion.matches || !visible.has(video)) {
      video.pause();
      if (motion.matches) video.classList.remove('show');
      return;
    }
    if (!video.hasAttribute('src')) {
      video.muted = true;
      video.src = video.dataset.src;
    }
    if (video.paused) {
      video.play()?.catch(() => {
        if (video.paused) video.classList.remove('show');
      });
    }
  }
  // Short captions align with the cuts in the prerecorded films. No selectable states.
  const cuts = {
    contaff: [[4,'Grasp|Prediction']],
    unimotion: [[157/24,'Vision|Motion'],[260/24,'Video|Caption'],[334/24,'Text|Motion']],
    mspnet: [[4.75,'Lens setup|Attention']],
    pepnet: [[4,'10 m scan|Person','scene'],[6.5,'20 m scan|Person','scene'],[9,'25 m scan|Person','scene']],
    superman: [[112/24,'Start|Motion|End']],
    active: [[88/24,'Night|LiDAR scene','night']],
    ustssm: [[5,'Scene segmentation']]
  };
  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
      sync(target);
    });
  });
  videos.forEach(video => {
    video.addEventListener('playing', () => video.classList.add('show'));
    video.addEventListener('error', () => video.classList.remove('show'));
    const timeline = cuts[video.closest('.paper').id];
    if (timeline) {
      const caption = video.closest('.film').querySelector('.film-caption');
      const first = [...caption.children].map(span => span.textContent).join('|');
      let current = first;
      function updateCaption() {
        const time = video.classList.contains('show') && !motion.matches ? video.currentTime : 0;
        let next = first, variant = '';
        for (const [cut, text, style] of timeline) {
          if (time < cut) break;
          next = text; variant = style || '';
        }
        if (current === next) return;
        current = next;
        caption.className = ('film-caption ' + variant).trim();
        caption.replaceChildren(...next.split('|').map(label => {
          const el = document.createElement('span');
          el.textContent = label;
          return el;
        }));
      }
      for (const event of ['playing','timeupdate','error','pause']) video.addEventListener(event, updateCaption);
      if (motion.addEventListener) motion.addEventListener('change', updateCaption);
    }
    if (observer) observer.observe(video);
  });
  const refresh = () => videos.forEach(sync);
  if (motion.addEventListener) motion.addEventListener('change', refresh);
  else motion.addListener(refresh);
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('pageshow', refresh);
})();
