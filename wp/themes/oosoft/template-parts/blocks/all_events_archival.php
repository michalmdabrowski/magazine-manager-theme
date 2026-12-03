<?php
$title = (string) get_sub_field('archival_events_title');
$posts = oo_posts(get_sub_field('archive_events'));
if (!$posts) {
    $posts = get_posts(array(
        'post_type' => 'events',
        'posts_per_page' => -1,
        'meta_query' => array(array('key' => 'is_archival', 'value' => '1')),
    ));
}
$kat = isset($_GET['rodzaj']) ? sanitize_title(wp_unslash($_GET['rodzaj'])) : '';
$labels = array('online' => 'Online', 'on-site' => 'Stacjonarne', 'conferences' => 'Konferencje', 'webinars' => 'Webinary', 'fair' => 'Targi');
?>
<section class="oo-section oo-wrap" data-event-filter>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-filters">
        <a class="<?php echo $kat === '' ? 'is-active' : ''; ?>" href="<?php echo esc_url(remove_query_arg('rodzaj')); ?>">Wszystkie</a>
        <?php foreach ($labels as $slug => $label) : ?>
            <a class="<?php echo $kat === $slug ? 'is-active' : ''; ?>" href="<?php echo esc_url(add_query_arg('rodzaj', $slug)); ?>"><?php echo esc_html($label); ?></a>
        <?php endforeach; ?>
    </div>
    <div class="oo-grid">
        <?php foreach ($posts as $post) :
            $cat = function_exists('get_field') ? (string) get_field('events_category', $post->ID) : '';
            if ($kat && $cat !== $kat) { continue; }
            oo_event_card($post);
        endforeach; ?>
    </div>
</section>
