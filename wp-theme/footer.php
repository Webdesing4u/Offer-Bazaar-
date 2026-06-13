<?php
/**
 * Footer template — features strip, newsletter, columns, bottom bar.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

$about     = get_theme_mod( 'ob_footer_about', 'Your one-stop online shop in Bangladesh for premium home, kitchen, and lifestyle products at unbeatable prices.' );
$email     = get_theme_mod( 'ob_footer_email', 'info@offerbazaarbd.shop' );
$address   = get_theme_mod( 'ob_footer_address', 'Dhaka, Bangladesh' );
$phone     = get_theme_mod( 'ob_topbar_phone', '+880 1XXX-XXXXXX' );
$copyright = get_theme_mod( 'ob_copyright', '© 2026 Offer Bazaar BD. All Rights Reserved.' );
$fb        = get_theme_mod( 'ob_social_facebook', '#' );
$ig        = get_theme_mod( 'ob_social_instagram', '#' );
$yt        = get_theme_mod( 'ob_social_youtube', '#' );
$shop      = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop' );
?>

<footer class="ob-footer">
	<!-- Features strip -->
	<div class="ob-footer-features">
		<div class="ob-container">
			<?php
			$feats = array(
				array( 'truck', 'Free Delivery', 'All over Bangladesh' ),
				array( 'shield', 'Secure Payment', '100% safe checkout' ),
				array( 'rotate', 'Easy Returns', '7-day return policy' ),
				array( 'card', 'Cash on Delivery', 'Pay when you get it' ),
			);
			foreach ( $feats as $f ) : ?>
				<div class="ob-footer-feature">
					<div class="ic"><?php echo ob_icon( $f[0], 22 ); ?></div>
					<div><strong><?php echo esc_html( $f[1] ); ?></strong><small><?php echo esc_html( $f[2] ); ?></small></div>
				</div>
			<?php endforeach; ?>
		</div>
	</div>

	<!-- Newsletter -->
	<div class="ob-newsletter">
		<div class="ob-container">
			<h3><?php esc_html_e( 'Get Exclusive', 'offerbazaarbd' ); ?> <span><?php esc_html_e( 'Deals & Offers', 'offerbazaarbd' ); ?></span></h3>
			<p><?php esc_html_e( 'Subscribe to our newsletter and never miss amazing discounts!', 'offerbazaarbd' ); ?></p>
			<form class="ob-newsletter-form" data-newsletter onsubmit="return false">
				<input type="email" placeholder="<?php esc_attr_e( 'Enter your email', 'offerbazaarbd' ); ?>" required>
				<button type="submit" class="ob-btn ob-btn-primary"><?php echo ob_icon( 'send', 16 ); ?> <span class="ob-hide-mobile"><?php esc_html_e( 'Subscribe', 'offerbazaarbd' ); ?></span></button>
			</form>
		</div>
	</div>

	<!-- Main columns -->
	<div class="ob-footer-main">
		<div class="ob-footer-col">
			<div class="ob-logo" style="margin-bottom:1rem">
				<span class="ob-logo-mark">OB</span>
				<div class="ob-logo-text" style="display:block">
					<h1 style="color:#fff;font-size:1.1rem"><?php echo esc_html( get_bloginfo( 'name' ) ?: 'Offer Bazaar' ); ?> <span style="color:#fb7185">BD</span></h1>
					<p style="color:#94a3b8"><?php esc_html_e( 'For Your Happiness', 'offerbazaarbd' ); ?></p>
				</div>
			</div>
			<p style="font-size:.88rem;color:#94a3b8"><?php echo esc_html( $about ); ?></p>
			<div class="ob-footer-social">
				<a href="<?php echo esc_url( $fb ); ?>" aria-label="Facebook"><?php echo ob_icon( 'globe', 16 ); ?></a>
				<a href="<?php echo esc_url( $ig ); ?>" aria-label="Instagram"><?php echo ob_icon( 'heart', 16 ); ?></a>
				<a href="<?php echo esc_url( $yt ); ?>" aria-label="YouTube"><?php echo ob_icon( 'bolt', 16 ); ?></a>
			</div>
		</div>

		<?php if ( is_active_sidebar( 'footer-2' ) ) : dynamic_sidebar( 'footer-2' ); else : ?>
			<div class="ob-footer-col">
				<h4><?php esc_html_e( 'Quick Links', 'offerbazaarbd' ); ?></h4>
				<ul>
					<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'offerbazaarbd' ); ?></a></li>
					<li><a href="<?php echo esc_url( $shop ); ?>"><?php esc_html_e( 'All Products', 'offerbazaarbd' ); ?></a></li>
					<li><a href="<?php echo esc_url( $shop ); ?>"><?php esc_html_e( 'Flash Sale', 'offerbazaarbd' ); ?></a></li>
					<li><a href="<?php echo esc_url( function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : '#' ); ?>"><?php esc_html_e( 'Cart', 'offerbazaarbd' ); ?></a></li>
					<li><a href="<?php echo esc_url( get_permalink( get_option( 'woocommerce_myaccount_page_id' ) ) ); ?>"><?php esc_html_e( 'My Account', 'offerbazaarbd' ); ?></a></li>
				</ul>
			</div>
		<?php endif; ?>

		<?php if ( is_active_sidebar( 'footer-3' ) ) : dynamic_sidebar( 'footer-3' ); else : ?>
			<div class="ob-footer-col">
				<h4><?php esc_html_e( 'Categories', 'offerbazaarbd' ); ?></h4>
				<ul>
					<?php
					$terms = get_terms( array( 'taxonomy' => 'product_cat', 'hide_empty' => true, 'exclude' => array( get_option( 'default_product_cat' ) ), 'number' => 6 ) );
					if ( ! is_wp_error( $terms ) ) {
						foreach ( $terms as $t ) {
							echo '<li><a href="' . esc_url( get_term_link( $t ) ) . '">' . esc_html( ob_category_icon( $t->slug ) ) . ' ' . esc_html( $t->name ) . '</a></li>';
						}
					}
					?>
				</ul>
			</div>
		<?php endif; ?>

		<div class="ob-footer-col">
			<h4><?php esc_html_e( 'Contact Us', 'offerbazaarbd' ); ?></h4>
			<ul>
				<li style="display:flex;gap:.5rem;align-items:flex-start"><?php echo ob_icon( 'mappin', 16 ); ?> <span><?php echo esc_html( $address ); ?></span></li>
				<li style="display:flex;gap:.5rem;align-items:flex-start"><?php echo ob_icon( 'phone', 16 ); ?> <a href="tel:<?php echo esc_attr( preg_replace( '/\s+/', '', $phone ) ); ?>"><?php echo esc_html( $phone ); ?></a></li>
				<li style="display:flex;gap:.5rem;align-items:flex-start"><?php echo ob_icon( 'mail', 16 ); ?> <a href="mailto:<?php echo esc_attr( $email ); ?>"><?php echo esc_html( $email ); ?></a></li>
			</ul>
		</div>
	</div>

	<!-- Bottom bar -->
	<div class="ob-footer-bottom">
		<div class="ob-container">
			<p style="margin:0"><?php echo esc_html( $copyright ); ?></p>
			<?php
			if ( has_nav_menu( 'footer' ) ) {
				wp_nav_menu( array( 'theme_location' => 'footer', 'container' => false, 'menu_class' => 'ob-footer-bottom-menu', 'depth' => 1 ) );
			} else {
				echo '<div style="display:flex;gap:1rem"><a href="#">' . esc_html__( 'Privacy Policy', 'offerbazaarbd' ) . '</a><a href="#">' . esc_html__( 'Terms', 'offerbazaarbd' ) . '</a><a href="#">' . esc_html__( 'Refund Policy', 'offerbazaarbd' ) . '</a></div>';
			}
			?>
		</div>
	</div>
</footer>

<!-- Quick View Modal -->
<div class="ob-overlay" data-qv-overlay></div>
<div class="ob-qv-modal" data-qv-modal>
	<button class="ob-icon-btn" data-qv-close style="position:absolute;top:1rem;right:1rem;z-index:2;background:#fff"><?php echo ob_icon( 'close', 22 ); ?></button>
	<div data-qv-content></div>
</div>

<?php wp_footer(); ?>
</body>
</html>
