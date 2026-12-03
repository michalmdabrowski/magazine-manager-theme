<?php $img = oo_img(get_sub_field('img')); if (!$img['url']) return; ?>
<figure class="oo-wrap oo-figure"><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"></figure>
