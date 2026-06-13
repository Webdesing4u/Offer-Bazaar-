<?php
/**
 * Reusable template-part render functions — BULLETPROOF version.
 * Every function is wrapped in try/catch so a single product error
 * can never crash the entire page.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

/** Inline SVG icon helper. */
function ob_icon( $name, $size = 20 ) {
	$icons = array(
		'search'   => '<path d="M21 21l-4.3-4.3M11 19a8 8 0 100-16 8 8 0 000 16z"/>',
		'cart'     => '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 002 1.6h9.7a2 2 0 002-1.6L23 6H6"/>',
		'heart'    => '<path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1a5.5 5.5 0 10-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 000-7.6z"/>',
		'user'     => '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>',
		'menu'     => '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
		'phone'    => '<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.4-1.1a2 2 0 012.1-.5c.9.3 1.8.5 2.7.6a2 2 0 011.7 2z"/>',
		'truck'    => '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
		'shield'   => '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
		'tag'      => '<path d="M20.6 13.4L13.4 20.6a2 2 0 01-2.8 0l-7.2-7.2A2 2 0 012.8 12V4a1 1 0 011-1h8a2 2 0 011.4.6l7.4 7.4a2 2 0 010 2.4z"/><circle cx="7" cy="7" r="1.5"/>',
		'sparkles' => '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
		'bolt'     => '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
		'trending' => '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
		'award'    => '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5L17 22l-5-3-5 3 1.5-8.5"/>',
		'headset'  => '<path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/>',
		'card'     => '<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
		'rotate'   => '<polyline points="1 4 1 10 7 10"/><path d="M3.5 15a9 9 0 102.1-9.4L1 10"/>',
		'send'     => '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
		'arrow'    => '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
		'globe'    => '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 010 20 15 15 0 010-20z"/>',
		'mappin'   => '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>',
		'mail'     => '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 6 12 13 2 6"/>',
		'eye'      => '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
		'close'    => '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
		'check'    => '<polyline points="20 6 9 17 4 12"/>',
	);
	$path = $icons[ $name ] ?? '';
	return '<svg xmlns="http://www.w3.org/2000/svg" width="' . esc_attr( $size ) . '" height="' . esc_attr( $size ) . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' . $path . '</svg>';
}

/* =====================================================================
 * PRODUCT CARD — wrapped in try/catch
 * ===================================================================== */
function ob_render_product_card( $product ) {
	try {
		if ( is_int( $product ) || is_numeric( $product ) ) {
			$product = wc_get_product( $product );
		}
		if ( ! $product || ! is_object( $product ) || ! method_exists( $product, 'get_id' ) ) {
			return;
		}

		$pid      = $product->get_id();
		$is_sale  = $product->is_on_sale();
		$wishlist = function_exists( 'ob_get_wishlist' ) ? ob_get_wishlist() : array();
		$in_wish  = in_array( $pid, $wishlist, true );

		// Get category name safely
		$cat_name = '';
		if ( function_exists( 'wc_get_product_terms' ) ) {
			$cats = wc_get_product_terms( $pid, 'product_cat', array( 'fields' => 'names' ) );
			if ( ! is_wp_error( $cats ) && ! empty( $cats ) ) {
				$cat_name = $cats[0];
			}
		}

		$checkout_url = function_exists( 'wc_get_checkout_url' ) ? wc_get_checkout_url() : home_url( '/checkout' );
		?>
		<li class="product ob-product" data-product-id="<?php echo esc_attr( $pid ); ?>">
			<div class="ob-product-media">
				<?php if ( $is_sale ) : ?>
					<span class="ob-tag-sale">Sale!</span>
				<?php endif; ?>
				<button class="ob-wishlist-btn <?php echo $in_wish ? 'active' : ''; ?>" data-wishlist="<?php echo esc_attr( $pid ); ?>" aria-label="Wishlist"><?php echo ob_icon( 'heart', 18 ); ?></button>
				<a href="<?php echo esc_url( $product->get_permalink() ); ?>"><?php echo $product->get_image( 'woocommerce_thumbnail' ); ?></a>
			</div>
			<div class="ob-product-body">
				<?php if ( $cat_name ) : ?><span class="ob-product-cat"><?php echo esc_html( $cat_name ); ?></span><?php endif; ?>
				<h3 class="ob-product-title"><a href="<?php echo esc_url( $product->get_permalink() ); ?>"><?php echo esc_html( $product->get_name() ); ?></a></h3>
				<div class="ob-price"><?php echo wp_kses_post( $product->get_price_html() ); ?></div>
				<?php if ( $product->is_type( 'simple' ) && $product->is_purchasable() && $product->is_in_stock() ) : ?>
					<button class="ob-add-btn" data-add-to-cart="<?php echo esc_attr( $pid ); ?>"><?php echo ob_icon( 'cart', 16 ); ?> Add to cart</button>
					<a href="<?php echo esc_url( add_query_arg( array( 'ob-quick-buy' => $pid, 'quantity' => 1 ), $checkout_url ) ); ?>" class="ob-order-btn" rel="nofollow">অর্ডার করুন</a>
				<?php else : ?>
					<a href="<?php echo esc_url( $product->get_permalink() ); ?>" class="ob-add-btn">Select options</a>
				<?php endif; ?>
			</div>
		</li>
		<?php
	} catch ( \Throwable $e ) {
		// Silently skip this card so the rest of the page continues
		echo '<!-- product card error: ' . esc_html( $e->getMessage() ) . ' -->';
	}
}

