<?php
$title = (string) get_sub_field('products_title');
$posts = oo_posts(get_sub_field('products'));
?>
<section class="oo-section oo-wrap" id="bilety">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-prices">
        <?php foreach ($posts as $post) :
            $product = function_exists('wc_get_product') ? wc_get_product($post->ID) : null;
            $price = $product ? $product->get_price() : '';
        ?>
            <article class="oo-price-card">
                <h3><?php echo esc_html(get_the_title($post)); ?></h3>
                <?php if ($price !== '') : ?><p class="oo-price"><?php echo esc_html(number_format((float) $price, 2, ',', ' ')); ?> zł</p><?php endif; ?>
                <div class="oo-prose"><?php echo wp_kses_post($post->post_excerpt); ?></div>
                <a class="oo-btn" href="<?php echo esc_url(add_query_arg('product', $post->ID, home_url('/zamowienie'))); ?>"><span></span>Zamów</a>
            </article>
        <?php endforeach; ?>
    </div>
</section>
