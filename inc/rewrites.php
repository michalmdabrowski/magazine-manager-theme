<?php
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Public URLs that the Next.js app used, without changing CPT registration.
 * Magazine CPT slug stays "czasopismo"; the canonical link is the SPA path.
 * Archival events use wydarzenia/archiwalne-wydarzenia/{slug} when is_archival is on.
 */

add_action('init', 'oo_register_rewrites');
function oo_register_rewrites()
{
    add_rewrite_rule('^o-czasopismie/wszystkie-wydania/([^/]+)/?$', 'index.php?post_type=magazine&name=$matches[1]', 'top');
    add_rewrite_rule('^wydarzenia/archiwalne-wydarzenia/([^/]+)/?$', 'index.php?post_type=events&name=$matches[1]', 'top');
    add_rewrite_rule('^profil/?$', 'index.php?oo_view=profil', 'top');
    add_rewrite_rule('^zamowienie/?$', 'index.php?oo_view=zamowienie', 'top');
    add_rewrite_rule('^potwierdzenie-zamowienia/?$', 'index.php?oo_view=potwierdzenie', 'top');
    add_rewrite_rule('^resetowanie-hasla/?$', 'index.php?oo_view=reset', 'top');
    add_rewrite_rule('^weryfikacja-konta/?$', 'index.php?oo_view=weryfikacja', 'top');
    add_rewrite_rule('^wyszukiwanie/?$', 'index.php?oo_view=wyszukiwanie', 'top');
}

add_filter('query_vars', function ($vars) {
    $vars[] = 'oo_view';
    return $vars;
});

add_filter('post_type_link', 'oo_public_permalink', 10, 2);
function oo_public_permalink($permalink, $post)
{
    if ($post->post_type === 'magazine') {
        return home_url(user_trailingslashit('o-czasopismie/wszystkie-wydania/' . $post->post_name));
    }
    if ($post->post_type === 'events' && oo_event_is_archival($post->ID)) {
        return home_url(user_trailingslashit('wydarzenia/archiwalne-wydarzenia/' . $post->post_name));
    }
    return $permalink;
}

add_action('after_switch_theme', 'oo_flush_rewrites');
function oo_flush_rewrites()
{
    oo_register_rewrites();
    flush_rewrite_rules();
}

add_action('init', 'oo_maybe_flush_rewrites', 99);
function oo_maybe_flush_rewrites()
{
    if (get_option('oo_rewrite_version') === '1') {
        return;
    }
    flush_rewrite_rules(false);
    update_option('oo_rewrite_version', '1');
}
