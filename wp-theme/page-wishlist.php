<?php
/**
 * Template Name: Wishlist
 *
 * Displays products the visitor has saved to their wishlist.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

get_header();
?>
<main id="primary" class="ob-container ob-section">
	<div class="ob-section-head">
		<span class="ob-eyebrow"><?php esc_html_e( 'Saved Items', 'offerbazaarbd' ); ?></span>
		<h1 class="ob-section-title"><?php esc_html_e( 'My', 'offerbazaarbd' ); ?> <span class="ob-text-gradient"><?php esc_html_e( 'Wishlist', 'offerbazaarbd' ); ?></span></h1>
	</div>

	<?php
	$ids = ob_get_wishlist();
	if ( ! empty( $ids ) && function_exists( 'wc_get_products' ) ) :
		$products = wc_get_products( array( 'include' => $ids, 'limit' => -1, 'status' => 'publish' ) );
		if ( ! empty( $products ) ) : ?>
			<ul class="products ob-products">
				<?php foreach ( $products as $p ) { ob_render_product_card( $p ); } ?>
			</ul>
		<?php else : ?>
			<div class="woocommerce-info"><?php esc_html_e( 'Your wishlist is empty.', 'offerbazaarbd' ); ?></div>
		<?php endif;
	else : ?>
		<div style="text-align:center;padding:4rem 1rem">
			<div style="font-size:4rem">💝</div>
			<h2><?php esc_html_e( 'Your wishlist is empty', 'offerbazaarbd' ); ?></h2>
			<p style="color:var(--ob-gray-500)"><?php esc_html_e( 'Tap the heart icon on products to save them here.', 'offerbazaarbd' ); ?></p>
			<a href="<?php echo esc_url( function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop' ) ); ?>" class="ob-btn ob-btn-primary"><?php esc_html_e( 'Browse Products', 'offerbazaarbd' ); ?></a>
		</div>
	<?php endif; ?>
</main>
<?php
get_footer();
