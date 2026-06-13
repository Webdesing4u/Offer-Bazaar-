<?php
/**
 * Offer Bazaar BD — Theme Functions
 *
 * Full-featured WooCommerce theme bootstrap. Registers theme support,
 * menus, widget areas, assets, AJAX handlers (cart, wishlist, quick view,
 * load more), customizer options, and all helper functions used across
 * the templates.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'OB_VERSION', '1.0.0' );
define( 'OB_DIR', get_template_directory() );
define( 'OB_URI', get_template_directory_uri() );

/* =====================================================================
 * 1. THEME SETUP
 * ===================================================================== */
function ob_theme_setup() {
	load_theme_textdomain( 'offerbazaarbd', OB_DIR . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'custom-logo', array(
		'height'      => 60,
		'width'       => 220,
		'flex-height' => true,
		'flex-width'  => true,
	) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );

	// WooCommerce support + features.
	add_theme_support( 'woocommerce', array(
		'thumbnail_image_width' => 400,
		'single_image_width'    => 700,
		'product_grid'          => array(
			'default_columns' => 4,
			'default_rows'    => 4,
			'min_columns'     => 2,
			'max_columns'     => 6,
		),
	) );
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-lightbox' );
	add_theme_support( 'wc-product-gallery-slider' );

	register_nav_menus( array(
		'primary'    => __( 'Primary Menu', 'offerbazaarbd' ),
		'categories' => __( 'Category Menu', 'offerbazaarbd' ),
		'footer'     => __( 'Footer Menu', 'offerbazaarbd' ),
	) );

	// Default content width.
	if ( ! isset( $GLOBALS['content_width'] ) ) {
		$GLOBALS['content_width'] = 1280;
	}
}
add_action( 'after_setup_theme', 'ob_theme_setup' );

/* =====================================================================
 * 1.5 ELEMENTOR COMPATIBILITY
 * Reduce builder conflicts and register theme locations safely.
 * ===================================================================== */
function ob_elementor_compat() {
	// Let Elementor/Pro know this theme supports their locations.
	add_theme_support( 'editor-styles' );
}
add_action( 'after_setup_theme', 'ob_elementor_compat', 20 );

function ob_register_elementor_locations( $elementor_theme_manager ) {
	if ( is_object( $elementor_theme_manager ) && method_exists( $elementor_theme_manager, 'register_all_core_location' ) ) {
		$elementor_theme_manager->register_all_core_location();
	}
}
add_action( 'elementor/theme/register_locations', 'ob_register_elementor_locations' );

// Prevent Elementor CSS from boxing our main wrappers unnecessarily.
add_filter( 'elementor/frontend/print_google_fonts', '__return_true' );

/* =====================================================================
 * 2. ASSETS (CSS / JS)
 * ===================================================================== */
function ob_enqueue_assets() {
	// Google fonts (Inter + Bengali support).
	wp_enqueue_style( 'ob-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Hind+Siliguri:wght@400;500;600;700&display=swap', array(), null );

	// Main theme stylesheet.
	wp_enqueue_style( 'ob-style', get_stylesheet_uri(), array( 'ob-fonts' ), OB_VERSION );

	// Theme scripts.
	wp_enqueue_script( 'ob-scripts', OB_URI . '/assets/js/theme.js', array( 'jquery' ), OB_VERSION, true );

	// Pass data to JS (AJAX, nonces, settings).
	wp_localize_script( 'ob-scripts', 'obData', array(
		'ajaxUrl'      => admin_url( 'admin-ajax.php' ),
		'nonce'        => wp_create_nonce( 'ob_nonce' ),
		'cartUrl'      => function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : '',
		'checkoutUrl'  => function_exists( 'wc_get_checkout_url' ) ? wc_get_checkout_url() : '',
		'isCart'       => function_exists( 'is_cart' ) ? is_cart() : false,
		'flashEnds'    => get_theme_mod( 'ob_flash_hours', 6 ),
		'i18n'         => array(
			'added'      => __( 'Added to cart!', 'offerbazaarbd' ),
			'wishAdd'    => __( 'Added to wishlist', 'offerbazaarbd' ),
			'wishRemove' => __( 'Removed from wishlist', 'offerbazaarbd' ),
		),
	) );

	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}
add_action( 'wp_enqueue_scripts', 'ob_enqueue_assets' );

/* =====================================================================
 * 3. WIDGET AREAS
 * ===================================================================== */
