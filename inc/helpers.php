<?php
if (!defined('ABSPATH')) {
    exit;
}

function oo_app_name()
{
    $name = defined('OO_APP_NAME') ? OO_APP_NAME : 'Logistic Manager';
    $name = apply_filters('oo_app_name', $name);
    return is_string($name) && $name !== '' ? $name : 'Logistic Manager';
}

function oo_brand_slug()
{
    $map = array(
        'logistic manager' => 'logistic',
        'transport manager' => 'transport',
        'production manager' => 'production',
        'smart business' => 'smart',
    );
    $key = strtolower(oo_app_name());
    return isset($map[$key]) ? $map[$key] : 'logistic';
}

function oo_brand_categories()
{
    $sets = array(
        'logistic' => array(
            'wszystko' => array('label' => 'Wszystko', 'color' => '#1d1d1b'),
            'management' => array('label' => 'Zarządzanie', 'color' => '#3e86ce'),
            'zarzadzanie' => array('label' => 'Zarządzanie', 'color' => '#3e86ce'),
            'supply-chain' => array('label' => 'Supply chain', 'color' => '#fbc02d'),
            'storage' => array('label' => 'Magazyn', 'color' => '#609691'),
            'magazyn' => array('label' => 'Magazyn', 'color' => '#609691'),
            'transport-and-spedition' => array('label' => 'Transport i spedycja', 'color' => '#f47b2f'),
            'transport-i-spedycja' => array('label' => 'Transport i spedycja', 'color' => '#f47b2f'),
            'inteligent-technologies' => array('label' => 'Inteligentne technologie', 'color' => '#925285'),
            'inteligentne-technolgie' => array('label' => 'Inteligentne technologie', 'color' => '#925285'),
            'law-and-finance' => array('label' => 'Prawo i finanse', 'color' => '#4caf50'),
            'prawo-i-finanse' => array('label' => 'Prawo i finanse', 'color' => '#4caf50'),
        ),
        'transport' => array(
            'wszystko' => array('label' => 'Wszystko', 'color' => '#1d1d1b'),
            'zarzadzanie' => array('label' => 'Zarządzanie', 'color' => '#3e86ce'),
            'logistyka' => array('label' => 'Logistyka', 'color' => '#fbc14d'),
            'prawo' => array('label' => 'Prawo', 'color' => '#b5aaaa'),
            'finanse' => array('label' => 'Finanse', 'color' => '#a995c1'),
            'technika' => array('label' => 'Technika', 'color' => '#609692'),
            'relacje' => array('label' => 'Relacje', 'color' => '#56b676'),
        ),
        'production' => array(
            'wszystko' => array('label' => 'Wszystko', 'color' => '#1d1d1b'),
            'zarzadzanie' => array('label' => 'Zarządzanie', 'color' => '#3e86ce'),
            'automatyka-i-robotyka' => array('label' => 'Automatyka i robotyka', 'color' => '#FAC84B'),
            'inteligentne-technologie' => array('label' => 'Inteligentne technologie', 'color' => '#baad98'),
            'utrzymanie-ruchu' => array('label' => 'Utrzymanie ruchu', 'color' => '#915284'),
            'logistyka' => array('label' => 'Logistyka', 'color' => '#72a29d'),
            'relacje' => array('label' => 'Relacje', 'color' => '#74c178'),
        ),
        'smart' => array(
            'wszystko' => array('label' => 'Wszystko', 'color' => '#1d1d1b'),
            'aktualnosci' => array('label' => 'Aktualności', 'color' => '#171B26'),
            'okiem-liderow' => array('label' => 'Okiem liderów', 'color' => '#1C3659'),
            'gospodarka-i-finanse' => array('label' => 'Gospodarka i finanse', 'color' => '#0798F2'),
            'inwestycje' => array('label' => 'Inwestycje', 'color' => '#F2C879'),
            'rozwoj-firmy' => array('label' => 'Rozwój firmy', 'color' => '#D9C49C'),
            'firmowa-mobilnosc' => array('label' => 'Firmowa mobilność', 'color' => '#69BFB7'),
            'po-pracy' => array('label' => 'Po pracy', 'color' => '#1d1d1b'),
        ),
    );
    $slug = oo_brand_slug();
    return isset($sets[$slug]) ? $sets[$slug] : $sets['logistic'];
}

