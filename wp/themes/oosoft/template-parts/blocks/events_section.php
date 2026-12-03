<?php
$title = (string) get_sub_field('title');
$posts = oo_posts(get_sub_field('event'));
$version = (string) get_sub_field('version');
?>
<section class="oo-section oo-wrap<?php echo $version === 'orange' ? ' oo-tint' : ''; ?>">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-grid"><?php foreach ($posts as $post) { oo_event_card($post); } ?></div>
</section>
