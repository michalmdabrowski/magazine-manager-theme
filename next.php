<?php

add_option('is_front_rebuilding', 'false');
add_option('rebuild_timestamp', '');

function enqueue_next_admin_scripts() {
    wp_enqueue_script('next-admin-script', get_template_directory_uri() . '/js/next-admin-script.js', array('jquery'), null, true);
    wp_localize_script('next-admin-script', 'custom_admin_params', array('ajax_url' => admin_url('admin-ajax.php'), 'is_front_rebuilding' => get_option('is_front_rebuilding')));
}
add_action('admin_enqueue_scripts', 'enqueue_next_admin_scripts');


function rebuild_next() {
    $response = wp_remote_get( REBUILD_HOOK );
     if(wp_remote_retrieve_response_code($response) == 200) {
         update_option('is_front_rebuilding', 'true');
         update_option('rebuild_timestamp', time());
         echo json_encode(array('success' => true));
     } else {
         echo json_encode(array('success' => false));
     }

    wp_die();
}
add_action('wp_ajax_rebuild_next', 'rebuild_next');

function get_is_rebuilding() {
    echo json_encode(array('is_front_rebuilding' =>  get_option('is_front_rebuilding')));
    wp_die();
}
add_action('wp_ajax_is_rebuilding', 'get_is_rebuilding');


function flush_rebuild_flag()
{
    $latest_timestamp = get_option('rebuild_timestamp');

    if(intval($latest_timestamp) + 300 < time()) {
        update_option('is_front_rebuilding', 'false');
    }
}

add_action('admin_init', 'flush_rebuild_flag');


function register_rebuild_routes()
{
    register_rest_route('oo', '/rebuild/completed', array(
        'methods' => 'POST',
        'callback' => function () {
            update_option('is_front_rebuilding', 'false');
        },
    ));
}

add_action('rest_api_init', 'register_rebuild_routes');
