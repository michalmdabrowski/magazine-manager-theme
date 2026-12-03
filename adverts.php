<?php
function ads_custom_post_type()
{
    register_post_type('advert', [
        'labels' => [
            'menu_name' => __('Reklamy'),
        ],
        'show_in_menu' => true,
        'public' => true,
        'show_in_rest' => true,
        'menu_icon' => 'dashicons-megaphone',
        'taxonomy' => ['category', 'client'],
        'supports' => ['title', 'revisions']
    ]);

    $labels = array(
        'name' => _x('Kategorie', 'taxonomy general name'),
        'singular_name' => _x('Kategoria', 'taxonomy singular name'),
        'search_items' => __('Znajdź kategorię'),
        'all_items' => __('Wszystkie kategorie'),
        'parent_item' => __('Kategorie'),
        'parent_item_colon' => __('Kategorie:'),
        'edit_item' => __('Edytuj kategorię'),
        'update_item' => __('Zakutalizuj kategorię'),
        'add_new_item' => __('Dodaj kategorię'),
        'new_item_name' => __('Nowy katgeoria'),
        'not_found' => __('Nie znaleziono kategorii!'),
    );
    $args = array(
        'hierarchical' => false,
        'labels' => $labels,
        'show_ui' => true,
        'show_admin_column' => true,
        'show_in_menu' => true,
        'show_in_rest' => true,
        'has_archive' => true,
    );
    register_taxonomy('category', ['advert'], $args);

    $labels = array(
        'name' => _x('Klient', 'taxonomy general name'),
        'singular_name' => _x('Klient', 'taxonomy singular name'),
        'search_items' => __('Znajdź klienta'),
        'all_items' => __('Wszyscy klienci'),
        'parent_item' => __('Klienci'),
        'parent_item_colon' => __('Klienci:'),
        'edit_item' => __('Edytuj klienta'),
        'update_item' => __('Zakutalizuj klienta'),
        'add_new_item' => __('Dodaj klienta'),
        'new_item_name' => __('Nowy klient'),
        'not_found' => __('Nie znaleziono klienta!'),
    );
    $args = array(
        'hierarchical' => false,
        'labels' => $labels,
        'show_ui' => true,
        'show_admin_column' => true,
        'show_in_menu' => true,
        'show_in_rest' => true,
        'has_archive' => true
    );
    register_taxonomy('client', ['advert'], $args);

    remove_post_type_support('advert', 'editor');
}


add_action('init', 'ads_custom_post_type');

// REST ROUTES
function register_ads_rest_routes()
{
    register_rest_route('v2', 'adverts', array(
        'methods' => 'GET',
        'callback' => 'callback_get_adverts',
    ));
    register_rest_route('v2', 'adverts/article', array(
        'methods' => 'GET',
        'callback' => 'callback_get_article_adverts',
    ));
    register_rest_route('v2', 'adverts/click', array(
        'methods' => 'GET',
        'callback' => 'callback_click_advert',
    ));
    register_rest_route('v2', 'adverts/display', array(
        'methods' => 'GET',
        'callback' => 'callback_display_advert',
    ));
}

add_action('rest_api_init', 'register_ads_rest_routes');

function callback_get_adverts($request)
{
    $categories = $request->get_param('categories');
    $clients = $request->get_param('clients');
    $args = [
        'post_type' => 'advert',
        'tax_query' => [
            [
                'taxonomy' => 'category',
                'terms' => $categories,
                'include_children' => true,
                'field' => 'ID',
                'operator' => 'IN'
            ],
            [
                'taxonomy' => 'client',
                'terms' => $clients,
                'include_children' => true,
                'field' => 'ID',
                'operator' => 'IN'
            ],
        ],
    ];
    $all_adverts = get_posts($args);
    $index = wp_rand(0, count($all_adverts) - 1);
    return [
        "id" => $all_adverts[$index]->ID,
        "image_url" => get_field('advert_image', $all_adverts[$index]),
        "link" => get_field('advert_link', $all_adverts[$index]),
    ];
}

function callback_click_advert($request)
{
    $advert_id = $request->get_param('id');
    $count = (int) get_field('total_click_count', $advert_id);
    update_field('total_click_count', ++$count, $advert_id);
    wp_send_json_success();
}

function callback_display_advert($request)
{
    $advert_id = $request->get_param('id');
    $count = (int) get_field('total_display_count', $advert_id);
    update_field('total_display_count', ++$count, $advert_id);
    wp_send_json_success();
}

function callback_get_article_adverts($request)
{
    $top_adverts_posts = get_field('adverts_list', 'option');
    $middle_adverts_posts = get_field('middle_adverts_list', 'option');
    $bottom_adverts_posts = get_field('bottom_adverts_list', 'option');
    $side_adverts_posts = get_field('vertical_adverts', 'option');
    $top_adverts = [];
    $middle_adverts = [];
    $bottom_adverts = [];
    $side_adverts = [];
	if(is_array($top_adverts_posts)){
		foreach ($top_adverts_posts as $advert)
		{
			$advert->acf = get_fields($advert->ID);
			$top_adverts[] = $advert;
		}
	}
	if(is_array($middle_adverts_posts)){
		foreach ($middle_adverts_posts as $advert)
		{
			$advert->acf = get_fields($advert->ID);
			$middle_adverts[] = $advert;
		}
	}
	if(is_array($bottom_adverts_posts)){
		foreach ($bottom_adverts_posts as $advert)
		{
			$advert->acf = get_fields($advert->ID);
			$bottom_adverts[] = $advert;
		}
	}
	if(is_array($side_adverts_posts)) {
		foreach ($side_adverts_posts as $side_advert)
		{
			$adverts = [];
			foreach ($side_advert['adverts_list'] as $advert)
			{
				$advert->acf = get_fields($advert->ID);
				$adverts[] = $advert;
			}
			$side_adverts[] = ['adverts_list' => $adverts, 'vertical_advert_rotation_time' => $side_advert['vertical_advert_rotation_time']];
		}
	}
    wp_send_json_success(['top_adverts' => $top_adverts, 'middle_adverts' => $middle_adverts, 'bottom_adverts' => $bottom_adverts, 'side_adverts' => $side_adverts]);
}

// MAKING STATS FIELDS READ ONLY
function disable_acf_load_field($field)
{
    $field['disabled'] = true;
    return $field;
}

add_filter('acf/load_field/name=total_display_count', 'disable_acf_load_field');
add_filter('acf/load_field/name=total_click_count', 'disable_acf_load_field');

// ADD ADDITIONAL COLUMN IN ADVERTS LIST IN WP ADMIN
function custom_advert_columns_list($columns)
{
    $columns['total_display_count'] = 'Liczba wyświetleń';
    $columns['total_click_count'] = 'Liczba kliknięć';
    return $columns;
}

add_filter('manage_advert_posts_columns', 'custom_advert_columns_list');

function advert_custom_column_values($column, $post_id)
{
    if ($column === 'total_display_count') {
        echo get_field('total_display_count', $post_id);
    }
    if ($column === 'total_click_count') {
        echo get_field('total_click_count', $post_id);
    }
}

add_action('manage_advert_posts_custom_column', 'advert_custom_column_values', 10, 2);
