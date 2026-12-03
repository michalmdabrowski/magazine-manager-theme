<?php
$settings = get_field('suggested_articles_settings', get_the_ID());
$posts = array();
if (is_array($settings) && !empty($settings['suggested_articles'])) {
    $posts = oo_posts($settings['suggested_articles']);
}
if (!$posts) {
    return;
}
$title = !empty($settings['suggested_articles_title']) ? $settings['suggested_articles_title'] : 'Polecane';
?>
<section class="oo-section oo-wrap">
    <h2 class="oo-h2"><?php echo esc_html($title); ?></h2>
    <div class="oo-grid">
        <?php foreach ($posts as $post) : oo_article_card($post); endforeach; ?>
    </div>
</section>
