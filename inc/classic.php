<?php
/**
 * Classic frontend bootstrap. Business logic stays in the existing PHP files.
 */

if (!defined('ABSPATH')) {
    exit;
}

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/access.php';
require_once __DIR__ . '/rewrites.php';
require_once __DIR__ . '/store-bridge.php';
require_once __DIR__ . '/seo.php';

add_action('after_setup_theme', 'oo_theme_supports', 20);
function oo_theme_supports()
{
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'gallery', 'caption', 'style', 'script'));
}

add_action('wp_enqueue_scripts', 'oo_enqueue_assets');
function oo_enqueue_assets()
{
    $dir = get_template_directory();
    $uri = get_template_directory_uri();
    $css = file_exists($dir . '/assets/css/theme.css') ? filemtime($dir . '/assets/css/theme.css') : '1';
    $js = file_exists($dir . '/assets/js/theme.js') ? filemtime($dir . '/assets/js/theme.js') : '1';

    wp_enqueue_style(
        'oo-fonts',
        'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Permanent+Marker&display=swap',
        array(),
        null
    );
    wp_enqueue_style('oo-theme', $uri . '/assets/css/theme.css', array('oo-fonts'), $css);
    wp_enqueue_script('oo-theme', $uri . '/assets/js/theme.js', array(), $js, true);

    $viewer = oo_current_viewer();
    wp_localize_script('oo-theme', 'OO', array(
        'rest' => esc_url_raw(rest_url()),
        'home' => esc_url_raw(home_url('/')),
        'brand' => oo_brand_slug(),
        'appName' => oo_app_name(),
        'paymentUrl' => OO_PAYMENT_URL,
        'loggedIn' => (bool) $viewer,
        'search' => esc_url_raw(home_url('/wyszukiwanie')),
        'login' => esc_url_raw(home_url('/strona-logowania')),
        'profile' => esc_url_raw(home_url('/profil')),
        'order' => esc_url_raw(home_url('/zamowienie')),
    ));
}

add_filter('body_class', 'oo_body_class');
function oo_body_class($classes)
{
    $classes[] = 'brand-' . oo_brand_slug();
    if (oo_page_has_banner()) {
        $classes[] = 'oo-has-banner';
    }
    return $classes;
}

add_filter('template_include', 'oo_template_include');
function oo_template_include($template)
{
    $view = get_query_var('oo_view');
    if (!$view) {
        return $template;
    }
    $map = array(
        'profil' => '/template-parts/views/profil.php',
        'zamowienie' => '/template-parts/views/zamowienie.php',
        'potwierdzenie' => '/template-parts/views/potwierdzenie.php',
        'reset' => '/template-parts/views/reset.php',
        'weryfikacja' => '/template-parts/views/weryfikacja.php',
        'wyszukiwanie' => '/search.php',
    );
    if (!isset($map[$view])) {
        return $template;
    }
    status_header(200);
    return get_template_directory() . $map[$view];
}

add_action('template_redirect', 'oo_canonical_redirects');
function oo_canonical_redirects()
{
    if (is_admin() || wp_doing_ajax()) {
        return;
    }
    if (is_singular('magazine')) {
        $target = oo_magazine_url(get_queried_object());
        $path = trim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
        $want = trim((string) wp_parse_url($target, PHP_URL_PATH), '/');
        if ($want && $path !== $want) {
            wp_safe_redirect($target, 301);
            exit;
        }
    }
    if (is_singular('events')) {
        $post = get_queried_object();
        $target = get_permalink($post);
        $path = trim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
        $want = trim((string) wp_parse_url($target, PHP_URL_PATH), '/');
        if ($want && $path !== $want) {
            wp_safe_redirect($target, 301);
            exit;
        }
    }
}