function ob_widgets_init() {
	register_sidebar( array(
		'name'          => __( 'Shop Sidebar', 'offerbazaarbd' ),
		'id'            => 'shop-sidebar',
		'description'   => __( 'Sidebar shown on shop & archive pages.', 'offerbazaarbd' ),
		'before_widget' => '<div class="ob-sidebar-card widget %2$s">',
		'after_widget'  => '</div>',
		'before_title'  => '<h3 class="widget-title">',
		'after_title'   => '</h3>',
	) );

	for ( $i = 1; $i <= 4; $i++ ) {
		register_sidebar( array(
			/* translators: %d footer column number */
			'name'          => sprintf( __( 'Footer Column %d', 'offerbazaarbd' ), $i ),
			'id'            => 'footer-' . $i,
			'before_widget' => '<div class="ob-footer-col widget %2$s">',
			'after_widget'  => '</div>',
			'before_title'  => '<h4>',
			'after_title'   => '</h4>',
		) );
	}
}
add_action( 'widgets_init', 'ob_widgets_init' );

/* =====================================================================
 * 4. WOOCOMMERCE CUSTOMISATIONS
 * ===================================================================== */

// Remove default WooCommerce wrappers — we provide our own.
remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );

// We print our own archive breadcrumb/title in woocommerce.php.
remove_action( 'woocommerce_before_main_content', 'woocommerce_breadcrumb', 20 );
add_filter( 'woocommerce_show_page_title', '__return_false' );

function ob_wrapper_start() {
	echo '<main id="primary" class="ob-container ob-section"><div class="ob-shop-layout"><div class="ob-shop-main">';
}
add_action( 'woocommerce_before_main_content', 'ob_wrapper_start', 10 );

function ob_wrapper_end() {
	echo '</div>'; // .ob-shop-main
	if ( is_active_sidebar( 'shop-sidebar' ) && ( is_shop() || is_product_category() || is_product_tag() ) ) {
		echo '<aside class="ob-sidebar">';
		ob_get_shop_filters();
		dynamic_sidebar( 'shop-sidebar' );
		echo '</aside>';
	}
	echo '</div></main>';
}
add_action( 'woocommerce_after_main_content', 'ob_wrapper_end', 10 );

// Products per row.
add_filter( 'loop_shop_columns', function () {
	return absint( get_theme_mod( 'ob_shop_columns', 4 ) );
} );

// Products per page.
add_filter( 'loop_shop_per_page', function () {
	return absint( get_theme_mod( 'ob_per_page', 16 ) );
} );

// Sale flash — keep, but use percentage.
add_filter( 'woocommerce_sale_flash', 'ob_sale_flash', 10, 3 );
function ob_sale_flash( $html, $post, $product ) {
	$percentage = ob_discount_percentage( $product );
	if ( $percentage ) {
		return '<span class="onsale">-' . esc_html( $percentage ) . '%</span>';
	}
	return $html;
}

// Remove single product meta (Categories/Tags/SKU).
remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_meta', 40 );

// Add custom single-product quick order button.
add_action( 'woocommerce_after_add_to_cart_button', 'ob_single_quick_order_button', 20 );
function ob_single_quick_order_button() {
	global $product;
	if ( ! $product || ! $product->is_purchasable() || ! $product->is_in_stock() ) {
		return;
	}
	$checkout = function_exists( 'wc_get_checkout_url' ) ? wc_get_checkout_url() : home_url( '/checkout' );
	echo '<a href="' . esc_url( add_query_arg( array( 'ob-quick-buy' => $product->get_id(), 'quantity' => 1 ), $checkout ) ) . '" class="ob-order-btn ob-single-order-btn" data-single-quick-buy rel="nofollow">অর্ডার করুন</a>';
}

// Add "অর্ডার করুন" quick-buy button on loop items (Bengali quick order).
add_action( 'woocommerce_after_shop_loop_item', 'ob_quick_order_button', 12 );
function ob_quick_order_button() {
	global $product;
	if ( ! $product || ! $product->is_purchasable() || ! $product->is_in_stock() ) {
		return;
	}
	if ( $product->is_type( 'simple' ) ) {
		$url = add_query_arg( array(
			'ob-quick-buy' => $product->get_id(),
			'quantity'     => 1,
		), wc_get_checkout_url() );
		echo '<a href="' . esc_url( $url ) . '" class="button ob-order-btn" rel="nofollow">অর্ডার করুন</a>';
	}
}

