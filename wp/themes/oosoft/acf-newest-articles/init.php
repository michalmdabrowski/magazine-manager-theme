<?php
/**
 * Registration logic for the new ACF field type.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'oo_soft_include_acf_field_newest_articles' );
/**
 * Registers the ACF field type.
 */
function oo_soft_include_acf_field_newest_articles() {
	if ( ! function_exists( 'acf_register_field_type' ) ) {
		return;
	}

	require_once __DIR__ . '/class-oo-soft-acf-field-newest-articles.php';

	acf_register_field_type( 'oo_soft_acf_field_newest_articles' );
}

function format_newest_articles( $value, $post_id, $field ) {
    $post_per_page = $field['default_value'];
    if(isset($value)) {
        $post_per_page = $value;
    }
    $args = [
        'post_type' => 'article',
        'meta_key' => 'article_date',
        'orderby' => [
	        'meta_value' => 'DESC',
	        'post_date' => 'DESC',
        ],
        'order' => 'DESC',
        'posts_per_page' => $post_per_page,
    ];
    return get_posts($args);
}

add_filter('acf/format_value/type=newest_articles', 'format_newest_articles', 10, 3);
