<?php $title = (string) get_sub_field('title'); ?>
<section class="oo-section oo-wrap" data-switch id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-switch">
        <div class="oo-switch__nav">
            <?php $i = 0; if (have_rows('section')) : while (have_rows('section')) : the_row(); ?>
                <button type="button" data-switch-btn="<?php echo (int) $i; ?>" class="<?php echo $i === 0 ? 'is-active' : ''; ?>"><?php echo esc_html((string) get_sub_field('header')); ?></button>
            <?php $i++; endwhile; endif; ?>
        </div>
        <div>
            <?php $i = 0; if (have_rows('section')) : while (have_rows('section')) : the_row(); ?>
                <div class="oo-prose" data-switch-panel="<?php echo (int) $i; ?>" <?php echo $i ? 'hidden' : ''; ?>><?php echo wp_kses_post(get_sub_field('description')); ?></div>
            <?php $i++; endwhile; endif; ?>
        </div>
    </div>
</section>
