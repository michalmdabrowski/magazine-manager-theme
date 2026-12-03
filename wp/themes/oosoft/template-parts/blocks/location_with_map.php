<?php
$title = (string) get_sub_field('title');
$location = get_sub_field('location');
?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if (get_sub_field('title_above_section')) : ?><p class="oo-kicker"><?php echo esc_html((string) get_sub_field('title_above_section')); ?></p><?php endif; ?>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <?php if (is_array($location)) : ?>
        <?php if (!empty($location['address'])) : ?><p><?php echo esc_html($location['address']); ?></p><?php endif; ?>
        <?php if (!empty($location['google_maps_link'])) : ?><p><a href="<?php echo esc_url($location['google_maps_link']); ?>" target="_blank" rel="noopener">Otwórz mapę</a></p><?php endif; ?>
        <?php if (!empty($location['embed_google_maps'])) : ?><div class="oo-map"><?php echo $location['embed_google_maps']; ?></div><?php endif; ?>
    <?php endif; ?>
</section>
