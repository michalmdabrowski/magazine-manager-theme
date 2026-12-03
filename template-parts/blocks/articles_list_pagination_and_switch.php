<?php
$title = (string) get_sub_field('title');
$all = oo_posts(get_sub_field('articles_all'));
if (!$all) {
    $all = get_posts(array('post_type' => 'article', 'posts_per_page' => -1, 'meta_key' => 'article_date', 'orderby' => 'meta_value', 'order' => 'DESC'));
}
$kat = isset($_GET['kat']) ? sanitize_title(wp_unslash($_GET['kat'])) : 'wszystko';
$page = max(1, (int) ($_GET['lista'] ?? 1));
$filtered = array();
foreach ($all as $post) {
    $cats = function_exists('get_field') ? get_field('article_category', $post->ID) : array();
    if (!is_array($cats)) { $cats = $cats ? array($cats) : array(); }
    if ($kat === 'wszystko' || in_array($kat, $cats, true)) { $filtered[] = $post; }
}
$slice = array_slice($filtered, ($page - 1) * 9, 9);
$pages = (int) ceil(count($filtered) / 9);
?>
<section class="oo-section oo-wrap">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-filters" data-filters>
        <?php foreach (oo_filter_categories() as $slug => $cat) : ?>
            <a class="<?php echo $kat === $slug ? 'is-active' : ''; ?>" style="--chip:<?php echo esc_attr($cat['color']); ?>" href="<?php echo esc_url(add_query_arg(array('kat' => $slug, 'lista' => 1))); ?>"><?php echo esc_html($cat['label']); ?></a>
        <?php endforeach; ?>
    </div>
    <div class="oo-grid"><?php foreach ($slice as $post) { oo_article_card($post); } ?></div>
    <?php if ($pages > 1) : ?>
        <nav class="oo-pagination">
            <?php for ($p = 1; $p <= $pages; $p++) : ?>
                <a class="<?php echo $p === $page ? 'is-active' : ''; ?>" href="<?php echo esc_url(add_query_arg('lista', $p)); ?>"><?php echo (int) $p; ?></a>
            <?php endfor; ?>
        </nav>
    <?php endif; ?>
</section>
