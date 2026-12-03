<?php
$side = (string) get_sub_field('which_side');
$img = oo_img(get_sub_field('image'));
?>
<section class="oo-wrap oo-media-text<?php echo $side === 'left' ? ' is-reverse' : ''; ?>">
    <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('text')); ?></div>
    <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"><?php endif; ?>
</section>
