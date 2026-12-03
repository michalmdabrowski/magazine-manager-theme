<?php
if (!defined('ABSPATH')) {
    exit;
}
get_header();
while (have_posts()) :
    the_post();
    get_template_part('template-parts/event/banner');
    get_template_part('template-parts/event/menu');
    oo_render_blocks(get_the_ID());
    get_template_part('template-parts/event/bottom-menu');
endwhile;
get_footer();
