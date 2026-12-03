<?php $title = (string) get_sub_field('title_above_section'); ?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor((string) (get_sub_field('title') ?: $title))); ?>">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-people-grid oo-people-grid--frame">
        <?php if (have_rows('tiles')) : while (have_rows('tiles')) : the_row(); $img = oo_img(get_sub_field('image')); ?>
            <article>
                <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr((string) get_sub_field('name')); ?>"><?php endif; ?>
                <h3><?php echo esc_html((string) get_sub_field('name')); ?></h3>
                <p style="color:<?php echo esc_attr((string) get_sub_field('title_font_color')); ?>"><?php echo esc_html((string) get_sub_field('title')); ?></p>
                <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('description')); ?></div>
            </article>
        <?php endwhile; endif; ?>
    </div>
</section>
