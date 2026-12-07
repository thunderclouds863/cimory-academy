// Kotak "Akun Demo" untuk instance demo portfolio. File ini hanya disalin ke build demo.
(function () {
  var TOKEN_KEY = 'csa_token';
  if (TOKEN_KEY && localStorage.getItem(TOKEN_KEY)) return; // sudah login

  var accounts = [
    { role: 'Peserta', email: 'demo@cimory.com', password: 'demo123' },
    { role: 'Admin', email: 'admin@demo.local', password: 'demo123' }
  ];

  function injectStyles() {
    if (document.getElementById('demo-akun-style')) return;
    var style = document.createElement('style');
    style.id = 'demo-akun-style';
    style.textContent =
      '#demo-akun{position:fixed;right:16px;bottom:16px;z-index:99999;width:min(360px,calc(100vw - 32px));' +
      'background:#14173A;border:1px solid rgba(255,200,61,.45);border-radius:16px;' +
      'box-shadow:0 14px 36px rgba(0,0,0,.55);padding:14px 16px;' +
      'font:13px/1.45 "Plus Jakarta Sans",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#EEF0FF;text-align:left}' +
      '#demo-akun .da-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:10px}' +
      '#demo-akun .da-title{font-weight:800;font-size:14px;color:#FFC83D;display:block}' +
      '#demo-akun .da-sub{font-size:11.5px;color:#9aa0c9;display:block;margin-top:2px}' +
      '#demo-akun .da-close{border:0;background:rgba(255,255,255,.08);color:#EEF0FF;width:26px;height:26px;' +
      'border-radius:8px;font-size:16px;line-height:1;cursor:pointer;flex-shrink:0;display:grid;place-items:center}' +
      '#demo-akun .da-close:hover{background:rgba(255,255,255,.16)}' +
      '#demo-akun .da-list{display:flex;flex-direction:column;gap:8px}' +
      '#demo-akun .da-item{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;' +
      'padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:#1b1f47;' +
      'color:#EEF0FF;cursor:pointer;text-align:left;transition:background .15s ease,border-color .15s ease,transform .08s ease}' +
      '#demo-akun .da-item:hover{background:#232a63;border-color:#FFC83D}' +
      '#demo-akun .da-item:active{transform:scale(.99)}' +
      '#demo-akun .da-meta{min-width:0;flex:1}' +
      '#demo-akun .da-role{display:inline-block;font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;' +
      'padding:2px 7px;border-radius:999px;background:rgba(255,200,61,.16);color:#FFC83D;margin-bottom:4px}' +
      '#demo-akun .da-cred{font-size:12px;color:#EEF0FF;word-break:break-all;font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace}' +
      '#demo-akun .da-pass{color:#9aa0c9;margin-left:6px}' +
      '#demo-akun .da-go{font-size:12px;font-weight:700;color:#FFC83D;white-space:nowrap}' +
      '#demo-akun .da-foot{margin-top:9px;font-size:11.5px;color:#9aa0c9;text-align:center}';
    document.head.appendChild(style);
  }

  function quickLogin(acc) {
    var forgotForm = document.getElementById('forgotForm');
    var loginForm = document.getElementById('loginForm');
    if (forgotForm && loginForm) {
      forgotForm.style.display = 'none';
      loginForm.style.display = 'block';
    }
    var emailEl = document.getElementById('email');
    var pwEl = document.getElementById('pw');
    var btn = document.getElementById('signInBtn');
    if (emailEl && pwEl) {
      emailEl.value = acc.email;
      pwEl.value = acc.password;
      emailEl.dispatchEvent(new Event('input', { bubbles: true }));
      pwEl.dispatchEvent(new Event('input', { bubbles: true }));
      if (btn && !btn.disabled) btn.click();
    }
  }

  function show() {
    if (document.getElementById('demo-akun')) return;
    if (TOKEN_KEY && localStorage.getItem(TOKEN_KEY)) return;
    injectStyles();

    var box = document.createElement('div');
    box.id = 'demo-akun';

    var listHtml = accounts.map(function (a, idx) {
      return '<button type="button" class="da-item" data-idx="' + idx + '">' +
        '<span class="da-meta">' +
          '<span class="da-role">' + a.role + '</span>' +
          '<div class="da-cred">' + a.email + '<span class="da-pass">/ ' + a.password + '</span></div>' +
        '</span>' +
        '<span class="da-go">Masuk &rarr;</span>' +
      '</button>';
    }).join('');

    box.innerHTML =
      '<div class="da-head">' +
        '<div>' +
          '<span class="da-title">Akun Demo</span>' +
          '<span class="da-sub">Data contoh &middot; reset otomatis tiap minggu</span>' +
        '</div>' +
        '<button type="button" class="da-close" aria-label="Tutup">&times;</button>' +
      '</div>' +
      '<div class="da-list">' + listHtml + '</div>' +
      '<div class="da-foot">Klik akun di atas untuk langsung masuk</div>';

    box.querySelector('.da-close').onclick = function () { box.remove(); };
    box.querySelectorAll('.da-item').forEach(function (item) {
      item.addEventListener('click', function () {
        var idx = Number(item.getAttribute('data-idx'));
        if (accounts[idx]) quickLogin(accounts[idx]);
      });
    });

    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  else show();
})();