/* =====================================================================
 * HERO
 * ===================================================================== */
function ob_render_hero() {
	try {
		if ( ! function_exists( 'wc_get_products' ) ) { return; }

		$badge = get_theme_mod( 'ob_hero_badge', 'Grand Sale – Up to 70% OFF' );
		$title = get_theme_mod( 'ob_hero_title', 'For Your Happiness' );
		$desc  = get_theme_mod( 'ob_hero_desc', 'Discover the best home, kitchen & lifestyle gadgets at unbeatable prices. Quality products delivered to your door across Bangladesh.' );
		$btn1  = get_theme_mod( 'ob_hero_btn1', 'Shop Now' );
		$shop  = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop' );
		$btn1u = get_theme_mod( 'ob_hero_btn1_url', $shop );

		$featured = wc_get_products( array( 'limit' => 2, 'featured' => true, 'status' => 'publish' ) );
		if ( empty( $featured ) || count( $featured ) < 2 ) {
			$featured = wc_get_products( array( 'limit' => 2, 'orderby' => 'date', 'status' => 'publish' ) );
		}
		?>
		<section class="ob-hero">
			<div class="ob-container">
				<div class="ob-hero-grid">
					<div class="ob-hero-main">
						<span class="ob-hero-badge">✨ <?php echo esc_html( $badge ); ?></span>
						<h2><?php echo esc_html( $title ); ?></h2>
						<p><?php echo esc_html( $desc ); ?></p>
						<div class="ob-hero-cta">
							<a href="<?php echo esc_url( $btn1u ); ?>" class="ob-btn ob-btn-red"><?php echo esc_html( $btn1 ); ?> <?php echo ob_icon( 'arrow', 16 ); ?></a>
							<a href="<?php echo esc_url( $shop ); ?>" class="ob-btn ob-btn-white">Browse Deals</a>
						</div>
						<div class="ob-hero-trust">
							<span><?php echo ob_icon( 'truck', 14 ); ?> Free Delivery</span>
							<span><?php echo ob_icon( 'shield', 14 ); ?> 100% Original</span>
							<span><?php echo ob_icon( 'tag', 14 ); ?> Best Price</span>
						</div>
					</div>
					<div class="ob-hero-side">
						<?php foreach ( $featured as $i => $p ) :
							if ( ! $p || ! is_object( $p ) ) { continue; }
							$disc = function_exists( 'ob_discount_percentage' ) ? ob_discount_percentage( $p ) : 0;
							?>
							<a href="<?php echo esc_url( $p->get_permalink() ); ?>" class="ob-hero-card <?php echo $i === 1 ? 'warm' : ''; ?>">
								<?php echo $p->get_image( 'thumbnail' ); ?>
								<div>
									<small style="opacity:.9"><?php echo $disc ? '-' . esc_html( $disc ) . '% OFF' : 'Featured'; ?></small>
									<strong style="display:block;font-size:.88rem;margin:.2rem 0;line-height:1.25;color:#fff"><?php echo esc_html( wp_trim_words( $p->get_name(), 6 ) ); ?></strong>
									<span style="font-weight:900;font-size:1rem;color:#fff"><?php echo wp_kses_post( $p->get_price_html() ); ?></span>
								</div>
							</a>
						<?php endforeach; ?>
					</div>
				</div>
				<div class="ob-trust-strip">
					<?php
					$trust = array(
						array( 'truck', 'Free Delivery', 'All over Bangladesh', 'background:linear-gradient(135deg,#10b981,#059669)' ),
						array( 'shield', 'Secure Payment', '100% safe checkout', 'background:#dc2626' ),
						array( 'tag', 'Best Prices', 'Up to 70% off', 'background:#059669' ),
						array( 'sparkles', 'Premium Quality', 'Genuine products', 'background:#1f2937' ),
					);
					foreach ( $trust as $t ) : ?>
						<div class="ob-trust-item">
							<div class="ob-trust-icon" style="<?php echo esc_attr( $t[3] ); ?>"><?php echo ob_icon( $t[0], 20 ); ?></div>
							<div><strong><?php echo esc_html( $t[1] ); ?></strong><small><?php echo esc_html( $t[2] ); ?></small></div>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		</section>
		<?php
	} catch ( \Throwable $e ) {
		echo '<!-- hero error: ' . esc_html( $e->getMessage() ) . ' -->';
	}
}

