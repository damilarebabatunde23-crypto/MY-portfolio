// ================================================
// DATA.JS – Portfolio data + Sanity.io CMS connector
// ================================================
// HOW IT WORKS:
//   1. Page loads with static DATA (so nothing is blank)
//   2. If Sanity is configured, fetches content via SanityClient (GROQ API)
//   3. Updates DATA with live content from Sanity Content Lake
//   4. Re-renders every section with your actual published data
// ================================================


// ── STATIC DATA (shown instantly, replaced by API data) ──────────────
const DATA = {
  profile: {
    name: 'Bamigbola Abdulmalik Opeyemi',
    title: 'Full Stack & Mobile Developer',
    description: 'Crafting exceptional digital experiences through elegant code and thoughtful design. Specializing in Flutter, React, and modern cloud technologies.',
    location: 'Lagos, Nigeria',
    email: 'alaoopeyemi740@gmail.com',
    whatsapp: '+2348121307658',
    github: 'https://github.com/damilarebabatunde23-crypto',
    linkedin: 'https://www.linkedin.com/in/damilare-babatunde-654345373?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    twitter: 'https://x.com/Alaoopeyem39075',
    dribbble: 'https://dribbble.com/damilare-babatunde',
    instagram: 'https://instagram.com',
  },
  skills: [
    { name: 'Flutter', icon: '🐦', color: '#54C5F8' },
    { name: 'Django', icon: '🎸', color: '#092E20' },
    { name: 'Python', icon: '🐍', color: '#3776AB' },
    { name: 'JavaScript', icon: '⚡', color: '#F7DF1E' },
    { name: 'React', icon: '⚛️', color: '#61DAFB' },
    { name: 'Firebase', icon: '🔥', color: '#FFCA28' },
    { name: 'REST APIs', icon: '🔌', color: '#6D28D9' },
    { name: 'PostgreSQL', icon: '🐘', color: '#336791' },
    { name: 'Git/GitHub', icon: '🐙', color: '#f0f6fc' },
    { name: 'UI/UX Design', icon: '🎨', color: '#FF4785' },
    { name: 'Docker', icon: '🐳', color: '#2496ED' },
    { name: 'TypeScript', icon: '📘', color: '#3178C6' },
  ],
  skillBars: [
    { label: 'Flutter & Dart', pct: 92 },
    { label: 'Python & Django', pct: 88 },
    { label: 'JavaScript / React', pct: 85 },
    { label: 'REST API Design', pct: 90 },
    { label: 'PostgreSQL & Firebase', pct: 80 },
    { label: 'UI/UX Design', pct: 78 },
  ],
  projects: [
    {
      id: 1, filter: 'mobile', icon: '📱', color: '#7c3aed', image: null,
      category: 'Mobile App', title: 'FitTrack Pro',
      desc: 'A premium fitness tracking app built with Flutter.',
      fullDesc: 'FitTrack Pro is a comprehensive fitness app with real-time workout logging, analytics, and AI-powered recommendations.',
      tech: ['Flutter', 'Firebase', 'Dart', 'REST API'],
      github: 'https://github.com', demo: null, store: 'https://play.google.com',
    },
    {
      id: 2, filter: 'web', icon: '🛒', color: '#06b6d4', image: null,
      category: 'Web App', title: 'ShopNest E-Commerce',
      desc: 'Full-featured e-commerce platform with Django backend and React frontend.',
      fullDesc: 'ShopNest features Django REST API, React frontend, Stripe payments, and real-time inventory management.',
      tech: ['Django', 'React', 'PostgreSQL', 'Stripe'],
      github: 'https://github.com', demo: 'https://example.com', store: null,
    },
    {
      id: 3, filter: 'backend', icon: '🔗', color: '#f59e0b', image: null,
      category: 'Backend System', title: 'API Gateway Service',
      desc: 'High-performance API gateway built with Python handling 50k+ daily requests.',
      fullDesc: 'A robust API gateway with JWT auth, rate limiting, logging, and Prometheus metrics.',
      tech: ['Python', 'FastAPI', 'Redis', 'Docker'],
      github: 'https://github.com', demo: null, store: null,
    },
  ],
  mobileApps: [
    {
      name: 'FitTrack Pro', tag: 'Health & Fitness', emoji: '💪',
      color: 'linear-gradient(135deg, #4f46e5, #4f46e5)',
      desc: 'A premium fitness tracking app that helps you log workouts and track progress.',
      features: ['Real-time workout logging', 'AI-powered recommendations', 'Progress analytics', 'Social challenges'],
      appStore: 'https://apps.apple.com', playStore: 'https://play.google.com',
    },
  ],
  services: [
    { icon: '📱', title: 'Mobile App Development', desc: 'Cross-platform iOS & Android apps using Flutter.', features: ['Flutter / Dart', 'iOS & Android', 'Push Notifications', 'Offline Support'] },
    { icon: '🌐', title: 'Web Development', desc: 'Modern web applications using React and Django.', features: ['React / Next.js', 'SEO Optimized', 'Responsive Design', 'PWA Support'] },
    { icon: '🔌', title: 'Backend API Development', desc: 'Scalable REST APIs with Django REST Framework.', features: ['Django REST Framework', 'JWT Authentication', 'Rate Limiting', 'API Documentation'] },
    { icon: '🎨', title: 'UI/UX Design', desc: 'Beautiful interface design with Figma.', features: ['Figma Design', 'Design Systems', 'Prototyping', 'User Research'] },
    { icon: '🗄️', title: 'Database Design', desc: 'Efficient PostgreSQL and Firebase architectures.', features: ['PostgreSQL', 'Firebase', 'Data Modeling', 'Query Optimization'] },
    { icon: '💡', title: 'Software Consultation', desc: 'Expert technical guidance on architecture.', features: ['Architecture Review', 'Code Audit', 'Tech Stack Advice', 'Roadmapping'] },
  ],
  timeline: [
    { period: '2023 – Present', role: 'Senior Full Stack Developer', org: 'TechVision Inc.', type: 'work', desc: 'Leading development of a SaaS platform serving 100k+ users.' },
    { period: '2022 – 2023', role: 'Mobile App Developer', org: 'StartupLaunch Co.', type: 'work', desc: 'Built and shipped 8 Flutter apps to the App Store and Play Store.' },
    { period: '2018 – 2022', role: 'BSc Computer Science', org: 'University of Technology', type: 'education', desc: 'Graduated with First Class Honours. Specialized in Software Engineering.' },
    { period: '2023', role: 'Google Associate Cloud Engineer', org: 'Google Cloud', type: 'cert', desc: 'Certified in cloud infrastructure and Kubernetes.' },
    { period: '2022', role: 'AWS Certified Developer', org: 'Amazon Web Services', type: 'cert', desc: 'Certified in AWS core services and serverless architecture.' },
  ],
  testimonials: [
    { name: 'Sarah Johnson', company: 'CEO, StartupLaunch', emoji: '👩‍💼', text: 'Delivered our Flutter app in record time with stunning attention to detail. Truly a 10x developer.', stars: 5 },
    { name: 'Marcus Chen', company: 'CTO, TechVision Inc.', emoji: '👨‍💻', text: 'The Django backend handles our peak load of 50k concurrent users flawlessly.', stars: 5 },
    { name: 'Emily Rodriguez', company: 'Product Manager, FinApp', emoji: '👩‍🔬', text: 'Working together was a pleasure. A beautiful app our users absolutely love.', stars: 5 },
  ],
  resumeDocs: [
    { icon: '📄', title: 'Curriculum Vitae', subtitle: 'Updated 2025', file: null, preview: true, download: true },
    { icon: '🏆', title: 'Google Cloud Certificate', subtitle: 'Associate Cloud Engineer', file: null, preview: true, download: true },
    { icon: '☁️', title: 'AWS Developer Certificate', subtitle: 'AWS Certified Developer', file: null, preview: true, download: true },
    { icon: '🎓', title: 'University Degree', subtitle: 'BSc Computer Science', file: null, preview: true, download: true },
  ],
};


