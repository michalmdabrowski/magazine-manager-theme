<?php
function magazine_custom_post_type()
{
    register_post_type('magazine', [
        'labels' => [
            'menu_name' => __('Czasopisma'),
        ],
        'rewrite' => array(
            'slug' => 'czasopismo',
        ),
        'public' => true,
        'show_in_rest' => true,
        'menu_icon' => 'dashicons-format-aside',
        'supports'=> array('excerpt', 'title'),
    ]);

    remove_post_type_support('magazine', 'editor');
}

add_action('init', 'magazine_custom_post_type');

//Rest route

function register_magazine_rest_routes()
{
    register_rest_route('v2', 'magazine', array(
        'methods' => 'GET',
        'callback' => 'callback_magazine',
    ));
}

add_action('rest_api_init', 'register_magazine_rest_routes');

function callback_magazine($request)
{
    return get_posts([
        'post_type' => 'magazine',
    ]);
}