/* =====================================================================
 * CATEGORY GRID
 * ===================================================================== */
function ob_render_categories() {
	try {
		$terms = get_terms( array(
			'taxonomy'   => 'product_cat',
			'hide_empty' => true,
			'exclude'    => array( get_option( 'default_product_cat' ) ),
			'number'     => 7,
		) );
		if ( is_wp_error( $terms ) || empty( $terms ) ) { return; }
		$title = get_theme_mod( 'ob_categories_title', 'Shop Categories' );
		?>
		<section class="ob-section" style="background:var(--ob-bg)">
			<div class="ob-container">
				<div class="ob-section-head">
					<span class="ob-eyebrow">Browse By Category</span>
					<h2 class="ob-section-title"><?php echo esc_html( $title ); ?></h2>
				</div>
				<div class="ob-cat-grid">
					<?php foreach ( $terms as $term ) : 
						$thumb_id  = get_term_meta( $term->term_id, 'thumbnail_id', true );
						$thumb_url = $thumb_id ? wp_get_attachment_image_url( $thumb_id, 'medium' ) : '';
						?>
						<a href="<?php echo esc_url( get_term_link( $term ) ); ?>" class="ob-cat-card">
							<div class="ob-cat-icon" style="overflow:hidden;background:#fff">
								<?php if ( $thumb_url ) : ?>
									<img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php echo esc_attr( $term->name ); ?>" style="width:100%;height:100%;object-fit:cover;border-radius:10px">
								<?php else : ?>
									<?php echo esc_html( function_exists( 'ob_category_icon' ) ? ob_category_icon( $term->slug ) : '🛍️' ); ?>
								<?php endif; ?>
							</div>
							<span><?php echo esc_html( $term->name ); ?></span>
						</a>
					<?php endforeach; ?>
				</div>
			</div>
		</section>
		<?php
	} catch ( \Throwable $e ) {
		echo '<!-- categories error -->';
	}
}

/* =====================================================================
 * FLASH SALE
 * ===================================================================== */
