<?php
$title = (string) get_sub_field('title');
$posts = oo_posts(get_sub_field('newest_articles'));
if (!$posts) {
    $posts = get_posts(array('post_type' => 'article', 'posts_per_page' => 6, 'meta_key' => 'article_date', 'orderby' => 'meta_value', 'order' => 'DESC'));
}
?>
<section class="oo-section oo-wrap">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-split">
        <div class="oo-grid"><?php foreach ($posts as $post) { oo_article_card($post); } ?></div>
        <aside>
            <?php
            if (have_rows('vertical_adverts')) {
                while (have_rows('vertical_adverts')) {
                    the_row();
                    oo_render_advert_rotator(oo_posts(get_sub_field('adverts_list')), (int) get_sub_field('vertical_advert_rotation_time'), 'vertical');
                }
            }
            ?>
        </aside>
    </div>
</section>
