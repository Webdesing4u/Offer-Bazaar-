<?php
/**
 * Main WooCommerce template — wraps shop, category, single product, cart,
 * checkout, and account pages with our header/footer & layout.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

get_header();

/**
 * Full width container for checkout & cart pages
 */
$is_checkout_or_cart = is_checkout() || is_cart();
?>

<?php if ( ! is_product() && ! $is_checkout_or_cart ) : ?>
	<div class="ob-shop-hero" style="background:linear-gradient(135deg,#fff1f2,#fce7f3,#ffedd5);padding:2rem 0">
		<div class="ob-container">
			<h1 class="ob-section-title" style="margin:0">
				<?php
				if ( is_shop() ) {
					echo esc_html( woocommerce_page_title( false ) );
				} elseif ( is_product_category() || is_product_tag() ) {
					echo esc_html( single_term_title( '', false ) );
				} else {
					woocommerce_page_title();
				}
				?>
			</h1>
		</div>
	</div>
<?php endif; ?>

<?php 
// Full width wrapper for checkout/cart/account
if ( $is_checkout_or_cart || is_account_page() ) {
	echo '<div class="ob-checkout-wrapper" style="max-width:1400px;width:100%;margin:0 auto;padding:20px 15px;">';
}

woocommerce_content();

if ( $is_checkout_or_cart || is_account_page() ) {
	echo '</div>';
}
?>

<?php
get_footer();
?>