<?php
$popups = get_posts(array(
    'post_type' => 'popup',
    'posts_per_page' => 10,
    'post_status' => 'publish',
));
if (!$popups || !function_exists('get_field')) {
    return;
}
$payload = array();
foreach ($popups as $popup) {
    $image = oo_img(get_field('popup_image', $popup->ID));
    $link = oo_link(get_field('popup_link', $popup->ID));
    $pages = oo_posts(get_field('popup_selected_pages', $popup->ID));
    $slugs = array();
    foreach ($pages as $page) {
        $slugs[] = trim((string) wp_parse_url(get_permalink($page), PHP_URL_PATH), '/');
    }
    $payload[] = array(
        'id' => $popup->ID,
        'image' => $image['url'],
        'alt' => $image['alt'],
        'url' => $link['url'],
        'show' => (string) get_field('popup_show_option', $popup->ID),
        'pages' => $slugs,
        'interval' => (int) get_field('popup_interval', $popup->ID),
        'delay' => (int) get_field('popup_delay', $popup->ID),
    );
}
?>
<div class="oo-popup" data-popup hidden>
    <button type="button" class="oo-popup__close" data-popup-close aria-label="Zamknij">×</button>
    <a data-popup-link href="#"><img data-popup-image alt=""></a>
</div>
<script type="application/json" id="oo-popups"><?php echo wp_json_encode($payload); ?></script>