// Handle the quick-buy: empty cart, add product, go to checkout.
add_action( 'template_redirect', 'ob_handle_quick_buy' );
function ob_handle_quick_buy() {
	if ( empty( $_GET['ob-quick-buy'] ) || ! function_exists( 'WC' ) ) {
		return;
	}
	$product_id = absint( $_GET['ob-quick-buy'] );
	$quantity   = isset( $_GET['quantity'] ) ? absint( $_GET['quantity'] ) : 1;
	if ( $product_id ) {
		WC()->cart->empty_cart();
		WC()->cart->add_to_cart( $product_id, $quantity );
		wp_safe_redirect( wc_get_checkout_url() );
		exit;
	}
}

/* =====================================================================
 * 5. AJAX HANDLERS
 * ===================================================================== */

// AJAX add to cart (works for logged-in & guests).
function ob_ajax_add_to_cart() {
	check_ajax_referer( 'ob_nonce', 'nonce' );
	$product_id = absint( $_POST['product_id'] ?? 0 );
	$quantity   = max( 1, absint( $_POST['quantity'] ?? 1 ) );

	if ( ! $product_id || ! function_exists( 'WC' ) ) {
		wp_send_json_error( array( 'message' => __( 'Invalid product.', 'offerbazaarbd' ) ) );
	}

	$added = WC()->cart->add_to_cart( $product_id, $quantity );
	if ( $added ) {
		wp_send_json_success( array(
			'count'    => WC()->cart->get_cart_contents_count(),
			'subtotal' => WC()->cart->get_cart_subtotal(),
			'fragments'=> ob_get_cart_fragments(),
			'message'  => __( 'Added to cart!', 'offerbazaarbd' ),
		) );
	}
	wp_send_json_error( array( 'message' => __( 'Could not add to cart.', 'offerbazaarbd' ) ) );
}
add_action( 'wp_ajax_ob_add_to_cart', 'ob_ajax_add_to_cart' );
add_action( 'wp_ajax_nopriv_ob_add_to_cart', 'ob_ajax_add_to_cart' );

// AJAX update / remove cart item.
function ob_ajax_update_cart() {
	check_ajax_referer( 'ob_nonce', 'nonce' );
	$key      = sanitize_text_field( $_POST['key'] ?? '' );
	$quantity = absint( $_POST['quantity'] ?? 0 );
	if ( $key && function_exists( 'WC' ) ) {
		if ( $quantity > 0 ) {
			WC()->cart->set_quantity( $key, $quantity, true );
		} else {
			WC()->cart->remove_cart_item( $key );
		}
		wp_send_json_success( array(
			'count'     => WC()->cart->get_cart_contents_count(),
			'fragments' => ob_get_cart_fragments(),
		) );
	}
	wp_send_json_error();
}
add_action( 'wp_ajax_ob_update_cart', 'ob_ajax_update_cart' );
add_action( 'wp_ajax_nopriv_ob_update_cart', 'ob_ajax_update_cart' );

// AJAX quick view — return product HTML.
function ob_ajax_quick_view() {
	check_ajax_referer( 'ob_nonce', 'nonce' );
	$product_id = absint( $_POST['product_id'] ?? 0 );
	$product    = wc_get_product( $product_id );
	if ( ! $product ) {
		wp_send_json_error();
	}
	ob_start();
	ob_quick_view_template( $product );
	wp_send_json_success( array( 'html' => ob_get_clean() ) );
}
add_action( 'wp_ajax_ob_quick_view', 'ob_ajax_quick_view' );
add_action( 'wp_ajax_nopriv_ob_quick_view', 'ob_ajax_quick_view' );

// AJAX wishlist toggle (cookie based for guests, meta for users).
function ob_ajax_wishlist() {
	check_ajax_referer( 'ob_nonce', 'nonce' );
	$product_id = absint( $_POST['product_id'] ?? 0 );
	$list       = ob_get_wishlist();

	if ( in_array( $product_id, $list, true ) ) {
		$list   = array_diff( $list, array( $product_id ) );
		$active = false;
	} else {
		$list[] = $product_id;
		$active = true;
	}
	ob_save_wishlist( $list );
	wp_send_json_success( array( 'active' => $active, 'count' => count( $list ) ) );
}
add_action( 'wp_ajax_ob_wishlist', 'ob_ajax_wishlist' );
add_action( 'wp_ajax_nopriv_ob_wishlist', 'ob_ajax_wishlist' );

