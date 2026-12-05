(() => {
  "use strict";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const one = (selector, scope = document) => scope.querySelector(selector);
  const all = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const projects = [
    {
      number: "01", title: "Quick Note Application",
      description: "A note-taking app to write, save, display and delete notes. The repository documents a Flask backend and SQLite storage.",
      tech: ["Python", "Flask", "SQLite"], status: "Built", category: "built",
      repo: "https://github.com/ameenanuha16/Quick-Note-Application"
    },
    {
      number: "02", title: "Coffee Rating Application",
      description: "A responsive coffee rating app where people can rate their favourite coffees and view average ratings and total votes.",
      tech: ["Python", "Flask", "SQLite"], status: "Built", category: "built",
      repo: "https://github.com/ameenanuha16/Coffee-Rating-Application"
    },
    {
      number: "03", title: "User Profile Card Generator",
      description: "A Python Flask app for generating personalised user profile cards.",
      tech: ["Python", "Flask"], status: "Built", category: "built",
      repo: "https://github.com/ameenanuha16/User-Profile-Card-Generator",
      demo: "https://user-profile-card-generator-qz1z.onrender.com"
    },
    {
      number: "04", title: "M.M FITNESS",
      description: "A fitness platform in development, focused on workout planning, nutrition guidance and fitness tracking.",
      tech: ["HTML", "CSS", "JavaScript"], status: "Ongoing", category: "ongoing"
    ,repo: "https://github.com/ameenanuha16/M.M-Fitness"
    },
    {
      number: "05", title: "EV SmartCharge AI",
      description: "An educational browser simulation exploring EV charging schedules, vehicle energy needs and charger load. The repository documents simulated inputs and synthetic training data; it is not a live charging controller.",
      tech: ["HTML", "CSS", "JavaScript"], status: "Prototype", category: "concept"
    ,repo: "https://github.com/ameenanuha16/EV-SmartCharge-AI"
    },
    {
      number: "06", title: "LandScope Karnataka",
      description: "A location-based land potential explorer prototype with interactive maps, property inputs and a sample scoring concept.",
      tech: ["HTML", "CSS", "JavaScript", "Leaflet"], status: "Prototype", category: "concept",
      repo: "https://github.com/ameenanuha16/LandScope"
    },
    {
      number: "07", title: "GlowCare AI",
      description: "A skincare recommendation website with a skin questionnaire, product recommendations, AM/PM routine guidance, authentication and saved routines.",
      tech: ["HTML", "CSS", "JavaScript", "Supabase"], status: "Built", category: "built",
      repo: "https://github.com/ameenanuha16/GlowCare-AI"
    },
    {
      number: "08", title: "Student Study Planner",
      description: "A front-end study task planner. The repository describes reminders, progress tracking, achievements and a study timer.",
      tech: ["HTML", "CSS", "JavaScript"], status: "Built", category: "built",
      repo: "https://github.com/ameenanuha16/student-study-planner"
    },
    {
      number: "09", title: "Engagement Invitation",
      description: "A digital engagement invitation project. Further implementation details are not included in the supplied project description.",
      tech: ["HTML"], status: "Repository project", category: "learning",
      repo: "https://github.com/ameenanuha16/engagement"
    },
    {
      number: "10", title: "My First Project",
      description: "A first HTML, CSS and JavaScript project, marking the beginning of my web development journey.",
      tech: ["HTML", "CSS", "JavaScript"], status: "Learning project", category: "learning",
      repo: "https://github.com/ameenanuha16/my-first-project"
    },
    {
      number: "11", title: "Personal Portfolio",
      description: "A personal portfolio website created to present my profile, skills, projects and interests.",
      tech: ["HTML", "CSS", "JavaScript"], status: "Published", category: "built",
      repo: "https://github.com/ameenanuha16/personal-portfolio",
      demo: "https://ameenanuha16.github.io/personal-portfolio/"
    }
  ];

  const certificates = [
    {title:"Exploring Metamorphic Robotics and Quantum Communications Masterclass", issuer:"StudyIn · King’s College London · Certificate of Participation · 17 November 2026"},
    {title:"IEEE SB IGNITE · Artificial Intelligence in Space Management", issuer:"ATME College of Engineering · Tech Talk · 26 March 2025"},
    {title:"Bharat XR", issuer:"Certificate of Participation · 2025"},
    {title:"DevFest Mysuru 2025", issuer:"Google for Developers · Volunteer/contribution recognition"},
    {title:"Beyond Classical: Preparing Financial Institutions for the Quantum Era", issuer:"StudyIn · Swinburne University of Technology · 15 October 2026"},
    {title:"CorelATE Package Designing Workshop", issuer:"SKULERR · ATME College of Engineering · 2025"}
  ];

  const projectGrid = one("#project-grid");
  const projectCount = one("#project-count");
  const projectMarkup = (project) => {
    const chips = project.tech.map((tag) => "<span>" + tag + "</span>").join("");
    const demo = project.demo ? '<a class="demo-link" href="' + project.demo + '" target="_blank" rel="noopener noreferrer">Live demo <span>↗</span></a>' : "";
    const statusClass = project.category === "concept" ? "concept" : (project.category === "ongoing" ? "ongoing" : "");
    return '<article class="project-card reveal" data-category="' + project.category + '" data-project="' + project.number + '">' +
      '<div class="project-topline"><span class="project-index">' + project.number + ' / 11</span><span class="project-status ' + statusClass + '">' + project.status + '</span></div>' +
      '<h3>' + project.title + '</h3><p>' + project.description + '</p>' +
      '<div class="project-tech">' + chips + '</div>' +
      '<div class="project-links"><a href="' + project.repo + '" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>' + demo + '</div></article>';
  };
  projectGrid.innerHTML = projects.map(projectMarkup).join("");

  const certificateGrid = one("#certificate-grid");
  certificateGrid.innerHTML = certificates.map((certificate, index) =>
    '<button class="certificate-card reveal" type="button" data-certificate="' + index + '">' +
    '<span class="certificate-mark" aria-hidden="true">✦</span><span><strong>' + certificate.title + '</strong><small>' + certificate.issuer + '</small></span></button>'
  ).join("");

  const filterButtons = all(".filter-button");
  function applyProjectFilter(filter) {
    let visible = 0;
    all(".project-card", projectGrid).forEach((card) => {
      const category = card.dataset.category;
      const matches = filter === "all" || category === filter || (filter === "concept" && category === "concept");
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    projectCount.textContent = visible + (visible === 1 ? " project" : " projects");
  }
  filterButtons.forEach((button) => button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    applyProjectFilter(button.dataset.filter);
  }));

  const dialog = one("#certificate-dialog");
  all(".certificate-card").forEach((card) => card.addEventListener("click", () => {
    const certificate = certificates[Number(card.dataset.certificate)];
    one("#certificate-dialog-title").textContent = certificate.title;
    one("#certificate-dialog-issuer").textContent = certificate.issuer;
    if (typeof dialog.showModal === "function") dialog.showModal();
  }));
  one(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  const menuToggle = one("#menu-toggle");
  const nav = one("#site-nav");
  function closeMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("open");
  }
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("open", !isOpen);
  });
  all("a", nav).forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  function sequenceChildren(selector, cycle = 0) {
    all(selector).forEach((group) => {
      const children = Array.from(group.children).filter((item) =>
        !item.matches(".opportunity-orb, .portrait-backdrop, .portrait-grain, .orbit, .welcome-grid, .welcome-corner, .welcome-orbit, .welcome-line, .closing-lines, i")
      );
      children.forEach((item, index) => {
        item.classList.add("reveal");
        const step = cycle ? index % cycle : index;
        item.style.setProperty("--reveal-delay", step * 185 + "ms");
      });
    });
  }

  [
    ".hero-copy", ".hero-actions", ".hero-socials",
    ".section-heading", ".section-heading > div",
    ".about-body", ".about-pill-row", ".intro-band-inner",
    ".timeline-card > div:first-child", ".timeline-side",
    ".skill-grid", ".skill-card", ".skill-chips",
    ".professional-grid", "#project-grid", ".project-card",
    ".achievement-grid", ".award-card", "#certificate-grid", ".certificate-card",
    ".interest-field", ".opportunities-card", ".contact-copy", ".contact-details",
    ".contact-socials", ".contact-form", ".closing-section"
  ].forEach((selector) => sequenceChildren(selector, {
    ".skill-grid": 4, ".professional-grid": 3, "#project-grid": 3,
    ".achievement-grid": 3, "#certificate-grid": 3, ".interest-field": 4
  }[selector] || 0));

  const revealItems = all(".reveal");
  revealItems.forEach((item, index) => {
    if (!item.style.getPropertyValue("--reveal-delay")) {
      item.style.setProperty("--reveal-delay", (index % 5) * 120 + "ms");
    }
  });
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12, rootMargin: "0px 0px -36px 0px"});
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const header = one(".site-header");
  const progress = one("#progress-bar");
  function onScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progressValue = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progress.style.width = progressValue + "%";
    header.classList.toggle("scrolled", window.scrollY > 18);
  }
  window.addEventListener("scroll", onScroll, {passive: true});
  onScroll();

  const navLinks = all('.site-nav > a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle("active", link.hash === "#" + entry.target.id));
      });
    }, {rootMargin: "-38% 0px -52% 0px"});
    all("main section[id]").forEach((section) => sectionObserver.observe(section));
  }

  const roles = [
    "Computer Science Student",
    "Stack Development Intern",
    "Technology Enthusiast",
    "Creative Problem Solver",
    "Business and Technology Enthusiast"
  ];
  const roleTarget = one("#typed-role");
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;
  function typeRole() {
    if (reducedMotion) {
      roleTarget.textContent = roles[0];
      return;
    }
    const role = roles[roleIndex];
    roleTarget.textContent = role.slice(0, charIndex);
    if (!deleting && charIndex === role.length) {
      deleting = true;
      window.setTimeout(typeRole, 1500);
      return;
    }
    if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    } else {
      charIndex += deleting ? -1 : 1;
    }
    window.setTimeout(typeRole, deleting ? 34 : 62);
  }
  typeRole();

  const intro = one("#welcome-screen");
  let introTimer;
  function scrambleWelcomeName() {
    const words = all("[data-scramble]", intro);
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";
    const startTime = performance.now();
    const duration = 2200;
    function animateName(now) {
      const elapsed = now - startTime;
      words.forEach((word, index) => {
        const finalText = word.dataset.scramble;
        const wordDuration = duration - index * 180;
        const progress = Math.max(0, Math.min(1, (elapsed - index * 180) / wordDuration));
        const settled = Math.floor(progress * finalText.length);
        word.textContent = finalText.split("").map((letter, position) => {
          if (position < settled) return letter;
          return alphabet[Math.floor(Math.random() * alphabet.length)];
        }).join("");
      });
      if (elapsed < duration + 180) window.requestAnimationFrame(animateName);
    }
    window.requestAnimationFrame(animateName);
  }
  function dismissIntro() {
    if (!intro || intro.classList.contains("is-leaving")) return;
    intro.classList.add("is-leaving");
    document.body.classList.remove("intro-active");
    window.setTimeout(() => intro.remove(), 950);
    window.clearTimeout(introTimer);
  }
  if (reducedMotion) {
    intro.remove();
  } else {
    document.body.classList.add("intro-active");
    scrambleWelcomeName();
    introTimer = window.setTimeout(dismissIntro, 5600);
    one("#enter-portfolio").addEventListener("click", dismissIntro);
  }

  // Add a real service URL here to activate the contact form.
  const formEndpoint = window.PORTFOLIO_FORM_ENDPOINT || "";
  const contactForm = one("#contact-form");
  const submitButton = one("#form-submit");
  const formNote = one("#form-note");
  if (formEndpoint) {
    contactForm.action = formEndpoint;
    submitButton.disabled = false;
    submitButton.textContent = "Send message ↗";
    formNote.textContent = "Your message will be sent through the configured service.";
  } else {
    contactForm.addEventListener("submit", (event) => event.preventDefault());
  }

  one("#year").textContent = String(new Date().getFullYear());

  // Small, low-cost ambient particle field. Disabled for reduced-motion settings.
  const canvas = one("#ambient");
  const ctx = canvas.getContext && canvas.getContext("2d");
  if (ctx && !reducedMotion) {
    let width = 0;
    let height = 0;
    let points = [];
    const pointer = {x: -1000, y: -1000, dragging: false};
    const ambientTrail = [];
    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(44, Math.max(18, Math.floor(width * height / 36000)));
      points = Array.from({length: count}, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - .5) * .19, vy: (Math.random() - .5) * .19
      }));
    }
    function drawAmbient() {
      ctx.clearRect(0, 0, width, height);
      points.forEach((point, index) => {
        point.x += point.vx; point.y += point.vy;
        if (point.x < 0 || point.x > width) point.vx *= -1;
        if (point.y < 0 || point.y > height) point.vy *= -1;
        const dx = point.x - pointer.x, dy = point.y - pointer.y;
        const pointerDistance = Math.hypot(dx, dy);
        if (pointerDistance < 205 && pointerDistance > 1) {
          const force = (1 - pointerDistance / 205) * (pointer.dragging ? .34 : .14);
          point.vx += dx / pointerDistance * force;
          point.vy += dy / pointerDistance * force;
        }
        point.vx *= .993;
        point.vy *= .993;
        ctx.fillStyle = "rgba(206,157,190,.55)";
        ctx.fillRect(point.x - 1, point.y - 1, 2, 2);
        for (let next = index + 1; next < points.length; next += 1) {
          const other = points[next], distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance < 158) {
            ctx.strokeStyle = "rgba(121,112,240," + (.28 * (1 - distance / 158)) + ")";
            ctx.lineWidth = .75; ctx.beginPath(); ctx.moveTo(point.x, point.y); ctx.lineTo(other.x, other.y); ctx.stroke();
          }
        }
      });
      if (pointer.x > -100 && pointer.y > -100) {
        ambientTrail.unshift({x: pointer.x, y: pointer.y});
        if (ambientTrail.length > 9) ambientTrail.pop();
        ambientTrail.forEach((spot, index) => {
          if (index === 0) return;
          ctx.strokeStyle = "rgba(25,220,238," + (.2 * (1 - index / ambientTrail.length)) + ")";
          ctx.lineWidth = Math.max(.5, 1.8 - index * .14);
          ctx.beginPath(); ctx.moveTo(ambientTrail[index - 1].x, ambientTrail[index - 1].y); ctx.lineTo(spot.x, spot.y); ctx.stroke();
        });
        const nearby = points.map((point) => ({point, distance: Math.hypot(point.x - pointer.x, point.y - pointer.y)}))
          .filter((item) => item.distance < 245).sort((a, b) => a.distance - b.distance).slice(0, 6);
        nearby.forEach(({point, distance}) => {
          const alpha = (1 - distance / 245) * (pointer.dragging ? .7 : .42);
          ctx.strokeStyle = "rgba(25,220,238," + alpha + ")";
          ctx.lineWidth = pointer.dragging ? 1.25 : .8;
          ctx.beginPath(); ctx.moveTo(pointer.x, pointer.y); ctx.lineTo(point.x, point.y); ctx.stroke();
          ctx.fillStyle = "rgba(228,90,239," + (alpha * .8) + ")";
          ctx.beginPath(); ctx.arc(point.x, point.y, 2.2, 0, Math.PI * 2); ctx.fill();
        });
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, pointer.dragging ? 135 : 100);
        glow.addColorStop(0, "rgba(27,218,241,.13)");
        glow.addColorStop(.55, "rgba(102,79,232,.07)");
        glow.addColorStop(1, "rgba(102,79,232,0)");
        ctx.fillStyle = glow; ctx.fillRect(pointer.x - 135, pointer.y - 135, 270, 270);
        ctx.strokeStyle = "rgba(30,220,240,.76)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(pointer.x, pointer.y, pointer.dragging ? 17 : 12, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#20dcef"; ctx.beginPath(); ctx.arc(pointer.x, pointer.y, pointer.dragging ? 3 : 2.4, 0, Math.PI * 2); ctx.fill();
      }
      window.requestAnimationFrame(drawAmbient);
    }
    resizeCanvas();
    drawAmbient();
    window.addEventListener("resize", resizeCanvas, {passive: true});
    window.addEventListener("pointermove", (event) => { pointer.x = event.clientX; pointer.y = event.clientY; }, {passive: true});
    window.addEventListener("pointerdown", () => { pointer.dragging = true; });
    window.addEventListener("pointerup", () => { pointer.dragging = false; });
    window.addEventListener("pointercancel", () => { pointer.dragging = false; });
  }

  // The welcome scene's wireframe reacts to pointer movement and dragging.
  const welcomeCanvas = one("#welcome-canvas");
  const welcomeContext = welcomeCanvas && welcomeCanvas.getContext && welcomeCanvas.getContext("2d");
  if (welcomeContext && !reducedMotion) {
    let sceneWidth = 0;
    let sceneHeight = 0;
    let scenePoints = [];
    let sceneFrame = 0;
    const scenePointer = {x: -1000, y: -1000, targetX: -1000, targetY: -1000, dragging: false};
    const cursorTrail = [];
    function resizeWelcomeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      sceneWidth = welcomeCanvas.clientWidth;
      sceneHeight = welcomeCanvas.clientHeight;
      welcomeCanvas.width = Math.round(sceneWidth * ratio);
      welcomeCanvas.height = Math.round(sceneHeight * ratio);
      welcomeContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(66, Math.max(30, Math.floor(sceneWidth * sceneHeight / 27000)));
      scenePoints = Array.from({length: count}, () => ({
        x: Math.random() * sceneWidth, y: Math.random() * sceneHeight,
        vx: (Math.random() - .5) * .34, vy: (Math.random() - .5) * .34
      }));
    }
    function drawWelcomeCanvas() {
      if (!welcomeCanvas.isConnected || intro.classList.contains("is-leaving")) return;
      const ctx = welcomeContext;
      ctx.clearRect(0, 0, sceneWidth, sceneHeight);
      scenePointer.x += (scenePointer.targetX - scenePointer.x) * .16;
      scenePointer.y += (scenePointer.targetY - scenePointer.y) * .16;
      scenePoints.forEach((point, index) => {
        const px = point.x - scenePointer.x;
        const py = point.y - scenePointer.y;
        const distanceToPointer = Math.hypot(px, py);
        if (distanceToPointer < 175 && distanceToPointer > 1) {
          const force = (1 - distanceToPointer / 175) * (scenePointer.dragging ? .17 : .065);
          point.vx += px / distanceToPointer * force;
          point.vy += py / distanceToPointer * force;
        }
        point.vx *= .995;
        point.vy *= .995;
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < -8) point.x = sceneWidth + 8;
        if (point.x > sceneWidth + 8) point.x = -8;
        if (point.y < -8) point.y = sceneHeight + 8;
        if (point.y > sceneHeight + 8) point.y = -8;
        for (let next = index + 1; next < scenePoints.length; next += 1) {
          const other = scenePoints[next];
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance < 150) {
            const alpha = .34 * (1 - distance / 150);
            ctx.strokeStyle = "rgba(122,112,240," + alpha.toFixed(3) + ")";
            ctx.lineWidth = .8;
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(25,220,238,.72)";
        ctx.fillRect(point.x - 1, point.y - 1, 2, 2);
      });

      const pointerVisible = scenePointer.x > -100 && scenePointer.y > -100;
      if (pointerVisible) {
        cursorTrail.unshift({x: scenePointer.x, y: scenePointer.y});
        if (cursorTrail.length > 10) cursorTrail.pop();
        cursorTrail.forEach((point, index) => {
          if (index === 0) return;
          ctx.strokeStyle = "rgba(25,220,238," + (.22 * (1 - index / cursorTrail.length)).toFixed(3) + ")";
          ctx.lineWidth = Math.max(.5, 2 - index * .14);
          ctx.beginPath();
          ctx.moveTo(cursorTrail[index - 1].x, cursorTrail[index - 1].y);
          ctx.lineTo(point.x, point.y);
          ctx.stroke();
        });
        const nearby = scenePoints.map((point) => ({point, distance: Math.hypot(point.x - scenePointer.x, point.y - scenePointer.y)}))
          .filter((item) => item.distance < 235).sort((a, b) => a.distance - b.distance).slice(0, 7);
        nearby.forEach(({point, distance}) => {
          const alpha = (1 - distance / 235) * (scenePointer.dragging ? .68 : .4);
          ctx.strokeStyle = "rgba(26,221,240," + alpha.toFixed(3) + ")";
          ctx.lineWidth = scenePointer.dragging ? 1.15 : .75;
          ctx.beginPath();
          ctx.moveTo(scenePointer.x, scenePointer.y);
          ctx.lineTo(point.x, point.y);
          ctx.stroke();
          ctx.fillStyle = "rgba(228,90,239," + (alpha * .8).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(point.x, point.y, 2.1, 0, Math.PI * 2);
          ctx.fill();
        });
        const glow = ctx.createRadialGradient(scenePointer.x, scenePointer.y, 0, scenePointer.x, scenePointer.y, scenePointer.dragging ? 125 : 90);
        glow.addColorStop(0, "rgba(27,218,241,.16)");
        glow.addColorStop(.55, "rgba(102,79,232,.075)");
        glow.addColorStop(1, "rgba(102,79,232,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(scenePointer.x - 125, scenePointer.y - 125, 250, 250);
        ctx.strokeStyle = "rgba(30,220,240,.7)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(scenePointer.x, scenePointer.y, scenePointer.dragging ? 19 : 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#20dcef";
        ctx.beginPath();
        ctx.arc(scenePointer.x, scenePointer.y, scenePointer.dragging ? 3.2 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      sceneFrame = window.requestAnimationFrame(drawWelcomeCanvas);
    }
    resizeWelcomeCanvas();
    window.addEventListener("resize", resizeWelcomeCanvas, {passive: true});
    intro.addEventListener("pointermove", (event) => {
      const rect = welcomeCanvas.getBoundingClientRect();
      scenePointer.targetX = event.clientX - rect.left;
      scenePointer.targetY = event.clientY - rect.top;
    }, {passive: true});
    intro.addEventListener("pointerdown", () => { scenePointer.dragging = true; });
    window.addEventListener("pointerup", () => { scenePointer.dragging = false; });
    window.addEventListener("pointercancel", () => { scenePointer.dragging = false; });
    sceneFrame = window.requestAnimationFrame(drawWelcomeCanvas);
  }

  if (!reducedMotion && window.matchMedia("(pointer:fine)").matches) {
    all(".project-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--rx", ((.5 - y) * 5).toFixed(2) + "deg");
        card.style.setProperty("--ry", ((x - .5) * 6).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }
})();