function ob_render_flash_sale() {
	try {
		if ( ! get_theme_mod( 'ob_flash_enable', true ) || ! function_exists( 'wc_get_products' ) ) { return; }
		$title = get_theme_mod( 'ob_flash_title', 'Best Selling Products' );

		$products = wc_get_products( array( 'limit' => 8, 'orderby' => 'date', 'status' => 'publish', 'on_sale' => true ) );
		if ( empty( $products ) ) {
			$products = wc_get_products( array( 'limit' => 8, 'orderby' => 'date', 'status' => 'publish' ) );
		}
		if ( empty( $products ) ) { return; }
		?>
		<section class="ob-section ob-flash">
			<div class="ob-container">
				<div class="ob-flash-head">
					<div>
						<div class="ob-flash-label"><span class="ob-bolt" style="background:var(--ob-red);padding:6px;border-radius:6px;display:inline-flex"><?php echo ob_icon( 'bolt', 16 ); ?></span> Flash Sale</div>
						<h2 class="ob-section-title" style="text-align:left"><?php echo esc_html( $title ); ?></h2>
					</div>
					<div class="ob-countdown" data-countdown>
						<div class="ob-countdown-unit"><b data-h>06</b><small>HRS</small></div>
						<span class="ob-countdown-sep">:</span>
						<div class="ob-countdown-unit"><b data-m>00</b><small>MIN</small></div>
						<span class="ob-countdown-sep">:</span>
						<div class="ob-countdown-unit"><b data-s>00</b><small>SEC</small></div>
					</div>
				</div>
				<ul class="products ob-products">
					<?php foreach ( $products as $p ) { ob_render_product_card( $p ); } ?>
				</ul>
			</div>
		</section>
		<?php
	} catch ( \Throwable $e ) {
		echo '<!-- flash sale error -->';
	}
}

/* =====================================================================
 * GENERIC PRODUCT SECTION (reusable)
 * ===================================================================== */
function ob_render_section( $tag_slug, $title_prefix, $title_suffix, $orderby, $countdown, $limit ) {
	try {
		if ( ! function_exists( 'wc_get_products' ) ) { return; }

		$title_prefix = trim( (string) $title_prefix );
		$title_suffix = trim( (string) $title_suffix );

		$args = array(
			'limit'  => absint( $limit ) ?: 5,
			'status' => 'publish',
		);

		switch ( $orderby ) {
			case 'super':
				$args['orderby'] = 'date';
				$args['on_sale'] = true;
				break;
			case 'new':
				$args['orderby'] = 'date';
				$args['order']   = 'DESC';
				break;
			case 'best':
				$args['orderby']  = 'popularity';
				break;
			default:
				$args['orderby'] = 'date';
		}

		$products = wc_get_products( $args );
		if ( empty( $products ) ) { return; }

		$bg = ( $orderby === 'super' || $orderby === 'best' ) ? 'var(--ob-bg-soft)' : 'var(--ob-bg)';
		?>
		<section class="ob-section" style="background:<?php echo esc_attr( $bg ); ?>">
			<div class="ob-container">
				<div class="ob-flash-head">
					<div>
						<h2 class="ob-section-title" style="text-align:left">
							<?php echo esc_html( $title_prefix ); ?><?php if ( $title_suffix ) : ?> <span style="color:var(--ob-red)"><?php echo esc_html( $title_suffix ); ?></span><?php endif; ?>
						</h2>
					</div>
					<?php if ( $countdown ) : ?>
						<div class="ob-countdown" data-countdown>
							<div class="ob-countdown-unit"><b data-h>04</b><small>HRS</small></div>
							<span class="ob-countdown-sep">:</span>
							<div class="ob-countdown-unit"><b data-m>30</b><small>MIN</small></div>
							<span class="ob-countdown-sep">:</span>
							<div class="ob-countdown-unit"><b data-s>00</b><small>SEC</small></div>
						</div>
					<?php endif; ?>
				</div>
				<ul class="products ob-products">
					<?php foreach ( $products as $p ) { ob_render_product_card( $p ); } ?>
				</ul>
			</div>
		</section>
		<?php
	} catch ( \Throwable $e ) {
		echo '<!-- section error: ' . esc_html( $e->getMessage() ) . ' -->';
	}
}

/* =====================================================================
 * ALL PRODUCTS SECTION
 * ===================================================================== */
