// Shared header and footer, the work grid, and the video pop-up.
(function () {
  var page = document.body.dataset.page;
  if (!page) return;

  var links = [["films", "Film &amp; Video"], ["communications", "Communications &amp; Events"], ["about", "The Monsters"]];
  var nav = links.map(function (l) {
    var current = l[0] === page || (l[0] === "communications" && page === "events") || (l[0] === "films" && (page === "ads" || page === "music-videos")) ? ' aria-current="page"' : "";
    return '<a href="' + l[0] + '.html"' + current + ">" + l[1] + ".</a>";
  }).join("");

  // The opening page is the home page: logo, showreel and one way in.
  // The showreel: upright cut in a tall box, wide cut otherwise.
  var films = document.querySelectorAll("video[data-wide]");
  function fitFilms() {
    films.forEach(function (film) {
      var src = film.clientHeight > film.clientWidth ? film.dataset.tall : film.dataset.wide;
      if (film.getAttribute("src") === src) return;
      film.muted = true;
      film.src = src;
      var playing = film.play();
      if (playing) playing.catch(function () {});
    });
  }
  fitFilms();
  window.addEventListener("resize", fitFilms);

  // The About video fills the screen, so its sides get cropped: slide the picture to the person in each shot.
  var about = document.querySelector(".next__film");
  if (about && window.REEL) {
    (function follow() {
      var x = .5, t = about.currentTime;
      if (about.getAttribute("src") === about.dataset.wide) {
        for (var i = 0; i < REEL.length && REEL[i][0] <= t; i++) x = REEL[i][1];
      }
      var shown = about.videoHeight ? about.videoWidth * Math.max(about.clientWidth / about.videoWidth, about.clientHeight / about.videoHeight) : 0;
      var spare = shown - about.clientWidth;
      var p = spare > 1 ? Math.max(0, Math.min(1, (x * shown - about.clientWidth / 2) / spare)) : .5;
      about.style.objectPosition = (p * 100).toFixed(1) + "% 20%";
      requestAnimationFrame(follow);
    })();
  }
  var opening = document.querySelector(".opening");
  if (opening) {
    // One thin line in the middle that morphs into the logo and leads to The Monsters.
    var call = document.createElement("a");
    call.className = "opening__call";
    call.href = "about.html";
    call.innerHTML = '<span>Got a scary project? No worries, we are…</span><b><img src="assets/logo/boho-logo-lime.svg" alt="Boho Monsters"><small>click to know about us</small></b>';
    opening.append(call);
    // The crew takes turns, slowly, small at the bottom middle.
    var crewArt = ["director", "producer", "creative", "art-director", "dop", "camera-operator",
                   "editor", "event-manager", "usher", "sales", "pr-communications", "project-coordinator"].map(function (name) {
      var copy = new Image(); // loaded up front so the loop never blinks
      copy.src = "assets/monsters-lime/" + name + ".svg";
      return copy.src;
    });
    var mascot = document.createElement("img");
    mascot.className = "opening__crew";
    mascot.alt = "";
    mascot.src = crewArt[0];
    opening.append(mascot);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var turn = 0;
      setInterval(function () { mascot.src = crewArt[turn = (turn + 1) % crewArt.length]; }, 250); // same pace as The Monsters page; raise to slow it down
    }
    return;
  }

  // Phone menu icon: a monster's eyes peeking over the three lines.
  var peek = '<svg viewBox="0 0 48 46" aria-hidden="true"><g class="wide"><g class="lid"><path d="M16 4l6 8-6 8-6-8zM32 4l6 8-6 8-6-8z"/><circle cx="17" cy="13" r="2"/><circle cx="31" cy="13" r="2"/></g></g><path class="i-top" d="M8 22h32"/><path class="i-mid" d="M8 30h32"/><path class="i-bot" d="M8 38h32"/></svg>';

  var header = document.createElement("header");
  header.className = "head";
  header.innerHTML =
    '<a class="head__logo" href="index.html"><img src="assets/logo/boho-logo-lime.svg" alt="Boho Monsters"><img class="logo__hover" src="assets/logo/boho-logo-white.svg" alt=""></a>' +
    '<button class="head__toggle" aria-expanded="false" aria-controls="nav" aria-label="Menu">' + peek + '</button>' +
    '<nav class="head__nav" id="nav">' + nav + "</nav>" +
    '<a class="bubble" href="contact.html"' + (page === "contact" ? ' aria-current="page"' : "") + '><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/icons/contact-still.svg"><img src="assets/icons/contact.svg" alt=""></picture>Contact us</a>';
  document.body.prepend(header);

  var toggle = header.querySelector(".head__toggle");
  toggle.addEventListener("click", function () {
    var open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  });

  var footer = document.createElement("footer");
  footer.className = "foot";
  footer.innerHTML =
    "<span>&copy; Boho Monsters " + new Date().getFullYear() + "</span>" +
    "<span>We are the monsters imagined by kids who are now grown-ups crafting this visionary boho world into a real one</span>" +
    '<div class="foot__social">' +
    '<a class="foot__insta" href="https://www.facebook.com/Bohomonsters/" target="_blank" rel="noopener"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/icons/facebook-still.svg"><img src="assets/icons/facebook.svg" alt=""></picture>Facebook</a>' +
    '<a class="foot__insta" href="https://www.instagram.com/bohomonsters_/" target="_blank" rel="noopener"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/icons/instagram-still.svg"><img src="assets/icons/instagram.svg" alt=""></picture>Instagram</a></div>';
  document.body.append(footer);

  // About page: the character beside the text runs through the whole crew,
  // each held for 6 frames at 24 frames a second. Raise HOLD to slow it down.
  var star = document.querySelector(".about__monster");
  if (star && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var HOLD = 6, FPS = 24;
    var crew = ["director", "producer", "creative", "art-director", "dop", "camera-operator",
                "editor", "event-manager", "usher", "sales", "pr-communications", "project-coordinator"].map(function (name) {
      var copy = new Image(); // loaded up front so the loop never blinks
      copy.src = "assets/monsters-lime/" + name + ".svg";
      return copy.src;
    });
    var frame = 0;
    star.alt = "The Boho Monsters crew";
    if (crew.length) setInterval(function () {
      frame = (frame + 1) % crew.length;
      star.src = crew[frame];
    }, HOLD * 1000 / FPS);
  }

  // Client slider: repeat the logos so the line never shows a gap. The slide moves
  // half the line, so both halves must be identical (two copies of the list each).
  var line = document.querySelector(".clients ul");
  if (line) {
    var logos = Array.prototype.slice.call(line.children);
    for (var n = 0; n < 3; n++) logos.forEach(function (li) {
      var copy = li.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      line.append(copy);
    });
    line.style.animationDuration = logos.length * 8 + "s";
  }
  var grid = document.querySelector("[data-works]");
  if (!grid) return;

  var want = grid.dataset.works;
  var items = window.WORKS.filter(function (w) {
    return want === "home" ? w.home : w.section === want;
  });
  // Campaigns & PR and Events & Activations each show the whole crew until
  // that section has a real project (with a video, still or photos in works.js).
  // Then it gets its grid; the other sections keep the crew.
  var building = ["events", "communications"];
  function ready(section) {
    return window.WORKS.some(function (w) {
      return w.section === section && (w.video || w.still || (w.photos && w.photos.length));
    });
  }
  if (building.indexOf(want) > -1 && !ready(want)) {
    var still = matchMedia("(prefers-reduced-motion: reduce)").matches ? ".png" : ".webp";
    var soon = document.createElement("section");
    soon.className = "soon";
    soon.innerHTML =
      "<h2>Monsters in the making.</h2>" +
      '<div class="soon__crew">' + ["hatchling", "sketcher", "hammer", "painter"].map(function (name) {
        return '<img src="assets/crew/' + name + still + '" alt="">';
      }).join("") + "</div>" +
      "<p>This page is still under construction, due to approvals of posting projects.<br>Come back soon, if you dare.</p>";
    grid.replaceWith(soon);
    return;
  }
  // The example entries stay hidden once a real project sits beside them.
  if (building.indexOf(want) > -1) items = items.filter(function (w) {
    return w.video || w.still || (w.photos && w.photos.length);
  });
  var monsters = ["director", "dop", "producer", "editor", "creative", "camera-operator",
                  "art-director", "event-manager", "sales", "usher", "pr-communications", "project-coordinator"];
  var offset = { home: 0, films: 0, ads: 4, music: 2, events: 7, communications: 5, pr: 10 }[want] || 0;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function picture(work, i) {
    var img = el("img");
    img.alt = work.title + ", " + work.client;
    img.loading = "lazy";
    var still = work.still || (work.photos && work.photos[0]);
    if (still) {
      img.src = still;
      if (work.focus) img.style.objectPosition = "50% " + work.focus;
    } else {
      img.src = "assets/monsters-lime/" + monsters[(i + offset) % monsters.length] + ".svg";
      img.className = "is-placeholder";
      img.alt = "";
    }
    return img;
  }

  // Moving thumbnails: the clip plays under the mouse; on touch screens, while the card is well in view.
  function moving(card, frame, src) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var clip = document.createElement("video");
    clip.className = "card__clip";
    clip.muted = clip.loop = clip.playsInline = true;
    clip.preload = "none";
    clip.setAttribute("aria-hidden", "true");
    frame.insertBefore(clip, frame.querySelector(".card__hint"));
    function play() {
      if (!clip.getAttribute("src")) clip.src = src;
      var playing = clip.play();
      if (playing) playing.catch(function () {});
      card.classList.add("is-moving");
    }
    function stop() { clip.pause(); card.classList.remove("is-moving"); }
    if (matchMedia("(hover: none)").matches) {
      if (window.IntersectionObserver) new IntersectionObserver(function (seen) {
        if (seen[0].intersectionRatio >= .75) play(); else stop();
      }, { threshold: [0, .75] }).observe(frame);
    } else {
      card.addEventListener("pointerenter", play);
      card.addEventListener("pointerleave", stop);
      card.addEventListener("focus", play);
      card.addEventListener("blur", stop);
    }
  }

  items.forEach(function (work, i) {
    var card = el("button", "card");
    var frame = el("span", "card__frame");
    // Hover hint: the monster's two eyes open over a thin line.
    var hint = el("span", "card__hint");
    hint.innerHTML =
      '<svg viewBox="0 0 68 40" aria-hidden="true">' +
      '<path d="M3 21 L18 3 L34 20 L19 37 Z M34 20 L50 4 L65 19 L49 36 Z"/>' +
      '<circle cx="22" cy="21" r="4.5"/><circle cx="46" cy="21" r="4.5"/>' +
      "</svg><span>Preview</span>";
    frame.append(picture(work, i), hint);
    if (work.preview) moving(card, frame, work.preview);
    var caption = el("span", "card__caption");
    caption.append(el("strong", "", work.title), el("span", "", work.client));
    card.append(frame, caption);
    card.addEventListener("click", function () { open(i); });
    grid.append(card);
  });

  // Turns a normal YouTube or Vimeo link into the player address.
  function embed(url) {
    var yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
    if (yt) return "https://www.youtube.com/embed/" + yt[1] + "?autoplay=1";
    var vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
    if (vm) return "https://player.vimeo.com/video/" + vm[1] + "?autoplay=1" + (vm[2] ? "&h=" + vm[2] : "");
    var gd = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if (gd) return "https://drive.google.com/file/d/" + gd[1] + "/preview";
    var ig = url.match(/instagram\.com\/(?:[\w.]+\/)?(?:reel|p)\/([\w-]+)/);
    if (ig) return "https://www.instagram.com/reel/" + ig[1] + "/embed/";
    return null;
  }

  var box = el("dialog", "player");
  var closeBtn = el("button", "player__close", "[ Close ]");
  var prev = el("button", "player__arrow player__arrow--prev", "\u2190");
  var next = el("button", "player__arrow player__arrow--next", "\u2192");
  var project = el("article", "project");
  prev.setAttribute("aria-label", "Previous project");
  next.setAttribute("aria-label", "Next project");
  box.append(closeBtn, prev, next, project);
  document.body.append(box);

  var current = 0;

  function videoStage(work) {
    var stage = el("div", "player__stage");
    if (/\.mp4$/i.test(work.video || "")) {
      var file = el("video");
      file.src = work.video;
      file.controls = true;
      file.playsInline = true;
      file.preload = "metadata";
      if (work.still) file.poster = work.still;
      stage.append(file);
      return stage;
    }
    var src = work.video && embed(work.video);
    stage.classList.toggle("player__stage--tall", !!src && src.indexOf("instagram.com") > -1);
    if (src) {
      var frame = el("iframe");
      frame.src = src;
      frame.title = work.title;
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      stage.append(frame);
    } else {
      stage.append(el("p", "player__empty", "Video coming soon"));
    }
    return stage;
  }

  // One large picture, with small ones under it to switch between.
  function photoViewer(work, photos) {
    var wrap = el("div", "gallery");
    var main = el("div", "gallery__main");
    if (!photos.length) {
      main.append(el("p", "", "Pictures coming soon"));
      wrap.append(main);
      return wrap;
    }
    var big = el("img");
    big.src = photos[0];
    big.alt = work.title + ", picture 1";
    main.append(big);
    wrap.append(main);
    if (photos.length > 1) {
      var row = el("div", "gallery__thumbs");
      photos.forEach(function (path, n) {
        var thumb = el("button");
        var img = el("img");
        img.src = path;
        img.alt = "Picture " + (n + 1);
        img.loading = "lazy";
        thumb.append(img);
        thumb.setAttribute("aria-pressed", n === 0);
        thumb.addEventListener("click", function () {
          big.src = path;
          big.alt = work.title + ", picture " + (n + 1);
          row.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === thumb); });
        });
        row.append(thumb);
      });
      wrap.append(row);
    }
    return wrap;
  }

  // The character that goes with a job title, if we have drawn one.
  var aliases = { "director-of-photography": "dop", "copywriter": "creative", "pr": "pr-communications", "coordinator": "project-coordinator", "line-producer": "producer", "executive-producer": "project-coordinator" };
  function character(job) {
    var slug = job.toLowerCase().replace(/&|\band\b/g, " ").trim().replace(/[^a-z]+/g, "-");
    slug = aliases[slug] || slug;
    return monsters.indexOf(slug) > -1 ? "assets/monsters-icon/" + slug + ".svg" : null;
  }

  function show(i) {
    current = (i + items.length) % items.length;
    var work = items[current];
    var photos = work.photos || [];
    var photosFirst = work.header === "photos";

    project.replaceChildren(photosFirst ? photoViewer(work, photos) : videoStage(work));
    project.append(el("h2", "player__title", work.title), el("p", "project__client", work.label || work.client));
    if (work.about) project.append(el("p", "project__about", work.about));

    var credits = el("dl", "project__credits");
    // Every project ends with our own credit.
    var list = Object.assign({}, work.credits, { "Production House": "Boho Monsters" });
    Object.keys(list).forEach(function (job) {
      if (!list[job]) return;
      var row = el("div");
      var words = el("span");
      var value = el("dd", "", list[job]);
      // Our own credit shows the logo instead of the name.
      if (job === "Production House" && list[job] === "Boho Monsters") {
        var logo = el("img", "project__logo");
        logo.src = "assets/logo/boho-logo-lime.svg";
        logo.alt = "Boho Monsters";
        value.replaceChildren(logo);
      }
      words.append(el("dt", "", job), value);
      row.append(words);
      credits.append(row);
    });
    if (credits.children.length) project.append(credits);

    // The one not chosen as header goes underneath.
    if (photosFirst && work.video) project.append(videoStage(work));
    if (!photosFirst && photos.length) project.append(photoViewer(work, photos));

    project.append(el("p", "player__count", current + 1 + " / " + items.length));
    box.scrollTop = 0;
  }

  function open(i) {
    show(i);
    box.showModal();
  }

  closeBtn.addEventListener("click", function () { box.close(); });
  prev.addEventListener("click", function () { show(current - 1); });
  next.addEventListener("click", function () { show(current + 1); });
  box.addEventListener("close", function () { project.replaceChildren(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
})();

// About video: the wording turns bold lime as the mouse gets close to it, not only on top of it.
(function () {
  var link = document.querySelector(".next:has(.next__film) h2 a, .opening__call");
  if (!link) return;
  addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    var near = [].some.call(link.children, function (el) {
      var r = el.getBoundingClientRect();
      var dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      return Math.hypot(dx, dy) < 120;
    });
    link.classList.toggle("is-near", near);
  });
  // touch screens have no hover: once the line has been read it morphs one time and stays, ready to tap
  if (matchMedia("(hover: none)").matches) {
    var morph = function () { setTimeout(function () { link.classList.add("is-near"); }, 1200); };
    if (!window.IntersectionObserver || link.classList.contains("opening__call")) morph();
    else new IntersectionObserver(function (seen, watch) {
      if (seen[0].isIntersecting) { watch.disconnect(); morph(); }
    }, { threshold: .6 }).observe(link);
  }
  // a tap only follows the link once it has morphed
  link.addEventListener("click", function (e) {
    if (e.detail && matchMedia("(hover: none)").matches && getComputedStyle(link.querySelector("b")).opacity < 0.5) e.preventDefault();
  });
})();

