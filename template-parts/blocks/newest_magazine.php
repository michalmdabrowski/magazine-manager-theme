<?php
$posts = oo_posts(get_sub_field('magazine'));
if (!$posts) {
    $posts = get_posts(array('post_type' => 'magazine', 'posts_per_page' => 1));
}
?>
<section class="oo-section oo-wrap oo-grid">
    <?php foreach ($posts as $post) { oo_magazine_card($post); } ?>
</section>
