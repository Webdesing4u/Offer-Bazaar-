<?php
/**
 * Dedicated Checkout page template.
 * Works even if the page content is empty or Elementor is enabled.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
?>
<main id="primary" class="ob-container ob-section ob-checkout-page" style="max-width:1400px;width:100%;margin:0 auto;padding:20px">
	<?php if ( function_exists( 'woocommerce_breadcrumb' ) ) { woocommerce_breadcrumb(); } ?>
	<h1 class="ob-section-title" style="text-align:left;margin-bottom:1rem"><?php echo esc_html( get_the_title() ?: 'Checkout' ); ?></h1>
	<?php
	while ( have_posts() ) : the_post();
		echo do_shortcode( '[woocommerce_checkout]' );
	endwhile;
	?>
</main>
<?php get_footer(); ?>
