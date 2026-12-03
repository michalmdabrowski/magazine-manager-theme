<?php
if (!defined('ABSPATH')) {
    exit;
}
get_header();
$term = isset($_GET['s']) ? sanitize_text_field(wp_unslash($_GET['s'])) : get_search_query();
?>
<div class="oo-wrap oo-section">
    <h1 class="oo-h1">Wyszukiwanie</h1>
    <form class="oo-search-page" method="get" action="<?php echo esc_url(home_url('/wyszukiwanie')); ?>">
        <label class="oo-sr" for="oo-search-q">Szukaj</label>
        <input id="oo-search-q" type="search" name="s" value="<?php echo esc_attr($term); ?>" placeholder="Wpisz frazę">
        <button class="oo-btn" type="submit"><span></span>Szukaj</button>
    </form>
    <?php
    if ($term !== '') {
        $query = new WP_Query(array(
            'posts_per_page' => 24,
            'post_type' => array('page', 'article', 'events', 'magazine'),
            'post_status' => 'publish',
            's' => $term,
            'paged' => max(1, (int) get_query_var('paged')),
        ));
        if ($query->have_posts()) {
            echo '<div class="oo-grid">';
            while ($query->have_posts()) {
                $query->the_post();
                $type = get_post_type();
                if ($type === 'article') {
                    oo_article_card(get_post());
                } elseif ($type === 'events') {
                    oo_event_card(get_post());
                } elseif ($type === 'magazine') {
                    oo_magazine_card(get_post());
                } else {
                    echo '<article class="oo-card"><h3 class="oo-card__title"><a href="' . esc_url(get_permalink()) . '">' . esc_html(get_the_title()) . '</a></h3></article>';
                }
            }
            echo '</div>';
            echo '<nav class="oo-pagination">';
            echo paginate_links(array('total' => $query->max_num_pages));
            echo '</nav>';
            wp_reset_postdata();
        } else {
            echo '<p>Nic nie znaleziono dla „' . esc_html($term) . '”.</p>';
        }
    } else {
        echo '<p>Wpisz frazę, aby przeszukać artykuły, wydarzenia, wydania i strony.</p>';
    }
    ?>
</div>
<?php
get_footer();
