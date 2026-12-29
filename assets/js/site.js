/* Rantau Travel — interactions
   IntersectionObserver driven. No unthrottled scroll listeners. */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Navigation: floating bar state via sentinel ---------- */

  var nav = document.getElementById('siteNav');
  var sentinel = document.getElementById('navSentinel');
  if (nav && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      nav.classList.toggle('scrolled', !entries[0].isIntersecting);
    }, { rootMargin: '-24px 0px 0px 0px', threshold: 0 }).observe(sentinel);
  }

  /* ---------- Mobile menu ---------- */

  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('mobileMenu');

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.documentElement.classList.toggle('menu-open', open);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* ---------- Scroll reveals ---------- */

  var revealEls = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------- Tagline word reveal ---------- */

  var tagline = document.getElementById('tagline');
  if (tagline) {
    var words = tagline.textContent.trim().split(/\s+/);
    tagline.textContent = '';
    var spans = words.map(function (word, i) {
      if (i > 0) tagline.appendChild(document.createTextNode(' '));
      var span = document.createElement('span');
      span.className = 'w';
      span.textContent = word;
      tagline.appendChild(span);
      return span;
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      spans.forEach(function (s) { s.classList.add('on'); });
    } else {
      var wordIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('on');
            wordIO.unobserve(entry.target);
          }
        });
      }, { rootMargin: '-28% 0px -34% 0px', threshold: 0 });
      spans.forEach(function (s) { wordIO.observe(s); });
    }
  }

  /* ---------- Scroll spy: highlight the section in view ---------- */

  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var spySections = spyLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  var heroSection = document.getElementById('top');
  if (heroSection) spySections.unshift(heroSection);

  if (spySections.length && 'IntersectionObserver' in window) {
    var spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        spyLinks.forEach(function (a) {
          if (a.getAttribute('href') === id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    spySections.forEach(function (s) { spyIO.observe(s); });
  }

  /* ---------- Trip links: preselect the destination in the form ---------- */

  var destSelect = document.getElementById('dest');

  document.querySelectorAll('[data-dest]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (destSelect) destSelect.value = link.getAttribute('data-dest');
    });
  });

  /* ---------- Plan form: validation and calm confirmation ---------- */

  var form = document.getElementById('planForm');
  var card = document.getElementById('formCard');

  if (form && card) {
    var fields = {
      name: {
        el: document.getElementById('name'),
        valid: function (v) { return v.trim().length >= 2; },
        message: 'Add the name we should greet you with.'
      },
      phone: {
        el: document.getElementById('phone'),
        valid: function (v) {
          var digits = v.replace(/[\s\-()]/g, '');
          return /^(\+?6)?01\d{7,9}$/.test(digits);
        },
        message: 'Enter a Malaysian mobile number, for example 012 345 6789.'
      },
      dest: {
        el: document.getElementById('dest'),
        valid: function (v) { return v !== ''; },
        message: 'Pick a destination, or choose still deciding.'
      }
    };

    function check(key) {
      var f = fields[key];
      var ok = f.valid(f.el.value);
      var err = document.getElementById(key + '-error');
      f.el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (err) err.classList.toggle('show', !ok);
      return ok;
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener('input', function () {
        if (fields[key].el.getAttribute('aria-invalid') === 'true') check(key);
      });
      fields[key].el.addEventListener('change', function () {
        if (fields[key].el.getAttribute('aria-invalid') === 'true') check(key);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(fields).forEach(function (key) {
        if (!check(key) && !firstBad) firstBad = fields[key].el;
      });
      if (firstBad) { firstBad.focus(); return; }

      var btn = form.querySelector('button[type="submit"]');
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending...';

      window.setTimeout(function () {
        var name = fields.name.el.value.trim().split(/\s+/)[0];
        var dest = fields.dest.el.options[fields.dest.el.selectedIndex].text;
        var line = document.getElementById('successLine');
        if (line) {
          if (dest === 'Still deciding') {
            line.textContent = 'Your note is with Hafiz. He will ask a few quick questions on WhatsApp, then send two countries that fit your budget within one working day.';
          } else {
            line.textContent = 'Your note about ' + dest + ' is with Hafiz. He will reply on WhatsApp before the end of the next working day, usually much sooner.';
          }
        }
        var title = document.getElementById('successTitle');
        if (title) title.textContent = 'Thank you, ' + name + '.';
        btn.disabled = false;
        btn.textContent = label;
        card.classList.add('sent');
        var titleEl = document.getElementById('successTitle');
        if (titleEl) { titleEl.setAttribute('tabindex', '-1'); titleEl.focus(); }
      }, 700);
    });
  }
})();