function ob_render_all_products_section( $limit = 12 ) {
	try {
		if ( ! function_exists( 'wc_get_products' ) ) { return; }
		$title    = get_theme_mod( 'ob_all_products_title', 'All Products' );
		$products = wc_get_products( array(
			'limit'   => absint( $limit ) ?: 12,
			'status'  => 'publish',
			'orderby' => 'date',
			'order'   => 'DESC',
		) );
		if ( empty( $products ) ) { return; }
		$shop_url = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop' );
		?>
		<section class="ob-section" style="background:var(--ob-bg)">
			<div class="ob-container">
				<div class="ob-flash-head">
					<div>
						<h2 class="ob-section-title" style="text-align:left"><?php echo esc_html( $title ); ?></h2>
						<p style="margin-top:.25rem;color:var(--ob-gray-500);font-size:.9rem"><?php echo esc_html( count( $products ) ); ?> <?php esc_html_e( 'products found', 'offerbazaarbd' ); ?></p>
					</div>
					<a href="<?php echo esc_url( $shop_url ); ?>" class="ob-btn ob-btn-outline"><?php esc_html_e( 'View all', 'offerbazaarbd' ); ?> <?php echo ob_icon( 'arrow', 16 ); ?></a>
				</div>
				<ul class="products ob-products">
					<?php foreach ( $products as $p ) { ob_render_product_card( $p ); } ?>
				</ul>
			</div>
		</section>
		<?php
	} catch ( \Throwable $e ) {
		echo '<!-- all products error -->';
	}
}

/* =====================================================================
 * COMING SOON
 * ===================================================================== */
function ob_render_coming_soon() {
	try {
		$title = get_theme_mod( 'ob_coming_title', 'Upcoming Arrivals' );
		$desc  = get_theme_mod( 'ob_coming_desc', 'Be the first to know when these become available.' );
		$coming = array(
			array( 'name' => 'Smart Air Fryer 5.5L',     'cat' => 'Kitchen', 'price' => 6500,  'date' => 'April 2026', 'interested' => 234 ),
			array( 'name' => 'Robot Vacuum Cleaner',     'cat' => 'Home',    'price' => 12500, 'date' => 'May 2026',   'interested' => 189 ),
			array( 'name' => 'Electric Pressure Cooker', 'cat' => 'Kitchen', 'price' => 8900,  'date' => 'April 2026', 'interested' => 156 ),
			array( 'name' => 'Smart Watch Tracker',      'cat' => 'Tech',    'price' => 3200,  'date' => 'June 2026',  'interested' => 312 ),
		);
		?>
		<section class="ob-section" style="background:var(--ob-bg-soft)">
			<div class="ob-container">
				<div class="ob-section-head">
					<h2 class="ob-section-title"><?php echo esc_html( $title ); ?></h2>
					<p style="color:var(--ob-gray-500);font-size:.88rem"><?php echo esc_html( $desc ); ?></p>
				</div>
				<div class="ob-products" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
					<?php foreach ( $coming as $c ) : ?>
						<div class="ob-product">
							<div class="ob-product-media" style="background:var(--ob-bg);display:flex;align-items:center;justify-content:center">
								<span style="font-size:3rem;opacity:.5">📦</span>
							</div>
							<div class="ob-product-body">
								<span class="ob-product-cat"><?php echo esc_html( $c['cat'] ); ?></span>
								<h3 class="ob-product-title" style="min-height:auto"><?php echo esc_html( $c['name'] ); ?></h3>
								<div style="display:flex;justify-content:space-between;margin:.5rem 0;padding-bottom:.5rem;border-bottom:1px dashed var(--ob-border)">
									<div><small style="color:var(--ob-gray-500)">Expected</small><div style="font-weight:900;color:var(--ob-red)">৳<?php echo esc_html( number_format( $c['price'] ) ); ?></div></div>
									<div style="text-align:right"><small style="color:var(--ob-gray-500)">Interested</small><div style="font-weight:900"><?php echo esc_html( $c['interested'] ); ?></div></div>
								</div>
								<button class="ob-order-btn" onclick="this.textContent='✅ Notified!';this.disabled=true">🔔 Notify Me</button>
							</div>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		</section>
		<?php
	} catch ( \Throwable $e ) {
		echo '<!-- coming soon error -->';
	}
}

/* =====================================================================
 * FEATURES (Why Choose Us)
 * ===================================================================== */
