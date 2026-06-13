<?php
/**
 * Main template fallback (blog / archive / fallback).
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

get_header();
?>
<main id="primary" class="ob-container ob-section">
	<?php if ( have_posts() ) : ?>
		<header class="ob-section-head">
			<h1 class="ob-section-title">
				<?php
				if ( is_home() && ! is_front_page() ) {
					single_post_title();
				} elseif ( is_archive() ) {
					the_archive_title();
				} elseif ( is_search() ) {
					/* translators: %s search query */
					printf( esc_html__( 'Search Results for: %s', 'offerbazaarbd' ), '<span class="ob-text-gradient">' . esc_html( get_search_query() ) . '</span>' );
				} else {
					esc_html_e( 'Latest Posts', 'offerbazaarbd' );
				}
				?>
			</h1>
		</header>

		<div class="ob-blog-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1.5rem">
			<?php while ( have_posts() ) : the_post(); ?>
				<article <?php post_class( 'ob-blog-card' ); ?> style="background:#fff;border:1px solid var(--ob-gray-100);border-radius:var(--ob-radius);overflow:hidden">
					<?php if ( has_post_thumbnail() ) : ?>
						<a href="<?php the_permalink(); ?>"><?php the_post_thumbnail( 'large', array( 'style' => 'width:100%;aspect-ratio:16/9;object-fit:cover' ) ); ?></a>
					<?php endif; ?>
					<div style="padding:1.25rem">
						<h2 style="font-size:1.15rem"><a href="<?php the_permalink(); ?>" style="color:var(--ob-ink)"><?php the_title(); ?></a></h2>
						<p style="color:var(--ob-gray-500);font-size:.88rem"><?php echo esc_html( get_the_excerpt() ); ?></p>
						<a href="<?php the_permalink(); ?>" class="ob-btn ob-btn-outline" style="font-size:.8rem;padding:.45rem 1rem"><?php esc_html_e( 'Read More', 'offerbazaarbd' ); ?></a>
					</div>
				</article>
			<?php endwhile; ?>
		</div>

		<div style="margin-top:2rem;text-align:center"><?php the_posts_pagination( array( 'mid_size' => 2 ) ); ?></div>

	<?php else : ?>
		<div class="woocommerce-info"><?php esc_html_e( 'Nothing found.', 'offerbazaarbd' ); ?></div>
	<?php endif; ?>
</main>
<?php
get_footer();
