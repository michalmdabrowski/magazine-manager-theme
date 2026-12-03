<?php
$street = (string) oo_opt('street');
$number = (string) oo_opt('number');
$post = (string) oo_opt('post_code');
$city = (string) oo_opt('city');
$email = (string) oo_opt('email');
$phone = (string) oo_opt('phone');
$logo = oo_img(oo_opt('logo'));
$menu = oo_opt('menu_footer');
$copy = (string) oo_opt('copyright');
$copy2 = (string) oo_opt('copyright_2');
$copy_link = (string) oo_opt('copyright_link');
$social = array(
    'Instagram' => (string) oo_opt('instagram'),
    'LinkedIn' => (string) oo_opt('linkedin'),
    'X' => (string) oo_opt('twitter'),
    'Facebook' => (string) oo_opt('facebook'),
);
?>
<footer class="oo-footer">
    <div class="oo-wrap oo-footer__top">
        <div>
            <h2>Kontakt</h2>
            <?php if ($street && $city) : ?>
                <p><?php echo esc_html(trim($street . ' ' . $number) . ', ' . trim($post . ' ' . $city)); ?></p>
            <?php endif; ?>
            <?php if ($email) : ?><p><a href="mailto:<?php echo esc_attr($email); ?>"><?php echo esc_html($email); ?></a></p><?php endif; ?>
            <?php if ($phone) : ?><p><a href="tel:<?php echo esc_attr(preg_replace('/\s+/', '', $phone)); ?>"><?php echo esc_html($phone); ?></a></p><?php endif; ?>
        </div>
        <div>
            <h2>Menu</h2>
            <?php if (is_array($menu)) : ?>
                <ul class="oo-footer__menu">
                    <?php foreach ($menu as $row) : ?>
                        <?php $link = oo_link($row['menu'] ?? ''); ?>
                        <?php if ($link['url']) : ?>
                            <li><a href="<?php echo esc_url($link['url']); ?>"<?php echo $link['target'] ? ' target="' . esc_attr($link['target']) . '"' : ''; ?>><?php echo esc_html($link['title']); ?></a></li>
                        <?php endif; ?>
                    <?php endforeach; ?>
                </ul>
            <?php endif; ?>
        </div>
    </div>
    <div class="oo-wrap oo-footer__bottom">
        <?php if ($logo['url']) : ?>
            <a href="<?php echo esc_url(home_url('/')); ?>"><img src="<?php echo esc_url($logo['url']); ?>" alt="<?php echo esc_attr(oo_app_name()); ?>"></a>
        <?php endif; ?>
        <p>
            <?php echo esc_html($copy); ?>
            <?php if ($copy_link) : ?>
                <a href="<?php echo esc_url($copy_link); ?>"><?php echo esc_html($copy2 ? $copy2 : $copy_link); ?></a>
            <?php elseif ($copy2) : ?>
                <?php echo esc_html($copy2); ?>
            <?php endif; ?>
        </p>
        <ul class="oo-social">
            <?php foreach ($social as $label => $url) : ?>
                <?php if ($url) : ?><li><a href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html($label); ?></a></li><?php endif; ?>
            <?php endforeach; ?>
        </ul>
    </div>
</footer>