// AJAX live search.
function ob_ajax_search() {
	check_ajax_referer( 'ob_nonce', 'nonce' );
	$term  = sanitize_text_field( $_POST['term'] ?? '' );
	$query = new WP_Query( array(
		'post_type'      => 'product',
		'posts_per_page' => 6,
		's'              => $term,
		'post_status'    => 'publish',
	) );
	$results = array();
	while ( $query->have_posts() ) {
		$query->the_post();
		$product   = wc_get_product( get_the_ID() );
		$results[] = array(
			'title' => get_the_title(),
			'url'   => get_permalink(),
			'price' => $product ? $product->get_price_html() : '',
			'image' => get_the_post_thumbnail_url( get_the_ID(), 'thumbnail' ),
		);
	}
	wp_reset_postdata();
	wp_send_json_success( $results );
}
add_action( 'wp_ajax_ob_search', 'ob_ajax_search' );
add_action( 'wp_ajax_nopriv_ob_search', 'ob_ajax_search' );

/* =====================================================================
 * 6. HELPER FUNCTIONS
 * ===================================================================== */

/** Discount percentage for a product (handles variable products). */
function ob_discount_percentage( $product ) {
	if ( ! $product ) { return 0; }
	if ( $product->is_type( 'variable' ) ) {
		$prices  = $product->get_variation_prices();
		$regular = max( $prices['regular_price'] );
		$sale    = min( $prices['price'] );
	} else {
		$regular = (float) $product->get_regular_price();
		$sale    = (float) $product->get_sale_price();
	}
	if ( $regular > 0 && $sale > 0 && $sale < $regular ) {
		return round( ( ( $regular - $sale ) / $regular ) * 100 );
	}
	return 0;
}

/** Cart fragments for AJAX refresh. */
function ob_get_cart_fragments() {
	ob_start();
	ob_mini_cart();
	$mini     = ob_get_clean();
	$count    = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
	$subtotal = ( function_exists( 'WC' ) && WC()->cart ) ? wp_strip_all_tags( WC()->cart->get_cart_subtotal() ) : 'BDT 0';
	return array(
		'.ob-cart-count'      => '<span class="ob-cart-count ob-badge">' . esc_html( $count ) . '</span>',
		'.ob-cart-count-text' => '<span class="ob-cart-count-text">' . esc_html( $count ) . '</span>',
		'.ob-cart-total'      => '<span class="ob-cart-total">' . esc_html( $subtotal ) . '</span>',
		'.ob-drawer-body'     => '<div class="ob-drawer-body">' . $mini . '</div>',
	);
}

/** Get wishlist IDs. */
function ob_get_wishlist() {
	if ( is_user_logged_in() ) {
		$list = get_user_meta( get_current_user_id(), '_ob_wishlist', true );
		return is_array( $list ) ? array_map( 'absint', $list ) : array();
	}
	if ( ! empty( $_COOKIE['ob_wishlist'] ) ) {
		$list = explode( ',', sanitize_text_field( wp_unslash( $_COOKIE['ob_wishlist'] ) ) );
		return array_filter( array_map( 'absint', $list ) );
	}
	return array();
}

/** Save wishlist IDs. */
function ob_save_wishlist( $list ) {
	$list = array_values( array_unique( array_map( 'absint', $list ) ) );
	if ( is_user_logged_in() ) {
		update_user_meta( get_current_user_id(), '_ob_wishlist', $list );
	}
	setcookie( 'ob_wishlist', implode( ',', $list ), time() + MONTH_IN_SECONDS, COOKIEPATH, COOKIE_DOMAIN );
}

/** Category icon map (matches the original site categories). */
function ob_category_icon( $slug ) {
	$icons = array(
		'filter-faucet'        => '🚰',
		'kitchen-accessories'  => '🍳',
		'bathroom-gadgets'     => '🛁',
		'grinder-chopper'      => '🔪',
		'home-appliance-gadget'=> '🏠',
		'home-supplies'        => '📦',
		'beauty-personal-care' => '💆',
	);
	return $icons[ $slug ] ?? '🛍️';
}

/** Render rating stars markup. */
function ob_render_stars( $rating ) {
	$rating = (float) $rating;
	$out    = '<div class="ob-stars">';
	for ( $i = 1; $i <= 5; $i++ ) {
		$fill = $i <= round( $rating ) ? '#fbbf24' : '#e2e8f0';
		$out .= '<svg viewBox="0 0 24 24" fill="' . $fill . '"><path d="M12 2l3 6.5 7 .9-5 4.8 1.2 7-6.4-3.4L5.2 21l1.2-7-5-4.8 7-.9z"/></svg>';
	}
	$out .= '</div>';
	return $out;
}

/* =====================================================================
 * 7. THEME CUSTOMIZER (all options configurable, brand colours preset)
 * ===================================================================== */
require_once OB_DIR . '/inc/customizer.php';
require_once OB_DIR . '/inc/template-parts.php';
require_once OB_DIR . '/inc/woocommerce-cart.php';

