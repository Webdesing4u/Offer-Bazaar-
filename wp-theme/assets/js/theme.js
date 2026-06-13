/**
 * Offer Bazaar BD — Theme JavaScript
 *
 * Handles: AJAX add-to-cart, cart drawer, quantity update/remove,
 * wishlist toggle, quick view modal, live search, flash-sale countdown,
 * mobile menu, newsletter, and toast notifications.
 */
(function () {
	'use strict';

	var D = window.obData || {};
	var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
	var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

	/* ---------------------------------------------------------------
	 * Toast notifications
	 * ------------------------------------------------------------- */
	function toast(msg, type) {
		var t = document.createElement('div');
		t.className = 'ob-toast ' + (type || 'success');
		t.textContent = msg;
		t.style.cssText =
			'position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(20px);' +
			'background:' + (type === 'error' ? '#ef4444' : '#10b981') + ';color:#fff;padding:12px 22px;' +
			'border-radius:9999px;font-weight:700;font-size:.88rem;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,.2);' +
			'opacity:0;transition:all .3s';
		document.body.appendChild(t);
		requestAnimationFrame(function () {
			t.style.opacity = '1';
			t.style.transform = 'translateX(-50%) translateY(0)';
		});
		setTimeout(function () {
			t.style.opacity = '0';
			t.style.transform = 'translateX(-50%) translateY(20px)';
			setTimeout(function () { t.remove(); }, 300);
		}, 2600);
	}

	/* ---------------------------------------------------------------
	 * AJAX helper
	 * ------------------------------------------------------------- */
	function ajax(action, data) {
		data = data || {};
		data.action = action;
		data.nonce = D.nonce;
		var body = new URLSearchParams(data).toString();
		return fetch(D.ajaxUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body: body,
			credentials: 'same-origin'
		}).then(function (r) { return r.json(); });
	}

	function applyFragments(fragments) {
		if (!fragments) return;
		Object.keys(fragments).forEach(function (sel) {
			$$(sel).forEach(function (el) {
				var tmp = document.createElement('div');
				tmp.innerHTML = fragments[sel];
				var nodeNew = tmp.firstElementChild;
				if (nodeNew) { el.replaceWith(nodeNew); }
				else { el.innerHTML = fragments[sel]; }
			});
		});
		bindCartItemEvents();
	}

	/* ---------------------------------------------------------------
	 * Cart drawer
	 * ------------------------------------------------------------- */
	var drawer = $('[data-cart-drawer]');
	var cartOverlay = $('[data-cart-overlay]');

	function openCart() { if (drawer) { drawer.classList.add('open'); cartOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; } }
	function closeCart() { if (drawer) { drawer.classList.remove('open'); cartOverlay.classList.remove('open'); document.body.style.overflow = ''; } }

	$$('[data-cart-open]').forEach(function (b) { b.addEventListener('click', openCart); });
	if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
	document.addEventListener('click', function (e) {
		if (e.target.closest('[data-cart-close]')) closeCart();
	});

	/* ---------------------------------------------------------------
	 * Add to cart (delegated)
	 * ------------------------------------------------------------- */
	document.addEventListener('click', function (e) {
		var btn = e.target.closest('[data-add-to-cart]');
		if (!btn) return;
		e.preventDefault();
		var id = btn.getAttribute('data-add-to-cart');
		var original = btn.innerHTML;
		btn.disabled = true;
		btn.style.opacity = '.7';
		btn.innerHTML = '<span class="ob-spinner"></span> ...';
		ajax('ob_add_to_cart', { product_id: id, quantity: 1 }).then(function (res) {
			btn.disabled = false;
			btn.style.opacity = '';
			btn.innerHTML = original;
			if (res.success) {
				applyFragments(res.data.fragments);
				toast(res.data.message || (D.i18n && D.i18n.added) || 'Added to cart!');
				openCart();
			} else {
				toast((res.data && res.data.message) || 'Error', 'error');
			}
		}).catch(function () {
			btn.disabled = false; btn.style.opacity = ''; btn.innerHTML = original;
			toast('Network error', 'error');
		});
	});

	/* ---------------------------------------------------------------
	 * Cart quantity & remove (delegated, bound after fragment updates)
	 * ------------------------------------------------------------- */
	function bindCartItemEvents() {
		$$('[data-cart-qty]').forEach(function (b) {
			b.onclick = function () {
				ajax('ob_update_cart', { key: b.getAttribute('data-key'), quantity: b.getAttribute('data-qty') })
					.then(function (res) { if (res.success) applyFragments(res.data.fragments); });
			};
		});
		$$('[data-cart-remove]').forEach(function (b) {
			b.onclick = function () {
				ajax('ob_update_cart', { key: b.getAttribute('data-key'), quantity: 0 })
					.then(function (res) { if (res.success) applyFragments(res.data.fragments); });
			};
		});
	}
	bindCartItemEvents();

	/* ---------------------------------------------------------------
	 * Wishlist toggle
	 * ------------------------------------------------------------- */
	document.addEventListener('click', function (e) {
		var btn = e.target.closest('[data-wishlist]');
		if (!btn) return;
		e.preventDefault();
		var id = btn.getAttribute('data-wishlist');
		ajax('ob_wishlist', { product_id: id }).then(function (res) {
			if (res.success) {
				btn.classList.toggle('active', res.data.active);
				$$('.ob-wish-count').forEach(function (el) { el.textContent = res.data.count; });
				toast(res.data.active ? (D.i18n && D.i18n.wishAdd) : (D.i18n && D.i18n.wishRemove));
			}
		});
	});

	/* ---------------------------------------------------------------
	 * Quick view modal
	 * ------------------------------------------------------------- */
	var qvModal = $('[data-qv-modal]');
	var qvOverlay = $('[data-qv-overlay]');
	var qvContent = $('[data-qv-content]');

	function openQV() { if (qvModal) { qvModal.classList.add('open'); qvOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; } }
	function closeQV() { if (qvModal) { qvModal.classList.remove('open'); qvOverlay.classList.remove('open'); document.body.style.overflow = ''; } }

	document.addEventListener('click', function (e) {
		var btn = e.target.closest('[data-quick-view]');
		if (!btn) return;
		e.preventDefault();
		if (qvContent) qvContent.innerHTML = '<div style="padding:4rem;text-align:center"><span class="ob-spinner"></span></div>';
		openQV();
		ajax('ob_quick_view', { product_id: btn.getAttribute('data-quick-view') }).then(function (res) {
			if (res.success && qvContent) qvContent.innerHTML = res.data.html;
		});
	});
	if (qvOverlay) qvOverlay.addEventListener('click', closeQV);
	document.addEventListener('click', function (e) { if (e.target.closest('[data-qv-close]')) closeQV(); });
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeQV(); closeCart(); } });

	/* ---------------------------------------------------------------
	 * Live search
	 * ------------------------------------------------------------- */
	var searchInput = $('[data-search-input]');
	var searchResults = $('[data-search-results]');
	var searchTimer;
	if (searchInput && searchResults) {
		searchInput.addEventListener('input', function () {
			clearTimeout(searchTimer);
			var term = this.value.trim();
			if (term.length < 2) { searchResults.innerHTML = ''; searchResults.classList.remove('open'); return; }
			searchTimer = setTimeout(function () {
				ajax('ob_search', { term: term }).then(function (res) {
					if (res.success && res.data.length) {
						searchResults.innerHTML = res.data.map(function (p) {
							return '<a href="' + p.url + '" class="ob-search-item">' +
								(p.image ? '<img src="' + p.image + '" alt="">' : '') +
								'<div><strong>' + p.title + '</strong><span>' + p.price + '</span></div></a>';
						}).join('');
						searchResults.classList.add('open');
					} else {
						searchResults.innerHTML = '<div class="ob-search-empty">No products found</div>';
						searchResults.classList.add('open');
					}
				});
			}, 280);
		});
		document.addEventListener('click', function (e) {
			if (!e.target.closest('[data-search]')) searchResults.classList.remove('open');
		});
	}

	/* ---------------------------------------------------------------
	 * Flash sale countdown
	 * ------------------------------------------------------------- */
	var cd = $('[data-countdown]');
	if (cd) {
		var hoursSpan = parseInt(D.flashEnds, 10) || 6;
		var hEl = $('[data-h]', cd), mEl = $('[data-m]', cd), sEl = $('[data-s]', cd);
		function tick() {
			var now = new Date();
			var end = new Date();
			end.setHours(now.getHours() + hoursSpan, 0, 0, 0);
			var diff = Math.max(0, Math.floor((end - now) / 1000));
			var h = Math.floor(diff / 3600);
			var m = Math.floor((diff % 3600) / 60);
			var s = diff % 60;
			if (hEl) hEl.textContent = String(h).padStart(2, '0');
			if (mEl) mEl.textContent = String(m).padStart(2, '0');
			if (sEl) sEl.textContent = String(s).padStart(2, '0');
		}
		tick();
		setInterval(tick, 1000);
	}

	/* ---------------------------------------------------------------
	 * Mobile menu
	 * ------------------------------------------------------------- */
	var mobileToggle = $('[data-mobile-menu]');
	var nav = $('.ob-nav');
	if (mobileToggle && nav) {
		mobileToggle.addEventListener('click', function () {
			var open = nav.style.display === 'block';
			nav.style.display = open ? 'none' : 'block';
			nav.style.position = 'absolute';
			nav.style.left = '0';
			nav.style.right = '0';
			nav.style.background = '#fff';
			nav.style.boxShadow = '0 12px 24px rgba(0,0,0,.12)';
		});
	}

	/* ---------------------------------------------------------------
	 * WooCommerce checkout live refresh (shipping / totals)
	 * ------------------------------------------------------------- */
	if (window.jQuery && document.body.classList.contains('woocommerce-checkout')) {
		window.jQuery(function ($jq) {
			var triggerUpdate = function () {
				$jq('body').trigger('update_checkout');
			};
			$jq(document.body).on('change', '#billing_city, #billing_address_1, #billing_phone, input[name^="shipping_method"]', triggerUpdate);
			$jq(document.body).on('input', '#billing_address_1', function () {
				clearTimeout(window.__obCheckoutTimer);
				window.__obCheckoutTimer = setTimeout(triggerUpdate, 250);
			});
		});
	}

	/* ---------------------------------------------------------------
	 * Newsletter (demo handler)
	 * ------------------------------------------------------------- */
	var nl = $('[data-newsletter]');
	if (nl) {
		nl.addEventListener('submit', function (e) {
			e.preventDefault();
			toast('🎉 Subscribed successfully!');
			nl.reset();
		});
	}
})();
