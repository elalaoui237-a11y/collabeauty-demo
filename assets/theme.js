/* CollaBeauty theme JS */
(function () {
  'use strict';

  window.toggleAccordion = function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('hidden');
    var btn = el.previousElementSibling;
    if (btn) {
      var sign = btn.querySelector('span:last-child');
      if (sign) sign.textContent = el.classList.contains('hidden') ? '+' : '−';
    }
  };

  /* Clinical phase tabs (storefront section) */
  window.setClinicalTab = function (idx) {
    var buttons = document.querySelectorAll('[id^="clin-tab-"][data-img]');
    if (!buttons.length) return;
    var btn = buttons[idx];
    if (!btn) return;
    var img = document.getElementById('clin-tab-img');
    var eyebrow = document.getElementById('clin-tab-eyebrow');
    var title = document.getElementById('clin-tab-title');
    var desc = document.getElementById('clin-tab-desc');
    if (img) img.src = btn.getAttribute('data-img');
    if (eyebrow) eyebrow.textContent = btn.getAttribute('data-eyebrow');
    if (title) title.textContent = btn.getAttribute('data-title');
    if (desc) desc.textContent = btn.getAttribute('data-desc');
    buttons.forEach(function (b, i) {
      b.className = i === idx
        ? 'px-5 py-3 rounded-2xl bg-berry-600 text-white text-xs sm:text-sm font-bold transition'
        : 'px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-blush-200 text-xs sm:text-sm font-semibold transition';
    });
  };

  document.addEventListener('DOMContentLoaded', function () {
    /* gallery thumbnails */
    var mainImg = document.getElementById('pdp-main-image');
    document.querySelectorAll('[data-gallery-thumb]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (mainImg) mainImg.src = btn.getAttribute('data-gallery-thumb');
        document.querySelectorAll('[data-gallery-thumb]').forEach(function (b) {
          b.classList.remove('ring-2', 'ring-berry-600');
          b.classList.add('opacity-75');
        });
        btn.classList.add('ring-2', 'ring-berry-600');
        btn.classList.remove('opacity-75');
      });
    });

    /* variant switching */
    var variantInput = document.getElementById('pdp-variant-id');
    var priceEl = document.getElementById('pdp-price');
    var compareEl = document.getElementById('pdp-compare');
    var saveEl = document.getElementById('pdp-save');
    var btnPrice = document.getElementById('pdp-btn-price');
    var mobilePrice = document.getElementById('pdp-mobile-price');

    document.querySelectorAll('input[name="variant_choice"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (variantInput) variantInput.value = radio.value;
        var p = radio.getAttribute('data-price');
        var c = radio.getAttribute('data-compare');
        var s = radio.getAttribute('data-save');
        var img = radio.getAttribute('data-image');
        if (priceEl && p) priceEl.textContent = p;
        if (btnPrice && p) btnPrice.textContent = p;
        if (mobilePrice && p) mobilePrice.textContent = p;
        if (compareEl) {
          compareEl.textContent = c || '';
          compareEl.classList.toggle('hidden', !c);
        }
        if (saveEl) {
          saveEl.textContent = s || '';
          saveEl.classList.toggle('hidden', !s);
        }
        if (mainImg && img) mainImg.src = img;
        try {
          var url = new URL(window.location.href);
          url.searchParams.set('variant', radio.value);
          window.history.replaceState({}, '', url);
        } catch (e) {}
      });
    });

    /* quantity stepper */
    document.querySelectorAll('[data-qty]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = document.getElementById('pdp-qty');
        if (!input) return;
        var next = parseInt(input.value || '1', 10) + parseInt(btn.getAttribute('data-qty'), 10);
        input.value = next < 1 ? 1 : next;
      });
    });
  });
})();