/* =====================================================================
 * 7.5 WOOCOMMERCE SHIPPING ZONES & METHODS
 * Setup on theme activation — runs once then gets stored in options.
 * Zones: Inside Dhaka, Outside Dhaka (rest of BD).
 * Methods: Flat rate, Free shipping over 2000 BDT, Express.
 * ===================================================================== */
// Run the (one-time) shipping setup safely after admin loads — this is more
// robust than after_switch_theme because it also self-heals after a "Resume".
add_action( 'admin_init', 'ob_setup_shipping_zones' );
function ob_setup_shipping_zones() {
	// Only attempt in admin, once, and only if WooCommerce is fully loaded.
	if ( ! function_exists( 'WC' ) || ! class_exists( 'WC_Shipping_Zone' ) ) { return; }

	// Versioned setup so future shipping changes can self-heal.
	$setup_version = '2.1.0';
	if ( get_option( 'ob_shipping_setup_done' ) === $setup_version ) { return; }

	// Wrap everything so a problem here can never fatal / pause the theme.
	try {
		// Remove zones we created earlier so updates don't duplicate methods.
		$existing = get_option( 'ob_created_zones', array() );
		if ( is_array( $existing ) ) {
			foreach ( $existing as $zone_id ) {
				$zone = new WC_Shipping_Zone( absint( $zone_id ) );
				if ( $zone && method_exists( $zone, 'delete' ) ) {
					$zone->delete( true );
				}
			}
		}
		$created = array();

		// Zone 1: Inside Dhaka — flat 70 BDT, free over 1500.
		$zone1 = new WC_Shipping_Zone();
		$zone1->set_zone_name( 'Inside Dhaka' );
		$zone1->set_zone_order( 1 );
		$zone1->add_location( 'Dhaka', 'city' );
		$zone1->add_location( 'Gazipur', 'city' );
		$zone1->add_location( 'Narayanganj', 'city' );
		$zone1->add_location( 'Savar', 'city' );
		$zone1->add_shipping_method( 'flat_rate' );
		$zone1->add_shipping_method( 'free_shipping' );
		$zone1->add_shipping_method( 'local_pickup' );
		$created[] = $zone1->save();

		// Zone 2: Outside Dhaka (rest of Bangladesh).
		// NOTE: WC_Shipping_Zone has no exclude_location(); zone ordering
		// already routes Dhaka customers to Zone 1 first, so country = BD here.
		$zone2 = new WC_Shipping_Zone();
		$zone2->set_zone_name( 'Outside Dhaka (Rest of BD)' );
		$zone2->set_zone_order( 2 );
		$zone2->add_location( 'BD', 'country' );
		$zone2->add_shipping_method( 'flat_rate' );
		$zone2->add_shipping_method( 'free_shipping' );
		$created[] = $zone2->save();

		// Zone 3: Express (everywhere) — 200 BDT.
		$zone3 = new WC_Shipping_Zone();
		$zone3->set_zone_name( 'Express Delivery (24 Hours)' );
		$zone3->set_zone_order( 3 );
		$zone3->add_location( 'BD', 'country' );
		$zone3->add_shipping_method( 'flat_rate' );
		$created[] = $zone3->save();

		// Configure method costs.
		update_option( 'woocommerce_flat_rate_1_cost', '70' );
		update_option( 'woocommerce_flat_rate_2_cost', '100' );
		update_option( 'woocommerce_flat_rate_3_cost', '150' );

		// Free shipping: requires min 1500 BDT order.
		update_option( 'woocommerce_free_shipping_1_requires', 'min_amount' );
		update_option( 'woocommerce_free_shipping_1_min_amount', '1500' );
		update_option( 'woocommerce_free_shipping_2_requires', 'min_amount' );
		update_option( 'woocommerce_free_shipping_2_min_amount', '1500' );

		update_option( 'woocommerce_currency', 'BDT' );
		update_option( 'woocommerce_currency_pos', 'left_space' );
		update_option( 'woocommerce_price_thousand_sep', ',' );
		update_option( 'woocommerce_price_decimal_sep', '.' );
		update_option( 'woocommerce_price_num_decimals', 0 );

		update_option( 'ob_shipping_setup_done', $setup_version );
		update_option( 'ob_created_zones', $created );
	} catch ( \Throwable $e ) {
		// Never let setup break the site; admin can configure shipping manually.
		return;
	}
}

/* =====================================================================
 * 8. MISC TWEAKS
 * ===================================================================== */

