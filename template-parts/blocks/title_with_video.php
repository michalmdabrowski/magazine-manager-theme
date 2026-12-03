<?php
$title = (string) get_sub_field('title');
$src = oo_youtube((string) get_sub_field('video_link'));
?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if (get_sub_field('title_above_section')) : ?><p class="oo-kicker"><?php echo esc_html((string) get_sub_field('title_above_section')); ?></p><?php endif; ?>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <?php if ($src) : ?><iframe class="oo-video" src="<?php echo esc_url($src); ?>" title="<?php echo esc_attr($title); ?>" allowfullscreen loading="lazy"></iframe><?php endif; ?>
</section>
