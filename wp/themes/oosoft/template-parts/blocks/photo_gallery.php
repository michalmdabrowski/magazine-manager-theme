<?php
$title = (string) get_sub_field('title');
$gallery = get_sub_field('gallery');
?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title)); ?>" data-gallery>
    <?php if (get_sub_field('title_above_section')) : ?><p class="oo-kicker"><?php echo esc_html((string) get_sub_field('title_above_section')); ?></p><?php endif; ?>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-gallery">
        <?php if (is_array($gallery)) : foreach ($gallery as $image) : $img = oo_img($image); if (!$img['url']) continue; ?>
            <button type="button" data-lightbox="<?php echo esc_url($img['url']); ?>"><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"></button>
        <?php endforeach; endif; ?>
    </div>
</section>