// Body class.
add_filter( 'body_class', function ( $classes ) {
	$classes[] = 'offerbazaarbd';
	return $classes;
} );

// Excerpt length & more.
add_filter( 'excerpt_length', function () { return 22; } );
add_filter( 'excerpt_more', function () { return '…'; } );

/* =====================================================================
 * Shipping method label customizations
 * ===================================================================== */
add_filter( 'woocommerce_package_rates', 'ob_custom_shipping_labels', 10, 2 );
function ob_custom_shipping_labels( $rates, $package ) {
	$inside_dhaka  = array( 'ঢাকা', 'গাজীপুর', 'নারায়ণগঞ্জ', 'সাভার', 'Dhaka', 'Gazipur', 'Narayanganj', 'Savar' );
	$selected_area = '';
	if ( function_exists( 'WC' ) && WC()->customer ) {
		$selected_area = WC()->customer->get_billing_state();
		if ( ! $selected_area ) {
			$selected_area = WC()->customer->get_billing_city();
		}
	}
	$is_inside = in_array( $selected_area, $inside_dhaka, true );

	$flat_total = 0;
	foreach ( $rates as $rate ) {
		if ( 'flat_rate' === $rate->method_id ) { $flat_total++; }
	}

	$flat_seen = 0;
	foreach ( $rates as $rate_id => $rate ) {
		$method_id = $rate->method_id;

		if ( 'flat_rate' === $method_id ) {
			$flat_seen++;
			if ( 1 === $flat_total ) {
				// If only one flat rate exists, make it context-aware.
				$rates[ $rate_id ]->label = $is_inside ? '🛵 ঢাকার ভিতরে (১–২ দিন)' : '🚚 ঢাকার বাইরে (২–৪ দিন)';
				$rates[ $rate_id ]->cost  = $is_inside ? 70 : 100;
			} else {
				if ( 1 === $flat_seen ) {
					$rates[ $rate_id ]->label = '🛵 ঢাকার ভিতরে (১–২ দিন)';
					$rates[ $rate_id ]->cost  = 70;
				} elseif ( 2 === $flat_seen ) {
					$rates[ $rate_id ]->label = '🚚 ঢাকার বাইরে (২–৪ দিন)';
					$rates[ $rate_id ]->cost  = 100;
				} else {
					$rates[ $rate_id ]->label = '⚡ এক্সপ্রেস ডেলিভারি (২৪ ঘন্টা)';
					$rates[ $rate_id ]->cost  = 150;
				}
			}
		}

		if ( 'free_shipping' === $method_id ) {
			$rates[ $rate_id ]->label = '🎉 ফ্রি ডেলিভারি (৳১,৫০০+ অর্ডার)';
		}

		if ( 'local_pickup' === $method_id ) {
			$rates[ $rate_id ]->label = '🏪 স্টোর থেকে সংগ্রহ (ফ্রি)';
		}
	}

	// If multiple flat rates show together, keep only the relevant one.
	if ( $flat_total > 1 ) {
		$flat_seen = 0;
		foreach ( $rates as $rate_id => $rate ) {
			if ( 'flat_rate' === $rate->method_id ) {
				$flat_seen++;
				if ( $is_inside && 2 === $flat_seen ) {
					unset( $rates[ $rate_id ] );
				}
				if ( ! $is_inside && 1 === $flat_seen ) {
					unset( $rates[ $rate_id ] );
				}
			}
		}
	}

	return $rates;
}

// Free shipping threshold notice on cart/checkout.
add_action( 'woocommerce_before_cart', 'ob_free_shipping_notice' );
add_action( 'woocommerce_before_checkout_form', 'ob_free_shipping_notice' );
function ob_free_shipping_notice() {
	if ( ! function_exists( 'WC' ) || ! WC()->cart || WC()->cart->is_empty() ) { return; }
	$threshold = 1500;
	$current   = WC()->cart->get_subtotal();
	if ( $current >= $threshold ) {
		echo '<div class="woocommerce-message" style="border-top-color:#059669;background:#ecfdf5;color:#065f46"><strong>🎉 আপনি ফ্রি ডেলিভারির জন্য যোগ্য!</strong> আপনার অর্ডার ৳' . esc_html( $threshold ) . ' এর বেশি।</div>';
	} else {
		$remaining = $threshold - $current;
		echo '<div class="woocommerce-info" style="border-top-color:#f59e0b;background:#fffbeb;color:#92400e"><strong>🚚 ৳' . esc_html( $threshold ) . '+ অর্ডারে ফ্রি ডেলিভারি!</strong> আরও ৳' . esc_html( number_format_i18n( $remaining ) ) . ' যোগ করুন।</div>';
	}
}