function oo_filter_categories()
{
    $skip = array(
        'zarzadzanie',
        'magazyn',
        'transport-i-spedycja',
        'inteligentne-technolgie',
        'prawo-i-finanse',
    );
    if (oo_brand_slug() !== 'logistic') {
        $skip = array('management', 'storage', 'transport-and-spedition', 'inteligent-technologies', 'law-and-finance');
    }
    $out = array();
    foreach (oo_brand_categories() as $slug => $cat) {
        if (in_array($slug, $skip, true)) {
            continue;
        }
        $out[$slug] = $cat;
    }
    return $out;
}

function oo_category_label($slug)
{
    $cats = oo_brand_categories();
    if (isset($cats[$slug]['label'])) {
        return $cats[$slug]['label'];
    }
    return ucfirst(str_replace('-', ' ', (string) $slug));
}

function oo_category_color($slug)
{
    $cats = oo_brand_categories();
    if (isset($cats[$slug]['color'])) {
        return $cats[$slug]['color'];
    }
    return '#1d1d1b';
}

function oo_img($image)
{
    $empty = array('url' => '', 'alt' => '');
    if (!$image) {
        return $empty;
    }
    if (is_numeric($image)) {
        $url = wp_get_attachment_image_url((int) $image, 'large');
        return array(
            'url' => $url ? $url : '',
            'alt' => (string) get_post_meta((int) $image, '_wp_attachment_image_alt', true),
        );
    }
    if (is_array($image)) {
        $url = '';
        if (!empty($image['sizes']['large'])) {
            $url = $image['sizes']['large'];
        } elseif (!empty($image['url'])) {
            $url = $image['url'];
        }
        return array(
            'url' => (string) $url,
            'alt' => isset($image['alt']) ? (string) $image['alt'] : '',
        );
    }
    if (is_string($image)) {
        return array('url' => $image, 'alt' => '');
    }
    return $empty;
}

function oo_link($link)
{
    $empty = array('url' => '', 'title' => '', 'target' => '');
    if (!$link) {
        return $empty;
    }
    if (is_string($link)) {
        return array('url' => $link, 'title' => '', 'target' => '');
    }
    if (is_array($link)) {
        return array(
            'url' => isset($link['url']) ? (string) $link['url'] : '',
            'title' => isset($link['title']) ? (string) $link['title'] : '',
            'target' => isset($link['target']) ? (string) $link['target'] : '',
        );
    }
    return $empty;
}

function oo_posts($value)
{
    if (!$value) {
        return array();
    }
    if ($value instanceof WP_Post) {
        return array($value);
    }
    if (!is_array($value)) {
        $value = array($value);
    }
    $posts = array();
    foreach ($value as $item) {
        if ($item instanceof WP_Post) {
            $posts[] = $item;
            continue;
        }
        if (is_numeric($item)) {
            $post = get_post((int) $item);
            if ($post) {
                $posts[] = $post;
            }
            continue;
        }
        if (is_array($item) && !empty($item['ID'])) {
            $post = get_post((int) $item['ID']);
            if ($post) {
                $posts[] = $post;
            }
        }
    }
    return $posts;
}

function oo_opt($name)
{
    if (!function_exists('get_field')) {
        return null;
    }
    return get_field($name, 'option');
}

function oo_youtube($url)
{
    $url = (string) $url;
    if ($url === '') {
        return '';
    }
    $url = str_replace('watch?v=', 'embed/', $url);
    $url = str_replace('https://youtu.be/', 'https://www.youtube.com/embed/', $url);
    $url = str_replace('http://youtu.be/', 'https://www.youtube.com/embed/', $url);
    return $url;
}

function oo_anchor($title)
{
    $title = remove_accents((string) $title);
    $title = strtolower($title);
    $title = preg_replace('/[^a-z0-9]+/', '-', $title);
    return trim((string) $title, '-');
}

function oo_magazine_url($post)
{
    if (!$post) {
        return home_url('/o-czasopismie/wszystkie-wydania/');
    }
    $name = $post instanceof WP_Post ? $post->post_name : get_post_field('post_name', $post);
    return home_url('/o-czasopismie/wszystkie-wydania/' . $name . '/');
}

