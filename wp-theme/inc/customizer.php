<?php
/**
 * Theme Customizer — every option is configurable from the WP dashboard.
 * Brand colours are preset to the Offer Bazaar BD rose/pink/orange theme.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

function ob_customize_register( $wp_customize ) {

	/* -------- Brand Colours -------- */
	$wp_customize->add_section( 'ob_colors', array(
		'title'    => __( 'Brand Colors', 'offerbazaarbd' ),
		'priority' => 30,
	) );

	$colors = array(
		'ob_color_bg'    => array( 'label' => __( 'Background (Mint Green)', 'offerbazaarbd' ), 'default' => '#e8f5e9' ),
		'ob_color_red'   => array( 'label' => __( 'Add to Cart (Red)', 'offerbazaarbd' ),       'default' => '#dc2626' ),
		'ob_color_border'=> array( 'label' => __( 'Card Border (Orange)', 'offerbazaarbd' ),    'default' => '#d4a373' ),
		'ob_color_ink'   => array( 'label' => __( 'Text (Ink)', 'offerbazaarbd' ),              'default' => '#111827' ),
	);
	foreach ( $colors as $id => $args ) {
		$wp_customize->add_setting( $id, array(
			'default'           => $args['default'],
			'sanitize_callback' => 'sanitize_hex_color',
			'transport'         => 'postMessage',
		) );
		$wp_customize->add_control( new WP_Customize_Color_Control( $wp_customize, $id, array(
			'label'   => $args['label'],
			'section' => 'ob_colors',
		) ) );
	}

	/* -------- Top Bar -------- */
	$wp_customize->add_section( 'ob_topbar', array(
		'title'    => __( 'Top Bar', 'offerbazaarbd' ),
		'priority' => 31,
	) );
	ob_add_text( $wp_customize, 'ob_topbar_phone', __( 'Phone Number', 'offerbazaarbd' ), '+880 1XXX-XXXXXX', 'ob_topbar' );
	ob_add_text( $wp_customize, 'ob_topbar_left', __( 'Left Message', 'offerbazaarbd' ), '📦 Free Delivery All Over Bangladesh', 'ob_topbar' );
	ob_add_text( $wp_customize, 'ob_topbar_right', __( 'Right Message', 'offerbazaarbd' ), '💯 100% Original Products', 'ob_topbar' );

	/* -------- Hero Banner -------- */
	$wp_customize->add_section( 'ob_hero', array(
		'title'    => __( 'Hero Banner', 'offerbazaarbd' ),
		'priority' => 32,
	) );
	ob_add_text( $wp_customize, 'ob_hero_badge', __( 'Badge Text', 'offerbazaarbd' ), 'Grand Sale – Up to 70% OFF', 'ob_hero' );
	ob_add_text( $wp_customize, 'ob_hero_title', __( 'Heading', 'offerbazaarbd' ), 'For Your Happiness', 'ob_hero' );
	$wp_customize->add_setting( 'ob_hero_desc', array(
		'default'           => 'Discover the best home, kitchen & lifestyle gadgets at unbeatable prices. Quality products delivered to your door across Bangladesh.',
		'sanitize_callback' => 'sanitize_textarea_field',
	) );
	$wp_customize->add_control( 'ob_hero_desc', array(
		'label'   => __( 'Description', 'offerbazaarbd' ),
		'section' => 'ob_hero',
		'type'    => 'textarea',
	) );
	ob_add_text( $wp_customize, 'ob_hero_btn1', __( 'Primary Button Text', 'offerbazaarbd' ), 'Shop Now', 'ob_hero' );
	ob_add_url( $wp_customize, 'ob_hero_btn1_url', __( 'Primary Button URL', 'offerbazaarbd' ), function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : '/shop', 'ob_hero' );

	/* -------- Flash Sale -------- */
	$wp_customize->add_section( 'ob_flash', array(
		'title'    => __( 'Flash Sale', 'offerbazaarbd' ),
		'priority' => 33,
	) );
	$wp_customize->add_setting( 'ob_flash_enable', array( 'default' => true, 'sanitize_callback' => 'wp_validate_boolean' ) );
	$wp_customize->add_control( 'ob_flash_enable', array(
		'label'   => __( 'Enable Flash Sale Section', 'offerbazaarbd' ),
		'section' => 'ob_flash',
		'type'    => 'checkbox',
	) );
	ob_add_text( $wp_customize, 'ob_flash_title', __( 'Flash Sale Title', 'offerbazaarbd' ), 'Deals of the Day', 'ob_flash' );
	$wp_customize->add_setting( 'ob_flash_hours', array( 'default' => 6, 'sanitize_callback' => 'absint' ) );
	$wp_customize->add_control( 'ob_flash_hours', array(
		'label'       => __( 'Countdown Hours', 'offerbazaarbd' ),
		'description' => __( 'How many hours the daily countdown lasts.', 'offerbazaarbd' ),
		'section'     => 'ob_flash',
		'type'        => 'number',
	) );

	/* -------- Homepage Sections -------- */
	$wp_customize->add_section( 'ob_home_sections', array(
		'title'    => __( 'Homepage Sections', 'offerbazaarbd' ),
		'priority' => 34,
	) );

	$home_sections = array(
		'ob_categories_enable'   => array( 'label' => __( 'Enable Categories Section', 'offerbazaarbd' ), 'default' => true ),
		'ob_combo_enable'        => array( 'label' => __( 'Enable Combo Section', 'offerbazaarbd' ), 'default' => true ),
		'ob_super_enable'        => array( 'label' => __( 'Enable Super Discount Section', 'offerbazaarbd' ), 'default' => true ),
		'ob_new_enable'          => array( 'label' => __( 'Enable New Arrivals Section', 'offerbazaarbd' ), 'default' => true ),
		'ob_best_enable'         => array( 'label' => __( 'Enable Best Selling Section', 'offerbazaarbd' ), 'default' => true ),
		'ob_coming_enable'       => array( 'label' => __( 'Enable Coming Soon Section', 'offerbazaarbd' ), 'default' => true ),
		'ob_all_products_enable' => array( 'label' => __( 'Enable All Products Section', 'offerbazaarbd' ), 'default' => true ),
		'ob_features_enable'     => array( 'label' => __( 'Enable Features Section', 'offerbazaarbd' ), 'default' => true ),
	);
	foreach ( $home_sections as $id => $cfg ) {
		$wp_customize->add_setting( $id, array( 'default' => $cfg['default'], 'sanitize_callback' => 'wp_validate_boolean' ) );
		$wp_customize->add_control( $id, array(
			'label'   => $cfg['label'],
			'section' => 'ob_home_sections',
			'type'    => 'checkbox',
		) );
	}
	ob_add_text( $wp_customize, 'ob_categories_title', __( 'Categories Title', 'offerbazaarbd' ), 'Shop Categories', 'ob_home_sections' );
	ob_add_text( $wp_customize, 'ob_combo_title', __( 'Combo Section Title', 'offerbazaarbd' ), 'Combo Packages', 'ob_home_sections' );
	ob_add_text( $wp_customize, 'ob_super_title', __( 'Super Discount Title', 'offerbazaarbd' ), 'Super Discount Deals 💰', 'ob_home_sections' );
	ob_add_text( $wp_customize, 'ob_new_title', __( 'New Arrivals Title', 'offerbazaarbd' ), 'New Arrivals ✨', 'ob_home_sections' );
	ob_add_text( $wp_customize, 'ob_best_title', __( 'Best Selling Title', 'offerbazaarbd' ), 'Best Selling Products 🏆', 'ob_home_sections' );
	ob_add_text( $wp_customize, 'ob_coming_title', __( 'Coming Soon Title', 'offerbazaarbd' ), 'Upcoming Arrivals', 'ob_home_sections' );
	ob_add_text( $wp_customize, 'ob_all_products_title', __( 'All Products Title', 'offerbazaarbd' ), 'All Products', 'ob_home_sections' );
	$wp_customize->add_setting( 'ob_coming_desc', array(
		'default'           => 'Be the first to know when these become available.',
		'sanitize_callback' => 'sanitize_textarea_field',
	) );
	$wp_customize->add_control( 'ob_coming_desc', array(
		'label'   => __( 'Coming Soon Description', 'offerbazaarbd' ),
		'section' => 'ob_home_sections',
		'type'    => 'textarea',
	) );
	ob_add_text( $wp_customize, 'ob_features_title', __( 'Features Section Title', 'offerbazaarbd' ), 'The Offer Bazaar Promise', 'ob_home_sections' );

	/* -------- Shop Settings -------- */
	$wp_customize->add_section( 'ob_shop', array(
		'title'    => __( 'Shop Settings', 'offerbazaarbd' ),
		'priority' => 35,
	) );
	$wp_customize->add_setting( 'ob_shop_columns', array( 'default' => 4, 'sanitize_callback' => 'absint' ) );
	$wp_customize->add_control( 'ob_shop_columns', array(
		'label'   => __( 'Products Per Row', 'offerbazaarbd' ),
		'section' => 'ob_shop',
		'type'    => 'select',
		'choices' => array( 2 => '2', 3 => '3', 4 => '4', 5 => '5' ),
	) );
	$wp_customize->add_setting( 'ob_per_page', array( 'default' => 16, 'sanitize_callback' => 'absint' ) );
	$wp_customize->add_control( 'ob_per_page', array(
		'label'   => __( 'Products Per Page', 'offerbazaarbd' ),
		'section' => 'ob_shop',
		'type'    => 'number',
	) );

	/* -------- Footer -------- */
	$wp_customize->add_section( 'ob_footer', array(
		'title'    => __( 'Footer', 'offerbazaarbd' ),
		'priority' => 35,
	) );
	ob_add_text( $wp_customize, 'ob_footer_about', __( 'About Text', 'offerbazaarbd' ), 'Your one-stop online shop in Bangladesh for premium home, kitchen, and lifestyle products at unbeatable prices.', 'ob_footer' );
	ob_add_text( $wp_customize, 'ob_footer_email', __( 'Email', 'offerbazaarbd' ), 'info@offerbazaarbd.shop', 'ob_footer' );
	ob_add_text( $wp_customize, 'ob_footer_address', __( 'Address', 'offerbazaarbd' ), 'Dhaka, Bangladesh', 'ob_footer' );
	ob_add_url( $wp_customize, 'ob_social_facebook', __( 'Facebook URL', 'offerbazaarbd' ), '#', 'ob_footer' );
	ob_add_url( $wp_customize, 'ob_social_instagram', __( 'Instagram URL', 'offerbazaarbd' ), '#', 'ob_footer' );
	ob_add_url( $wp_customize, 'ob_social_youtube', __( 'YouTube URL', 'offerbazaarbd' ), '#', 'ob_footer' );
	ob_add_text( $wp_customize, 'ob_copyright', __( 'Copyright Text', 'offerbazaarbd' ), '© 2026 Offer Bazaar BD. All Rights Reserved.', 'ob_footer' );
}
add_action( 'customize_register', 'ob_customize_register' );

