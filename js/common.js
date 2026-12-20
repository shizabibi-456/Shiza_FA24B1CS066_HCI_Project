/* =====================================================================
   common.js - helper functions shared by every page of Talash
   ===================================================================== */

function $(selector, root) { return (root || document).querySelector(selector); }
function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

/* Stops text typed by users from being read as HTML */
function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* ---------- Saving and loading (localStorage) ---------- */
function readJSON(key, fallback) {
  try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}
function getItems() { return readJSON(STORAGE.items, []); }
function saveItems(list) { writeJSON(STORAGE.items, list); }
function getClaims() { return readJSON(STORAGE.claims, []); }
function saveClaims(list) { writeJSON(STORAGE.claims, list); }
function getUsers() { return readJSON(STORAGE.users, []); }
function saveUsers(list) { writeJSON(STORAGE.users, list); }
function getItem(id) { return getItems().filter(function (i) { return i.id === id; })[0] || null; }
function uid(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function getParam(name) { return new URLSearchParams(location.search).get(name); }

/* ---------- Login session ---------- */
function currentUser() { return readJSON(STORAGE.session, null); }
function startSession(user) { writeJSON(STORAGE.session, { name: user.name, email: user.email, role: user.role }); }
function endSession() { try { localStorage.removeItem(STORAGE.session); } catch (e) { /* ignore */ } }

/* Show a message on the next page (used after login, logout, etc.) */
function flashAndGo(message, page) {
  try { sessionStorage.setItem('talash_flash', message); } catch (e) { /* ignore */ }
  location.href = page;
}

/* Pages that need a login send the user to the login page and bring them back */
function requireLogin() {
  var user = currentUser();
  if (!user) {
    var here = location.pathname.split('/').pop() + location.search;
    location.href = 'login.html?reason=login&next=' + encodeURIComponent(here);
    return null;
  }
  return user;
}

/* ---------- Dates ---------- */
function parseISO(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function formatDate(iso) { return parseISO(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
function daysAgoText(iso) {
  var today = parseISO(localISO(new Date()));
  var n = Math.round((today - parseISO(iso)) / 86400000);
  if (n <= 0) return 'today';
  if (n === 1) return 'yesterday';
  return n + ' days ago';
}

/* ---------- Status badges: always an icon AND a word, never colour alone ---------- */
var ICONS = {
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'
};
var STATUS = {
  Available: { icon: 'box', cls: 'info' },
  Reserved: { icon: 'clock', cls: 'wait' },
  Searching: { icon: 'search', cls: 'wait' },
  Pending: { icon: 'clock', cls: 'wait' },
  Approved: { icon: 'check', cls: 'ok' },
  Rejected: { icon: 'x', cls: 'bad' },
  Returned: { icon: 'check', cls: 'ok' }
};
function statusBadge(status) {
  var s = STATUS[status] || { icon: 'box', cls: 'info' };
  return '<span class="badge badge-' + s.cls + '">' + ICONS[s.icon] + '<span>' + escapeHTML(status) + '</span></span>';
}

/* ---------- Item pictures and ticket cards ---------- */
function itemEmoji(item) { return item.emoji || CATEGORY_EMOJI[item.category] || '📦'; }
function picHTML(item, size) {
  return '<div class="pic ' + (size ? 'pic-' + size : '') + '" role="img" aria-label="' + escapeHTML(item.name) + ' (placeholder picture)"><span aria-hidden="true">' + itemEmoji(item) + '</span></div>';
}
function ticketHTML(item) {
  var verb = item.kind === 'lost' ? 'Lost' : 'Found';
  return '<article class="ticket">' +
    '<div class="ticket-stub">' + picHTML(item) + '</div>' +
    '<div class="ticket-body">' +
      '<h3><a class="ticket-link" href="item.html?id=' + encodeURIComponent(item.id) + '">' + escapeHTML(item.name) + '</a></h3>' +
      '<ul class="meta"><li>Place: ' + escapeHTML(item.place) + '</li><li>' + verb + ': ' + escapeHTML(daysAgoText(item.date)) + '</li></ul>' +
      statusBadge(item.status) +
    '</div></article>';
}

/* ---------- Feedback: toast messages ---------- */
function toast(message, type) {
  var box = $('#toasts');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toasts';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    document.body.appendChild(box);
  }
  var t = document.createElement('div');
  t.className = 'toast' + (type === 'error' ? ' toast-error' : '');
  t.innerHTML = (type === 'error' ? ICONS.x : ICONS.check) + '<span>' + escapeHTML(message) + '</span>';
  box.appendChild(t);
  setTimeout(function () { t.remove(); }, 5000);
}

/* ---------- Confirmation box (error prevention) ---------- */
function confirmDialog(opts) {
  return new Promise(function (resolve) {
    var dlg = document.createElement('dialog');
    dlg.className = 'modal';
    dlg.setAttribute('aria-labelledby', 'dlgTitle');
    dlg.innerHTML =
      '<h2 id="dlgTitle">' + escapeHTML(opts.title) + '</h2>' +
      '<p>' + escapeHTML(opts.message) + '</p>' +
      '<div class="modal-actions">' +
        '<button type="button" class="btn btn-ghost" data-act="no">' + escapeHTML(opts.cancelText || 'Cancel') + '</button>' +
        '<button type="button" class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" data-act="yes">' + escapeHTML(opts.confirmText || 'Confirm') + '</button>' +
      '</div>';
    document.body.appendChild(dlg);
    var result = false;
    dlg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (b) { result = b.dataset.act === 'yes'; dlg.close(); }
    });
    dlg.addEventListener('close', function () { dlg.remove(); resolve(result); });
    dlg.showModal();
    dlg.querySelector('[data-act="no"]').focus();
  });
}

/* ---------- Form errors: a message under the field, with the word "Error" ---------- */
function setFieldError(input, message) {
  var field = input.closest('.field');
  var err = field.querySelector('.error-msg');
  if (!err) {
    err = document.createElement('p');
    err.className = 'error-msg';
    err.id = (input.id || 'field') + '-error';
    field.appendChild(err);
  }
  err.innerHTML = '<span class="error-tag">Error:</span> ' + escapeHTML(message);
  field.classList.add('has-error');
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', err.id);
}
function clearAllErrors(form) {
  $$('.field', form).forEach(function (f) {
    f.classList.remove('has-error');
    var err = f.querySelector('.error-msg');
    if (err) err.remove();
    $$('[aria-invalid]', f).forEach(function (i) { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); });
  });
  var summary = $('.form-summary', form);
  if (summary) summary.hidden = true;
}
/* errors is a list of [input, message]. Shows them all, then moves focus to the first one. */
function showErrors(form, errors) {
  errors.forEach(function (pair) { setFieldError(pair[0], pair[1]); });
  var summary = $('.form-summary', form);
  if (summary) {
    summary.textContent = 'Please fix ' + errors.length + (errors.length === 1 ? ' field' : ' fields') + ' marked Error below, then try again.';
    summary.hidden = false;
  }
  errors[0][0].focus();
}

