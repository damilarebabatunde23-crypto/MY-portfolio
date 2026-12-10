// CONTACT FORM & NEWSLETTER (Connected to Supabase)
(function () {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');

  if (form) {
    // Create inline error banner if not already present
    let errorBanner = document.getElementById('form-error');
    if (!errorBanner) {
      errorBanner = document.createElement('div');
      errorBanner.id = 'form-error';
      errorBanner.setAttribute('role', 'alert');
      errorBanner.setAttribute('aria-live', 'polite');
      errorBanner.style.cssText = 'display:none;margin-top:12px;padding:12px 14px;border-radius:10px;background:rgba(239,68,68,0.14);border:1px solid rgba(239,68,68,0.4);color:#fca5a5;font-size:0.9rem;';
      form.appendChild(errorBanner);
    }

    const showError = (msg) => {
      errorBanner.textContent = msg;
      errorBanner.style.display = 'block';
    };
    const clearError = () => {
      errorBanner.textContent = '';
      errorBanner.style.display = 'none';
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearError();

      const name = (form.elements.name?.value || '').trim();
      const email = (form.elements.email?.value || '').trim();
      const subject = (form.elements.subject?.value || '').trim();
      const message = (form.elements.message?.value || '').trim();

      if (!name || !email || !message) {
        showError('Please fill in your name, email address, and message.');
        const firstEmpty = !name ? form.elements.name : (!email ? form.elements.email : form.elements.message);
        if (firstEmpty) firstEmpty.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Please enter a valid email address.');
        form.elements.email?.focus();
        return;
      }

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      try {
        if (window.PortfolioSupabase && window.PortfolioSupabase.isConfigured()) {
          await window.PortfolioSupabase.submitContactMessage({ name, email, subject, message });
        } else {
          // Demo mode fallback when Supabase credentials have not been added yet
          await new Promise((resolve) => setTimeout(resolve, 600));
          console.info('[Contact Form] Supabase not configured yet — message not persisted.');
        }

        form.reset();
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 5000);
      } catch (err) {
        console.error('Contact form submission error:', err);
        showError(err.message || 'Could not send message right now. Please try again or reach out via email.');
      } finally {
        submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
        submitBtn.disabled = false;
      }
    });
  }

  // Newsletter subscription
  const newsletter = document.getElementById('newsletter-form');
  if (newsletter) {
    newsletter.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = newsletter.querySelector('input[type="email"]');
      const btn = newsletter.querySelector('button[type="submit"]');
      const email = (emailInput?.value || '').trim();
      if (!email) return;

      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Saving...';
      }

      try {
        if (window.PortfolioSupabase && window.PortfolioSupabase.isConfigured()) {
          await window.PortfolioSupabase.subscribeNewsletter(email);
        }
        newsletter.innerHTML = '<p style="color:var(--primary-light);font-size:0.88rem;">✓ Subscribed! Thank you.</p>';
      } catch (err) {
        console.error('Newsletter subscription error:', err);
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Subscribe';
        }
      }
    });
  }
})();
