<?php
$posts = oo_posts(get_sub_field('magazines'));
if (!$posts) {
    $posts = oo_posts(get_sub_field('all_magazines'));
}
if (!$posts) {
    $posts = get_posts(array('post_type' => 'magazine', 'posts_per_page' => -1));
}
?>
<section class="oo-section oo-wrap">
    <h2 class="oo-h2">Wydania</h2>
    <div class="oo-grid"><?php foreach ($posts as $post) { oo_magazine_card($post); } ?></div>
</section>
