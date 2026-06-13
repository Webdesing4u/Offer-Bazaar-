<?php
/**
 * Default page template.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

get_header();
?>
<main id="primary" class="ob-container ob-section" style="max-width:1400px;width:100%;margin:0 auto;padding:20px">
	<?php while ( have_posts() ) : the_post(); ?>
		<article <?php post_class(); ?>>
			<header class="ob-section-head" style="text-align:left">
				<h1 class="ob-section-title"><?php the_title(); ?></h1>
			</header>
			<div class="ob-page-content" style="max-width:100%;line-height:1.8">
				<?php
				$content = trim( get_the_content() );
				if ( $content ) {
					the_content();
				} elseif ( function_exists( 'is_checkout' ) && is_checkout() ) {
					echo do_shortcode( '[woocommerce_checkout]' );
				} elseif ( function_exists( 'is_cart' ) && is_cart() ) {
					echo do_shortcode( '[woocommerce_cart]' );
				} elseif ( function_exists( 'is_account_page' ) && is_account_page() ) {
					echo do_shortcode( '[woocommerce_my_account]' );
				} else {
					the_content();
				}
				wp_link_pages();
				?>
			</div>
			<?php if ( comments_open() || get_comments_number() ) { comments_template(); } ?>
		</article>
	<?php endwhile; ?>
</main>
<?php
get_footer();
