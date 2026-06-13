<?php
/**
 * Sidebar template (shop sidebar).
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! is_active_sidebar( 'shop-sidebar' ) ) { return; }
?>
<aside class="ob-sidebar" role="complementary">
	<?php dynamic_sidebar( 'shop-sidebar' ); ?>
</aside>