function oo_event_is_archival($post_id)
{
    if (!function_exists('get_field')) {
        return false;
    }
    return (bool) get_field('is_archival', $post_id);
}

function oo_menu_term()
{
    $locations = get_nav_menu_locations();
    if (empty($locations['topbar'])) {
        return null;
    }
    $menu = wp_get_nav_menu_object($locations['topbar']);
    return $menu ? $menu : null;
}

function oo_menu_field($name, $object)
{
    if (!function_exists('get_field') || !$object) {
        return null;
    }
    return get_field($name, $object);
}

function oo_page_has_banner()
{
    if (!function_exists('get_field')) {
        return false;
    }
    $post_id = 0;
    if (is_front_page()) {
        $post_id = (int) get_option('page_on_front');
    } elseif (is_singular()) {
        $post_id = get_queried_object_id();
    }
    if (!$post_id) {
        return false;
    }
    $blocks = get_field('blocks', $post_id);
    if (!is_array($blocks) || empty($blocks[0]['acf_fc_layout'])) {
        return false;
    }
    if ($blocks[0]['acf_fc_layout'] !== 'home_page_slider') {
        return false;
    }
    $variant = isset($blocks[0]['slider_variant']) ? $blocks[0]['slider_variant'] : '';
    return in_array($variant, array('common_picture', 'common_video'), true);
}

function oo_render_blocks($post_id = null)
{
    if (!function_exists('have_rows')) {
        echo '<p class="oo-notice">Pola ACF nie są dostępne. Aktywuj Advanced Custom Fields Pro.</p>';
        return;
    }
    if ($post_id === null) {
        $post_id = get_the_ID();
    }
    if (!$post_id || !have_rows('blocks', $post_id)) {
        return;
    }
    while (have_rows('blocks', $post_id)) {
        the_row();
        $layout = get_row_layout();
        if (!$layout) {
            continue;
        }
        if (!oo_block_visible($layout)) {
            continue;
        }
        $slug = 'template-parts/blocks/' . $layout;
        $path = locate_template($slug . '.php');
        echo '<div class="oo-block oo-block--' . esc_attr($layout) . '">';
        if ($path) {
            get_template_part($slug);
        } else {
            echo '<p class="oo-notice">Brak szablonu bloku: ' . esc_html($layout) . '</p>';
        }
        echo '</div>';
    }
}

function oo_article_card($post)
{
    if (!$post instanceof WP_Post) {
        return;
    }
    $img = function_exists('get_field') ? oo_img(get_field('article_img', $post->ID)) : array('url' => '', 'alt' => '');
    $cats = function_exists('get_field') ? get_field('article_category', $post->ID) : array();
    if (!is_array($cats)) {
        $cats = $cats ? array($cats) : array();
    }
    $date = function_exists('get_field') ? get_field('article_date', $post->ID) : '';
    $excerpt = function_exists('get_field') ? get_field('article_short_description', $post->ID) : '';
    ?>
    <article class="oo-card">
        <a class="oo-card__media" href="<?php echo esc_url(get_permalink($post)); ?>">
            <?php if ($img['url']) : ?>
                <img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>">
            <?php endif; ?>
        </a>
        <div class="oo-card__body">
            <?php if ($cats) : ?>
                <p class="oo-card__cats">
                    <?php foreach ($cats as $i => $cat) : ?>
                        <span style="color:<?php echo esc_attr(oo_category_color($cat)); ?>"><?php echo esc_html(oo_category_label($cat)); ?></span><?php echo $i + 1 < count($cats) ? ', ' : ''; ?>
                    <?php endforeach; ?>
                </p>
            <?php endif; ?>
            <h3 class="oo-card__title"><a href="<?php echo esc_url(get_permalink($post)); ?>"><?php echo esc_html(get_the_title($post)); ?></a></h3>
            <?php if ($date) : ?><time class="oo-card__date"><?php echo esc_html($date); ?></time><?php endif; ?>
            <?php if ($excerpt) : ?><div class="oo-card__excerpt"><?php echo wp_kses_post(wp_trim_words(wp_strip_all_tags($excerpt), 28, '…')); ?></div><?php endif; ?>
        </div>
    </article>
    <?php
}

