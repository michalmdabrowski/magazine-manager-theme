<?php
$posts = oo_posts(get_sub_field('adverts_list'));
echo '<div class="oo-wrap oo-section">';
oo_render_advert_rotator($posts, 8, 'horizontal');
echo '</div>';
