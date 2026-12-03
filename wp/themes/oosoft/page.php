<?php
if (!defined('ABSPATH')) {
    exit;
}
get_header();
while (have_posts()) :
    the_post();
    oo_breadcrumbs();
    if (is_page('kontakt')) {
        get_template_part('template-parts/views/kontakt');
    }
    oo_render_blocks(get_the_ID());
endwhile;
get_footer();
