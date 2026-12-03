<?php
/**
 * Registration logic for the new ACF field type.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'oo_soft_include_acf_field_all_magazines' );
/**
 * Registers the ACF field type.
 */
function oo_soft_include_acf_field_all_magazines() {
	if ( ! function_exists( 'acf_register_field_type' ) ) {
		return;
	}

	require_once __DIR__ . '/class-oo-soft-acf-field-all-magazines.php';

	acf_register_field_type( 'oo_soft_acf_field_all_magazines' );
}

function load_all_magazines( $value, $post_id, $field ) {
    $args = [
        'post_type' => 'magazine',
        'orderby' => 'post_date',
        'order' => 'DESC',
        'posts_per_page' => -1,
    ];
    return get_posts($args);
}

add_filter('acf/load_value/type=all_magazines', 'load_all_magazines', 10, 3);