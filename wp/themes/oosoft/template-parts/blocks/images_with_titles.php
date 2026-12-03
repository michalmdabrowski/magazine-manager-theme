<?php $title = (string) get_sub_field('title'); ?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <?php if (have_rows('title_with_images')) : while (have_rows('title_with_images')) : the_row(); ?>
        <h3><?php echo esc_html((string) get_sub_field('images_title')); ?></h3>
        <div class="oo-gallery">
            <?php if (have_rows('images')) : while (have_rows('images')) : the_row(); $img = oo_img(get_sub_field('image')); $href = (string) get_sub_field('image_link'); ?>
                <?php if ($img['url']) : ?>
                    <?php if ($href) : ?><a href="<?php echo esc_url($href); ?>"><?php endif; ?>
                    <img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>">
                    <?php if ($href) : ?></a><?php endif; ?>
                <?php endif; ?>
            <?php endwhile; endif; ?>
        </div>
    <?php endwhile; endif; ?>
</section>
