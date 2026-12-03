<?php $title = (string) get_sub_field('title'); ?>
<section class="oo-section oo-wrap" data-slider>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-slider__track">
        <?php $i = 0; if (have_rows('customer_block')) : while (have_rows('customer_block')) : the_row();
            $customer = get_sub_field('customer');
            $photo = is_array($customer) ? oo_img($customer['photo'] ?? null) : array('url' => '', 'alt' => '');
        ?>
            <blockquote class="oo-review oo-slider__slide<?php echo $i === 0 ? ' is-active' : ''; ?>">
                <?php if ($photo['url']) : ?><img src="<?php echo esc_url($photo['url']); ?>" alt=""><?php endif; ?>
                <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('customer_text')); ?></div>
                <footer>
                    <strong><?php echo esc_html(is_array($customer) ? ($customer['customer_name'] ?? '') : ''); ?></strong>
                    <span><?php echo esc_html(is_array($customer) ? ($customer['company_name'] ?? '') : ''); ?></span>
                </footer>
            </blockquote>
        <?php $i++; endwhile; endif; ?>
    </div>
    <?php if ($i > 1) : ?>
        <button type="button" data-slider-prev aria-label="Poprzednia opinia">‹</button>
        <button type="button" data-slider-next aria-label="Następna opinia">›</button>
    <?php endif; ?>
</section>
