<?php
/**
 * Registration logic for the new ACF field type.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'oo_soft_include_acf_field_all_articles' );
/**
 * Registers the ACF field type.
 */
function oo_soft_include_acf_field_all_articles() {
	if ( ! function_exists( 'acf_register_field_type' ) ) {
		return;
	}

	require_once __DIR__ . '/class-oo-soft-acf-field-all-articles.php';

	acf_register_field_type( 'oo_soft_acf_field_all_articles' );
}

function load_all_articles( $value, $post_id, $field ) {
    $per_page = 20;
    $args = [
        'post_type' => 'article',
        'meta_key' => 'article_date',
        'orderby' => [
            'meta_value' => 'DESC',
            'post_date' => 'DESC',
        ],
        'order' => 'DESC',
        'posts_per_page' => $per_page,
    ];
    $query = new WP_Query($args);
    $total_pages = $query->max_num_pages;
    return ['total_pages' => $total_pages, 'page' => 1, 'per_page' => $per_page, 'posts' => get_posts($args)];
}

add_filter('acf/load_value/type=all_articles', 'load_all_articles', 10, 3);