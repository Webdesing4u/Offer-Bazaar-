<?php
/**
 * Cart drawer & mini-cart rendering.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

/** Render the slide-out cart drawer (printed in footer). */
function ob_cart_drawer() {
	if ( ! function_exists( 'WC' ) || ! WC()->cart ) { return; }
	?>
	<div class="ob-overlay" data-cart-overlay></div>
	<aside class="ob-drawer" data-cart-drawer aria-label="<?php esc_attr_e( 'Shopping cart', 'offerbazaarbd' ); ?>">
		<div class="ob-drawer-head">
			<div style="display:flex;align-items:center;gap:.6rem">
				<?php echo ob_icon( 'cart', 22 ); ?>
				<div>
					<strong style="display:block;font-size:1.05rem;color:#fff"><?php esc_html_e( 'Your Cart', 'offerbazaarbd' ); ?></strong>
					<small style="opacity:.85"><span class="ob-cart-count-text"><?php echo esc_html( WC()->cart->get_cart_contents_count() ); ?></span> <?php esc_html_e( 'items', 'offerbazaarbd' ); ?></small>
				</div>
			</div>
			<button class="ob-icon-btn" data-cart-close style="color:#fff"><?php echo ob_icon( 'close', 22 ); ?></button>
		</div>
		<div class="ob-drawer-body">
			<?php ob_mini_cart(); ?>
		</div>
	</aside>
	<?php
}
add_action( 'wp_footer', 'ob_cart_drawer' );

/** Render mini-cart contents + footer with totals. */
function ob_mini_cart() {
	if ( ! function_exists( 'WC' ) || ! WC()->cart || WC()->cart->is_empty() ) {
		?>
		<div style="text-align:center;padding:3rem 1rem">
			<div style="width:96px;height:96px;border-radius:50%;background:#fff1f2;display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;color:var(--ob-rose)"><?php echo ob_icon( 'cart', 44 ); ?></div>
			<h3><?php esc_html_e( 'Your cart is empty', 'offerbazaarbd' ); ?></h3>
			<p style="color:var(--ob-gray-500);font-size:.88rem"><?php esc_html_e( 'Add some products to get started!', 'offerbazaarbd' ); ?></p>
			<a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>" class="ob-btn ob-btn-primary"><?php esc_html_e( 'Continue Shopping', 'offerbazaarbd' ); ?></a>
		</div>
		<?php
		return;
	}

	$subtotal = WC()->cart->get_subtotal();
	$regular  = 0;
	foreach ( WC()->cart->get_cart() as $key => $item ) {
		$product  = $item['data'];
		$regular += (float) $product->get_regular_price() * $item['quantity'];
	}
	$savings = $regular - $subtotal;
	?>
	<div class="ob-cart-items" style="display:flex;flex-direction:column;gap:.75rem">
		<?php foreach ( WC()->cart->get_cart() as $key => $item ) :
			$product = $item['data'];
			if ( ! $product ) { continue; }
			?>
			<div style="display:flex;gap:.75rem;background:var(--ob-gray-50);border:1px solid var(--ob-gray-100);border-radius:var(--ob-radius);padding:.75rem">
				<?php echo $product->get_image( 'thumbnail', array( 'style' => 'width:72px;height:72px;border-radius:.75rem;object-fit:cover;flex-shrink:0' ) ); ?>
				<div style="flex:1;min-width:0">
					<strong style="display:block;font-size:.85rem;line-height:1.3"><?php echo esc_html( wp_trim_words( $product->get_name(), 8 ) ); ?></strong>
					<span style="color:var(--ob-rose);font-weight:900;font-size:.9rem"><?php echo wc_price( $product->get_price() ); ?></span>
					<div style="display:flex;align-items:center;justify-content:space-between;margin-top:.4rem">
						<div style="display:flex;align-items:center;background:#fff;border:1px solid var(--ob-gray-200);border-radius:var(--ob-radius-full)">
							<button class="ob-qty-btn" data-cart-qty data-key="<?php echo esc_attr( $key ); ?>" data-qty="<?php echo esc_attr( $item['quantity'] - 1 ); ?>" style="width:28px;height:28px;border:none;background:none">−</button>
							<span style="width:28px;text-align:center;font-size:.8rem;font-weight:700"><?php echo esc_html( $item['quantity'] ); ?></span>
							<button class="ob-qty-btn" data-cart-qty data-key="<?php echo esc_attr( $key ); ?>" data-qty="<?php echo esc_attr( $item['quantity'] + 1 ); ?>" style="width:28px;height:28px;border:none;background:none">+</button>
						</div>
						<button data-cart-remove data-key="<?php echo esc_attr( $key ); ?>" style="border:none;background:none;color:var(--ob-gray-400);width:28px;height:28px">🗑</button>
					</div>
				</div>
			</div>
		<?php endforeach; ?>
	</div>

	<div style="margin-top:1rem;border-top:1px solid var(--ob-gray-100);padding-top:1rem">
		<?php $free_threshold = 1500; $qualifies_free = $subtotal >= $free_threshold; ?>
		<?php if ( $savings > 0 ) : ?>
			<div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:var(--ob-radius-sm);padding:.6rem .75rem;margin-bottom:.75rem;font-size:.8rem;font-weight:600;color:#047857">🎉 <?php printf( esc_html__( "You're saving %s!", 'offerbazaarbd' ), wp_kses_post( wc_price( $savings ) ) ); ?></div>
		<?php endif; ?>
		<?php if ( ! $qualifies_free ) : ?>
			<div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:var(--ob-radius-sm);padding:.6rem .75rem;margin-bottom:.75rem;font-size:.8rem;font-weight:600;color:#92400e">🚚 <?php printf( esc_html__( 'Add %s more for free delivery!', 'offerbazaarbd' ), wp_kses_post( wc_price( $free_threshold - $subtotal ) ) ); ?></div>
		<?php endif; ?>
		<div style="display:flex;justify-content:space-between;font-size:.88rem;margin-bottom:.4rem"><span style="color:var(--ob-gray-500)"><?php esc_html_e( 'Subtotal', 'offerbazaarbd' ); ?></span><strong><?php echo wp_kses_post( WC()->cart->get_cart_subtotal() ); ?></strong></div>
		<div style="display:flex;justify-content:space-between;font-size:.88rem;margin-bottom:.6rem"><span style="color:var(--ob-gray-500)"><?php esc_html_e( 'Delivery', 'offerbazaarbd' ); ?></span><strong style="color:#059669"><?php echo $qualifies_free ? esc_html__( 'FREE', 'offerbazaarbd' ) : '৳70 / ৳100'; ?></strong></div>
		<a href="<?php echo esc_url( wc_get_checkout_url() ); ?>" class="ob-btn ob-btn-red ob-btn-block"><?php esc_html_e( 'Checkout', 'offerbazaarbd' ); ?> <?php echo ob_icon( 'arrow', 16 ); ?></a>
		<a href="<?php echo esc_url( wc_get_cart_url() ); ?>" class="ob-btn ob-btn-outline ob-btn-block" style="margin-top:.5rem"><?php esc_html_e( 'View Cart', 'offerbazaarbd' ); ?></a>
	</div>
	<?php
}
