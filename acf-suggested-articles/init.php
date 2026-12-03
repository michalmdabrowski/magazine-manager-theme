<?php
/**
 * Registration logic for the new ACF field type.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'oo_soft_include_acf_field_suggested_articles' );
/**
 * Registers the ACF field type.
 */
function oo_soft_include_acf_field_suggested_articles() {
	if ( ! function_exists( 'acf_register_field_type' ) ) {
		return;
	}

	require_once __DIR__ . '/class-oo-soft-acf-field-suggested-articles.php';

	acf_register_field_type( 'oo_soft_acf_field_suggested_articles' );
}

function load_suggested_articles( $value, $post_id, $field ) {

    $categories = get_field('article_category', $post_id);
    $categoryObject = get_field_object('article_category', $post_id);
    $choices = $categoryObject['choices'];
    $categoryValue = "";

    if($categories) {
        shuffle($categories);
    }

    $arr = (array)$choices;
    $categoryValue = array_search ($categories[0], $arr);


    $args = [];

    if($categoryValue === '') {
        $args = [
            'post_type' => 'article',
            'orderby' => 'post_date',
            'order' => 'DESC',
            'posts_per_page' => 3,
            'post__not_in' => array($post_id),
        ];
    } else {
        $args = [
            'post_type' => 'article',
            'orderby' => 'post_date',
            'order' => 'DESC',
            'posts_per_page' => 3,
            'meta_query' => array(
                array(
                    'key' => 'article_category',
                    'value' => $categoryValue,
                    'compare' => 'LIKE',
                ),
            ),
            'post__not_in' => array($post_id),
        ];
    }

    $query = new WP_Query($args);
    $posts = $query->posts;

    return array_map(function ($post) {
        $post_id = $post->ID;

        return [
                'article_img' => get_field('article_img', $post_id),
                'article_category' => get_field('article_category', $post_id),
                'article_access' => get_field('article_access', $post_id),
                'post_title' => get_the_title($post_id),
                'post_name' => get_post_field('post_name', $post_id),
        ];
    }, $posts);
}

add_filter('acf/load_value/type=suggested_articles', 'load_suggested_articles', 10, 3);
