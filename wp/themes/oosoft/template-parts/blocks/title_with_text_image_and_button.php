<?php
$title = (string) (get_sub_field('title') ?: get_sub_field('title_above_section'));
$button = oo_link(get_sub_field('button'));
?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if (get_sub_field('title_above_section') && get_sub_field('title')) : ?><p class="oo-kicker"><?php echo esc_html((string) get_sub_field('title_above_section')); ?></p><?php endif; ?>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <?php if (have_rows('text_content')) : while (have_rows('text_content')) : the_row();
        $layout = get_row_layout();
        $style = '';
        $bg = (string) get_sub_field('background_color');
        $fg = (string) get_sub_field('font_color');
        if ($bg) { $style .= 'background:' . $bg . ';'; }
        if ($fg) { $style .= 'color:' . $fg . ';'; }
    ?>
        <div class="oo-rich" style="<?php echo esc_attr($style); ?>">
            <?php if ($layout === 'text') : ?>
                <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('text')); ?></div>
            <?php elseif ($layout === 'text_and_image') : $img = oo_img(get_sub_field('image')); ?>
                <div class="oo-media-text">
                    <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('text')); ?></div>
                    <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"><?php endif; ?>
                </div>
            <?php elseif ($layout === 'text_two_columns') : ?>
                <div class="oo-two">
                    <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('text_first')); ?></div>
                    <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('text_second')); ?></div>
                </div>
            <?php endif; ?>
        </div>
    <?php endwhile; endif; ?>
    <?php if ($button['url']) : ?><a class="oo-btn" href="<?php echo esc_url($button['url']); ?>"><span></span><?php echo esc_html($button['title']); ?></a><?php endif; ?>
</section>
