<?php
/**
 * Registration logic for the new ACF field type.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'oo_soft_include_acf_field_archive_events' );
/**
 * Registers the ACF field type.
 */
function oo_soft_include_acf_field_archive_events() {
	if ( ! function_exists( 'acf_register_field_type' ) ) {
		return;
	}

	require_once __DIR__ . '/class-oo-soft-acf-field-archive-events.php';

	acf_register_field_type( 'oo_soft_acf_field_archive_events' );
}

function load_archive_events( $value, $post_id, $field ) {
    $args = [
        'post_type' => 'events',
        'posts_per_page' => -1,
        'meta_query' => array(
            array(
                'key' => 'is_archival',
                'value' => true,
                'compare' => '=',
            ),
        ),
    ];
    return get_posts($args);
}

add_filter('acf/load_value/type=archive_events', 'load_archive_events', 10, 3);
