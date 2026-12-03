<?php
$title = (string) get_sub_field('title');
$chosen = oo_posts(get_sub_field('post'));
$page = max(1, (int) ($_GET['lista'] ?? 1));
if ($chosen) {
    $slice = array_slice($chosen, ($page - 1) * 9, 9);
    $pages = (int) ceil(count($chosen) / 9);
} else {
    $q = new WP_Query(array('post_type' => 'article', 'posts_per_page' => 9, 'paged' => $page, 'meta_key' => 'article_date', 'orderby' => 'meta_value', 'order' => 'DESC'));
    $slice = $q->posts;
    $pages = (int) $q->max_num_pages;
}
?>
<section class="oo-section oo-wrap">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-grid"><?php foreach ($slice as $post) { oo_article_card($post); } ?></div>
    <?php if ($pages > 1) : ?>
        <nav class="oo-pagination">
            <?php for ($p = 1; $p <= $pages; $p++) : ?>
                <a class="<?php echo $p === $page ? 'is-active' : ''; ?>" href="<?php echo esc_url(add_query_arg('lista', $p)); ?>"><?php echo (int) $p; ?></a>
            <?php endfor; ?>
        </nav>
    <?php endif; ?>
</section>