function oo_event_card($post)
{
    if (!$post instanceof WP_Post) {
        return;
    }
    $img = function_exists('get_field') ? oo_img(get_field('event_img_main_page', $post->ID)) : array('url' => '', 'alt' => '');
    if (!$img['url'] && function_exists('get_field')) {
        $img = oo_img(get_field('img', $post->ID));
    }
    $date = '';
    if (function_exists('get_field')) {
        $info = get_field('detailed_info', $post->ID);
        if (is_array($info) && !empty($info['date'])) {
            $date = $info['date'];
        }
    }
    ?>
    <article class="oo-card oo-card--event">
        <a class="oo-card__media" href="<?php echo esc_url(get_permalink($post)); ?>">
            <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"><?php endif; ?>
        </a>
        <div class="oo-card__body">
            <?php if ($date) : ?><time class="oo-card__date"><?php echo esc_html($date); ?></time><?php endif; ?>
            <h3 class="oo-card__title"><a href="<?php echo esc_url(get_permalink($post)); ?>"><?php echo esc_html(get_the_title($post)); ?></a></h3>
        </div>
    </article>
    <?php
}

function oo_magazine_card($post)
{
    if (!$post instanceof WP_Post) {
        return;
    }
    $img = function_exists('get_field') ? oo_img(get_field('magazine_img', $post->ID)) : array('url' => '', 'alt' => '');
    $header = function_exists('get_field') ? get_field('magazine_header', $post->ID) : array();
    $label = is_array($header) && !empty($header['magazine_header']) ? $header['magazine_header'] : get_the_title($post);
    ?>
    <article class="oo-card oo-card--magazine">
        <a class="oo-card__media" href="<?php echo esc_url(get_permalink($post)); ?>">
            <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"><?php endif; ?>
        </a>
        <h3 class="oo-card__title"><a href="<?php echo esc_url(get_permalink($post)); ?>"><?php echo esc_html($label); ?></a></h3>
    </article>
    <?php
}

function oo_share_links($url, $title)
{
    $url = rawurlencode($url);
    $title = rawurlencode($title);
    $links = array(
        'Facebook' => 'https://www.facebook.com/sharer/sharer.php?u=' . $url,
        'LinkedIn' => 'https://www.linkedin.com/sharing/share-offsite/?url=' . $url,
        'X' => 'https://twitter.com/intent/tweet?url=' . $url . '&text=' . $title,
    );
    echo '<ul class="oo-share">';
    foreach ($links as $label => $href) {
        echo '<li><a href="' . esc_url($href) . '" target="_blank" rel="noopener noreferrer">' . esc_html($label) . '</a></li>';
    }
    echo '</ul>';
}

function oo_breadcrumbs()
{
    if (is_front_page()) {
        return;
    }
    $slug = is_page() ? get_post_field('post_name', get_queried_object_id()) : '';
    if ($slug === 'strona-logowania') {
        return;
    }
    get_template_part('template-parts/breadcrumbs');
}

function oo_advert_posts($value)
{
    return oo_posts($value);
}

function oo_render_advert_list($posts)
{
    if (!$posts) {
        return;
    }
    echo '<div class="oo-adverts oo-adverts--row" data-rotation="0">';
    foreach ($posts as $post) {
        oo_render_advert_anchor($post, true);
    }
    echo '</div>';
}

function oo_render_advert_rotator($posts, $seconds, $variant)
{
    if (!$posts) {
        return;
    }
    echo '<div class="oo-adverts oo-adverts--' . esc_attr($variant) . '" data-rotation="' . esc_attr(max(1, (int) $seconds)) . '">';
    foreach ($posts as $i => $post) {
        oo_render_advert_anchor($post, $i === 0);
    }
    echo '</div>';
}

function oo_render_advert_anchor($post, $active)
{
    $img = function_exists('get_field') ? oo_img(get_field('advert_image', $post->ID)) : array('url' => '', 'alt' => '');
    $href = function_exists('get_field') ? (string) get_field('advert_link', $post->ID) : '';
    echo '<a class="oo-advert' . ($active ? ' is-active' : '') . '" data-advert="' . esc_attr($post->ID) . '" href="' . esc_url($href ? $href : '#') . '" target="_blank" rel="noopener sponsored">';
    if ($img['url']) {
        echo '<img src="' . esc_url($img['url']) . '" alt="' . esc_attr($img['alt'] ? $img['alt'] : get_the_title($post)) . '">';
    }
    echo '</a>';
}
