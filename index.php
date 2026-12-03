<?php
/**
 * Fallback loop. The front of the site is no longer redirected to wp-admin.
 */
if (!defined('ABSPATH')) {
    exit;
}
get_header();
?>
<div class="oo-wrap oo-section">
    <?php if (have_posts()) : ?>
        <div class="oo-grid">
            <?php
            while (have_posts()) :
                the_post();
                if (get_post_type() === 'article') {
                    oo_article_card(get_post());
                } elseif (get_post_type() === 'events') {
                    oo_event_card(get_post());
                } elseif (get_post_type() === 'magazine') {
                    oo_magazine_card(get_post());
                } else {
                    ?>
                    <article class="oo-card">
                        <h2 class="oo-card__title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                        <div class="oo-prose"><?php the_excerpt(); ?></div>
                    </article>
                    <?php
                }
            endwhile;
            ?>
        </div>
        <nav class="oo-pagination"><?php the_posts_pagination(); ?></nav>
    <?php else : ?>
        <p>Brak treści do wyświetlenia.</p>
    <?php endif; ?>
</div>
<?php
get_footer();