// ── APPLY PROFILE TO DOM ─────────────────────────────────────────────
function applyProfile(profile) {
  if (!profile) return;

  // Hero name
  const heroName = document.querySelector('.hero-name .gradient-text');
  if (heroName && profile.name) heroName.textContent = profile.name;

  // Hero description
  const heroDesc = document.querySelector('.hero-desc');
  if (heroDesc && profile.description) heroDesc.textContent = profile.description;

  // Profile photo in About section
  if (profile.profile_picture) {
    const img = document.getElementById('profile-photo');
    const fallback = document.getElementById('avatar-fallback');
    if (img) {
      img.src = profile.profile_picture;
      img.classList.remove('hidden');
      if (fallback) fallback.classList.add('hidden');
    }
  }

  // Location badge
  const locSpan = document.querySelector('.about-badge-card span');
  if (locSpan && profile.location) locSpan.textContent = profile.location;

  // About section heading
  const aboutH3 = document.querySelector('.about-content h3');
  if (aboutH3 && profile.name) aboutH3.textContent = `Hi, I'm ${profile.name}`;

  // About description paragraph
  const aboutP = document.querySelector('.about-content > p');
  if (aboutP && profile.description) aboutP.textContent = profile.description;

  // Social links (hero)
  const socials = {
    'GitHub':    profile.github,
    'LinkedIn':  profile.linkedin,
    'Twitter':   profile.twitter,
    'Dribbble':  profile.dribbble,
    'Instagram': profile.instagram,
  };
  Object.entries(socials).forEach(([label, url]) => {
    if (url) {
      document.querySelectorAll(`.social-icon[aria-label="${label}"]`)
        .forEach(a => a.href = url);
    }
  });

  // Contact info links
  if (profile.email) {
    document.querySelectorAll('a[href^="mailto:"]')
      .forEach(a => a.href = `mailto:${profile.email}`);
    // also fill any email text spans
    document.querySelectorAll('.contact-email, [data-field="email"]')
      .forEach(el => el.textContent = profile.email);
  }
  if (profile.whatsapp) {
    const cleaned = profile.whatsapp.replace(/\D/g, '');
    document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]')
      .forEach(a => a.href = `https://wa.me/${cleaned}`);
  }

  // CV download button
  const cvBtn = document.querySelector('a[download][href*="cv"]');
  // (CV comes from resumeDocs, handled in resume section)
}


