<?php
/**
 * Front Page template — Homepage for Offer Bazaar BD.
 *
 * If the "Home" page was built with Elementor, this template detects it
 * and renders Elementor content. Otherwise it renders our coded sections
 * (Hero → Categories → Flash Sale → etc.).
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

get_header();

/*
 * Detect whether the current page uses Elementor.
 * IMPORTANT: avoid calling risky theme-builder location methods here,
 * because broken Elementor documents/kits can fatal or blank the homepage.
 * We only check the current page document, safely.
 */
$use_elementor = false;
if ( class_exists( '\Elementor\Plugin' ) ) {
	try {
		$post_id = get_the_ID();
		if ( $post_id ) {
			$doc = \Elementor\Plugin::$instance->documents->get( $post_id );
			if ( $doc && method_exists( $doc, 'is_built_with_elementor' ) && $doc->is_built_with_elementor() ) {
				echo '<main class="ob-container ob-section" style="max-width:1400px;margin:0 auto;padding:20px">';
				while ( have_posts() ) { the_post(); the_content(); }
				echo '</main>';

				// Even if homepage is built with Elementor, still allow the theme's
				// All Products section to appear below it when enabled.
				if ( function_exists( 'WC' ) && get_theme_mod( 'ob_all_products_enable', true ) ) {
					ob_render_all_products_section( 12 );
				}

				$use_elementor = true;
			}
		}
	} catch ( \Throwable $e ) {
		$use_elementor = false;
	}
}

/*
 * If NOT using Elementor (or Elementor is not installed), render
 * our theme's coded homepage sections from WooCommerce data.
 */
if ( ! $use_elementor ) {

	if ( function_exists( 'WC' ) ) {

		// 1. Hero banner.
		ob_render_hero();

		// 2. Category grid.
		if ( get_theme_mod( 'ob_categories_enable', true ) ) {
			ob_render_categories();
		}

		// 3. Flash Sale with countdown.
		ob_render_flash_sale();

		// 4. Combo Packages.
		if ( get_theme_mod( 'ob_combo_enable', true ) ) {
			ob_render_section( 'combo', get_theme_mod( 'ob_combo_title', 'Combo Packages' ), 'Buy Together, Save More! 📦', 'super', false, 8 );
		}

		// 5. Super Discount.
		if ( get_theme_mod( 'ob_super_enable', true ) ) {
			ob_render_section( 'super-discount', get_theme_mod( 'ob_super_title', 'Super Discount Deals 💰' ), '', 'super', true, 5 );
		}

		// 6. New Arrivals.
		if ( get_theme_mod( 'ob_new_enable', true ) ) {
			ob_render_section( 'new-arrival', get_theme_mod( 'ob_new_title', 'New Arrivals ✨' ), '', 'new', false, 5 );
		}

		// 7. Best Selling.
		if ( get_theme_mod( 'ob_best_enable', true ) ) {
			ob_render_section( 'best-selling', get_theme_mod( 'ob_best_title', 'Best Selling Products 🏆' ), '', 'best', true, 5 );
		}

		// 8. Coming Soon.
		if ( get_theme_mod( 'ob_coming_enable', true ) ) {
			ob_render_coming_soon();
		}

		// 9. All Products.
		if ( get_theme_mod( 'ob_all_products_enable', true ) ) {
			ob_render_all_products_section( 12 );
		}

		// 10. Why choose us.
		if ( get_theme_mod( 'ob_features_enable', true ) ) {
			ob_render_features();
		}

	} else {
		// WooCommerce not active — show page content or fallback.
		echo '<main class="ob-container ob-section">';
		echo '<div class="woocommerce-info" style="padding:3rem;text-align:center;background:#fff;border:2px solid var(--ob-border-light);border-radius:12px">';
		echo '<h2 style="margin-bottom:0.5rem">🛒 WooCommerce দরকার</h2>';
		echo '<p>Offer Bazaar BD থিমটি সম্পূর্ণভাবে কাজ করতে <strong>WooCommerce</strong> প্লাগইন ইনস্টল ও একটিভ করুন।</p>';
		echo '<p><a href="' . esc_url( admin_url( 'plugin-install.php?s=woocommerce&tab=search&type=term' ) ) . '" style="background:#dc2626;color:#fff;padding:10px 24px;border-radius:50px;font-weight:700;display:inline-block;margin-top:10px">WooCommerce ইনস্টল করুন</a></p>';
		echo '</div>';
		if ( have_posts() ) {
			while ( have_posts() ) { the_post(); the_content(); }
		}
		echo '</main>';
	}
}

get_footer();