/** Helper: add a text control. */
function ob_add_text( $wp_customize, $id, $label, $default, $section ) {
	$wp_customize->add_setting( $id, array( 'default' => $default, 'sanitize_callback' => 'sanitize_text_field' ) );
	$wp_customize->add_control( $id, array( 'label' => $label, 'section' => $section, 'type' => 'text' ) );
}

/** Helper: add a URL control. */
function ob_add_url( $wp_customize, $id, $label, $default, $section ) {
	$wp_customize->add_setting( $id, array( 'default' => $default, 'sanitize_callback' => 'esc_url_raw' ) );
	$wp_customize->add_control( $id, array( 'label' => $label, 'section' => $section, 'type' => 'url' ) );
}

/** Output dynamic colour CSS from customizer values. */
function ob_customizer_css() {
	$bg     = get_theme_mod( 'ob_color_bg', '#e8f5e9' );
	$red    = get_theme_mod( 'ob_color_red', '#dc2626' );
	$border = get_theme_mod( 'ob_color_border', '#d4a373' );
	$ink    = get_theme_mod( 'ob_color_ink', '#111827' );
	?>
	<style id="ob-customizer-css">
		:root {
			--ob-bg: <?php echo esc_attr( $bg ); ?>;
			--ob-bg-card: <?php echo esc_attr( $bg ); ?>;
			--ob-red: <?php echo esc_attr( $red ); ?>;
			--ob-red-dark: <?php echo esc_attr( ob_darken_hex( $red, 15 ) ); ?>;
			--ob-border: <?php echo esc_attr( $border ); ?>;
			--ob-border-light: <?php echo esc_attr( ob_lighten_hex( $border, 15 ) ); ?>;
			--ob-ink: <?php echo esc_attr( $ink ); ?>;
		}
	</style>
	<?php
}