// ── RE-RENDER HELPERS ────────────────────────────────────────────────
function rerenderSkills() {
  const grid = document.querySelector('.skills-grid');
  if (grid) {
    grid.innerHTML = '';
    
    const iconMap = {
      'Flutter': 'devicon-flutter-plain colored',
      'Django': 'devicon-django-plain colored',
      'Python': 'devicon-python-plain colored',
      'JavaScript': 'devicon-javascript-plain colored',
      'React': 'devicon-react-original colored',
      'Firebase': 'devicon-firebase-plain colored',
      'REST APIs': 'fas fa-network-wired',
      'PostgreSQL': 'devicon-postgresql-plain colored',
      'Git/GitHub': 'fab fa-github',
      'UI/UX Design': 'fas fa-palette',
      'Docker': 'devicon-docker-plain colored',
      'TypeScript': 'devicon-typescript-plain colored'
    };

    DATA.skills.forEach((s, i) => {
      const card = document.createElement('div');
      card.className = 'skill-card reveal-scale revealed';
      card.style.transitionDelay = (i * 0.05) + 's';
      
      const iconClass = iconMap[s.name];
      const displayIcon = iconClass ? `<i class="${iconClass}"></i>` : s.icon;
      
      card.innerHTML = `<div class="skill-icon">${displayIcon}</div><div class="skill-name">${s.name}</div>`;
      grid.appendChild(card);
    });
  }
  const barsContainer = document.getElementById('skills-bars');
  if (barsContainer) {
    barsContainer.innerHTML = '';
    DATA.skillBars.forEach(s => {
      const item = document.createElement('div');
      item.className = 'skill-bar-item';
      item.innerHTML = `
        <div class="skill-bar-header">
          <span class="skill-bar-label">${s.label}</span>
          <span class="skill-bar-pct">${s.pct}%</span>
        </div>
        <div class="skill-bar-track">
          <div class="skill-bar-fill" data-pct="${s.pct}" style="width:${s.pct}%"></div>
        </div>`;
      barsContainer.appendChild(item);
    });
  }
}

