<?php
/**
 * Comments template.
 *
 * @package OfferBazaarBD
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( post_password_required() ) { return; }
?>
<div id="comments" class="comments-area" style="margin-top:3rem;max-width:800px">
	<?php if ( have_comments() ) : ?>
		<h2 style="font-size:1.3rem">
			<?php
			$count = get_comments_number();
			/* translators: %s comment count */
			printf( esc_html( _n( '%s Comment', '%s Comments', $count, 'offerbazaarbd' ) ), esc_html( number_format_i18n( $count ) ) );
			?>
		</h2>
		<ol class="comment-list" style="list-style:none;padding:0">
			<?php
			wp_list_comments( array(
				'style'      => 'ol',
				'short_ping' => true,
				'avatar_size'=> 44,
			) );
			?>
		</ol>
		<?php the_comments_pagination(); ?>
	<?php endif; ?>

	<?php
	comment_form( array(
		'class_submit' => 'ob-btn ob-btn-primary',
		'title_reply'  => __( 'Leave a Comment', 'offerbazaarbd' ),
	) );
	?>
</div>
