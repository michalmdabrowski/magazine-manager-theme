<?php
$title = (string) get_sub_field('title');
?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if (get_sub_field('title_above_section')) : ?><p class="oo-kicker"><?php echo esc_html((string) get_sub_field('title_above_section')); ?></p><?php endif; ?>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('text')); ?></div>
</section>