function ob_render_features() {
	$title = get_theme_mod( 'ob_features_title', 'The Offer Bazaar Promise' );
	$features = array(
		array( 'trending', 'Best Prices in BD', 'Up to 70% off on premium products.', 'background:#dc2626' ),
		array( 'award', '100% Authentic', 'Genuine products, quality-checked.', 'background:#059669' ),
		array( 'headset', '24/7 Support', 'Friendly team ready to help.', 'background:#2196F3' ),
		array( 'card', 'Cash on Delivery', 'Pay when you receive. Safe & easy.', 'background:#000' ),
	);
	?>
	<section class="ob-section" style="background:var(--ob-bg-soft)">
		<div class="ob-container">
			<div class="ob-section-head">
				<h2 class="ob-section-title"><?php echo esc_html( $title ); ?></h2>
			</div>
			<div class="ob-features">
				<?php foreach ( $features as $f ) : ?>
					<div class="ob-feature-card">
						<div class="ob-feature-icon" style="<?php echo esc_attr( $f[3] ); ?>"><?php echo ob_icon( $f[0], 24 ); ?></div>
						<h3><?php echo esc_html( $f[1] ); ?></h3>
						<p><?php echo esc_html( $f[2] ); ?></p>
					</div>
				<?php endforeach; ?>
			</div>
		</div>
	</section>
	<?php
}

/* =====================================================================
 * QUICK VIEW MODAL
 * ===================================================================== */
function ob_quick_view_template( $product ) {
	try {
		if ( ! $product || ! is_object( $product ) ) { return; }
		?>
		<div class="ob-qv" style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
			<div class="ob-qv-media" style="background:var(--ob-bg);padding:1.5rem"><?php echo $product->get_image( 'woocommerce_single' ); ?></div>
			<div class="ob-qv-body" style="padding:1.5rem">
				<h2 style="font-size:1.3rem"><?php echo esc_html( $product->get_name() ); ?></h2>
				<div class="ob-price" style="margin:.85rem 0"><?php echo wp_kses_post( $product->get_price_html() ); ?></div>
				<p style="color:var(--ob-gray-700);font-size:.9rem"><?php echo wp_kses_post( wp_trim_words( $product->get_short_description() ?: $product->get_description(), 30 ) ); ?></p>
				<div style="display:flex;gap:.6rem;margin-top:1rem;flex-wrap:wrap">
					<?php if ( $product->is_type( 'simple' ) ) : ?>
						<button class="ob-btn ob-btn-red" data-add-to-cart="<?php echo esc_attr( $product->get_id() ); ?>"><?php echo ob_icon( 'cart', 16 ); ?> Add to cart</button>
						<a href="<?php echo esc_url( add_query_arg( array( 'ob-quick-buy' => $product->get_id() ), function_exists( 'wc_get_checkout_url' ) ? wc_get_checkout_url() : '' ) ); ?>" class="ob-btn ob-btn-black">অর্ডার করুন</a>
					<?php endif; ?>
					<a href="<?php echo esc_url( $product->get_permalink() ); ?>" class="ob-btn ob-btn-outline">View Details</a>
				</div>
			</div>
		</div>
		<?php
	} catch ( \Throwable $e ) {
		echo '<!-- quick view error -->';
	}
}

/* =====================================================================
 * SHOP SIDEBAR FILTERS
 * ===================================================================== */
function ob_get_shop_filters() {
	try {
		$terms = get_terms( array( 'taxonomy' => 'product_cat', 'hide_empty' => true, 'exclude' => array( get_option( 'default_product_cat' ) ) ) );
		if ( is_wp_error( $terms ) ) { return; }
		$shop = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop' );
		?>
		<div class="ob-sidebar-card">
			<h3><?php echo ob_icon( 'tag', 16 ); ?> Categories</h3>
			<ul style="list-style:none;margin:0;padding:0">
				<li style="margin-bottom:.4rem"><a href="<?php echo esc_url( $shop ); ?>" style="font-weight:700">All Categories</a></li>
				<?php foreach ( $terms as $t ) : ?>
					<li style="margin-bottom:.4rem"><a href="<?php echo esc_url( get_term_link( $t ) ); ?>"><?php echo esc_html( function_exists( 'ob_category_icon' ) ? ob_category_icon( $t->slug ) : '' ); ?> <?php echo esc_html( $t->name ); ?> <small>(<?php echo esc_html( $t->count ); ?>)</small></a></li>
				<?php endforeach; ?>
			</ul>
		</div>
		<?php
	} catch ( \Throwable $e ) {
		// skip
	}
}
