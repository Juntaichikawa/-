(function () {
  'use strict';

  // GA4へは直接送らず、Shopifyのカスタムイベントとして発行する（二重計測を避ける）
  function publish(name, data) {
    function send() {
      var a = window.Shopify && window.Shopify.analytics;
      if (a && a.publish) a.publish(name, data);
    }
    if (document.readyState === 'complete') send();
    else window.addEventListener('load', send, { once: true });
  }

  function init(root) {
    if (root.dataset.lcReady) return;
    root.dataset.lcReady = '1';
    var base = { sale_state: root.dataset.state };
    if (!(window.Shopify && window.Shopify.designMode)) publish('newcolor_view', base);

    var groups = root.querySelector('[data-lc-lamps]');
    if (groups && 'IntersectionObserver' in window &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { groups.querySelectorAll('.lc-lamps').forEach(function (el) { el.classList.add('is-animating'); }); io.disconnect(); }
      });
      io.observe(groups);
    }

    var restock = root.querySelector('[data-lc-restock]');
    if (restock) restock.addEventListener('click', function () { publish('newcolor_notify_request', base); });

    var form = root.querySelector('[data-lc-form]');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); add(root, form, base); });
  }

  function add(root, form, base) {
    var button = form.querySelector('[type="submit"]');
    var msg = form.querySelector('[data-lc-msg]');
    var label = button.textContent;
    var data = new FormData(form);
    var variantId = data.get('id');
    var checked = form.querySelector('[name="id"]:checked');
    var productId = checked ? checked.dataset.productId : '';
    var drawer = window.eventBus && document.querySelector('cart-drawer');
    if (drawer) data.append('sections', 'cart-drawer');
    button.disabled = true;
    button.textContent = '追加しています…';
    msg.textContent = '';

    fetch(root.dataset.cartAdd + '.js', {
      method: 'POST',
      headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: data
    }).then(function (res) {
      return res.json().then(function (json) {
        if (!res.ok) throw new Error(json.description || json.message);
        return json;
      });
    }).then(function (json) {
      publish('newcolor_add_to_cart', { product_id: productId, variant_id: String(variantId), quantity: 1 });
      msg.textContent = 'カートに追加しました。';
      if (!drawer) { window.location.href = root.dataset.cartUrl; return; }
      // テーマ（Envy）のカートドロワーと件数表示を更新する
      window.eventBus.emit('update:cart:drawer', json);
      window.eventBus.emit('open:cart:drawer', { scrollToTop: true });
      if (window.wetheme && window.wetheme.updateCartCount) {
        fetch(root.dataset.cartUrl + '?view=compare')
          .then(function (r) { return r.json(); })
          .then(window.wetheme.updateCartCount)
          .catch(function () {});
      }
    }).catch(function (err) {
      msg.textContent = 'カートに追加できませんでした。' + (err.message || '') + ' ページを再読み込みして在庫をご確認ください。';
    }).then(function () {
      button.disabled = false;
      button.textContent = label;
    });
  }

  function boot(scope) {
    Array.prototype.forEach.call(scope.querySelectorAll('[data-lc]'), init);
  }
  boot(document);
  document.addEventListener('shopify:section:load', function (e) { boot(e.target); });
})();