// Currency symbol BDT as text.
add_filter( 'woocommerce_currency_symbol', function ( $symbol, $currency ) {
	if ( 'BDT' === $currency ) { return 'BDT'; }
	return $symbol;
}, 10, 2 );

/* =====================================================================
 * BENGALI CHECKOUT FIELDS — District dropdown, no Area, Bangla labels
 * ===================================================================== */
function ob_bd_districts() {
	return array(
		'ঢাকা', 'গাজীপুর', 'নারায়ণগঞ্জ', 'সাভার', 'চট্টগ্রাম', 'কুমিল্লা',
		'সিলেট', 'রাজশাহী', 'খুলনা', 'বরিশাল', 'রংপুর', 'ময়মনসিংহ',
		'নরসিংদী', 'টাঙ্গাইল', 'বগুড়া', 'যশোর', 'দিনাজপুর', 'কক্সবাজার',
		'ফরিদপুর', 'পাবনা', 'কুষ্টিয়া', 'নোয়াখালী', 'ফেনী', 'ব্রাহ্মণবাড়িয়া',
		'জামালপুর', 'মাদারীপুর', 'মানিকগঞ্জ', 'মুন্সিগঞ্জ', 'কিশোরগঞ্জ', 'নেত্রকোণা',
		'চাঁদপুর', 'লক্ষ্মীপুর', 'চাঁপাইনবাবগঞ্জ', 'নওগাঁ', 'নাটোর', 'সিরাজগঞ্জ',
		'জয়পুরহাট', 'গাইবান্ধা', 'কুড়িগ্রাম', 'লালমনিরহাট', 'নীলফামারী', 'পঞ্চগড়',
		'ঠাকুরগাঁও', 'সাতক্ষীরা', 'বাগেরহাট', 'চুয়াডাঙ্গা', 'ঝিনাইদহ', 'মাগুরা',
		'মেহেরপুর', 'নড়াইল', 'পিরোজপুর', 'ঝালকাঠি', 'পটুয়াখালী', 'বরগুনা',
		'ভোলা', 'হবিগঞ্জ', 'মৌলভীবাজার', 'সুনামগঞ্জ', 'রাঙ্গামাটি', 'বান্দরবান',
		'খাগড়াছড়ি', 'শেরপুর', 'রাজবাড়ী', 'গোপালগঞ্জ', 'শরীয়তপুর',
	);
}

add_filter( 'woocommerce_states', function ( $states ) {
	$states['BD'] = array_combine( ob_bd_districts(), ob_bd_districts() );
	return $states;
} );

add_filter( 'woocommerce_checkout_fields', 'ob_bengali_checkout_fields' );
function ob_bengali_checkout_fields( $fields ) {
	$districts = array( '' => 'জেলা নির্বাচন করুন' );
	foreach ( ob_bd_districts() as $d ) {
		$districts[ $d ] = $d;
	}

	// Billing fields — Bangla labels.
	$fields['billing']['billing_first_name']['label']       = 'পুরো নাম';
	$fields['billing']['billing_first_name']['placeholder']  = 'আপনার পুরো নাম';
	$fields['billing']['billing_first_name']['class']        = array( 'form-row-wide' );
	$fields['billing']['billing_first_name']['priority']     = 10;

	$fields['billing']['billing_phone']['label']       = 'মোবাইল নম্বর';
	$fields['billing']['billing_phone']['placeholder']  = '০১XXXXXXXXX';
	$fields['billing']['billing_phone']['class']        = array( 'form-row-wide' );
	$fields['billing']['billing_phone']['priority']     = 20;
	$fields['billing']['billing_phone']['required']     = true;

	$fields['billing']['billing_email']['label']       = 'ইমেইল (ঐচ্ছিক)';
	$fields['billing']['billing_email']['required']     = false;
	$fields['billing']['billing_email']['priority']     = 30;

	// District dropdown uses billing_state so shipping methods can depend on region/state.
	$fields['billing']['billing_state'] = array(
		'type'     => 'select',
		'label'    => 'জেলা',
		'required' => true,
		'class'    => array( 'form-row-wide' ),
		'options'  => $districts,
		'default'  => 'ঢাকা',
		'priority' => 40,
	);

	// Full address.
	$fields['billing']['billing_address_1']['label']       = 'সম্পূর্ণ ঠিকানা';
	$fields['billing']['billing_address_1']['placeholder']  = 'বাসা, রোড, এলাকা, থানা...';
	$fields['billing']['billing_address_1']['class']        = array( 'form-row-wide' );
	$fields['billing']['billing_address_1']['priority']     = 50;

	// Remove unused fields.
	unset( $fields['billing']['billing_last_name'] );
	unset( $fields['billing']['billing_company'] );
	unset( $fields['billing']['billing_address_2'] );
	unset( $fields['billing']['billing_postcode'] );
	unset( $fields['billing']['billing_city'] );
	unset( $fields['billing']['billing_country'] );

	// Order notes label.
	if ( isset( $fields['order']['order_comments'] ) ) {
		$fields['order']['order_comments']['label']       = 'ডেলিভারি নোট (ঐচ্ছিক)';
		$fields['order']['order_comments']['placeholder']  = 'বিশেষ কোনো নির্দেশনা থাকলে লিখুন...';
	}

	return $fields;
}

