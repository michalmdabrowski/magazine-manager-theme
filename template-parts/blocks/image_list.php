<?php
$title = (string) get_sub_field('title');
$link = oo_link(get_sub_field('button_prenumerata'));
?>
<section class="oo-section oo-wrap">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <ul class="oo-logos">
        <?php if (have_rows('partners_logos')) : while (have_rows('partners_logos')) : the_row(); $img = oo_img(get_sub_field('partner')); ?>
            <?php if ($img['url']) : ?><li><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"></li><?php endif; ?>
        <?php endwhile; endif; ?>
    </ul>
    <?php if ($link['url']) : ?><a class="oo-btn" href="<?php echo esc_url($link['url']); ?>"><span></span><?php echo esc_html($link['title']); ?></a><?php endif; ?>
</section>
