<?php
$title = (string) (get_sub_field('title') ?: get_sub_field('title_above_section'));
?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-icon-list">
        <?php if (have_rows('entry')) : while (have_rows('entry')) : the_row(); $img = oo_img(get_sub_field('image')); ?>
            <article>
                <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"><?php endif; ?>
                <h3><?php echo esc_html((string) get_sub_field('header')); ?></h3>
                <p><?php echo esc_html((string) get_sub_field('description')); ?></p>
            </article>
        <?php endwhile; endif; ?>
    </div>
</section>