// The pointer's monster: eyes trail the mouse, look where it goes, blink and widen over links.
(function () {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var box = document.createElement("div");
  box.innerHTML = '<svg class="eyes" viewBox="0 0 26 16" aria-hidden="true"><g class="lids"><path d="M7 1l5.5 7L7 15 1.5 8zM19 1l5.5 7L19 15 13.5 8z"/><g class="look"><circle cx="7" cy="8" r="1.8"/><circle cx="19" cy="8" r="1.8"/></g></g></svg>';
  var eyes = box.firstChild, look = eyes.querySelector(".look");
  document.body.append(eyes);
  var tx = 0, ty = 0, x = 0, y = 0, seen = false, blink = 0;
  addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    tx = e.clientX + 14; ty = e.clientY + 18;
    if (!seen) { seen = true; x = tx; y = ty; }
    // A project pop-up sits above the whole page, so the eyes have to move inside it to be seen.
    var home = e.target.closest("dialog[open]") || document.body;
    if (eyes.parentNode !== home) home.append(eyes);
    eyes.classList.add("on");
    eyes.classList.toggle("over", !!e.target.closest("a, button, summary, [role=button], .card"));
  });
  // Over an embedded player or outside the window the mouse can't be followed, so the eyes leave.
  document.addEventListener("pointerover", function (e) { if (e.target.tagName === "IFRAME") eyes.classList.remove("on"); });
  document.documentElement.addEventListener("pointerleave", function () { eyes.classList.remove("on"); });
  (function follow(now) {
    var k = still ? 1 : .16, dx = tx - x, dy = ty - y, d = Math.hypot(dx, dy);
    x += dx * k; y += dy * k;
    eyes.style.transform = "translate(" + x + "px," + y + "px)";
    look.setAttribute("transform", d > 2 ? "translate(" + (dx / d * 1.8) + " " + (dy / d * 2.2) + ")" : "");
    if (now > blink + 3600) blink = now;
    eyes.classList.toggle("shut", now - blink < 130);
    requestAnimationFrame(follow);
  })(0);
})();