/* ---------- Header: show the right buttons, highlight the current page, mobile menu ---------- */
function setupHeader() {
  var user = currentUser();
  $$('[data-auth="in"]').forEach(function (el) { el.hidden = !user; });
  $$('[data-auth="out"]').forEach(function (el) { el.hidden = !!user; });
  $$('[data-role="admin"]').forEach(function (el) { el.hidden = !(user && user.role === 'admin'); });
  var nameEl = $('#navName');
  if (nameEl && user) nameEl.textContent = user.name.split(' ')[0];

  var logout = $('#logoutBtn');
  if (logout) logout.addEventListener('click', function () {
    endSession();
    flashAndGo('You have been logged out.', 'index.html');
  });

  var here = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(function (a) { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });

  var toggle = $('#navToggle'), nav = $('#siteNav');
  if (toggle && nav) toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close menu' : 'Menu';
  });

  var flash = null;
  try { flash = sessionStorage.getItem('talash_flash'); sessionStorage.removeItem('talash_flash'); } catch (e) { /* ignore */ }
  if (flash) toast(flash);
}

/* Back button: go to the previous page, or to a safe page if there is none */
function setupBackButtons() {
  $$('[data-back]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (document.referrer && document.referrer.indexOf(location.host) !== -1 && history.length > 1) {
        e.preventDefault();
        history.back();
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  setupHeader();
  setupBackButtons();
});
