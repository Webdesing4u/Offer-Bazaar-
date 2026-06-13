<?php
/**
 * Dedicated My Account page template.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
?>
<main id="primary" class="ob-container ob-section ob-account-page" style="max-width:1400px;width:100%;margin:0 auto;padding:20px">
	<?php if ( function_exists( 'woocommerce_breadcrumb' ) ) { woocommerce_breadcrumb(); } ?>
	<h1 class="ob-section-title" style="text-align:left;margin-bottom:1rem"><?php echo esc_html( get_the_title() ?: 'My Account' ); ?></h1>
	<?php
	while ( have_posts() ) : the_post();
		echo do_shortcode( '[woocommerce_my_account]' );
	endwhile;
	?>
</main>
<?php get_footer(); ?>
