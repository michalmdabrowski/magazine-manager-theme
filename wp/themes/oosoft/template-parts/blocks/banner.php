<?php
$event = get_sub_field('event');
$posts = oo_posts($event);
if (!$posts) { return; }
$post = $posts[0];
setup_postdata($post);
?>
<section class="oo-section oo-wrap">
    <?php oo_event_card($post); ?>
    <p><a class="oo-btn" href="<?php echo esc_url(get_permalink($post)); ?>"><span></span>Zobacz wydarzenie</a></p>
</section>
<?php wp_reset_postdata(); ?>
