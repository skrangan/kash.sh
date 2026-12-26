(function () {
  const scriptEl = document.currentScript;
  const appName = (scriptEl && scriptEl.getAttribute('data-app')) || 'app';
  const appTitle = (scriptEl && scriptEl.getAttribute('data-title')) || 'kash.sh Member App';
  const targetSelector = (scriptEl && scriptEl.getAttribute('data-target')) || '#root';
  const TOKEN_KEY = 'hukum2_token';

  const css = `
    .kash-auth-bar {
      position: sticky; top: 0; z-index: 9998;
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 16px;
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(15, 23, 42, 0.09);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a; font-size: 12px;
    }
    .kash-auth-bar a { color: #475569; text-decoration: none; font-weight: 600; }
    .kash-auth-bar a:hover { color: #2563eb; }
    .kash-auth-user { display: none; align-items: center; gap: 10px; }
    .kash-auth-user.visible { display: flex; }
    .kash-auth-pill {
      padding: 3px 10px; border-radius: 9999px;
      background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-weight: 700;
    }
    .kash-auth-signout {
      border: 1px solid #cbd5e1; background: #fff; color: #334155;
      padding: 3px 10px; border-radius: 9999px; font-size: 11px; font-weight: 600; cursor: pointer;
    }
    .kash-auth-signout:hover { background: #f1f5f9; }
    .kash-auth-blurred { filter: blur(8px); pointer-events: none; user-select: none; }
    .kash-auth-overlay {
      position: fixed; inset: 0; z-index: 10000;
      display: none; align-items: center; justify-content: center;
      background: rgba(15, 23, 42, 0.72);
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .kash-auth-overlay.open { display: flex; }
    .kash-auth-card {
      width: 100%; max-width: 420px; background: #ffffff; color: #0f172a;
      border-radius: 20px; border: 1px solid #e2e8f0;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
      padding: 24px; box-sizing: border-box;
    }
    .kash-auth-head {
      display: flex; align-items: flex-start; justify-content: space-between;
      border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; margin-bottom: 12px;
    }
    .kash-auth-eyebrow {
      font-size: 10px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: #2563eb; display: block;
    }
    .kash-auth-title { margin: 2px 0 0; font-size: 19px; font-weight: 800; color: #0f172a; }
    .kash-auth-desc { margin: 0 0 14px; font-size: 12px; line-height: 1.5; color: #475569; }
    .kash-auth-tabs {
      display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
      background: #f1f5f9; padding: 4px; border-radius: 12px; margin-bottom: 14px;
    }
    .kash-auth-tab {
      padding: 8px 10px; border: none; border-radius: 9px; font-size: 12px; font-weight: 700;
      cursor: pointer; background: transparent; color: #475569; transition: all 0.15s;
    }
    .kash-auth-tab.active { background: #2563eb; color: #ffffff; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15); }
    .kash-auth-alert {
      display: none; padding: 10px 12px; border-radius: 10px; font-size: 12px; font-weight: 500; margin-bottom: 12px;
    }
    .kash-auth-alert.err { display: block; background: #fff1f2; border: 1px solid #fecdd3; color: #be123c; }
    .kash-auth-alert.info { display: block; background: #eff6ff; border: 1px solid #bfdbfe; color: #1e40af; }
    .kash-auth-field { margin-bottom: 12px; }
    .kash-auth-label-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
    .kash-auth-label {
      display: block; font-size: 11px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: #64748b;
    }
    .kash-auth-link-btn {
      border: none; background: none; padding: 0; color: #2563eb; font-size: 11px; font-weight: 600; cursor: pointer;
    }
    .kash-auth-link-btn:hover { text-decoration: underline; }
    .kash-auth-input {
      width: 100%; box-sizing: border-box; padding: 9px 12px; font-size: 14px;
      border: 1px solid #cbd5e1; border-radius: 11px; outline: none; background: #fff; color: #0f172a;
    }
    .kash-auth-input:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15); }
    .kash-auth-submit {
      width: 100%; padding: 11px 14px; border: none; border-radius: 11px;
      background: #2563eb; color: #fff; font-size: 14px; font-weight: 700; cursor: pointer;
      transition: background 0.15s;
    }
    .kash-auth-submit:hover { background: #1d4ed8; }
    .kash-auth-submit:disabled { opacity: 0.6; cursor: not-allowed; }
    .kash-auth-optin {
      margin: 0 0 12px; padding: 10px 12px; border-radius: 11px;
      background: #f8fafc; border: 1px solid #e2e8f0;
    }
    .kash-auth-optin-label {
      display: flex; align-items: flex-start; gap: 8px; cursor: pointer;
      font-size: 12px; font-weight: 600; color: #0f172a; line-height: 1.4;
    }
    .kash-auth-optin-label input[type="checkbox"] {
      margin-top: 2px; width: 15px; height: 15px; accent-color: #2563eb; cursor: pointer; flex-shrink: 0;
    }
    .kash-auth-privacy {
      margin: 5px 0 0 23px; font-size: 11px; line-height: 1.45; color: #64748b;
    }
    .kash-hidden { display: none !important; }
  `;

  function init() {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    const bar = document.createElement('div');
    bar.className = 'kash-auth-bar';
    const homeLink = document.createElement('a');
    homeLink.href = '/';
    homeLink.textContent = '← kash.sh';
    const barRight = document.createElement('div');
    barRight.className = 'kash-auth-user';
    const userPill = document.createElement('span');
    userPill.className = 'kash-auth-pill';
    const signOutBtn = document.createElement('button');
    signOutBtn.type = 'button';
    signOutBtn.className = 'kash-auth-signout';
    signOutBtn.textContent = 'Sign Out';
    barRight.appendChild(userPill);
    barRight.appendChild(signOutBtn);
    bar.appendChild(homeLink);
    bar.appendChild(barRight);
    document.body.insertBefore(bar, document.body.firstChild);

    const overlay = document.createElement('div');
    overlay.className = 'kash-auth-overlay';
    overlay.innerHTML = `
      <div class="kash-auth-card" role="dialog" aria-modal="true">
        <div class="kash-auth-head">
          <div>
            <span class="kash-auth-eyebrow">kash.sh Member Access</span>
            <h2 class="kash-auth-title"></h2>
          </div>
          <a href="/" style="font-size:12px;font-weight:600;color:#64748b;text-decoration:none;">← kash.sh</a>
        </div>
        <p class="kash-auth-desc">
          Sign in or create a free <b>kash.sh</b> account (shared across HUKUM 2, Stock Analyzer, Mortgage Calculator, and Interval Timer). Signup is only here to thwart robots and keep this humans-only — everything runs free as an after-work hobby with zero ads and zero donations.
        </p>
        <div class="kash-auth-tabs">
          <button type="button" data-kash-tab="login" class="kash-auth-tab active">Sign In</button>
          <button type="button" data-kash-tab="register" class="kash-auth-tab">Create Account</button>
        </div>
        <div data-kash-err class="kash-auth-alert err kash-hidden"></div>
        <div data-kash-info class="kash-auth-alert info kash-hidden"></div>
        <form data-kash-form>
          <div class="kash-auth-field kash-hidden" data-kash-name-row>
            <label class="kash-auth-label" style="margin-bottom:4px;">Display Name</label>
            <input data-kash-name type="text" placeholder="e.g. Kash" class="kash-auth-input" />
          </div>
          <div class="kash-auth-field">
            <label class="kash-auth-label" style="margin-bottom:4px;">Email</label>
            <input data-kash-email type="email" required placeholder="you@domain.com" class="kash-auth-input" />
          </div>
          <div class="kash-auth-field" data-kash-pass-row>
            <div class="kash-auth-label-row">
              <label class="kash-auth-label">Passcode (min 4 chars)</label>
              <button type="button" data-kash-forgot class="kash-auth-link-btn">Forgot passcode?</button>
            </div>
            <input data-kash-pass type="password" required minlength="4" placeholder="••••••••" class="kash-auth-input" />
          </div>
          <div class="kash-auth-optin kash-hidden" data-kash-optin-row>
            <label class="kash-auth-optin-label">
              <input data-kash-optin type="checkbox" />
              <span>Email me about new games and new levels</span>
            </label>
            <p class="kash-auth-privacy">
              Optional. Emails are only for new game and level announcements, never sold or shared, and you can unsubscribe anytime via the link in every email.
            </p>
          </div>
          <div class="kash-hidden" data-kash-reset-row>
            <div class="kash-auth-field">
              <label class="kash-auth-label" style="margin-bottom:4px;">6-Digit Reset Code</label>
              <input data-kash-code type="text" inputmode="numeric" maxlength="6" placeholder="123456" class="kash-auth-input" style="font-family:monospace;letter-spacing:0.2em;" />
            </div>
            <div class="kash-auth-field">
              <label class="kash-auth-label" style="margin-bottom:4px;">New Passcode (min 4 chars)</label>
              <input data-kash-newpass type="password" minlength="4" placeholder="••••••••" class="kash-auth-input" />
            </div>
          </div>
          <button data-kash-submit type="submit" class="kash-auth-submit">Sign In &amp; Open</button>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('.kash-auth-title').textContent = appTitle;

    const targetEl = document.querySelector(targetSelector);
    const loginTabBtn = overlay.querySelector('[data-kash-tab="login"]');
    const regTabBtn = overlay.querySelector('[data-kash-tab="register"]');
    const forgotBtn = overlay.querySelector('[data-kash-forgot]');
    const errBox = overlay.querySelector('[data-kash-err]');
    const infoBox = overlay.querySelector('[data-kash-info]');
    const form = overlay.querySelector('[data-kash-form]');
    const nameRow = overlay.querySelector('[data-kash-name-row]');
    const nameInput = overlay.querySelector('[data-kash-name]');
    const emailInput = overlay.querySelector('[data-kash-email]');
    const passRow = overlay.querySelector('[data-kash-pass-row]');
    const passInput = overlay.querySelector('[data-kash-pass]');
    const optInRow = overlay.querySelector('[data-kash-optin-row]');
    const optInCheckbox = overlay.querySelector('[data-kash-optin]');
    const resetRow = overlay.querySelector('[data-kash-reset-row]');
    const codeInput = overlay.querySelector('[data-kash-code]');
    const newPassInput = overlay.querySelector('[data-kash-newpass]');
    const submitBtn = overlay.querySelector('[data-kash-submit]');

    let mode = 'login';

    function setAlert(box, msg, cls) {
      if (!msg) {
        box.className = 'kash-auth-alert kash-hidden';
        box.textContent = '';
      } else {
        box.className = 'kash-auth-alert ' + cls;
        box.textContent = msg;
      }
    }

    function switchMode(nextMode) {
      mode = nextMode;
      setAlert(errBox, '', 'err');
      setAlert(infoBox, '', 'info');
      loginTabBtn.classList.toggle('active', mode === 'login');
      regTabBtn.classList.toggle('active', mode === 'register');

      nameRow.classList.toggle('kash-hidden', mode !== 'register');
      optInRow.classList.toggle('kash-hidden', mode !== 'register');
      if (mode !== 'register') {
        optInCheckbox.checked = false;
      }
      passRow.classList.toggle('kash-hidden', mode === 'forgot_request' || mode === 'forgot_verify');
      passInput.required = mode === 'login' || mode === 'register';
      resetRow.classList.toggle('kash-hidden', mode !== 'forgot_verify');
      codeInput.required = mode === 'forgot_verify';
      newPassInput.required = mode === 'forgot_verify';
      forgotBtn.classList.toggle('kash-hidden', mode !== 'login');

      if (mode === 'register') submitBtn.textContent = 'Create kash.sh Account & Open';
      else if (mode === 'forgot_request') submitBtn.textContent = 'Send 6-Digit Reset Code';
      else if (mode === 'forgot_verify') submitBtn.textContent = 'Reset Passcode & Sign In';
      else submitBtn.textContent = 'Sign In & Open';
    }

    function lock(msg) {
      if (targetEl) targetEl.classList.add('kash-auth-blurred');
      barRight.classList.remove('visible');
      overlay.classList.add('open');
      if (msg) setAlert(errBox, msg, 'err');
    }

    function unlock(profile) {
      if (targetEl) targetEl.classList.remove('kash-auth-blurred');
      overlay.classList.remove('open');
      userPill.textContent = (profile && (profile.display_name || profile.email)) || 'Member';
      barRight.classList.add('visible');
      setAlert(errBox, '', 'err');
      setAlert(infoBox, '', 'info');
    }

    loginTabBtn.addEventListener('click', function () { switchMode('login'); });
    regTabBtn.addEventListener('click', function () { switchMode('register'); });
    forgotBtn.addEventListener('click', function () { switchMode('forgot_request'); });
    signOutBtn.addEventListener('click', function () {
      localStorage.removeItem(TOKEN_KEY);
      switchMode('login');
      lock('Signed out. Sign back in to continue.');
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      setAlert(errBox, '', 'err');
      const email = emailInput.value.trim();
      const password = passInput.value;
      const displayName = nameInput.value.trim();
      const code = codeInput.value.trim();
      const newPassword = newPassInput.value;

      submitBtn.disabled = true;
      try {
        if (mode === 'forgot_request') {
          const res = await fetch('/api/auth/forgot-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, sourceApp: appName })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Unable to request reset code');
          switchMode('forgot_verify');
          setAlert(infoBox, data.message || 'Enter your 6-digit reset code.', 'info');
          return;
        }

        if (mode === 'forgot_verify') {
          const res = await fetch('/api/auth/reset-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, code, newPassword, sourceApp: appName })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Unable to reset passcode');
          localStorage.setItem(TOKEN_KEY, data.token);
          unlock(data.profile);
          return;
        }

        const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
        const payload = mode === 'register'
          ? {
              email,
              password,
              displayName,
              sourceApp: appName,
              outreachConsent: Boolean(optInCheckbox.checked),
              outreachSource: appName + '_signup'
            }
          : { email, password, sourceApp: appName };

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Authentication failed');
        optInCheckbox.checked = false;
        localStorage.setItem(TOKEN_KEY, data.token);
        unlock(data.profile);
      } catch (err) {
        setAlert(errBox, (err && err.message) || 'Authentication failed', 'err');
      } finally {
        submitBtn.disabled = false;
      }
    });

    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        app: appName,
        eventType: 'page_view',
        path: window.location.pathname,
        referrer: document.referrer || null
      })
    }).catch(function () {});

    const existingToken = localStorage.getItem(TOKEN_KEY);
    if (!existingToken) {
      lock();
      return;
    }
    lock();
    fetch('/api/auth/me', { headers: { Authorization: 'Bearer ' + existingToken } })
      .then(function (r) { if (!r.ok) throw new Error('Invalid session'); return r.json(); })
      .then(function (data) { unlock(data.profile); })
      .catch(function () {
        localStorage.removeItem(TOKEN_KEY);
        lock('Session expired. Please sign in again.');
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
