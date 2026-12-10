// =============================================================================
// ADMIN DASHBOARD – Authenticated Supabase CRUD for Portfolio Content
// =============================================================================

(function () {
  const SB = window.PortfolioSupabase;
  const esc = SB.escapeHtml;
  const safeUrl = SB.safeUrl;

  // ── DOM REFERENCES ─────────────────────────────────────────────────────
  const setupView = document.getElementById('setup-view');
  const loginView = document.getElementById('login-view');
  const dashboardView = document.getElementById('dashboard-view');

  const setupForm = document.getElementById('setup-form');
  const setupError = document.getElementById('setup-error');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const loginSubmitBtn = document.getElementById('login-submit-btn');
  const changeConnectionBtn = document.getElementById('change-connection-btn');

  const sidebar = document.getElementById('sidebar');
  const openSidebarBtn = document.getElementById('open-sidebar-btn');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');
  const navItems = document.querySelectorAll('.nav-item');
  const adminUserEmail = document.getElementById('admin-user-email');
  const logoutBtn = document.getElementById('logout-btn');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const adminThemeIcon = document.getElementById('admin-theme-icon');

  const sectionHeading = document.getElementById('section-heading');
  const sectionSubheading = document.getElementById('section-subheading');
  const primaryAddBtn = document.getElementById('primary-add-btn');
  const primaryAddLabel = document.getElementById('primary-add-label');
  const contentArea = document.getElementById('content-area');

  const editorDialog = document.getElementById('editor-dialog');
  const editorTitle = document.getElementById('editor-dialog-title');
  const editorForm = document.getElementById('editor-form');
  const editorFields = document.getElementById('editor-fields');
  const editorError = document.getElementById('editor-error');
  const editorSaveBtn = document.getElementById('editor-save-btn');
  const editorCloseBtn = document.getElementById('editor-close-btn');
  const editorCancelBtn = document.getElementById('editor-cancel-btn');

  const confirmDialog = document.getElementById('confirm-dialog');
  const confirmMessage = document.getElementById('confirm-dialog-message');
  const toastContainer = document.getElementById('toast-container');

  // ── STATE ──────────────────────────────────────────────────────────────
  let activeSection = 'projects';
  let currentEditorContext = null; // { table, id, schemaKey }
  const cache = {
    projects: [],
    mobile_apps: [],
    skills: [],
    skill_bars: [],
    services: [],
    experiences: [],
    testimonials: [],
    resume_docs: [],
    profile: null,
    contact_messages: [],
    newsletter_subscribers: [],
  };

  // ── SECTION METADATA ───────────────────────────────────────────────────
  const SECTIONS = {
    projects: {
      title: 'Projects',
      subtitle: 'Post, edit, or hide projects displayed in your Featured Projects section.',
      addLabel: 'New Project',
      table: 'projects',
    },
    mobile_apps: {
      title: 'Mobile Applications',
      subtitle: 'Manage featured mobile apps shown in the Mobile Applications showcase.',
      addLabel: 'New Mobile App',
      table: 'mobile_apps',
    },
    skills: {
      title: 'Skills & Proficiency Bars',
      subtitle: 'Manage technology skill cards and percentage proficiency bars.',
      addLabel: 'New Skill',
      table: 'skills',
    },
    services: {
      title: 'Services',
      subtitle: 'Edit the services you offer to clients.',
      addLabel: 'New Service',
      table: 'services',
    },
    experiences: {
      title: 'Journey & Timeline',
      subtitle: 'Work experience, education milestones, and certifications.',
      addLabel: 'New Milestone',
      table: 'experiences',
    },
    testimonials: {
      title: 'Client Testimonials',
      subtitle: 'Publish client reviews and star ratings.',
      addLabel: 'New Testimonial',
      table: 'testimonials',
    },
    resume_docs: {
      title: 'Resume & Credentials',
      subtitle: 'Upload your CV and certificates to Supabase Storage for live preview/download.',
      addLabel: 'New Document',
      table: 'resume_docs',
    },
    profile: {
      title: 'Profile & Social Links',
      subtitle: 'Update your hero bio, contact info, profile picture, and social URLs.',
      addLabel: null,
      table: 'profile',
    },
    messages: {
      title: 'Messages & Subscribers',
      subtitle: 'Contact form inquiries and newsletter signups submitted on your portfolio.',
      addLabel: null,
      table: 'contact_messages',
    },
  };

  // ── FORM SCHEMAS FOR MODAL EDITOR ──────────────────────────────────────
  const FORM_SCHEMAS = {
    projects: {
      singular: 'Project',
      fields: [
        { name: 'title', label: 'Project Title', type: 'text', required: true, placeholder: 'e.g., FitTrack Pro' },
        {
          row: [
            { name: 'category', label: 'Category Label', type: 'text', required: true, default: 'Web App', placeholder: 'e.g., Mobile App' },
            {
              name: 'filter_tag', label: 'Filter Tab', type: 'select', required: true, default: 'web',
              options: [
                { value: 'web', label: 'Web Apps (web)' },
                { value: 'mobile', label: 'Mobile Apps (mobile)' },
                { value: 'backend', label: 'Backend (backend)' },
                { value: 'design', label: 'UI/UX (design)' },
              ],
            },
          ],
        },
        {
          row: [
            { name: 'icon', label: 'Emoji Icon', type: 'text', default: '💻', placeholder: '💻' },
            { name: 'color', label: 'Accent Color (Hex)', type: 'text', default: '#7c3aed', placeholder: '#7c3aed' },
            { name: 'sort_order', label: 'Sort Order', type: 'number', default: 0 },
          ],
        },
        { name: 'description', label: 'Short Description', type: 'textarea', required: true, placeholder: 'Brief summary shown on the project card...' },
        { name: 'full_description', label: 'Full Description (Modal)', type: 'textarea', placeholder: 'Detailed description shown when visitors click Details...' },
        { name: 'tech', label: 'Tech Stack (comma-separated)', type: 'array', placeholder: 'Flutter, Supabase, Dart, REST API' },
        { name: 'image_url', label: 'Cover Image URL (or upload)', type: 'upload', folder: 'projects', accept: 'image/*', placeholder: 'https://...' },
        {
          row: [
            { name: 'github_url', label: 'GitHub URL', type: 'url', placeholder: 'https://github.com/...' },
            { name: 'demo_url', label: 'Live Demo URL', type: 'url', placeholder: 'https://...' },
          ],
        },
        { name: 'store_url', label: 'App Store / Play Store URL', type: 'url', placeholder: 'https://play.google.com/...' },
        { name: 'published', label: 'Published (visible on live portfolio)', type: 'checkbox', default: true },
      ],
    },

    mobile_apps: {
      singular: 'Mobile App',
      fields: [
        { name: 'name', label: 'App Name', type: 'text', required: true, placeholder: 'e.g., FitTrack Pro' },
        {
          row: [
            { name: 'tag', label: 'Category Tag', type: 'text', required: true, default: 'Mobile App', placeholder: 'Health & Fitness' },
            { name: 'emoji', label: 'Emoji', type: 'text', default: '📱' },
            { name: 'sort_order', label: 'Sort Order', type: 'number', default: 0 },
          ],
        },
        { name: 'color', label: 'Mockup Background CSS Gradient/Color', type: 'text', default: 'linear-gradient(135deg, #4f46e5, #06b6d4)' },
        { name: 'description', label: 'Description', type: 'textarea', required: true },
        { name: 'features', label: 'Key Features (comma-separated)', type: 'array', placeholder: 'Real-time sync, Offline mode, Push notifications' },
        {
          row: [
            { name: 'app_store_url', label: 'App Store URL', type: 'url', placeholder: 'https://apps.apple.com/...' },
            { name: 'play_store_url', label: 'Play Store URL', type: 'url', placeholder: 'https://play.google.com/...' },
          ],
        },
        { name: 'published', label: 'Published (visible on live portfolio)', type: 'checkbox', default: true },
      ],
    },

    skills: {
      singular: 'Skill',
      fields: [
        { name: 'name', label: 'Skill Name', type: 'text', required: true, placeholder: 'e.g., Supabase, Flutter, React' },
        {
          row: [
            { name: 'icon', label: 'Emoji Fallback', type: 'text', default: '⚡' },
            { name: 'color', label: 'Color Hex', type: 'text', default: '#7c3aed' },
            { name: 'sort_order', label: 'Sort Order', type: 'number', default: 0 },
          ],
        },
        { name: 'category', label: 'Category', type: 'text', default: 'general', placeholder: 'frontend, backend, mobile, database' },
      ],
    },

    skill_bars: {
      singular: 'Proficiency Bar',
      fields: [
        { name: 'label', label: 'Skill Group Label', type: 'text', required: true, placeholder: 'e.g., Flutter & Dart' },
        {
          row: [
            { name: 'pct', label: 'Proficiency (%)', type: 'number', required: true, min: 0, max: 100, default: 85 },
            { name: 'sort_order', label: 'Sort Order', type: 'number', default: 0 },
          ],
        },
      ],
    },

    services: {
      singular: 'Service',
      fields: [
        {
          row: [
            { name: 'icon', label: 'Emoji Icon', type: 'text', default: '💻' },
            { name: 'sort_order', label: 'Sort Order', type: 'number', default: 0 },
          ],
        },
        { name: 'title', label: 'Service Title', type: 'text', required: true, placeholder: 'e.g., Mobile App Development' },
        { name: 'description', label: 'Description', type: 'textarea', required: true },
        { name: 'features', label: 'Included Features (comma-separated)', type: 'array', placeholder: 'Flutter / Dart, iOS & Android, Push Notifications' },
      ],
    },

    experiences: {
      singular: 'Timeline Milestone',
      fields: [
        {
          row: [
            { name: 'period', label: 'Time Period', type: 'text', required: true, placeholder: 'e.g., 2024 – Present' },
            {
              name: 'type', label: 'Milestone Type', type: 'select', required: true, default: 'work',
              options: [
                { value: 'work', label: 'Work Experience' },
                { value: 'education', label: 'Education' },
                { value: 'cert', label: 'Certification' },
              ],
            },
            { name: 'sort_order', label: 'Sort Order', type: 'number', default: 0 },
          ],
        },
        { name: 'role', label: 'Role / Degree / Certificate Title', type: 'text', required: true, placeholder: 'Senior Full Stack Developer' },
        { name: 'organization', label: 'Company / School / Issuer', type: 'text', required: true, placeholder: 'TechVision Inc.' },
        { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Key achievements and responsibilities...' },
      ],
    },

    testimonials: {
      singular: 'Testimonial',
      fields: [
        {
          row: [
            { name: 'name', label: 'Client Name', type: 'text', required: true, placeholder: 'Sarah Johnson' },
            { name: 'company', label: 'Role & Company', type: 'text', placeholder: 'CEO, StartupLaunch' },
          ],
        },
        {
          row: [
            { name: 'emoji', label: 'Fallback Emoji', type: 'text', default: '👤' },
            { name: 'stars', label: 'Rating (1–5)', type: 'number', required: true, min: 1, max: 5, default: 5 },
            { name: 'sort_order', label: 'Sort Order', type: 'number', default: 0 },
          ],
        },
        { name: 'avatar_url', label: 'Avatar Image URL (or upload)', type: 'upload', folder: 'avatars', accept: 'image/*', placeholder: 'https://...' },
        { name: 'text', label: 'Testimonial Quote', type: 'textarea', required: true },
      ],
    },

    resume_docs: {
      singular: 'Resume / Credential',
      fields: [
        {
          row: [
            { name: 'icon', label: 'Emoji Icon', type: 'text', default: '📄' },
            { name: 'sort_order', label: 'Sort Order', type: 'number', default: 0 },
          ],
        },
        { name: 'title', label: 'Document Title', type: 'text', required: true, placeholder: 'Curriculum Vitae' },
        { name: 'subtitle', label: 'Subtitle', type: 'text', placeholder: 'Updated 2026' },
        { name: 'file_url', label: 'PDF / File URL (or upload)', type: 'upload', folder: 'resumes', accept: '.pdf,.doc,.docx,image/*', placeholder: 'https://...' },
        {
          row: [
            { name: 'preview', label: 'Enable Preview button', type: 'checkbox', default: true },
            { name: 'download', label: 'Enable Download button', type: 'checkbox', default: true },
          ],
        },
      ],
    },
  };

  // ── DIALOG LIGHT-DISMISS FALLBACK (Modern Web Guidance) ────────────────
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  // ── TOASTS ─────────────────────────────────────────────────────────────
  function showToast(message, type = 'success') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i><span>${esc(message)}</span>`;
    toastContainer.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }

  // ── THEME TOGGLE ───────────────────────────────────────────────────────
  function initTheme() {
    const saved = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    if (adminThemeIcon) {
      adminThemeIcon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
  }
  initTheme();

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      adminThemeIcon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    });
  }

  // ── VIEW SWITCHING ─────────────────────────────────────────────────────
  function showView(viewName) {
    setupView.classList.toggle('hidden', viewName !== 'setup');
    loginView.classList.toggle('hidden', viewName !== 'login');
    dashboardView.classList.toggle('hidden', viewName !== 'dashboard');
  }

  // ── CONFIRM DELETE DIALOG ──────────────────────────────────────────────
  function confirmDelete(itemName) {
    return new Promise((resolve) => {
      confirmMessage.textContent = `Delete "${itemName}"? This permanently removes it from Supabase and your live portfolio.`;
      const onClose = () => {
        const result = confirmDialog.returnValue === 'confirm';
        confirmDialog.returnValue = '';
        confirmDialog.removeEventListener('close', onClose);
        resolve(result);
      };
      confirmDialog.addEventListener('close', onClose);
      confirmDialog.showModal();
    });
  }

  // ── LOAD ALL ADMIN DATA ────────────────────────────────────────────────
  async function loadAllData() {
    contentArea.innerHTML = '<div class="loading-state"><i class="fas fa-spinner fa-spin"></i> Loading data from Supabase...</div>';
    try {
      const [
        projects,
        mobile_apps,
        skills,
        skill_bars,
        services,
        experiences,
        testimonials,
        resume_docs,
        profileList,
        contact_messages,
        newsletter_subscribers,
      ] = await Promise.all([
        SB.list('projects', 'sort_order', true),
        SB.list('mobile_apps', 'sort_order', true),
        SB.list('skills', 'sort_order', true),
        SB.list('skill_bars', 'sort_order', true),
        SB.list('services', 'sort_order', true),
        SB.list('experiences', 'sort_order', true),
        SB.list('testimonials', 'sort_order', true),
        SB.list('resume_docs', 'sort_order', true),
        SB.list('profile', null, true),
        SB.list('contact_messages', 'created_at', false),
        SB.list('newsletter_subscribers', 'created_at', false),
      ]);

      cache.projects = projects;
      cache.mobile_apps = mobile_apps;
      cache.skills = skills;
      cache.skill_bars = skill_bars;
      cache.services = services;
      cache.experiences = experiences;
      cache.testimonials = testimonials;
      cache.resume_docs = resume_docs;
      cache.profile = profileList[0] || null;
      cache.contact_messages = contact_messages;
      cache.newsletter_subscribers = newsletter_subscribers;

      updateBadges();
      renderSection();
    } catch (err) {
      console.error('Failed to load admin data:', err);
      contentArea.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-exclamation-triangle"></i>
          <p><strong>Could not load tables from Supabase.</strong></p>
          <p style="margin-top:8px;">${esc(err.message || err)}</p>
          <p style="margin-top:12px;font-size:0.86rem;">Make sure you ran <code>supabase/schema.sql</code> in your Supabase SQL Editor.</p>
        </div>`;
    }
  }

  function updateBadges() {
    const setBadge = (id, count) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(count);
    };
    setBadge('badge-projects', cache.projects.length);
    setBadge('badge-mobile_apps', cache.mobile_apps.length);
    setBadge('badge-skills', cache.skills.length + cache.skill_bars.length);
    setBadge('badge-services', cache.services.length);
    setBadge('badge-experiences', cache.experiences.length);
    setBadge('badge-testimonials', cache.testimonials.length);
    setBadge('badge-resume_docs', cache.resume_docs.length);
    const unread = cache.contact_messages.filter(m => !m.is_read).length;
    setBadge('badge-messages', unread > 0 ? `${unread} new` : cache.contact_messages.length);
  }

  // ── RENDER ACTIVE SECTION ──────────────────────────────────────────────
  function renderSection() {
    const meta = SECTIONS[activeSection];
    sectionHeading.textContent = meta.title;
    sectionSubheading.textContent = meta.subtitle;

    if (meta.addLabel) {
      primaryAddBtn.classList.remove('hidden');
      primaryAddLabel.textContent = meta.addLabel;
    } else {
      primaryAddBtn.classList.add('hidden');
    }

    navItems.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.section === activeSection);
    });

    switch (activeSection) {
      case 'projects': renderProjects(); break;
      case 'mobile_apps': renderMobileApps(); break;
      case 'skills': renderSkills(); break;
      case 'services': renderServices(); break;
      case 'experiences': renderExperiences(); break;
      case 'testimonials': renderTestimonials(); break;
      case 'resume_docs': renderResumeDocs(); break;
      case 'profile': renderProfileForm(); break;
      case 'messages': renderMessages(); break;
    }
  }

  function renderEmpty(label, schemaKey) {
    return `
      <div class="empty-state">
        <i class="fas fa-layer-group"></i>
        <p>No ${esc(label)} yet in Supabase.</p>
        <button type="button" class="btn btn-primary" style="margin-top:14px" data-action="create" data-schema="${esc(schemaKey)}">
          <i class="fas fa-plus"></i> Add First Item
        </button>
      </div>`;
  }

  function renderProjects() {
    if (!cache.projects.length) {
      contentArea.innerHTML = renderEmpty('projects', 'projects');
      return;
    }
    contentArea.innerHTML = `<div class="cards-grid">${cache.projects.map(p => `
      <article class="item-card glass">
        <div class="item-card-top">
          <div class="item-title-wrap">
            ${safeUrl(p.image_url)
              ? `<img src="${esc(safeUrl(p.image_url))}" alt="${esc(p.title)}" class="item-thumb" />`
              : `<span class="item-emoji">${esc(p.icon || '💻')}</span>`}
            <div>
              <div class="item-title">${esc(p.title)}</div>
              <div class="item-meta">${esc(p.category)} &bull; #${esc(p.filter_tag)}</div>
            </div>
          </div>
          <span class="status-chip ${p.published ? 'live' : 'draft'}">${p.published ? 'Live' : 'Draft'}</span>
        </div>
        <p class="item-desc">${esc(p.description)}</p>
        <div class="tag-list">${(p.tech || []).map(t => `<span class="tag-chip">${esc(t)}</span>`).join('')}</div>
        <div class="item-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-schema="projects" data-id="${esc(p.id)}">
            <i class="fas fa-edit"></i> Edit
          </button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-pub" data-table="projects" data-id="${esc(p.id)}" data-published="${p.published ? '1' : '0'}">
            <i class="fas ${p.published ? 'fa-eye-slash' : 'fa-eye'}"></i> ${p.published ? 'Hide' : 'Publish'}
          </button>
          <button type="button" class="btn btn-danger btn-sm" style="margin-left:auto" data-action="delete" data-table="projects" data-id="${esc(p.id)}" data-name="${esc(p.title)}">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </article>`).join('')}</div>`;
  }

  function renderMobileApps() {
    if (!cache.mobile_apps.length) {
      contentArea.innerHTML = renderEmpty('mobile apps', 'mobile_apps');
      return;
    }
    contentArea.innerHTML = `<div class="cards-grid">${cache.mobile_apps.map(app => `
      <article class="item-card glass">
        <div class="item-card-top">
          <div class="item-title-wrap">
            <span class="item-emoji">${esc(app.emoji || '📱')}</span>
            <div>
              <div class="item-title">${esc(app.name)}</div>
              <div class="item-meta">${esc(app.tag)}</div>
            </div>
          </div>
          <span class="status-chip ${app.published ? 'live' : 'draft'}">${app.published ? 'Live' : 'Draft'}</span>
        </div>
        <p class="item-desc">${esc(app.description)}</p>
        <div class="tag-list">${(app.features || []).map(f => `<span class="tag-chip">${esc(f)}</span>`).join('')}</div>
        <div class="item-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-schema="mobile_apps" data-id="${esc(app.id)}">
            <i class="fas fa-edit"></i> Edit
          </button>
          <button type="button" class="btn btn-danger btn-sm" style="margin-left:auto" data-action="delete" data-table="mobile_apps" data-id="${esc(app.id)}" data-name="${esc(app.name)}">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </article>`).join('')}</div>`;
  }

  function renderSkills() {
    const skillsHtml = cache.skills.length
      ? `<div class="cards-grid">${cache.skills.map(s => `
          <article class="item-card glass">
            <div class="item-card-top">
              <div class="item-title-wrap">
                <span class="item-emoji">${esc(s.icon || '⚡')}</span>
                <div>
                  <div class="item-title">${esc(s.name)}</div>
                  <div class="item-meta">${esc(s.category || 'general')} &bull; ${esc(s.color || '#7c3aed')}</div>
                </div>
              </div>
            </div>
            <div class="item-actions">
              <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-schema="skills" data-id="${esc(s.id)}"><i class="fas fa-edit"></i> Edit</button>
              <button type="button" class="btn btn-danger btn-sm" style="margin-left:auto" data-action="delete" data-table="skills" data-id="${esc(s.id)}" data-name="${esc(s.name)}"><i class="fas fa-trash"></i></button>
            </div>
          </article>`).join('')}</div>`
      : renderEmpty('skills', 'skills');

    const barsHtml = cache.skill_bars.length
      ? `<div class="cards-grid">${cache.skill_bars.map(b => `
          <article class="item-card glass">
            <div class="item-card-top">
              <div>
                <div class="item-title">${esc(b.label)}</div>
                <div class="item-meta">Proficiency: ${esc(b.pct)}%</div>
              </div>
              <span class="status-chip live">${esc(b.pct)}%</span>
            </div>
            <div class="item-actions">
              <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-schema="skill_bars" data-id="${esc(b.id)}"><i class="fas fa-edit"></i> Edit</button>
              <button type="button" class="btn btn-danger btn-sm" style="margin-left:auto" data-action="delete" data-table="skill_bars" data-id="${esc(b.id)}" data-name="${esc(b.label)}"><i class="fas fa-trash"></i></button>
            </div>
          </article>`).join('')}</div>`
      : renderEmpty('proficiency bars', 'skill_bars');

    contentArea.innerHTML = `
      <div class="section-split">
        <section>
          <div class="sub-header">
            <h2>Technology Cards (${cache.skills.length})</h2>
          </div>
          ${skillsHtml}
        </section>
        <section>
          <div class="sub-header">
            <h2>Proficiency Bars (${cache.skill_bars.length})</h2>
            <button type="button" class="btn btn-ghost btn-sm" data-action="create" data-schema="skill_bars">
              <i class="fas fa-plus"></i> Add Proficiency Bar
            </button>
          </div>
          ${barsHtml}
        </section>
      </div>`;
  }

  function renderServices() {
    if (!cache.services.length) {
      contentArea.innerHTML = renderEmpty('services', 'services');
      return;
    }
    contentArea.innerHTML = `<div class="cards-grid">${cache.services.map(s => `
      <article class="item-card glass">
        <div class="item-card-top">
          <div class="item-title-wrap">
            <span class="item-emoji">${esc(s.icon || '💻')}</span>
            <div class="item-title">${esc(s.title)}</div>
          </div>
        </div>
        <p class="item-desc">${esc(s.description)}</p>
        <div class="tag-list">${(s.features || []).map(f => `<span class="tag-chip">${esc(f)}</span>`).join('')}</div>
        <div class="item-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-schema="services" data-id="${esc(s.id)}"><i class="fas fa-edit"></i> Edit</button>
          <button type="button" class="btn btn-danger btn-sm" style="margin-left:auto" data-action="delete" data-table="services" data-id="${esc(s.id)}" data-name="${esc(s.title)}"><i class="fas fa-trash"></i></button>
        </div>
      </article>`).join('')}</div>`;
  }

  function renderExperiences() {
    if (!cache.experiences.length) {
      contentArea.innerHTML = renderEmpty('timeline items', 'experiences');
      return;
    }
    contentArea.innerHTML = `<div class="cards-grid">${cache.experiences.map(e => `
      <article class="item-card glass">
        <div class="item-card-top">
          <div>
            <div class="item-title">${esc(e.role)}</div>
            <div class="item-meta">${esc(e.organization)} &bull; ${esc(e.period)}</div>
          </div>
          <span class="tag-chip">${esc(e.type)}</span>
        </div>
        <p class="item-desc">${esc(e.description || '')}</p>
        <div class="item-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-schema="experiences" data-id="${esc(e.id)}"><i class="fas fa-edit"></i> Edit</button>
          <button type="button" class="btn btn-danger btn-sm" style="margin-left:auto" data-action="delete" data-table="experiences" data-id="${esc(e.id)}" data-name="${esc(e.role)}"><i class="fas fa-trash"></i></button>
        </div>
      </article>`).join('')}</div>`;
  }

  function renderTestimonials() {
    if (!cache.testimonials.length) {
      contentArea.innerHTML = renderEmpty('testimonials', 'testimonials');
      return;
    }
    contentArea.innerHTML = `<div class="cards-grid">${cache.testimonials.map(t => `
      <article class="item-card glass">
        <div class="item-card-top">
          <div class="item-title-wrap">
            ${safeUrl(t.avatar_url)
              ? `<img src="${esc(safeUrl(t.avatar_url))}" alt="${esc(t.name)}" class="item-thumb" />`
              : `<span class="item-emoji">${esc(t.emoji || '👤')}</span>`}
            <div>
              <div class="item-title">${esc(t.name)}</div>
              <div class="item-meta">${esc(t.company || '')} &bull; ${'★'.repeat(Math.max(1, Math.min(5, Number(t.stars) || 5)))}</div>
            </div>
          </div>
        </div>
        <p class="item-desc">"${esc(t.text)}"</p>
        <div class="item-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-schema="testimonials" data-id="${esc(t.id)}"><i class="fas fa-edit"></i> Edit</button>
          <button type="button" class="btn btn-danger btn-sm" style="margin-left:auto" data-action="delete" data-table="testimonials" data-id="${esc(t.id)}" data-name="${esc(t.name)}"><i class="fas fa-trash"></i></button>
        </div>
      </article>`).join('')}</div>`;
  }

  function renderResumeDocs() {
    if (!cache.resume_docs.length) {
      contentArea.innerHTML = renderEmpty('resume documents', 'resume_docs');
      return;
    }
    contentArea.innerHTML = `<div class="cards-grid">${cache.resume_docs.map(d => `
      <article class="item-card glass">
        <div class="item-card-top">
          <div class="item-title-wrap">
            <span class="item-emoji">${esc(d.icon || '📄')}</span>
            <div>
              <div class="item-title">${esc(d.title)}</div>
              <div class="item-meta">${esc(d.subtitle || '')}</div>
            </div>
          </div>
          <span class="status-chip ${d.file_url ? 'live' : 'draft'}">${d.file_url ? 'File Attached' : 'No File'}</span>
        </div>
        <div class="item-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-schema="resume_docs" data-id="${esc(d.id)}"><i class="fas fa-edit"></i> Edit</button>
          ${safeUrl(d.file_url) ? `<a href="${esc(safeUrl(d.file_url))}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm"><i class="fas fa-external-link-alt"></i> Open</a>` : ''}
          <button type="button" class="btn btn-danger btn-sm" style="margin-left:auto" data-action="delete" data-table="resume_docs" data-id="${esc(d.id)}" data-name="${esc(d.title)}"><i class="fas fa-trash"></i></button>
        </div>
      </article>`).join('')}</div>`;
  }

  function renderProfileForm() {
    const p = cache.profile || {};
    contentArea.innerHTML = `
      <div class="profile-panel glass">
        <form id="profile-form" class="admin-form" novalidate>
          <div class="field-row">
            <div class="field">
              <label for="prof-name">Full Name <span aria-hidden="true">*</span></label>
              <input type="text" id="prof-name" name="name" value="${esc(p.name || '')}" required />
            </div>
            <div class="field">
              <label for="prof-title">Headline / Role</label>
              <input type="text" id="prof-title" name="title" value="${esc(p.title || '')}" />
            </div>
          </div>
          <div class="field">
            <label for="prof-desc">Bio / Hero Description</label>
            <textarea id="prof-desc" name="description">${esc(p.description || '')}</textarea>
          </div>
          <div class="field">
            <label for="prof-pic">Profile Picture URL (or upload)</label>
            <div class="upload-row">
              <input type="url" id="prof-pic" name="profile_picture" value="${esc(p.profile_picture || '')}" autocorrect="off" autocapitalize="none" spellcheck="false" />
              <label class="btn btn-ghost btn-sm" style="cursor:pointer">
                <i class="fas fa-upload"></i> Upload
                <input type="file" accept="image/*" class="hidden" data-upload-target="prof-pic" data-upload-folder="profile" />
              </label>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="prof-location">Location</label>
              <input type="text" id="prof-location" name="location" value="${esc(p.location || '')}" />
            </div>
            <div class="field">
              <label for="prof-email">Public Email</label>
              <input type="email" id="prof-email" name="email" value="${esc(p.email || '')}" autocorrect="off" autocapitalize="none" spellcheck="false" />
            </div>
            <div class="field">
              <label for="prof-whatsapp">WhatsApp Number</label>
              <input type="text" id="prof-whatsapp" name="whatsapp" value="${esc(p.whatsapp || '')}" />
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="prof-github">GitHub URL</label>
              <input type="url" id="prof-github" name="github" value="${esc(p.github || '')}" autocorrect="off" autocapitalize="none" spellcheck="false" />
            </div>
            <div class="field">
              <label for="prof-linkedin">LinkedIn URL</label>
              <input type="url" id="prof-linkedin" name="linkedin" value="${esc(p.linkedin || '')}" autocorrect="off" autocapitalize="none" spellcheck="false" />
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="prof-twitter">Twitter / X URL</label>
              <input type="url" id="prof-twitter" name="twitter" value="${esc(p.twitter || '')}" autocorrect="off" autocapitalize="none" spellcheck="false" />
            </div>
            <div class="field">
              <label for="prof-dribbble">Dribbble URL</label>
              <input type="url" id="prof-dribbble" name="dribbble" value="${esc(p.dribbble || '')}" autocorrect="off" autocapitalize="none" spellcheck="false" />
            </div>
            <div class="field">
              <label for="prof-instagram">Instagram URL</label>
              <input type="url" id="prof-instagram" name="instagram" value="${esc(p.instagram || '')}" autocorrect="off" autocapitalize="none" spellcheck="false" />
            </div>
          </div>
          <div>
            <button type="submit" class="btn btn-primary" id="profile-save-btn">
              <i class="fas fa-save"></i> Save Profile to Supabase
            </button>
          </div>
        </form>
      </div>`;

    const profileForm = document.getElementById('profile-form');
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const saveBtn = document.getElementById('profile-save-btn');
      const fd = new FormData(profileForm);
      const payload = Object.fromEntries(fd.entries());
      if (!payload.name || !payload.name.trim()) {
        showToast('Name is required.', 'error');
        return;
      }
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
      try {
        cache.profile = await SB.upsertProfile(payload);
        showToast('Profile saved to Supabase! Now live on your portfolio.');
      } catch (err) {
        showToast(err.message || 'Failed to save profile.', 'error');
      } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fas fa-save"></i> Save Profile to Supabase';
      }
    });
  }

  function renderMessages() {
    const msgsHtml = cache.contact_messages.length
      ? `<div class="message-list">${cache.contact_messages.map(m => {
          const date = m.created_at ? new Date(m.created_at).toLocaleString() : '';
          return `
            <article class="message-card glass ${m.is_read ? '' : 'unread'}">
              <div class="item-card-top">
                <div>
                  <div class="item-title">${esc(m.subject || 'Portfolio Inquiry')}</div>
                  <div class="item-meta">From <strong>${esc(m.name)}</strong> (${esc(m.email)}) &bull; ${esc(date)}</div>
                </div>
                <span class="status-chip ${m.is_read ? 'draft' : 'live'}">${m.is_read ? 'Read' : 'New'}</span>
              </div>
              <div class="message-body">${esc(m.message)}</div>
              <div class="item-actions">
                <a href="mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent('Re: ' + (m.subject || 'Portfolio Inquiry'))}" class="btn btn-primary btn-sm">
                  <i class="fas fa-reply"></i> Reply
                </a>
                <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-read" data-id="${esc(m.id)}" data-read="${m.is_read ? '1' : '0'}">
                  <i class="fas ${m.is_read ? 'fa-envelope' : 'fa-check'}"></i> ${m.is_read ? 'Mark Unread' : 'Mark Read'}
                </button>
                <button type="button" class="btn btn-danger btn-sm" style="margin-left:auto" data-action="delete" data-table="contact_messages" data-id="${esc(m.id)}" data-name="message from ${esc(m.name)}">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </article>`;
        }).join('')}</div>`
      : '<div class="empty-state"><i class="fas fa-inbox"></i><p>No contact messages yet.</p></div>';

    const subsHtml = cache.newsletter_subscribers.length
      ? `<div class="cards-grid">${cache.newsletter_subscribers.map(s => `
          <article class="item-card glass">
            <div class="item-card-top">
              <div>
                <div class="item-title">${esc(s.email)}</div>
                <div class="item-meta">${s.created_at ? new Date(s.created_at).toLocaleDateString() : ''}</div>
              </div>
              <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-table="newsletter_subscribers" data-id="${esc(s.id)}" data-name="${esc(s.email)}">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </article>`).join('')}</div>`
      : '<div class="empty-state"><i class="fas fa-newspaper"></i><p>No newsletter subscribers yet.</p></div>';

    contentArea.innerHTML = `
      <div class="section-split">
        <section>
          <div class="sub-header"><h2>Contact Form Messages (${cache.contact_messages.length})</h2></div>
          ${msgsHtml}
        </section>
        <section>
          <div class="sub-header"><h2>Newsletter Subscribers (${cache.newsletter_subscribers.length})</h2></div>
          ${subsHtml}
        </section>
      </div>`;
  }

  // ── MODAL EDITOR BUILDER ───────────────────────────────────────────────
  function renderFieldControl(f, existing) {
    const rawVal = existing && existing[f.name] !== undefined && existing[f.name] !== null
      ? existing[f.name]
      : (f.default !== undefined ? f.default : '');
    const id = `field-${f.name}`;
    const reqAttr = f.required ? 'required' : '';
    const reqMark = f.required ? ' <span aria-hidden="true">*</span>' : '';

    if (f.type === 'checkbox') {
      return `
        <div class="checkbox-field">
          <input type="checkbox" id="${id}" name="${f.name}" ${rawVal ? 'checked' : ''} />
          <label for="${id}">${esc(f.label)}</label>
        </div>`;
    }

    if (f.type === 'select') {
      return `
        <div class="field">
          <label for="${id}">${esc(f.label)}${reqMark}</label>
          <select id="${id}" name="${f.name}" ${reqAttr}>
            ${f.options.map(opt => `<option value="${esc(opt.value)}" ${String(rawVal) === String(opt.value) ? 'selected' : ''}>${esc(opt.label)}</option>`).join('')}
          </select>
        </div>`;
    }

    if (f.type === 'textarea') {
      return `
        <div class="field">
          <label for="${id}">${esc(f.label)}${reqMark}</label>
          <textarea id="${id}" name="${f.name}" placeholder="${esc(f.placeholder || '')}" ${reqAttr}>${esc(rawVal)}</textarea>
        </div>`;
    }

    if (f.type === 'array') {
      const joined = Array.isArray(rawVal) ? rawVal.join(', ') : String(rawVal || '');
      return `
        <div class="field">
          <label for="${id}">${esc(f.label)}${reqMark}</label>
          <input type="text" id="${id}" name="${f.name}" value="${esc(joined)}" placeholder="${esc(f.placeholder || '')}" ${reqAttr} />
        </div>`;
    }

    if (f.type === 'upload') {
      return `
        <div class="field">
          <label for="${id}">${esc(f.label)}${reqMark}</label>
          <div class="upload-row">
            <input type="url" id="${id}" name="${f.name}" value="${esc(rawVal)}" placeholder="${esc(f.placeholder || '')}" autocorrect="off" autocapitalize="none" spellcheck="false" />
            <label class="btn btn-ghost btn-sm" style="cursor:pointer">
              <i class="fas fa-upload"></i> Upload
              <input type="file" accept="${esc(f.accept || '*/*')}" class="hidden" data-upload-target="${id}" data-upload-folder="${esc(f.folder || 'uploads')}" />
            </label>
          </div>
          <span class="field-hint">Uploads directly to your Supabase Storage <code>portfolio-assets</code> bucket.</span>
        </div>`;
    }

    const extraAttrs = f.type === 'url' ? 'autocorrect="off" autocapitalize="none" spellcheck="false"' : '';
    const minAttr = f.min !== undefined ? `min="${f.min}"` : '';
    const maxAttr = f.max !== undefined ? `max="${f.max}"` : '';
    return `
      <div class="field">
        <label for="${id}">${esc(f.label)}${reqMark}</label>
        <input type="${esc(f.type)}" id="${id}" name="${f.name}" value="${esc(rawVal)}" placeholder="${esc(f.placeholder || '')}" ${minAttr} ${maxAttr} ${extraAttrs} ${reqAttr} />
      </div>`;
  }

  function openEditor(schemaKey, existingId = null) {
    const schema = FORM_SCHEMAS[schemaKey];
    if (!schema) return;
    const existing = existingId ? (cache[schemaKey] || []).find(x => String(x.id) === String(existingId)) : null;

    currentEditorContext = { table: schemaKey, id: existing ? existing.id : null, schemaKey };
    editorTitle.textContent = existing ? `Edit ${schema.singular}` : `Post New ${schema.singular}`;
    editorError.classList.add('hidden');
    editorError.textContent = '';

    editorFields.innerHTML = schema.fields.map(item => {
      if (item.row) {
        return `<div class="field-row">${item.row.map(f => renderFieldControl(f, existing)).join('')}</div>`;
      }
      return renderFieldControl(item, existing);
    }).join('');

    editorDialog.showModal();
    const firstInput = editorFields.querySelector('input, textarea, select');
    if (firstInput) firstInput.focus();
  }

  function flattenFields(schema) {
    const out = [];
    schema.fields.forEach(item => {
      if (item.row) out.push(...item.row);
      else out.push(item);
    });
    return out;
  }

  editorForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentEditorContext) return;

    const schema = FORM_SCHEMAS[currentEditorContext.schemaKey];
    const fields = flattenFields(schema);
    const payload = {};

    for (const f of fields) {
      const input = editorForm.elements[f.name];
      if (!input) continue;

      if (f.type === 'checkbox') {
        payload[f.name] = Boolean(input.checked);
      } else if (f.type === 'number') {
        payload[f.name] = input.value === '' ? (f.default ?? 0) : Number(input.value);
      } else if (f.type === 'array') {
        payload[f.name] = input.value
          .split(',')
          .map(s => s.trim())
          .filter(Boolean);
      } else {
        const val = input.value.trim();
        if (f.required && !val) {
          editorError.textContent = `Please fill in "${f.label}".`;
          editorError.classList.remove('hidden');
          input.focus();
          return;
        }
        payload[f.name] = val || null;
      }
    }

    editorSaveBtn.disabled = true;
    editorSaveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    editorError.classList.add('hidden');

    try {
      if (currentEditorContext.id) {
        await SB.update(currentEditorContext.table, currentEditorContext.id, payload);
        showToast(`${schema.singular} updated in Supabase!`);
      } else {
        await SB.insert(currentEditorContext.table, payload);
        showToast(`${schema.singular} posted to Supabase! Now live on your portfolio.`);
      }
      editorDialog.close();
      await loadAllData();
    } catch (err) {
      console.error('Save error:', err);
      editorError.textContent = err.message || 'Could not save item to Supabase.';
      editorError.classList.remove('hidden');
    } finally {
      editorSaveBtn.disabled = false;
      editorSaveBtn.innerHTML = '<i class="fas fa-save"></i> Save to Supabase';
    }
  });

  editorCloseBtn.addEventListener('click', () => editorDialog.close());
  editorCancelBtn.addEventListener('click', () => editorDialog.close());

  // ── FILE UPLOAD HANDLER (Delegated for both Modal & Profile Form) ──────
  document.addEventListener('change', async (e) => {
    const fileInput = e.target.closest('input[type="file"][data-upload-target]');
    if (!fileInput || !fileInput.files || !fileInput.files[0]) return;

    const targetId = fileInput.dataset.uploadTarget;
    const folder = fileInput.dataset.uploadFolder || 'uploads';
    const urlInput = document.getElementById(targetId);
    const label = fileInput.closest('label');
    const file = fileInput.files[0];

    if (label) label.style.opacity = '0.6';
    showToast(`Uploading ${file.name} to Supabase Storage...`);

    try {
      const publicUrl = await SB.uploadFile(folder, file);
      if (urlInput) urlInput.value = publicUrl;
      showToast('File uploaded! Click Save to publish.');
    } catch (err) {
      console.error('Upload error:', err);
      showToast(err.message || 'Upload failed. Check Storage bucket policies.', 'error');
    } finally {
      if (label) label.style.opacity = '1';
      fileInput.value = '';
    }
  });

  // ── DELEGATED ACTION CLICKS IN CONTENT AREA ────────────────────────────
  contentArea.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'create') {
      openEditor(btn.dataset.schema);
      return;
    }

    if (action === 'edit') {
      openEditor(btn.dataset.schema, btn.dataset.id);
      return;
    }

    if (action === 'delete') {
      const ok = await confirmDelete(btn.dataset.name || 'this item');
      if (!ok) return;
      try {
        await SB.remove(btn.dataset.table, btn.dataset.id);
        showToast('Deleted from Supabase.');
        await loadAllData();
      } catch (err) {
        showToast(err.message || 'Delete failed.', 'error');
      }
      return;
    }

    if (action === 'toggle-pub') {
      const nextState = btn.dataset.published !== '1';
      try {
        await SB.update(btn.dataset.table, btn.dataset.id, { published: nextState });
        showToast(nextState ? 'Published to live portfolio!' : 'Moved to draft (hidden from portfolio).');
        await loadAllData();
      } catch (err) {
        showToast(err.message || 'Update failed.', 'error');
      }
      return;
    }

    if (action === 'toggle-read') {
      const nextRead = btn.dataset.read !== '1';
      try {
        await SB.update('contact_messages', btn.dataset.id, { is_read: nextRead });
        await loadAllData();
      } catch (err) {
        showToast(err.message || 'Could not update message.', 'error');
      }
    }
  });

  // ── NAVIGATION & TOPBAR EVENTS ─────────────────────────────────────────
  navItems.forEach(btn => {
    btn.addEventListener('click', () => {
      activeSection = btn.dataset.section;
      sidebar.classList.remove('open');
      renderSection();
    });
  });

  primaryAddBtn.addEventListener('click', () => {
    const meta = SECTIONS[activeSection];
    if (meta && meta.table && FORM_SCHEMAS[meta.table]) {
      openEditor(meta.table);
    }
  });

  if (openSidebarBtn) openSidebarBtn.addEventListener('click', () => sidebar.classList.add('open'));
  if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', () => sidebar.classList.remove('open'));

  // ── SETUP & AUTH EVENTS ────────────────────────────────────────────────
  setupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    setupError.classList.add('hidden');
    const url = setupForm.elements.url.value.trim();
    const anonKey = setupForm.elements.anonKey.value.trim();

    if (!url.startsWith('https://') || !url.includes('.supabase.co')) {
      setupError.textContent = 'Please enter a valid Supabase Project URL (e.g., https://xyz.supabase.co).';
      setupError.classList.remove('hidden');
      setupForm.elements.url.focus();
      return;
    }
    if (anonKey.length < 20) {
      setupError.textContent = 'Please enter your full Supabase anon (publishable) key.';
      setupError.classList.remove('hidden');
      setupForm.elements.anonKey.focus();
      return;
    }

    SB.saveRuntimeConfig(url, anonKey);
    showToast('Supabase keys saved! Please sign in.');
    bootstrap();
  });

  changeConnectionBtn.addEventListener('click', () => {
    const cfg = SB.getConfig();
    if (cfg.url && !cfg.url.includes('YOUR_SUPABASE')) setupForm.elements.url.value = cfg.url;
    if (cfg.anonKey && !cfg.anonKey.includes('YOUR_SUPABASE')) setupForm.elements.anonKey.value = cfg.anonKey;
    showView('setup');
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');
    const email = loginForm.elements.email.value.trim();
    const password = loginForm.elements.password.value;

    if (!email || !password) {
      loginError.textContent = 'Please enter both your admin email and password.';
      loginError.classList.remove('hidden');
      return;
    }

    loginSubmitBtn.disabled = true;
    loginSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';

    try {
      const data = await SB.signIn(email, password);
      adminUserEmail.textContent = data.user?.email || email;
      showView('dashboard');
      await loadAllData();
      showToast('Signed in to Supabase!');
    } catch (err) {
      loginError.textContent = err.message || 'Invalid email or password.';
      loginError.classList.remove('hidden');
    } finally {
      loginSubmitBtn.disabled = false;
      loginSubmitBtn.innerHTML = '<i class="fas fa-lock"></i> Sign In';
    }
  });

  logoutBtn.addEventListener('click', async () => {
    try {
      await SB.signOut();
      showView('login');
      showToast('Signed out.');
    } catch (err) {
      showToast(err.message || 'Sign out failed.', 'error');
    }
  });

  // ── BOOTSTRAP ──────────────────────────────────────────────────────────
  async function bootstrap() {
    if (!SB.isConfigured()) {
      showView('setup');
      return;
    }

    try {
      const session = await SB.getSession();
      if (session && session.user) {
        adminUserEmail.textContent = session.user.email || 'Admin';
        showView('dashboard');
        await loadAllData();
      } else {
        showView('login');
      }
    } catch (err) {
      console.error('Auth session check failed:', err);
      showView('login');
    }
  }

  bootstrap();
})();
