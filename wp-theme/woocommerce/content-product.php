<?php
/**
 * The template for displaying product content within loops.
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/content-product.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see     https://woocommerce.com/document/template-structure/
 * @package WooCommerce\Templates
 * @version 9.4.0
 *
 * Safe wrapper version for Offer Bazaar BD.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

global $product;

// Safety checks
if ( ! $product || ! is_object( $product ) ) { return; }
if ( ! method_exists( $product, 'is_visible' ) || ! $product->is_visible() ) { return; }

// Use our card renderer (with built-in try/catch)
if ( function_exists( 'ob_render_product_card' ) ) {
	ob_render_product_card( $product );
	return;
}

// Bare fallback
?>
<li <?php wc_product_class( '', $product ); ?>>
	<a href="<?php echo esc_url( get_permalink() ); ?>">
		<?php woocommerce_template_loop_product_thumbnail(); ?>
		<h2 class="woocommerce-loop-product__title"><?php the_title(); ?></h2>
	</a>
	<?php woocommerce_template_loop_price(); ?>
	<?php woocommerce_template_loop_add_to_cart(); ?>
</li>
