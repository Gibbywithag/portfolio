/* Gilbran Laureano portfolio: motion and case study sheets. No libraries. */
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const FPS = 24000 / 1001; // 23.976, the frame rate I cut at

  const tc = (seconds) => {
    const f = Math.floor(seconds * FPS);
    const fr = f % 24, s = Math.floor(f / 24);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(fr)}`;
  };

  /* ---------- Case studies ---------- */
  const PROJECTS = {
    'clip-namer': {
      kicker: 'In daily use at Metro Nashville · Public repo',
      title: 'MNN Clip Namer',
      images: [['assets/mnn-clip-namer-real.jpg', 'Review screen: proposed filenames with confidence badges before anything is renamed.']],
      what: 'Drag in a video clip, get back a filename that says what is actually in it. Built for a broadcast team sitting on folders of camera original filenames that tell you nothing, where naming everything by hand is the reason nobody does it.',
      how: 'An <strong>Electron</strong> app pulls keyframes locally, sends them through a <strong>Cloudflare Worker</strong> to a <strong>GPT-4o vision model</strong>, and proposes a name. The Worker holds the API key, which is the point: a coworker needs no account, no key and no setup, so it can be handed over as an app rather than a project.',
      features: [
        '<b>Confidence badges</b> on every proposal, so a weak guess is visibly weak rather than silently wrong.',
        '<b>Review before rename.</b> Nothing is written to disk until it is approved.',
        '<b>Atomic renames</b> and undo history, so a crash mid batch never leaves half renamed files.',
        '<b>Retry with backoff</b> on the vision call, because one flaky request should not fail a batch of eighty.',
        '<b>CSV export</b> of the mapping, for anyone who wants the old and new names side by side.'
      ],
      note2: '<b>Why it matters to me:</b> nobody was assigned to automate the media team\'s work, so I started building. This is one of two tools from that work now in daily use.',
      link: ['https://github.com/Gibbywithag/mnn-clip-namer', 'Public repo']
    },
    'sermon-clipper': {
      kicker: 'AI video pipeline · Desktop',
      title: 'SermonNoteClipper',
      images: [
        ['assets/sermon-clipper-workspace.jpg', 'The workspace, running locally. Drop in a full message and it returns vertical clips. The banner is the real first run state: nothing works until you supply your own Gemini key.'],
        ['assets/sermon-clipper-settings.jpg', 'Settings. Keys are entered by the operator and stay in the browser, never on a server, which is what lets this ship as an app a volunteer can install.'],
        ['assets/sermon-clipper-landing.jpg', 'The launcher a church media volunteer sees first: three steps, then one button.']
      ],
      what: 'Long form sermon video in, ready to post vertical clips out, built so a church media volunteer can run it without a developer nearby. It is <strong>built on OpenShorts</strong> (MIT licensed), rebranded and rebuilt around church media work rather than general viral content.',
      how: 'One pipeline chains the whole job: <strong>yt-dlp</strong> or a local upload, <strong>faster-whisper</strong> for word level transcription, <strong>PySceneDetect</strong> for segment boundaries, <strong>Gemini</strong> to pick the moments worth cutting, FFmpeg to extract them, then vertical reframing with <strong>MediaPipe face detection and a YOLOv8 fallback</strong>. Optional passes add burned in subtitles, hook overlays and ElevenLabs voice dubbing.',
      features: [
        '<b>Two reframing modes:</b> a stabilized single subject tracker for one speaker, and a blurred background layout for groups and wide shots.',
        '<b>Camera stabilization</b> that resists both jitter and rapid speaker switching when someone briefly blocks the frame.',
        '<b>A persistent exports page</b>, added after finished clips were being deleted by an over eager cleanup job.',
        '<b>One click installer</b> that provisions Docker, builds the stack and opens the app.',
        '<b>Local first by design.</b> The launcher binds to 127.0.0.1 and CORS is locked to localhost, because the API is unauthenticated and must never face a network.'
      ],
      note2: '<b>What is mine:</b> the product and hardening work on top of the upstream project. Parallelized transcription, a security audit and the fixes from it, two separate data loss bugs, export quality regressions, the exports page, the Docker packaging and the installer. The credit to OpenShorts is in the README.',
      link: ['https://github.com/Gibbywithag/SermonNoteClipper', 'Public repo']
    },
    'family-ops': {
      kicker: 'Production web app · Cloudflare',
      title: 'Family Ops Dashboard',
      images: [
        ['assets/myla-today.jpg', 'Today, in the night theme the app switches to after dark. One tap logging, live timers, and the sensor reporting honestly that it has been stale rather than showing a confident zero.'],
        ['assets/myla-history.jpg', 'History: one real day of feeds, diapers and sleep, with a 24 hour timeline and the full event log.']
      ],
      note: 'Captured from a local development build with the name replaced. The activity is real usage data.',
      what: 'A private household dashboard that two people rely on every day. It replaces the usual pile of baby tracking apps with one screen that answers the questions that matter at 3am: when was the last feed, how long has she been asleep, and is the monitor actually reporting.',
      how: 'The whole app is a Next.js project compiled to a <strong>single Cloudflare Worker</strong>, so there is no separate server to keep alive. Data lives in <strong>D1</strong> through Drizzle, photos in <strong>R2</strong>, and sign in is <strong>passkey only</strong> through WebAuthn, so there is no password to leak, phish or reset. A second Worker polls an Owlet sock on a <strong>Durable Object alarm loop</strong> and writes its own health into a state table.',
      features: [
        '<b>One tap logging</b> for bottle, nursing, diaper and sleep, with running timers that survive a refresh and a closed tab.',
        '<b>Day history</b> with per day totals, a 24 hour timeline and a by time or by type toggle.',
        '<b>Age aware guidance</b> that compares the day against what is typical for her age rather than a fixed target.',
        '<b>Milestones and growth</b> with photo upload straight to R2.',
        '<b>Honest failure states.</b> When the sock stops reporting the app says so and shows how stale the reading is.'
      ],
      note2: '<b>The discipline:</b> a test suite has to pass before any commit lands. It is the piece of my work that behaves most like real production software, because two people notice within minutes when it breaks.',
      link: ['https://github.com/Gibbywithag/family-ops-dashboard', 'Public repo']
    },
    cutback: {
      kicker: 'Offline first PWA · AI coach',
      title: 'Cutback',
      tall: true,
      images: [
        ['assets/cutback-today.jpg', 'Home: calories remaining, one tap to log yesterday\'s foods again, macros against target, and the day broken into meals.'],
        ['assets/cutback-coach.jpg', 'Coach: an assistant that already has the plan and the day\'s numbers, with openers for the moments people actually get stuck.'],
        ['assets/cutback-log.jpg', 'Logging a portion. The item is marked verified, macros update live, and nothing saves until you confirm.'],
        ['assets/cutback-progress.jpg', 'Progress: the weight trend against the goal line, with the reasoning for the target written out underneath.'],
        ['assets/cutback-week.jpg', 'Plan: batch cook once, then each serving logs itself and counts your containers down.']
      ],
      what: 'Food, weight, habits and check ins inside one calm daily loop. Most trackers lose people at the same two points: signing up, and logging the first meal. This one has no account at all and puts four common foods on the first screen.',
      how: 'A React <strong>progressive web app</strong> that is <strong>offline first</strong>, so everything works with no connection. There is no account: state lives on the device, and the optional recovery step only stores an encrypted backup you can pull to a new phone. The <strong>Gemini</strong> coach runs behind an origin allowlist. Hosted on Cloudflare Pages, with 128 tests.',
      features: [
        '<b>No account required.</b> Open it and start, with nothing to verify by email.',
        '<b>A starting plan</b> generated from weight, goal and pace, presented as a starting target rather than a verdict.',
        '<b>Offline logging</b>, so a meal logged with no signal is still there later.',
        '<b>Photo logging</b> as an alternative to searching a food database.',
        '<b>Optional encrypted recovery.</b> Leave the email blank and it stays device only.'
      ],
      link: ['https://cutback.pages.dev/', 'Live app']
    },
    pagetrail: {
      kicker: 'iOS · Shipped to the App Store',
      title: 'PageTrail',
      tall: true,
      images: [
        ['assets/pagetrail-trails.jpg', 'Choosing a trail. Quick Story or a customized one, then a reading level from kindergarten through 12th grade.'],
        ['assets/pagetrail-reader.jpg', 'The reader. Generated prose at the chosen level, with long press on any word to define it.'],
        ['assets/pagetrail-log.jpg', 'The trail log: words read, time spent, vocabulary learned, and every past adventure.'],
        ['assets/pagetrail-launch.jpg', 'Launch screen.']
      ],
      what: 'A native iOS reading app that generates children\'s stories tuned to a chosen reading level, so a parent can produce something age appropriate in a few seconds rather than hunting for it. It went through App Store review and is live on the App Store, with subscriptions built on StoreKit 2.',
      how: 'The app is <strong>SwiftUI</strong> end to end, talking to a <strong>Cloudflare Workers</strong> backend that holds the model calls and the prompt work, so no key ever ships inside the binary. Subscriptions run on <strong>StoreKit 2</strong> with server side receipt validation.',
      features: [
        '<b>Grade tuned generation</b>, so vocabulary and sentence length track the reading level rather than the topic alone.',
        '<b>A trail log</b> that keeps what has been read and lets a child return to earlier stories.',
        '<b>StoreKit 2 subscriptions</b> with restore flows that survive a reinstall or a new device.',
        '<b>Keys held server side</b> in a Worker, never in the app bundle.',
        '<b>Shipped through review</b>, which meant meeting Apple\'s rules for kids content, subscription disclosure and account free use.'
      ],
      note2: '<b>The status:</b> it is live on the App Store and it works. I stopped marketing it in April to put my time into other builds.',
      link: ['https://apps.apple.com/us/app/page-trail/id6760310383', 'App Store']
    },
    broll: {
      kicker: 'Internal tooling · Broadcast',
      title: 'MNN B-Roll Library',
      images: [['assets/mnn-broll-library.jpg', 'Search across a mapped archive, with previews and a jump to the file on disk.']],
      what: 'A local first footage library that turns a mapped broadcast archive into something searchable. The problem was not storage, it was retrieval: editors knew the shot existed and still lost ten minutes finding it.',
      how: 'A <strong>Flask</strong> app indexes a mapped archive into <strong>SQLite</strong> and uses <strong>FFmpeg</strong> to generate preview thumbnails. It stays local first because the archive lives on a network volume and nothing about it needs a cloud round trip.',
      features: [
        '<b>Search and filters</b> across the indexed archive rather than folder names.',
        '<b>Hover previews</b>, so a clip can be judged without opening it.',
        '<b>One click to reveal</b> the file in its actual location on disk, which is what an editor needs next.',
        '<b>Incremental indexing</b>, so a growing archive does not mean a full rescan.',
        '<b>Runs entirely on the local network.</b> No upload step and no external dependency.'
      ],
      note2: '<b>Why it stays private:</b> it is internal tooling tied to one station\'s archive layout, so the repo is not useful outside that context.',
      link: null
    },
    'prediction-radar': {
      kicker: 'Always on data service',
      title: 'Prediction Radar',
      images: [
        ['assets/prediction-radar.jpg', 'The self graded track record, printed straight from the results file.'],
        ['assets/prediction-radar-digest.jpg', 'The morning report behind the noise cut: what was removed, why, and the before and after counts.']
      ],
      what: 'An always on tracker that watches where informed money is moving in prediction markets, scores what it finds, and surfaces only the small slice worth reading. It started because the signal was real but the noise around it was unbearable: roughly 720 alerts a day, which is the same as no alerts at all.',
      how: 'A single Python service polls <strong>Polymarket</strong> wallets and <strong>Kalshi</strong> exchange activity, scores each candidate on price, timing and who is moving, then routes the survivors to Discord embeds and to <strong>AI gated iMessage alerts</strong> so only the strongest ever buzz a phone. It runs unattended under <strong>launchd</strong> and keeps everything in SQLite.',
      features: [
        '<b>Signal scoring</b> that cut the categories which were losing money.',
        '<b>Sharp Picks</b>, a high confidence subset, with a single flag to make the feed far quieter.',
        '<b>A 7am digest</b> summarizing overnight activity as one calm message instead of a firehose.',
        '<b>Automatic grading.</b> Every alert is scored against the real settlement once its market resolves.',
        '<b>Self monitoring</b>, so a failing job reports itself rather than going quietly silent.'
      ],
      note2: '<b>The honest part:</b> because grading is automatic, the track record can go down as easily as up. That is the point of keeping it.',
      link: ['https://github.com/Gibbywithag/prediction-radar', 'Public repo']
    },
    kalshi: {
      kicker: 'Live trading systems',
      title: 'Kalshi Quant Stack',
      images: [['assets/kalshi-risk.jpg', 'The risk and coordination dashboard: capital in play, per bot heartbeats and live position state.']],
      what: 'A working stack for running automated strategies on a real prediction market exchange, with as much attention paid to stopping safely as to placing trades. Real money makes the boring parts, reconciliation, risk limits and heartbeats, the parts that actually matter.',
      how: 'Strategies are validated offline first through backtesting and walk forward testing, then promoted to a live executor that talks to the exchange API. A <strong>risk coordinator</strong> sits between the strategies and the exchange so several bots cannot independently decide to spend the same capital, and a React dashboard reports position state, capital in play and per bot heartbeats.',
      features: [
        '<b>Backtest and walk forward validation</b> before any strategy is allowed near live capital.',
        '<b>Central risk coordination</b> so concurrent bots share one view of exposure.',
        '<b>Heartbeat monitoring</b> per bot, so a silently dead process is visible rather than assumed healthy.',
        '<b>A paper trading mode</b> that runs the identical code path against simulated fills.',
        '<b>Documented kill paths.</b> Every bot can be stopped without leaving open positions unmanaged.'
      ],
      note2: '<b>Why it stays private:</b> it trades against a real money account, so the code stays private. It is here for what it demonstrates.',
      link: null
    },
    autoweb: {
      kicker: 'Client website',
      title: 'SouthEast AutoWeb',
      images: [
        ['assets/southeast-autoweb-real.jpg', 'The homepage: service storytelling above the fold with a single clear next step.'],
        ['assets/southeast-services.jpg', 'What the shop does, in four cards: materials, color match, knowledge and custom aerosol fills.'],
        ['assets/southeast-colormatch.jpg', 'The color match section, the service the shop is actually known for.']
      ],
      what: 'A client facing site for an automotive paint and equipment business. Real client work, which means the brief, the handover and the owner not being locked out afterwards all counted as much as the build.',
      how: 'A <strong>React and TypeScript</strong> front end built around the services the business actually sells, with the layout arranged for one clear next step rather than a general brochure. Delivered with the source in the client\'s hands.',
      features: [
        '<b>Service led structure</b>, so the products are findable rather than buried under an about page.',
        '<b>One obvious action</b> on each section.',
        '<b>Responsive from the start</b>, since most of the traffic is on a phone in a shop.',
        '<b>Handed over cleanly.</b> Public repo, no lock in, nothing that needs me to keep it running.'
      ],
      link: ['https://github.com/Gibbywithag/SouthEast-AutoWeb', 'Public repo']
    }
  };
  const ORDER = ['clip-namer', 'sermon-clipper', 'family-ops', 'cutback', 'pagetrail', 'broll', 'prediction-radar', 'kalshi', 'autoweb'];

  const sheet = document.getElementById('sheet');
  const sheetBody = document.getElementById('sheet-body');
  let current = null, opener = null;

  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  function render(id) {
    const p = PROJECTS[id];
    if (!p) return;
    current = id;
    document.getElementById('sheet-kicker').textContent = p.kicker;
    document.getElementById('sheet-title').textContent = p.title;
    const gal = p.images.map(([src, cap]) =>
      `<figure class="${p.tall ? 'tall' : ''}${p.images.length === 1 ? ' solo' : ''}"><img src="${src}" alt="${cap.replace(/"/g, '&quot;')}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('');
    const i = ORDER.indexOf(id);
    const prev = ORDER[(i - 1 + ORDER.length) % ORDER.length], next = ORDER[(i + 1) % ORDER.length];
    sheetBody.innerHTML =
      `<div class="gal" tabindex="0" aria-label="Screens">${gal}</div>` +
      (p.note ? `<p class="mono" style="color:var(--ink-3)">${p.note}</p>` : '') +
      `<h3>What it is</h3><p>${p.what}</p><h3>How it works</h3><p>${p.how}</p>` +
      (p.features ? `<h3>What it does</h3><ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>` : '') +
      (p.note2 ? `<p class="note2">${p.note2}</p>` : '') +
      `<div class="sheet-foot">` +
      (p.link ? `<a class="btn solid" href="${p.link[0]}" target="_blank" rel="noopener">${p.link[1]} ${arrow}</a>` : '') +
      `<div class="sheet-nav"><button type="button" data-go="${prev}">Previous: ${PROJECTS[prev].title}</button><button type="button" data-go="${next}">Next: ${PROJECTS[next].title}</button></div></div>`;
    sheetBody.scrollTop = 0;
  }

  function openSheet(id, from) {
    opener = from || null;
    render(id);
    if (typeof sheet.showModal === 'function') sheet.showModal(); else sheet.setAttribute('open', '');
    document.documentElement.style.overflow = 'hidden';
  }
  function closeSheet() {
    if (sheet.open) sheet.close();
  }
  sheet.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    if (opener) opener.focus();
  });
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet) closeSheet();
    const go = e.target.closest('[data-go]');
    if (go) render(go.dataset.go);
  });
  document.getElementById('sheet-close').addEventListener('click', closeSheet);
  document.addEventListener('keydown', (e) => {
    if (!sheet.open) return;
    if (e.key === 'ArrowRight' && !e.target.closest('.gal')) render(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]);
    if (e.key === 'ArrowLeft' && !e.target.closest('.gal')) render(ORDER[(ORDER.indexOf(current) - 1 + ORDER.length) % ORDER.length]);
  });
  document.querySelectorAll('[data-project]').forEach((b) => b.addEventListener('click', () => openSheet(b.dataset.project, b)));

  /* ---------- Reveals ---------- */
  const els = [...document.querySelectorAll('.rv, .wipe')];
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        (watched.get(en.target) || [en.target]).forEach((el) => el.classList.add('in'));
        if (en.target.classList.contains('rv') || en.target.classList.contains('wipe')) en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    // A fully clipped element never reports as visible, so a wipe watches its parent instead.
    const watched = new Map();
    els.forEach((el) => {
      const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains('rv')) : [];
      const k = Math.max(0, sibs.indexOf(el));
      el.style.transitionDelay = `${Math.min(k, 5) * 70}ms`;
      if (el.classList.contains('wipe') && el.parentElement) {
        const host = el.parentElement;
        if (!watched.has(host)) { watched.set(host, []); io.observe(host); }
        watched.get(host).push(el);
      } else {
        io.observe(el);
      }
    });
  }

  /* ---------- Count up ---------- */
  const counters = [...document.querySelectorAll('[data-count]')];
  const countIo = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      countIo.unobserve(en.target);
      const el = en.target, to = Number(el.dataset.count);
      if (reduce) { el.textContent = to; return; }
      const t0 = performance.now(), dur = 1400;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        el.textContent = Math.round(to * e);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => countIo.observe(c));

  /* ---------- Hero timecode ---------- */
  const heroTc = document.getElementById('hero-tc');
  const start = performance.now();
  if (heroTc && !reduce) {
    const tick = () => { heroTc.textContent = `TC ${tc((performance.now() - start) / 1000)}`; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  /* ---------- Nav border on scroll ---------- */
  const nav = document.querySelector('.nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 8), { passive: true });

  /* ---------- Pointer: spotlight and card tilt ---------- */
  if (fine && !reduce) {
    const spot = document.querySelector('.spot');
    addEventListener('pointermove', (e) => {
      spot.classList.add('on');
      spot.style.left = e.clientX + 'px';
      spot.style.top = e.clientY + 'px';
    }, { passive: true });
    document.querySelectorAll('.card').forEach((card) => {
      let raf = 0;
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', px * 100 + '%');
        card.style.setProperty('--my', py * 100 + '%');
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          card.style.transform = `perspective(1400px) rotateX(${(0.5 - py) * 5}deg) rotateY(${(px - 0.5) * 6}deg) translateY(-4px)`;
        });
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- Copy email ---------- */
  const copyBtn = document.getElementById('copy-email');
  if (copyBtn && navigator.clipboard) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copyBtn.dataset.email);
        copyBtn.textContent = 'Copied';
      } catch (err) {
        copyBtn.textContent = 'Copy failed';
        console.warn('[portfolio] copy failed', err);
      }
      setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1800);
    });
  }

  /* ---------- Reel: the film follows your scroll ---------- */
  const reel = document.querySelector('.reel');
  const video = reel && reel.querySelector('video');
  if (reel && video) {
    const hud = reel.querySelector('.reel-hud');
    const reelTc = reel.querySelector('.reel-hud .tc');
    if (reduce) {
      reel.classList.add('static');
      video.controls = true;
      video.src = 'assets/workspace-film.mp4';
    } else {
      // Load the small film into memory so seeking works even where the host ignores Range requests.
      let url = null, target = 0, shown = -1, ready = false;
      fetch('assets/workspace-film.mp4')
        .then((r) => { if (!r.ok) throw new Error('film ' + r.status); return r.blob(); })
        .then((b) => { url = URL.createObjectURL(b); video.src = url; })
        .catch((err) => { console.warn('[portfolio] film unavailable', err); reel.classList.add('static'); hud.hidden = true; });
      video.addEventListener('loadedmetadata', () => { ready = true; });
      addEventListener('pagehide', (e) => { if (!e.persisted && url) URL.revokeObjectURL(url); });
      const loop = () => {
        const r = reel.getBoundingClientRect();
        const span = r.height - innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / (span || 1)));
        target += (p - target) * 0.12;
        if (ready && video.duration && Math.abs(target - shown) > 0.001) {
          shown = target;
          video.currentTime = Math.min(video.duration - 0.05, target * video.duration);
          hud.style.setProperty('--p', (target * 100).toFixed(1) + '%');
          reelTc.textContent = `TC ${tc(target * video.duration)}`;
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }
}
