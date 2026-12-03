<?php
if (!defined('ABSPATH')) {
    exit;
}
get_header();
$front_id = (int) get_option('page_on_front');
if ($front_id) {
    oo_render_blocks($front_id);
} elseif (have_posts()) {
    while (have_posts()) {
        the_post();
        oo_render_blocks(get_the_ID());
    }
} else {
    echo '<div class="oo-wrap oo-section"><p>Ustaw stronę statyczną jako stronę główną i dodaj bloki ACF.</p></div>';
}
get_footer();
