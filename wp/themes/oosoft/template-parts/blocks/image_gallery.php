<?php $gallery = get_sub_field('gallery'); if (!is_array($gallery)) return; ?>
<section class="oo-section oo-wrap" data-gallery>
    <?php if (get_sub_field('header')) : ?><h2 class="oo-h2"><?php echo esc_html((string) get_sub_field('header')); ?></h2><?php endif; ?>
    <div class="oo-gallery">
        <?php foreach ($gallery as $image) : $img = oo_img($image); if (!$img['url']) continue; ?>
            <button type="button" data-lightbox="<?php echo esc_url($img['url']); ?>"><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"></button>
        <?php endforeach; ?>
    </div>
</section>
