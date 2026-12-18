/* Saffron & Smoke - script.js
   DOM manipulation + event handling:
   1) mobile menu toggle  2) menu category filter
   3) contact form validation  4) thank-you pop-up (modal)  5) footer year */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- 2. Mobile navigation toggle ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var navigation = document.getElementById('navigation');

  menuToggle.addEventListener('click', function () {
    var isOpen = navigation.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });
  navigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navigation.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 3. Menu category filter ---------- */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var menuCards = document.querySelectorAll('.menu-card');

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.dataset.filter;
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      button.classList.add('active');
      menuCards.forEach(function (card) {
        var show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------- 4. Pop-up (modal), built with the DOM ---------- */
  /* Pop-up styles live here too, so the pop-up works even if styles.css is old or cached */
  var popupStyle = document.createElement('style');
  popupStyle.textContent =
    '.modal-overlay{position:fixed;top:0;right:0;bottom:0;left:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(19,30,24,.72);opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}' +
    '.modal-overlay.show{opacity:1;visibility:visible}' +
    '.modal-box{position:relative;width:100%;max-width:440px;background:#fffdf8;border-top:4px solid #c69a54;padding:44px 38px 34px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.35);transform:translateY(22px) scale(.97);transition:transform .25s;font-family:"DM Sans",Arial,sans-serif}' +
    '.modal-overlay.show .modal-box{transform:none}' +
    '.modal-icon{width:58px;height:58px;margin:0 auto 18px;border:1px solid #c69a54;border-radius:50%;display:grid;place-items:center;font-size:26px;color:#c69a54}' +
    '.modal-box h3{font:600 28px/1.2 "Playfair Display",Georgia,serif;margin:0 0 12px;color:#26382e}' +
    '.modal-box p{font-size:13px;color:#77796f;margin:0 0 8px}' +
    '.modal-summary{background:#f7f4ec;padding:12px 14px;margin:18px 0 22px;font-size:12px;text-align:left;word-break:break-word;color:#202a23}' +
    '.modal-summary strong{color:#9a7138}' +
    '.modal-close{position:absolute;top:10px;right:14px;background:none;border:0;font-size:26px;line-height:1;color:#77796f;cursor:pointer}' +
    '.modal-box .button{margin-top:14px;background:#26382e;color:#fff;border:0;padding:14px 20px;font:700 11px "DM Sans",Arial,sans-serif;letter-spacing:.04em;cursor:pointer}';
  document.head.appendChild(popupStyle);

  var overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.setAttribute('aria-hidden', 'true');

  var box = document.createElement('div');
  box.className = 'modal-box';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-labelledby', 'modalTitle');

  var closeX = document.createElement('button');
  closeX.className = 'modal-close';
  closeX.setAttribute('aria-label', 'Close pop-up');
  closeX.textContent = '\u00D7';

  var icon = document.createElement('div');
  icon.className = 'modal-icon';
  icon.textContent = '\u2713';

  var title = document.createElement('h3');
  title.id = 'modalTitle';

  var text = document.createElement('p');
  text.textContent = 'Your message has reached our team. We will get back to you very soon.';

  var summary = document.createElement('div');
  summary.className = 'modal-summary';

  var okButton = document.createElement('button');
  okButton.className = 'button button-dark';
  okButton.type = 'button';
  okButton.textContent = 'Back to the site';

  box.append(closeX, icon, title, text, summary, okButton);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  var lastFocused = null;

  function openModal(heading, message, detail) {
    title.textContent = heading;
    text.textContent = message;
    summary.textContent = detail;
    summary.style.display = detail ? 'block' : 'none';
    lastFocused = document.activeElement;
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    okButton.focus();
  }

  function closeModal() {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) { lastFocused.focus(); }
  }

  closeX.addEventListener('click', closeModal);
  okButton.addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) { closeModal(); }   // click outside the box
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('show')) { closeModal(); }
  });

  /* ---------- 5. Contact form validation ---------- */
  var form = document.getElementById('contactForm');
  var feedback = document.getElementById('formFeedback');
  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var messageInput = document.getElementById('message');
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(input, message) {
    input.classList.add('invalid');
    feedback.textContent = message;
    feedback.classList.add('error');
    input.focus();
  }

  [nameInput, emailInput, messageInput].forEach(function (input) {
    input.addEventListener('input', function () { input.classList.remove('invalid'); });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    feedback.textContent = '';
    feedback.classList.remove('error');
    [nameInput, emailInput, messageInput].forEach(function (i) { i.classList.remove('invalid'); });

    var name = nameInput.value.trim();
    var email = emailInput.value.trim();
    var message = messageInput.value.trim();

    if (name.length < 2) { return showError(nameInput, 'Please enter your name (at least 2 characters).'); }
    if (!emailPattern.test(email)) { return showError(emailInput, 'Please enter a valid email address.'); }
    if (message.length < 10) { return showError(messageInput, 'Your message should be at least 10 characters long.'); }

    form.reset();
    alert('Thank you, ' + name + '! Your message has been sent.');
    openModal('Thank you, ' + name + '!',
              'Your message has reached our team. We will get back to you very soon.',
              'We will reply to: ' + email);
  });

  /* ---------- 6. Welcome alert + pop-up when the page loads / refreshes ---------- */
  setTimeout(function () {
    alert('Welcome to Saffron & Smoke! Good food tastes better together.');
    openModal('Welcome to Saffron & Smoke',
              'Good food tastes better together. Open daily 1:00 PM \u2013 11:30 PM.',
              '');
  }, 800);
});