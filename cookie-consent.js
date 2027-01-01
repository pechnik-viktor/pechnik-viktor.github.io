(function () {
  'use strict';

  var counterId = 116767220;
  var storageKey = 'metrika-consent-116767220-v1';
  var loadedFlag = '__metrika116767220Loaded';

  function readChoice() {
    try {
      var choice = window.localStorage.getItem(storageKey);
      return choice === 'accepted' || choice === 'rejected' ? choice : null;
    } catch (error) {
      return null;
    }
  }

  function saveChoice(choice) {
    try {
      window.localStorage.setItem(storageKey, choice);
    } catch (error) {
      // The current choice still applies for this page load.
    }
  }

  function loadMetrika() {
    if (window[loadedFlag]) return;
    window[loadedFlag] = true;

    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () {
        (m[i].a = m[i].a || []).push(arguments);
      };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) {
        if (document.scripts[j].src === r) return;
      }
      k = e.createElement(t);
      a = e.getElementsByTagName(t)[0];
      k.async = 1;
      k.src = r;
      a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=116767220', 'ym');

    window.ym(counterId, 'init', {
      ssr: true,
      clickmap: true,
      ecommerce: 'dataLayer',
      referrer: document.referrer,
      url: location.href,
      accurateTrackBounce: true,
      trackLinks: true
    });
  }

  function choose(choice) {
    var wasLoaded = !!window[loadedFlag];
    saveChoice(choice);

    var banner = document.getElementById('cookie-consent');
    if (banner) banner.hidden = true;
    if (document.body) document.body.classList.remove('consent-visible');

    if (choice === 'accepted') {
      loadMetrika();
    } else if (wasLoaded) {
      // Reload so the page returns without the previously loaded analytics tag.
      window.location.reload();
    }
  }

  function initializeControls() {
    var banner = document.getElementById('cookie-consent');
    if (!banner) return;

    var acceptButton = document.getElementById('cookie-accept');
    var refuseButton = document.getElementById('cookie-refuse');
    var settingsLink = document.getElementById('cookie-settings');

    banner.hidden = !!readChoice();
    if (document.body) document.body.classList.toggle('consent-visible', !readChoice());

    if (acceptButton) {
      acceptButton.addEventListener('click', function () {
        choose('accepted');
      });
    }

    if (refuseButton) {
      refuseButton.addEventListener('click', function () {
        choose('rejected');
      });
    }

    if (settingsLink) {
      settingsLink.addEventListener('click', function (event) {
        event.preventDefault();
        banner.hidden = false;
        if (document.body) document.body.classList.add('consent-visible');
        if (acceptButton) acceptButton.focus();
      });
    }
  }

  window.SiteCookieConsent = {
    current: readChoice,
    accept: function () { choose('accepted'); },
    refuse: function () { choose('rejected'); },
    openSettings: function () {
      var banner = document.getElementById('cookie-consent');
      if (banner) {
        banner.hidden = false;
        if (document.body) document.body.classList.add('consent-visible');
      }
    }
  };

  if (readChoice() === 'accepted') loadMetrika();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeControls, { once: true });
  } else {
    initializeControls();
  }
})();