// Default country to Bangladesh, hide country selector.
add_filter( 'woocommerce_default_address_fields', function ( $fields ) {
	if ( isset( $fields['country'] ) ) {
		$fields['country']['default'] = 'BD';
	}
	return $fields;
} );

// Force billing country to BD on checkout (since field removed).
add_filter( 'woocommerce_checkout_posted_data', function ( $data ) {
	$data['billing_country']  = 'BD';
	$data['shipping_country'] = 'BD';
	return $data;
} );

// Rename place-order button.
add_filter( 'woocommerce_order_button_text', function () {
	return 'অর্ডার কনফার্ম করুন';
} );

// Seed default customer location so checkout doesn't show address error before input.
add_action( 'template_redirect', function () {
	if ( function_exists( 'is_checkout' ) && is_checkout() && function_exists( 'WC' ) && WC()->customer ) {
		if ( ! WC()->customer->get_billing_country() ) {
			WC()->customer->set_billing_country( 'BD' );
			WC()->customer->set_shipping_country( 'BD' );
		}
		if ( ! WC()->customer->get_billing_state() ) {
			WC()->customer->set_billing_state( 'ঢাকা' );
			WC()->customer->set_shipping_state( 'ঢাকা' );
		}
		if ( ! WC()->customer->get_billing_city() ) {
			WC()->customer->set_billing_city( 'Dhaka' );
			WC()->customer->set_shipping_city( 'Dhaka' );
		}
	}
} );

add_filter( 'default_checkout_billing_state', function () { return 'ঢাকা'; } );
add_filter( 'default_checkout_billing_country', function () { return 'BD'; } );

// Shipping calculation: map district/state to inside/outside Dhaka.
add_action( 'woocommerce_checkout_update_order_review', 'ob_set_shipping_by_district' );
function ob_set_shipping_by_district( $post_data ) {
	parse_str( $post_data, $data );
	$district = $data['billing_state'] ?? '';
	$inside   = array( 'ঢাকা', 'গাজীপুর', 'নারায়ণগঞ্জ', 'সাভার' );
	if ( $district && function_exists( 'WC' ) && WC()->customer ) {
		$city = in_array( $district, $inside, true ) ? 'Dhaka' : 'Outside Dhaka';
		WC()->customer->set_billing_state( $district );
		WC()->customer->set_shipping_state( $district );
		WC()->customer->set_billing_city( $city );
		WC()->customer->set_shipping_city( $city );
		WC()->customer->set_billing_country( 'BD' );
		WC()->customer->set_shipping_country( 'BD' );
		WC()->customer->set_calculated_shipping( false );
	}
}

// Keep checkout rate calculation tied to billing address.
add_filter( 'woocommerce_ship_to_different_address_checked', '__return_false' );
add_filter( 'pre_option_woocommerce_ship_to_destination', function () {
	return 'billing_only';
} );
add_filter( 'woocommerce_cart_needs_shipping_address', '__return_false' );

// Make labels in admin order use the district value too (already saved in billing_city).


// Update cart fragments on standard WooCommerce AJAX.
add_filter( 'woocommerce_add_to_cart_fragments', function ( $fragments ) {
	$count    = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
	$subtotal = ( function_exists( 'WC' ) && WC()->cart ) ? wp_strip_all_tags( WC()->cart->get_cart_subtotal() ) : '৳0';
	$fragments['.ob-cart-count']      = '<span class="ob-cart-count ob-badge">' . esc_html( $count ) . '</span>';
	$fragments['.ob-cart-count-text'] = '<span class="ob-cart-count-text">' . esc_html( $count ) . '</span>';
	$fragments['.ob-cart-total']      = '<span class="ob-cart-total">' . esc_html( $subtotal ) . '</span>';
	return $fragments;
} );