/** Darken hex color. */
function ob_darken_hex( $hex, $percent ) {
	$hex = ltrim( (string) $hex, '#' );
	if ( strlen( $hex ) < 6 ) { return '#' . ( $hex ?: '000000' ); }
	$r = max( 0, hexdec( substr( $hex, 0, 2 ) ) - $percent );
	$g = max( 0, hexdec( substr( $hex, 2, 2 ) ) - $percent );
	$b = max( 0, hexdec( substr( $hex, 4, 2 ) ) - $percent );
	return sprintf( '#%02x%02x%02x', $r, $g, $b );
}
/** Lighten hex color. */
function ob_lighten_hex( $hex, $percent ) {
	$hex = ltrim( (string) $hex, '#' );
	if ( strlen( $hex ) < 6 ) { return '#' . ( $hex ?: 'ffffff' ); }
	$r = min( 255, hexdec( substr( $hex, 0, 2 ) ) + $percent );
	$g = min( 255, hexdec( substr( $hex, 2, 2 ) ) + $percent );
	$b = min( 255, hexdec( substr( $hex, 4, 2 ) ) + $percent );
	return sprintf( '#%02x%02x%02x', $r, $g, $b );
}
add_action( 'wp_head', 'ob_customizer_css' );

/** Live preview JS. */
function ob_customizer_preview_js() {
	wp_enqueue_script( 'ob-customizer-preview', OB_URI . '/assets/js/customizer.js', array( 'customize-preview' ), OB_VERSION, true );
}
add_action( 'customize_preview_init', 'ob_customizer_preview_js' );
