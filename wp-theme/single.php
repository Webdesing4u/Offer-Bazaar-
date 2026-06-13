<?php
/**
 * Single post template.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

get_header();
?>
<main id="primary" class="ob-container ob-section">
	<?php while ( have_posts() ) : the_post(); ?>
		<article <?php post_class(); ?> style="max-width:800px;margin:0 auto">
			<header style="margin-bottom:1.5rem">
				<h1 class="ob-section-title" style="text-align:left"><?php the_title(); ?></h1>
				<div style="color:var(--ob-gray-500);font-size:.85rem"><?php echo esc_html( get_the_date() ); ?> · <?php the_author(); ?></div>
			</header>
			<?php if ( has_post_thumbnail() ) : ?>
				<div style="margin-bottom:1.5rem"><?php the_post_thumbnail( 'large', array( 'style' => 'width:100%;border-radius:var(--ob-radius-lg)' ) ); ?></div>
			<?php endif; ?>
			<div style="line-height:1.8"><?php the_content(); ?></div>
			<?php if ( comments_open() || get_comments_number() ) { comments_template(); } ?>
		</article>
	<?php endwhile; ?>
</main>
<?php
get_footer();
