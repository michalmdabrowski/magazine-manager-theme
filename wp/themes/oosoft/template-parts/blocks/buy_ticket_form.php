<?php
$title = (string) get_sub_field('title');
$bottom = get_sub_field('bottom_menu_button');
?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title ?: 'bilety')); ?>" data-tickets>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <div class="oo-prices">
        <?php if (have_rows('tickets')) : while (have_rows('tickets')) : the_row();
            $related = oo_posts(get_sub_field('ticket'));
            $product_id = $related ? $related[0]->ID : 0;
            $product = ($product_id && function_exists('wc_get_product')) ? wc_get_product($product_id) : null;
            $style = '';
            foreach (array('ticket_background_color' => 'background', 'ticket_font_color' => 'color', 'ticket_price_color' => '--price') as $field => $css) {
                $val = (string) get_sub_field($field);
                if ($val) { $style .= $css . ':' . $val . ';'; }
            }
        ?>
            <article class="oo-price-card" style="<?php echo esc_attr($style); ?>">
                <?php if (get_sub_field('highlight_ticket')) : ?><p class="oo-kicker" style="color:<?php echo esc_attr((string) get_sub_field('highlight_ticket_color')); ?>"><?php echo esc_html((string) get_sub_field('highlight_ticket')); ?></p><?php endif; ?>
                <h3><?php echo esc_html((string) (get_sub_field('ticket_title') ?: ($product ? $product->get_name() : ''))); ?></h3>
                <?php if ($product) : ?><p class="oo-price"><?php echo esc_html(number_format((float) $product->get_price(), 2, ',', ' ')); ?> zł</p><?php endif; ?>
                <ul>
                    <?php if (have_rows('description')) : while (have_rows('description')) : the_row(); ?>
                        <li><?php echo esc_html((string) get_sub_field('text')); ?></li>
                    <?php endwhile; endif; ?>
                </ul>
                <?php if ($product_id) : ?>
                    <a class="oo-btn" href="<?php echo esc_url(add_query_arg('product', $product_id, home_url('/zamowienie'))); ?>"><span></span><?php echo esc_html(is_array($bottom) && !empty($bottom['button_title']) ? $bottom['button_title'] : 'Kup bilet'); ?></a>
                <?php endif; ?>
            </article>
        <?php endwhile; endif; ?>
    </div>
    <?php
    $regs = get_sub_field('regulations');
    $data = get_sub_field('data_processing');
    if (is_array($regs) && !empty($regs['link'])) {
        echo '<p><a href="' . esc_url($regs['link']) . '">' . esc_html($regs['text'] ?: 'Regulamin') . '</a></p>';
    }
    if (is_array($data) && !empty($data['link'])) {
        echo '<p><a href="' . esc_url($data['link']) . '">' . esc_html($data['text'] ?: 'Przetwarzanie danych') . '</a></p>';
    }
    ?>
</section>
