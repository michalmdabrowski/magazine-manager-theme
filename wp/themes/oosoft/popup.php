<?php
function popup_custom_post_type()
{
    register_post_type('popup', [
        'labels' => [
            'menu_name' => __('PopUp`y'),
        ],
        'rewrite' => array(
            'slug' => 'popups',
        ),
        'public' => true,
        'show_in_rest' => true,
        'menu_icon' => 'dashicons-feedback',
        'supports'=> array('title'),
    ]);

    remove_post_type_support('popup', 'editor');
}

add_action('init', 'popup_custom_post_type');

//Rest route

function register_popup_rest_routes()
{
    register_rest_route('v2', 'popup', array(
        'methods' => 'GET',
        'callback' => 'get_popups',
    ));
}

add_action('rest_api_init', 'register_popup_rest_routes');

function get_popups($request)
{
    $posts =  get_posts([
        'post_type' => 'popup',
    ]);
    return array_map(function ($p)
    {
        $p->popup_image = get_field('popup_image', $p->ID);
        $p->popup_link = get_field('popup_link', $p->ID);
        $p->popup_show_option = get_field('popup_show_option', $p->ID);
        $pages = get_field('popup_selected_pages', $p->ID);
        $p->popup_selected_pages = [];
        if(is_array($pages) && !empty($pages))
        {
            $p->popup_selected_pages = array_map(function ($page) {
                return get_permalink($page->ID);
            }, $pages);
        }
        $p->popup_mode = get_field('popup_mode', $p->ID);
        $p->popup_interval = get_field('popup_interval', $p->ID);
        $p->popup_delay = get_field('popup_delay', $p->ID);
        return $p;
    }, $posts);
}