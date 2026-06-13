<?php
/**
 * Header template — top bar, main header, search, navigation.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<?php
$phone      = get_theme_mod( 'ob_topbar_phone', '+880 1XXX-XXXXXX' );
$left_msg   = get_theme_mod( 'ob_topbar_left', '📦 Free Delivery All Over Bangladesh' );
$right_msg  = get_theme_mod( 'ob_topbar_right', '💯 100% Original Products' );
$cart_count = function_exists( 'WC' ) && WC()->cart ? WC()->cart->get_cart_contents_count() : 0;
$cart_total = function_exists( 'WC' ) && WC()->cart ? wp_strip_all_tags( WC()->cart->get_cart_subtotal() ) : '৳0';
$wish_count = count( ob_get_wishlist() );
?>

<!-- Top Bar -->
<div class="ob-topbar">
	<div class="ob-container">
		<div class="ob-topbar-left">
			<a href="tel:<?php echo esc_attr( preg_replace( '/\s+/', '', $phone ) ); ?>"><?php echo ob_icon( 'phone', 14 ); ?> <?php echo esc_html( $phone ); ?></a>
			<span style="opacity:.6">|</span>
			<span class="ob-hide-mobile"><?php echo esc_html( $left_msg ); ?></span>
		</div>
		<div class="ob-topbar-right">
			<span><?php echo esc_html( $right_msg ); ?></span>
		</div>
	</div>
</div>

<!-- Main Header -->
<header class="ob-header">
	<div class="ob-header-main">
		<!-- Logo -->
		<div class="ob-logo">
			<?php if ( has_custom_logo() ) : ?>
				<?php the_custom_logo(); ?>
			<?php else : ?>
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="ob-logo-mark">OB</a>
				<div class="ob-logo-text">
					<h1><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php echo esc_html( get_bloginfo( 'name' ) ?: 'Offer Bazaar' ); ?> <span>BD</span></a></h1>
					<p><?php echo esc_html( get_bloginfo( 'description' ) ?: 'For Your Happiness' ); ?></p>
				</div>
			<?php endif; ?>
		</div>

		<!-- Live Search -->
		<div class="ob-search" data-search>
			<?php echo ob_icon( 'search', 18 ); ?>
			<input type="search" placeholder="<?php esc_attr_e( 'Search products, brands and more...', 'offerbazaarbd' ); ?>" data-search-input autocomplete="off">
			<div class="ob-search-results" data-search-results></div>
		</div>

		<!-- Actions -->
		<div class="ob-actions">
			<?php if ( function_exists( 'WC' ) ) : ?>
				<a href="<?php echo esc_url( get_permalink( get_option( 'woocommerce_myaccount_page_id' ) ) ); ?>" class="ob-icon-btn ob-hide-mobile" aria-label="<?php esc_attr_e( 'My Account', 'offerbazaarbd' ); ?>">
					<?php echo ob_icon( 'user', 22 ); ?>
				</a>
			<?php endif; ?>
			<a href="<?php echo esc_url( home_url( '/wishlist' ) ); ?>" class="ob-icon-btn ob-hide-mobile" aria-label="<?php esc_attr_e( 'Wishlist', 'offerbazaarbd' ); ?>">
				<?php echo ob_icon( 'heart', 22 ); ?>
				<span class="ob-badge ob-wish-count"><?php echo esc_html( $wish_count ); ?></span>
			</a>
			<button class="ob-icon-btn ob-cart-pill" data-cart-open aria-label="<?php esc_attr_e( 'Cart', 'offerbazaarbd' ); ?>">
				<span class="ob-cart-total"><?php echo esc_html( $cart_total ); ?></span>
				<?php echo ob_icon( 'cart', 22 ); ?>
				<span class="ob-cart-count ob-badge"><?php echo esc_html( $cart_count ); ?></span>
			</button>
			<button class="ob-icon-btn ob-mobile-toggle" data-mobile-menu aria-label="<?php esc_attr_e( 'Menu', 'offerbazaarbd' ); ?>"><?php echo ob_icon( 'menu', 22 ); ?></button>
		</div>
	</div>

	<!-- Category Navigation -->
	<nav class="ob-nav" aria-label="<?php esc_attr_e( 'Primary', 'offerbazaarbd' ); ?>">
		<div class="ob-nav-inner">
			<?php
			if ( has_nav_menu( 'primary' ) ) {
				wp_nav_menu( array(
					'theme_location' => 'primary',
					'container'      => false,
					'menu_class'     => 'ob-primary-menu',
					'fallback_cb'    => 'ob_default_nav',
				) );
			} else {
				ob_default_nav();
			}
			?>
		</div>
	</nav>
</header>

<?php
/** Fallback navigation built from product categories. */
function ob_default_nav() {
	$shop    = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop' );
	$cart    = function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/cart' );
	$account = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/my-account' );
	echo '<ul>';
	echo '<li><a href="' . esc_url( home_url( '/' ) ) . '">🏠 ' . esc_html__( 'Home', 'offerbazaarbd' ) . '</a></li>';
	echo '<li><a href="' . esc_url( $shop ) . '">' . esc_html__( 'All Products', 'offerbazaarbd' ) . '</a></li>';
	echo '<li><a href="' . esc_url( $cart ) . '">' . esc_html__( 'Cart', 'offerbazaarbd' ) . '</a></li>';
	echo '<li><a href="' . esc_url( $account ) . '">' . esc_html__( 'My Account', 'offerbazaarbd' ) . '</a></li>';
	echo '<li class="ob-nav-flash" style="margin-left:auto"><a href="' . esc_url( $shop ) . '">🔥 ' . esc_html__( 'Flash Sale', 'offerbazaarbd' ) . '</a></li>';
	echo '</ul>';
}
