// =============================================================================
// SUPABASE CLIENT WRAPPER (Portfolio Frontend + Admin Dashboard)
// =============================================================================
// Requires the Supabase JS v2 CDN script to be loaded before this file:
//   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
// =============================================================================

(function () {
  const RUNTIME_STORAGE_KEY = 'portfolio_supabase_runtime_config';
  let clientInstance = null;

  function getRuntimeConfig() {
    try {
      const raw = localStorage.getItem(RUNTIME_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.url && parsed.anonKey) return parsed;
    } catch (_) {
      // Ignore storage errors
    }
    return null;
  }

  function normalizeUrl(rawUrl) {
    return String(rawUrl || '')
      .trim()
      .replace(/\/rest\/v1\/?$/i, '')
      .replace(/\/+$/, '');
  }

  function getConfig() {
    const base = window.SUPABASE_CONFIG || {};
    const runtime = getRuntimeConfig();
    const hasBaseUrl = typeof base.url === 'string' && base.url.startsWith('https://') && !base.url.includes('YOUR_SUPABASE');
    const hasBaseKey = typeof base.anonKey === 'string' && base.anonKey.length > 20 && !base.anonKey.includes('YOUR_SUPABASE');

    if (hasBaseUrl && hasBaseKey) {
      return {
        url: normalizeUrl(base.url),
        anonKey: base.anonKey.trim(),
        storageBucket: base.storageBucket || 'portfolio-assets',
        source: 'file',
      };
    }

    if (runtime) {
      return {
        url: normalizeUrl(runtime.url),
        anonKey: String(runtime.anonKey).trim(),
        storageBucket: base.storageBucket || 'portfolio-assets',
        source: 'localStorage',
      };
    }

    return {
      url: base.url || '',
      anonKey: base.anonKey || '',
      storageBucket: base.storageBucket || 'portfolio-assets',
      source: 'none',
    };
  }

  function isConfigured() {
    const cfg = getConfig();
    return Boolean(
      cfg.url &&
      cfg.url.startsWith('https://') &&
      !cfg.url.includes('YOUR_SUPABASE') &&
      cfg.anonKey &&
      cfg.anonKey.length > 20 &&
      !cfg.anonKey.includes('YOUR_SUPABASE')
    );
  }

  function saveRuntimeConfig(url, anonKey) {
    const cleaned = {
      url: String(url || '').trim().replace(/\/+$/, ''),
      anonKey: String(anonKey || '').trim(),
    };
    localStorage.setItem(RUNTIME_STORAGE_KEY, JSON.stringify(cleaned));
    clientInstance = null;
    return getConfig();
  }

  function clearRuntimeConfig() {
    localStorage.removeItem(RUNTIME_STORAGE_KEY);
    clientInstance = null;
  }

  function getClient() {
    if (!isConfigured()) return null;
    if (clientInstance) return clientInstance;
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      throw new Error('Supabase JS SDK failed to load. Check your internet connection or CDN script tag.');
    }
    const cfg = getConfig();
    clientInstance = window.supabase.createClient(cfg.url, cfg.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
    return clientInstance;
  }

  // ── HTML & URL SANITIZATION HELPERS ────────────────────────────────────
  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(value) {
    if (!value) return '';
    const trimmed = String(value).trim();
    if (/^(https?:\/\/|mailto:|tel:|\/|assets\/)/i.test(trimmed)) {
      return trimmed;
    }
    return '';
  }

  // ── PUBLIC PORTFOLIO DATA FETCH ────────────────────────────────────────
  async function fetchAllPortfolioData() {
    const sb = getClient();
    if (!sb) return null;

    const [
      profileRes,
      projectsRes,
      mobileAppsRes,
      skillsRes,
      skillBarsRes,
      servicesRes,
      experiencesRes,
      testimonialsRes,
      resumesRes,
    ] = await Promise.all([
      sb.from('profile').select('*').eq('id', 1).maybeSingle(),
      sb.from('projects').select('*').eq('published', true).order('sort_order', { ascending: true }).order('created_at', { ascending: false }),
      sb.from('mobile_apps').select('*').eq('published', true).order('sort_order', { ascending: true }).order('created_at', { ascending: false }),
      sb.from('skills').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true }),
      sb.from('skill_bars').select('*').order('sort_order', { ascending: true }).order('pct', { ascending: false }),
      sb.from('services').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true }),
      sb.from('experiences').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false }),
      sb.from('testimonials').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false }),
      sb.from('resume_docs').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true }),
    ]);

    const firstError = [
      profileRes, projectsRes, mobileAppsRes, skillsRes, skillBarsRes,
      servicesRes, experiencesRes, testimonialsRes, resumesRes,
    ].find(r => r.error)?.error;

    if (firstError) {
      throw firstError;
    }

    return {
      profile: profileRes.data || null,
      projects: projectsRes.data || [],
      mobileApps: mobileAppsRes.data || [],
      skills: skillsRes.data || [],
      skillBars: skillBarsRes.data || [],
      services: servicesRes.data || [],
      experiences: experiencesRes.data || [],
      testimonials: testimonialsRes.data || [],
      resumes: resumesRes.data || [],
    };
  }

  // ── PUBLIC SUBMISSIONS (Contact Form & Newsletter) ─────────────────────
  async function submitContactMessage({ name, email, subject, message }) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not configured.');
    const { error } = await sb.from('contact_messages').insert([{
      name: String(name || '').trim(),
      email: String(email || '').trim(),
      subject: String(subject || '').trim() || null,
      message: String(message || '').trim(),
    }]);
    if (error) throw error;
    return true;
  }

  async function subscribeNewsletter(email) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not configured.');
    const { error } = await sb.from('newsletter_subscribers').insert([{
      email: String(email || '').trim().toLowerCase(),
    }]);
    // Ignore duplicate email unique violation (23505) so visitor sees friendly success
    if (error && error.code !== '23505') throw error;
    return true;
  }

  // ── AUTH HELPERS (Admin Dashboard) ─────────────────────────────────────
  async function signIn(email, password) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not configured.');
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    const sb = getClient();
    if (!sb) return;
    const { error } = await sb.auth.signOut();
    if (error) throw error;
  }

  async function getSession() {
    const sb = getClient();
    if (!sb) return null;
    const { data, error } = await sb.auth.getSession();
    if (error) throw error;
    return data.session;
  }

  function onAuthStateChange(callback) {
    const sb = getClient();
    if (!sb) return { data: { subscription: { unsubscribe() {} } } };
    return sb.auth.onAuthStateChange(callback);
  }

  // ── ADMIN CRUD HELPERS ─────────────────────────────────────────────────
  async function list(table, orderColumn = 'sort_order', ascending = true) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not configured.');
    let query = sb.from(table).select('*');
    if (orderColumn) {
      query = query.order(orderColumn, { ascending });
    }
    if (orderColumn !== 'created_at' && table !== 'profile') {
      query = query.order('created_at', { ascending: false });
    }
    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }

  async function insert(table, payload) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not configured.');
    const { data, error } = await sb.from(table).insert([payload]).select().single();
    if (error) throw error;
    return data;
  }

  async function update(table, id, payload) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not configured.');
    const { data, error } = await sb.from(table).update(payload).eq('id', id).select().single();
    if (error) throw error;
    return data;
  }

  async function remove(table, id) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not configured.');
    const { error } = await sb.from(table).delete().eq('id', id);
    if (error) throw error;
    return true;
  }

  async function upsertProfile(payload) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not configured.');
    const { data, error } = await sb
      .from('profile')
      .upsert([{ id: 1, ...payload }], { onConflict: 'id' })
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  // ── STORAGE UPLOAD HELPER ──────────────────────────────────────────────
  async function uploadFile(folder, file) {
    const sb = getClient();
    if (!sb) throw new Error('Supabase is not configured.');
    const cfg = getConfig();
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const path = `${folder}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await sb.storage
      .from(cfg.storageBucket)
      .upload(path, file, { cacheControl: '3600', upsert: false });

    if (uploadError) throw uploadError;

    const { data } = sb.storage.from(cfg.storageBucket).getPublicUrl(path);
    return data.publicUrl;
  }

  window.PortfolioSupabase = {
    getConfig,
    isConfigured,
    saveRuntimeConfig,
    clearRuntimeConfig,
    getClient,
    escapeHtml,
    safeUrl,
    fetchAllPortfolioData,
    submitContactMessage,
    subscribeNewsletter,
    signIn,
    signOut,
    getSession,
    onAuthStateChange,
    list,
    insert,
    update,
    remove,
    upsertProfile,
    uploadFile,
  };
})();
