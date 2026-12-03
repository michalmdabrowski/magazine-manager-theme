<?php
if (!defined('ABSPATH')) {
    exit;
}
get_header();
while (have_posts()) :
    the_post();
    $id = get_the_ID();
    $unlocked = oo_article_unlocked($id);
    $access = function_exists('get_field') ? get_field('article_access', $id) : 'all';
    $top = function_exists('get_field') ? oo_posts(oo_opt('adverts_list')) : array();
    if ($top) {
        echo '<div class="oo-wrap oo-section">';
        oo_render_advert_list($top);
        echo '</div>';
    }
    oo_breadcrumbs();
    get_template_part('template-parts/article/header');
    echo '<div class="oo-article-layout"><div class="oo-article-layout__main">';
    oo_render_blocks($id);
    if (!$unlocked && $access === 'loggedin') {
        get_template_part('template-parts/article/paywall-login');
    }
    if (!$unlocked && $access === 'subscribers') {
        get_template_part('template-parts/article/paywall-subscription');
    }
    get_template_part('template-parts/article/author');
    echo '</div><aside class="oo-article-layout__side">';
    $side = function_exists('get_field') ? oo_opt('vertical_adverts') : array();
    if (is_array($side)) {
        foreach ($side as $row) {
            $ads = oo_posts($row['adverts_list'] ?? array());
            $time = isset($row['vertical_advert_rotation_time']) ? (int) $row['vertical_advert_rotation_time'] : 8;
            if ($ads) {
                oo_render_advert_rotator($ads, $time, 'vertical');
            }
        }
    }
    echo '</aside></div>';
    get_template_part('template-parts/article/suggested');
    $bottom = function_exists('get_field') ? oo_posts(oo_opt('bottom_adverts_list')) : array();
    if ($bottom) {
        echo '<div class="oo-wrap oo-section">';
        oo_render_advert_list($bottom);
        echo '</div>';
    }
endwhile;
get_footer();
