<?php
$link = oo_link(get_sub_field('button_prenumerata'));
?>
<section class="oo-section oo-wrap">
    <?php if (get_sub_field('header')) : ?><h2 class="oo-h2"><?php echo esc_html((string) get_sub_field('header')); ?></h2><?php endif; ?>
    <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('paragraph')); ?></div>
    <?php if ($link['url']) : ?><a class="oo-btn" href="<?php echo esc_url($link['url']); ?>"><span></span><?php echo esc_html($link['title'] ? $link['title'] : 'Prenumerata'); ?></a><?php endif; ?>
</section>