function rerenderProjects() {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;
  const activeFilterBtn = document.querySelector('.filter-btn.active');
  const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
  const esc = window.PortfolioSupabase ? window.PortfolioSupabase.escapeHtml : (v => String(v ?? ''));
  const safe = window.PortfolioSupabase ? window.PortfolioSupabase.safeUrl : (v => v || '');

  grid.innerHTML = '';
  DATA.projects.forEach((p, i) => {
    const hidden = activeFilter !== 'all' && p.filter !== activeFilter;
    const card = document.createElement('div');
    card.className = 'project-card reveal-up revealed' + (hidden ? ' hidden' : '');
    card.style.transitionDelay = (i * 0.07) + 's';
    const imgUrl = safe(p.image);
    const githubUrl = safe(p.github);
    const demoUrl = safe(p.demo);
    const storeUrl = safe(p.store);
    const color = esc(p.color || '#7c3aed');
    card.innerHTML = `
      <div class="project-preview">
        ${imgUrl
          ? `<img src="${esc(imgUrl)}" alt="${esc(p.title)}" class="project-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><div class="project-preview-fallback" style="display:none"><div class="project-preview-bg" style="background:linear-gradient(135deg,${color}55,${color}22)"></div><div class="project-preview-icon">${esc(p.icon)}</div></div>`
          : `<div class="project-preview-bg" style="background:linear-gradient(135deg,${color}55,${color}22)"></div><div class="project-preview-icon">${esc(p.icon)}</div>`
        }
        <div class="project-overlay">
          <button class="btn btn-primary btn-sm open-modal-btn" data-id="${esc(p.id)}">
            <i class="fas fa-eye"></i> Details
          </button>
        </div>
      </div>
      <div class="project-body">
        <div class="project-category">${esc(p.category)}</div>
        <div class="project-title">${esc(p.title)}</div>
        <div class="project-desc">${esc(p.desc)}</div>
        <div class="project-tags">${(p.tech || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="project-links">
          ${githubUrl ? `<a href="${esc(githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost"><i class="fab fa-github"></i> GitHub</a>` : ''}
          ${demoUrl ? `<a href="${esc(demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline"><i class="fas fa-external-link-alt"></i> Live</a>` : ''}
          ${storeUrl ? `<a href="${esc(storeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline"><i class="fas fa-mobile-alt"></i> Store</a>` : ''}
        </div>
      </div>`;
    grid.appendChild(card);
  });

  // Rebind modal buttons
  const overlay = document.getElementById('modal-overlay');
  const modalContent = document.getElementById('modal-content');
  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = DATA.projects.find(x => String(x.id) === String(btn.dataset.id));
      if (!p || !modalContent) return;
      const githubUrl = safe(p.github);
      const demoUrl = safe(p.demo);
      const storeUrl = safe(p.store);
      modalContent.innerHTML = `
        <div class="modal-proj-header">
          <div class="modal-proj-icon">${esc(p.icon)}</div>
          <div class="modal-proj-title">${esc(p.title)}</div>
          <div class="project-tags" style="margin-bottom:16px">${(p.tech || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          <div class="modal-proj-desc">${esc(p.fullDesc)}</div>
          <div class="modal-proj-links">
            ${githubUrl ? `<a href="${esc(githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost"><i class="fab fa-github"></i> View Code</a>` : ''}
            ${demoUrl ? `<a href="${esc(demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
            ${storeUrl ? `<a href="${esc(storeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><i class="fas fa-mobile-alt"></i> App Store</a>` : ''}
          </div>
        </div>`;
      if (overlay) { overlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
    });
  });
}

function rerenderTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container) return;
  container.innerHTML = '';
  const typeMap = { work: 'type-work', education: 'type-education', cert: 'type-cert' };
  const typeLabel = { work: 'Work Experience', education: 'Education', cert: 'Certification' };
  DATA.timeline.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'timeline-item reveal-left revealed';
    el.style.transitionDelay = (i * 0.1) + 's';
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <span class="timeline-type ${typeMap[item.type]}">${typeLabel[item.type]}</span>
        <div class="timeline-period">${item.period}</div>
        <div class="timeline-role">${item.role}</div>
        <div class="timeline-org">${item.org}</div>
        <div class="timeline-desc">${item.desc}</div>
      </div>`;
    container.appendChild(el);
  });
}

function rerenderResume() {
  const grid = document.getElementById('resume-grid');
  if (!grid) return;
  const esc = window.PortfolioSupabase ? window.PortfolioSupabase.escapeHtml : (v => String(v ?? ''));
  const safe = window.PortfolioSupabase ? window.PortfolioSupabase.safeUrl : (v => v || '');
  grid.innerHTML = '';
  DATA.resumeDocs.forEach((doc, i) => {
    const fileUrl = safe(doc.file);
    const card = document.createElement('div');
    card.className = 'resume-card reveal-scale revealed';
    card.style.transitionDelay = (i * 0.07) + 's';
    card.innerHTML = `
      <div class="resume-card-icon">${esc(doc.icon)}</div>
      <div class="resume-card-title">${esc(doc.title)}</div>
      <div class="resume-card-subtitle">${esc(doc.subtitle)}</div>
      <div class="resume-card-actions">
        ${fileUrl && doc.preview ? `<a href="${esc(fileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm"><i class="fas fa-eye"></i> Preview</a>` : ''}
        ${fileUrl && doc.download ? `<a href="${esc(fileUrl)}" download class="btn btn-primary btn-sm"><i class="fas fa-download"></i> Download</a>` : ''}
        ${!fileUrl ? `<span style="font-size:0.8rem;opacity:0.5;">Upload via Admin Panel</span>` : ''}
      </div>`;
    grid.appendChild(card);
  });

  // Update Hero Download CV button if first resume doc has a file URL
  const cvDoc = DATA.resumeDocs.find(d => d.file && /cv|resume|curriculum/i.test(d.title)) || DATA.resumeDocs.find(d => d.file);
  if (cvDoc && cvDoc.file) {
    const heroCvBtn = document.querySelector('.hero-ctas a[download]');
    if (heroCvBtn) {
      heroCvBtn.href = safe(cvDoc.file) || heroCvBtn.href;
      heroCvBtn.target = '_blank';
      heroCvBtn.rel = 'noopener noreferrer';
    }
  }
}

let testimonialTimer = null;
function rerenderTestimonials() {
  const track = document.getElementById('testimonial-track');
  const dotsContainer = document.getElementById('testimonial-dots');
  if (!track || DATA.testimonials.length === 0) return;
  const esc = window.PortfolioSupabase ? window.PortfolioSupabase.escapeHtml : (v => String(v ?? ''));
  const safe = window.PortfolioSupabase ? window.PortfolioSupabase.safeUrl : (v => v || '');
  track.innerHTML = '';
  if (dotsContainer) dotsContainer.innerHTML = '';
  let current = 0;
  DATA.testimonials.forEach((t, i) => {
    const avatarUrl = safe(t.avatar);
    const starsCount = Math.max(1, Math.min(5, Number(t.stars) || 5));
    const slide = document.createElement('div');
    slide.className = 'testimonial-card';
    slide.innerHTML = `
      <div class="testimonial-inner glass">
        ${avatarUrl ? `<img src="${esc(avatarUrl)}" class="testimonial-avatar-img" alt="${esc(t.name)}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;margin-bottom:12px;" />` : `<div class="testimonial-avatar">${esc(t.emoji || '👤')}</div>`}
        <div class="testimonial-text">"${esc(t.text)}"</div>
        <div class="testimonial-name">${esc(t.name)}</div>
        <div class="testimonial-company">${esc(t.company)}</div>
        <div class="stars">${'★'.repeat(starsCount)}</div>
      </div>`;
    track.appendChild(slide);
    if (dotsContainer) {
      const dot = document.createElement('div');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  });
  function goTo(n) {
    current = (n + DATA.testimonials.length) % DATA.testimonials.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }
  const prev = document.getElementById('prev-testimonial');
  const next = document.getElementById('next-testimonial');
  if (prev) prev.onclick = () => goTo(current - 1);
  if (next) next.onclick = () => goTo(current + 1);
  if (testimonialTimer) clearInterval(testimonialTimer);
  testimonialTimer = setInterval(() => goTo(current + 1), 6000);
}

function rerenderServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;
  grid.innerHTML = '';
  DATA.services.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'service-card reveal-up revealed';
    card.style.transitionDelay = (i * 0.08) + 's';
    card.innerHTML = `
      <div class="service-icon">${s.icon}</div>
      <div class="service-title">${s.title}</div>
      <div class="service-desc">${s.desc}</div>
      <ul class="service-features">${s.features.map(f => `<li>${f}</li>`).join('')}</ul>`;
    grid.appendChild(card);
  });
}

function rerenderMobileApps() {
  const container = document.getElementById('app-showcase');
  if (!container) return;
  container.innerHTML = '';
  DATA.mobileApps.forEach((app, i) => {
    const div = document.createElement('div');
    div.className = 'app-feature';
    div.innerHTML = `
      <div class="app-mockup-wrap reveal-left revealed">
        <div class="app-mockup">
          <div class="app-mockup-screen" style="background:${app.color}">
            <span>${app.emoji}</span><p>${app.name}</p>
          </div>
        </div>
      </div>
      <div class="app-info reveal-right revealed">
        <span class="app-info-tag">${app.tag}</span>
        <h3>${app.name}</h3>
        <p>${app.desc}</p>
        <ul class="app-features-list">${app.features.map(f => `<li>${f}</li>`).join('')}</ul>
        <div class="app-download-btns">
          ${app.appStore ? `<a href="${app.appStore}" target="_blank" class="btn btn-ghost"><i class="fab fa-apple"></i> App Store</a>` : ''}
          ${app.playStore ? `<a href="${app.playStore}" target="_blank" class="btn btn-ghost"><i class="fab fa-google-play"></i> Play Store</a>` : ''}
        </div>
      </div>`;
    container.appendChild(div);
  });
}

// ── MAP DOCUMENT SHAPES (Supabase + Sanity compatible) ───────────────
function mapProject(p, index) {
  return {
    id: p.id || p._id || (index !== undefined ? index + 1 : 1),
    filter: p.filter_tag || p.filterTag || 'web',
    icon: p.icon || '💻',
    color: p.color || '#7c3aed',
    image: p.image_url || p.image || null,
    category: p.category || 'Project',
    title: p.title || 'Untitled Project',
    desc: p.description || '',
    fullDesc: p.full_description || p.fullDescription || p.description || '',
    tech: Array.isArray(p.tech) ? p.tech : [],
    github: p.github_url || p.github || null,
    demo: p.demo_url || p.demo || null,
    store: p.store_url || p.store || null,
  };
}

function applyBackendData(result) {
  if (!result) return;

  // ── Profile ──
  if (result.profile) {
    DATA.profile = result.profile;
    applyProfile(result.profile);
  }

  // ── Skills & Skill Bars ──
  let skillsChanged = false;
  if (Array.isArray(result.skills) && result.skills.length > 0) {
    DATA.skills = result.skills;
    skillsChanged = true;
  }
  if (Array.isArray(result.skillBars) && result.skillBars.length > 0) {
    DATA.skillBars = result.skillBars;
    skillsChanged = true;
  }
  if (skillsChanged) {
    rerenderSkills();
  }

  // ── Projects ──
  if (Array.isArray(result.projects) && result.projects.length > 0) {
    DATA.projects = result.projects.map(mapProject);
    rerenderProjects();
  }

  // ── Services ──
  if (Array.isArray(result.services) && result.services.length > 0) {
    DATA.services = result.services.map(s => ({
      icon: s.icon || '💻',
      title: s.title,
      desc: s.description || s.desc || '',
      features: Array.isArray(s.features) ? s.features : [],
    }));
    rerenderServices();
  }

  // ── Timeline / Experience ──
  if (Array.isArray(result.experiences) && result.experiences.length > 0) {
    DATA.timeline = result.experiences.map(e => ({
      period: e.period,
      role: e.role,
      org: e.organization || e.org,
      type: e.type || 'work',
      desc: e.description || e.desc || '',
    }));
    rerenderTimeline();
  }

  // ── Testimonials ──
  if (Array.isArray(result.testimonials) && result.testimonials.length > 0) {
    DATA.testimonials = result.testimonials.map(t => ({
      name: t.name,
      company: t.company || '',
      emoji: t.emoji || '👤',
      text: t.text,
      stars: t.stars || 5,
      avatar: t.avatar_url || t.avatar || null,
    }));
    rerenderTestimonials();
  }

  // ── Resume / Certificates ──
  if (Array.isArray(result.resumes) && result.resumes.length > 0) {
    DATA.resumeDocs = result.resumes.map(r => ({
      icon: r.icon || '📄',
      title: r.title,
      subtitle: r.subtitle || '',
      file: r.file_url || r.file || null,
      preview: r.preview !== false,
      download: r.download !== false,
    }));
    rerenderResume();
  }

  // ── Mobile Apps ──
  if (Array.isArray(result.mobileApps) && result.mobileApps.length > 0) {
    DATA.mobileApps = result.mobileApps.map(app => ({
      name: app.name,
      tag: app.tag || 'Mobile App',
      emoji: app.emoji || '📱',
      color: app.color || 'linear-gradient(135deg, #4f46e5, #06b6d4)',
      desc: app.description || app.desc || '',
      features: Array.isArray(app.features) ? app.features : [],
      appStore: app.app_store_url || app.appStore || null,
      playStore: app.play_store_url || app.playStore || null,
    }));
    rerenderMobileApps();
  }
}

// ── FETCH FROM SUPABASE BACKEND (Primary) ────────────────────────────
async function connectSupabase() {
  if (typeof window.PortfolioSupabase === 'undefined' || !window.PortfolioSupabase.isConfigured()) {
    return false;
  }

  try {
    const result = await window.PortfolioSupabase.fetchAllPortfolioData();
    applyBackendData(result);
    console.log(
      '%c✅ Connected to Supabase Backend%c — portfolio synced with live database.',
      'color:#3ecf8e;font-weight:bold;',
      'color:inherit;'
    );
    return true;
  } catch (err) {
    console.warn('⚠️ Supabase fetch failed:', err.message || err);
    return false;
  }
}

// ── FETCH FROM SANITY CMS (Optional Legacy Fallback) ─────────────────
async function connectSanity() {
  if (typeof SanityClient === 'undefined' || !SanityClient.isConfigured()) {
    console.info(
      '%c[Portfolio Backend]%c Supabase is not configured yet. Showing built-in static content.\nConfigure your Supabase URL & anon key in js/supabase-config.js (see SUPABASE_SETUP.md) or via admin.html.',
      'color: #3ecf8e; font-weight: bold;',
      'color: inherit;'
    );
    return;
  }

  const GROQ_QUERY = `{
    "profile": *[_type == "profile"][0]{
      name, title, description, location, email, whatsapp,
      github, linkedin, twitter, dribbble, instagram,
      "profile_picture": profilePicture.asset->url
    },
    "skills": *[_type == "skill"] | order(order asc, _createdAt asc){ name, icon, color, category },
    "skillBars": *[_type == "skillBar"] | order(order asc, pct desc){ label, pct },
    "projects": *[_type == "project"] | order(order asc, _createdAt desc){
      _id, title, category, filterTag, icon, color, description, fullDescription,
      "image": image.asset->url, tech, github, demo, store
    },
    "services": *[_type == "service"] | order(order asc, _createdAt asc){ title, icon, description, features },
    "experiences": *[_type == "experience"] | order(order asc, _createdAt desc){ period, role, organization, type, description },
    "testimonials": *[_type == "testimonial"] | order(order asc, _createdAt asc){
      name, company, emoji, text, stars, "avatar": avatar.asset->url
    },
    "resumes": *[_type == "resumeDoc"] | order(order asc, _createdAt asc){
      title, subtitle, icon, preview, download, "file": file.asset->url
    },
    "mobileApps": *[_type == "mobileApp"] | order(order asc, _createdAt asc){
      name, tag, emoji, color, desc, features, appStore, playStore
    }
  }`;

  try {
    const result = await SanityClient.fetch(GROQ_QUERY);
    applyBackendData(result);
    console.log('%c✅ Connected to Sanity.io CMS%c — all sections updated with live content.', 'color:#22c55e;font-weight:bold;', 'color:inherit;');
  } catch (err) {
    console.warn('⚠️ Sanity CMS fetch failed:', err.message);
  }
}

async function connectBackend() {
  const connected = await connectSupabase();
  if (!connected) {
    await connectSanity();
  }
}

// ── KICK OFF AFTER PAGE FINISHES LOADING ────────────────────────────
window.addEventListener('load', connectBackend);