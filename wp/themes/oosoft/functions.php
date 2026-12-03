<?php
/**
 * config.php is not in the repository (secrets). Load it when present.
 * Missing constants get empty defaults in inc/config-defaults.php so the
 * theme can boot; payments and GetResponse still need the real file.
 * See config.sample.php and README.md.
 */
if (is_readable(__DIR__ . '/config.php')) {
    require_once __DIR__ . '/config.php';
}
require_once __DIR__ . '/inc/config-defaults.php';

require_once(ABSPATH . 'wp-admin/includes/user.php');
require_once(ABSPATH . 'wp-admin/includes/file.php');
require get_template_directory() . '/user/index.php';
require_once(__DIR__ . '/next.php');
require_once(__DIR__ . '/post_title_valdation.php');
require_once(__DIR__ . '/adverts.php');
require_once(__DIR__ . '/magazine.php');
require_once(__DIR__ . '/acf-archive-events/init.php');
require_once(__DIR__ . '/acf-all-magazines/init.php');
require_once(__DIR__ . '/woocommerce/index.php');
require_once(__DIR__ . '/acf-all-articles/init.php');
require_once(__DIR__ . '/acf-newest-articles/init.php');
require_once(__DIR__ . '/acf-suggested-articles/init.php');
require_once(__DIR__ . '/leads/init.php');
require_once(__DIR__ . '/newsletter.php');
require_once(__DIR__ . '/popup.php');
require_once(__DIR__ . '/inc/classic.php');

if ( defined( 'WP_CLI' ) && WP_CLI ) {
    require_once(__DIR__ . '/import-command/init.php');
}

/**
 * Custom Post Types
 */

function article_custom_post_type()
{
    register_post_type('article', [
        'labels' => [
            'menu_name' => __('Artykuły'),
        ],
        'rewrite' => array(
            'slug' => 'artykuly',
        ),
        'public' => true,
        'show_in_rest' => true,
        'menu_icon' => 'dashicons-admin-site-alt',
        'taxonomy' => ['authors'],
        'supports'=>array('excerpt', 'title'),
    ]);

    $labels = array(
        'name' => _x('Autorzy', 'taxonomy general name'),
        'singular_name' => _x('Autor', 'taxonomy singular name'),
        'search_items' => __('Znajdź autora'),
        'all_items' => __('Wszyscy autorzy'),
        'parent_item' => __('Autorzy'),
        'parent_item_colon' => __('Autorzy:'),
        'edit_item' => __('Edytuj autora'),
        'update_item' => __('Zakutalizuj autora'),
        'add_new_item' => __('Dodaj autora'),
        'new_item_name' => __('Nowy autor'),
        'not_found' => __('Nie znaleziono autora!'),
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
    register_taxonomy('authors', ['article'], $args);

    remove_post_type_support('article', 'editor');
}

add_action('init', 'article_custom_post_type');

function event_custom_post_type()
{
    register_post_type('events', [
        'labels' => [
            'menu_name' => __('Wydarzenia'),
        ],
        'rewrite' => array(
            'slug' => 'wydarzenia/nadchodzace-wydarzenia',
        ),
        'public' => true,
        'show_in_rest' => true,
        'menu_icon' => 'dashicons-portfolio',
        'supports'=> array('excerpt', 'title'),
    ]);

    remove_post_type_support('events', 'editor');
}

add_action('init', 'event_custom_post_type');

function add_excerpts_to_pages() {
    add_post_type_support( 'page', 'excerpt' );
}
add_action( 'init', 'add_excerpts_to_pages' );

/**
 * Rest routes
 */
function register_rest_routes()
{
    register_rest_route('v2', 'products/list', array(
        'methods' => 'GET',
        'callback' => 'callback_products',
    ));

    register_rest_route('v2', 'frontpage', array(
        'methods' => 'GET',
        'callback' => 'callback_front_page',
    ));

    register_rest_route('v2', 'pages', array(
        'methods' => 'GET',
        'callback' => 'callback_all_parent_pages',
    ));

    register_rest_route('v2', 'subpages', array(
        'methods' => 'GET',
        'callback' => 'callback_all_subpages_and_parents_pages',
    ));

    register_rest_route('v2', 'sub/subpages', array(
        'methods' => 'GET',
        'callback' => 'callback_all_third_level_pages',
    ));

    register_rest_route('v2', 'page', array(
        'methods' => 'GET',
        'callback' => 'callback_page_by_slug',
    ));

    register_rest_route('v2', 'article', array(
        'methods' => 'GET',
        'callback' => 'callback_get_articles_slugs',
    ));

    register_rest_route('v2', 'magazines', array(
        'methods' => 'GET',
        'callback' => 'callback_get_magazines_slugs',
    ));

    register_rest_route('ex', 'posts', array(
        'methods' => 'GET',
        'callback' => 'callback_post_by_id',
    ));

    register_rest_route('v2', 'events/type', array(
        'methods' => 'GET',
        'callback' => 'callback_events_type_handler',
    ));

    register_rest_route('v2', 'menu', array(
        'methods' => 'GET',
        'callback' => 'callback_menu',
    ));

    register_rest_route('ex', '/mail', [
        'methods' => 'POST',
        'callback' => 'send_mail',
    ]);

    register_rest_route('v2', '/wyszukiwanie', [
        'methods' => 'GET',
        'callback' => 'callback_search',
    ]);

    register_rest_route('v2', '/articles', [
        'methods' => 'GET',
        'callback' => 'callback_get_articles_sorted',
    ]);
	
	register_rest_route('v2', '/seo', [
		'methods' => 'GET',
		'callback' => 'callback_get_seo',
	]);
}

add_action('rest_api_init', 'register_rest_routes');

function callback_products()
{
    $products = wc_get_products([
        'status' => 'publish'
    ]);
    $all_products = [];
    foreach ($products as $product) {
        $all_products[] = $product->get_data();
    }
    return $all_products;
}

function callback_front_page()
{
    $front_page_id = get_option('page_on_front');
    $single_page = [
        'page' => get_post($front_page_id),
        'thumbnail' => get_the_post_thumbnail_url($front_page_id),
        'acf' => get_all_fields($front_page_id)
    ];

    return $single_page;
}

function callback_all_parent_pages()
{
    $pages = get_posts([
        'post_type' => 'page',
        'post_parent' => 0,
        'posts_per_page' => -1
    ]);
    $all_pages = [];
    foreach ($pages as $page) {
        $single_page = [
            'page' => $page,
            'acf' => get_all_fields($page->ID)
        ];
        $all_pages[] = $single_page;
    };
    return $all_pages;
}

function callback_all_subpages_and_parents_pages()
{
    $pages = get_posts([
        'post_type' => 'page',
        'post_parent' => 0,
        'posts_per_page' => -1
    ]);
    $all_pages = [];
    foreach ($pages as $page) {
        $children = get_pages(['parent' => $page->ID]);
        if (count($children) !== 0) {
            $single_page = [
                'page' => $page,
                'subpages' => get_pages([
                    'parent' => $page->ID,
                ])
            ];
            $all_pages[] = $single_page;
        }
    };
    return $all_pages;
}

function callback_all_third_level_pages()
{
    $pages = get_posts([
        'post_type' => 'page',
        'post_parent' => 0,
        'posts_per_page' => -1
    ]);
    $all_pages = [];
    $third_subpages = [];

    foreach ($pages as $page) {
        $subpages = get_pages([
            'parent' => $page->ID,
        ]);
        if (count($subpages) !== 0) {
            foreach ($subpages as $item) {
                $children = get_pages(['parent' => $item->ID]);
                if (count($children) !== 0) {
                    $third_subpages = get_pages(['child_of' => $item->ID]);
                }
            }
        } else {
            $third_subpages = [];
        }

        $single_page = [
            'page' => $page,
            'subpages' => $subpages,
            'third_subpages' => $third_subpages
        ];
        $all_pages[] = $single_page;
    }

    return $all_pages;
}

function callback_page_by_slug($request)
{
    $authors = [];

    $page_result = get_posts([
        'post_type' => ['page', 'article', 'events', 'magazine'],
        'name' => $request['slug'],
        'posts_per_page' => 1
    ]);

    $terms = get_the_terms($page_result[0]->ID, 'authors');
    if($terms) {
	    foreach($terms as $term) {
		    $fields = get_all_fields('authors' . '_' . $term->term_id);
		    $authors[] = $fields;
	    }
    }

    $single_page = [
        'page' => $page_result[0],
        'acf' => get_all_fields($page_result[0]->ID),
        'authors' => $authors,
        'thumbnail' => get_the_post_thumbnail_url($page_result[0]->ID),
    ];

    if ($single_page['acf']['blocks'][0]['acf_fc_layout'] === 'products_list') {
        $products = wc_get_products([
            'status' => 'publish'
        ]);
        $all_products = [];
        foreach ($single_page['acf']['blocks'][0]['products'] as $product) {
            $item = wc_get_product( $product->ID );
	        $tax_class = $item->get_tax_class();
	        $tax_rates = WC_Tax::get_rates_for_tax_class($tax_class);
	        $tax_rate = reset($tax_rates);
	        $product_image_url = wp_get_attachment_url($item->get_image_id());

	        $all_products[] = [
		        'product' => $item->get_data(),
		        'tax' => $tax_rate->tax_rate,
                'eventId' => $page_result[0]->ID,
                'image' => $product_image_url
	        ];
        }
        $single_page['acf']['blocks'][0]['products'] = $all_products;
    }

    foreach ($single_page['acf']['blocks'] as $index=>$block) {
	    if ($block['acf_fc_layout'] === 'buy_ticket_form') {

            if($block['tickets'][0]['ticket']) {
	            foreach ($block['tickets'] as $ind=>$products) {
		            $item = wc_get_product( $products['ticket'][0]->ID );
		            $tax_class = $item->get_tax_class();
		            $tax_rates = WC_Tax::get_rates_for_tax_class($tax_class);
		            $tax_rate = reset($tax_rates);
		            $product_image_url = wp_get_attachment_url($item->get_image_id());

		            $all_products = [
			            'product' => $item->get_data(),
			            'tax' => $tax_rate->tax_rate,
                        'eventId' => $page_result[0]->ID,
			            'image' => $product_image_url
		            ];
              
		            $single_page['acf']['blocks'][$index]['tickets'][$ind]['ticket'] = $all_products;
	            }
            }
	    }
    }

    return $single_page;
}

function callback_get_articles_slugs($request)
{
    $posts = get_posts([
        'post_type' => 'article',
        'posts_per_page' => -1,
        'post_status'    => 'publish',
    ]);
    return wp_list_pluck($posts, 'post_name');
}

function callback_get_magazines_slugs($request)
{
    $posts = get_posts([
        'post_type' => 'magazine',
        'posts_per_page' => -1,
        'post_status'    => 'publish',
    ]);
    return wp_list_pluck($posts, 'post_name');
}
function callback_post_by_id($request)
{
    $post_id = $request->get_param('postId');
	
	$authors = [];
	
	$terms = get_the_terms($post_id, 'authors');
    
    if(!empty($terms)) {
	    foreach($terms as $term) {
		    $fields = get_all_fields('authors' . '_' . $term->term_id);
		    $authors[] = $fields;
	    }
    }

    if(isset($post_id))
    {
        $post = get_post($post_id);
        $post->acf = get_all_fields($post_id);
        $post->authors = $authors;
    }
	
	if ($post->acf['blocks'][0]['acf_fc_layout'] === 'products_list') {
		$products = wc_get_products([
			'status' => 'publish'
		]);
		$all_products = [];
		foreach ($post->acf['blocks'][0]['products'] as $product) {
			$item = wc_get_product( $product->ID );
			$tax_class = $item->get_tax_class();
			$tax_rates = WC_Tax::get_rates_for_tax_class($tax_class);
			$tax_rate = reset($tax_rates);
			$product_image_url = wp_get_attachment_url($item->get_image_id());
			
			$all_products[] = [
				'product' => $item->get_data(),
				'tax' => $tax_rate->tax_rate,
				'eventId' => $post->ID,
				'image' => $product_image_url
			];
		}
		$post->acf['blocks'][0]['products'] = $all_products;
	}
	
	foreach ($post->acf['blocks'] as $index=>$block) {
		if ($block['acf_fc_layout'] === 'buy_ticket_form') {
			
			if($block['tickets'][0]['ticket']) {
				foreach ($block['tickets'] as $ind=>$products) {
					$item = wc_get_product( $products['ticket'][0]->ID );
					$tax_class = $item->get_tax_class();
					$tax_rates = WC_Tax::get_rates_for_tax_class($tax_class);
					$tax_rate = reset($tax_rates);
					$product_image_url = wp_get_attachment_url($item->get_image_id());
					
					$all_products = [
						'product' => $item->get_data(),
						'tax' => $tax_rate->tax_rate,
						'eventId' => $post->ID,
						'image' => $product_image_url
					];
					
					$post->acf['blocks'][$index]['tickets'][$ind]['ticket'] = $all_products;
				}
			}
		}
	}
 
	if(isset($post_id))
	{
		wp_send_json_success($post);
    }
    
    exit(400);
}

function callback_menu()
{
    if (!isset($_GET['location'])) return false;
    $menuItems = wp_get_nav_menu_items(get_nav_menu_locations()[$_GET['location']]);
    $data = wp_get_nav_menu_object(get_nav_menu_locations()[$_GET['location']]);
    $menuItem = [];
    $menu = [];

    foreach ($menuItems as $item) {
        $event = get_field('event_menu', $item);
        $link = get_field('external_link', $item);
        $image = get_field('external_image', $item);
        $article = get_field('article_menu', $item);
        $magazine = get_field('magazine_menu', $item);
        $menuItem[] = [
            'event' => [
                'data' => get_all_fields($event->ID) ?: $image ?: null,
                'link' => get_permalink($event->ID) ?: $link ?: null,
            ],
            'article' => [
                'data' => get_all_fields($article->ID) ?: $image ?: null,
                'link' => get_all_fields($article->ID) ?: $link ?: null,
            ],
            'magazine' => [
                'data' => get_all_fields($magazine->ID) ?: $image ?: null,
                'link' => get_permalink($magazine->ID) ?: $link ?: null
            ],
            'menu' => $item
        ];
    }

    $menu[] = [
        'menu' => $menuItem,
        'logoWhite' => get_field('menu_logo_white', $data),
        'logoDark' => get_field('menu_logo_dark', $data),
        'link' => get_field('link_subscription', $data)
    ];

    return $menu;
}

function callback_events_type_handler($request)
{
    $param = $request['type'];
    if(isset($param) && $param === "archival") {
        $events = get_posts([
            'post_type' => 'events',
            'posts_per_page' => -1,
            'meta_query'     => array(
                array(
                    'key'     => 'is_archival',
                    'value'   => 1,
                    'compare' => '=',
                ),
            ),
        ]);
        return wp_list_pluck($events, 'post_name');
    } else if(isset($param) && $param === "upcoming") {
        $events = get_posts([
            'post_type' => 'events',
            'posts_per_page' => -1,
            'meta_query'     => array(
                array(
                    'key'     => 'is_archival',
                    'value'   => 0,
                    'compare' => '=',
                ),
            ),
        ]);
        return wp_list_pluck($events, 'post_name');
    };
    return [];
}


// Send Mail
function send_mail($request)
{
    $name = $request['name'];
    $email = $request['email'];
    $message = $request['message'];

    $msg = "";

    $msg .= "Imię: " . $name . "<br/>";
    $msg .= "Adres email: " . $email . "<br/>";
    $msg .= "Wiadomość: " . $message . "<br/>";

    wp_mail(get_field('contact_email', 'option'), 'Nowy mail z formularza kontaktowego', $msg);
    exit;
}

//Search page
function callback_search($request){
    $dataPage = get_posts(array(
        'posts_per_page' => -1,
        'post_type' => ['page','article','events', 'magazine'],
        'post_status' => 'publish',
        's' => sanitize_text_field($request->get_param('s'))
    ));
    $all = array();
    $dataPage = array_map(function ($page) {
        if($page->post_type == 'events') {
            $page->acf = get_fields($page->ID);
            return $page;
        } else {
            return $page;
        }

    }, $dataPage);
    foreach ( $dataPage as $page ) {
        $permalink = get_permalink( $page->ID );
        $all[] = array( $page, $permalink );
    }
    return $all;
}

/**
 * ACF option pages
 */
function my_acf_op_init()
{
    if (function_exists('acf_add_options_page')) {
        $option_page = acf_add_options_page(array(
            'page_title' => __('Ustawienia strony'),
            'menu_title' => __('Ustawienia strony'),
            'menu_slug' => 'theme-general-settings',
            'capability' => 'edit_posts',
            'redirect' => false
        ));
    }
}

add_action('acf/init', 'my_acf_op_init');

//function articles_settings_register() {
//	if( function_exists('acf_add_options_sub_page') ) {
//		acf_add_options_sub_page(array(
//			'page_title'    => __('Ustawienia artykułów'),
//			'menu_title'    => __('Ustawienia artykułów'),
//			'parent_slug' 	=> 'edit.php?post_type=article',
//			'capability'    => 'edit_posts',
//			'redirect'      => false,
//		));
//	}
//}
//add_action('acf/init', 'articles_settings_register');


function get_all_fields($id)
{
    $data = get_fields($id);
    if (!empty($data)) {
        array_walk_recursive($data, 'get_fields_recursive');
    }
    return $data;
}

function get_fields_recursive($item)
{
    if (is_object($item)) {
        $item->acf = array();
        $fields = get_fields($item);
        if ($fields) {
            $item->acf = $fields;
            array_walk_recursive($item->acf, 'get_fields_recursive');
        }
    }
}

/**
 * Remove page supports
 */
function my_remove_support()
{
    remove_post_type_support('page', 'editor');
    remove_post_type_support('post', 'editor');
}

add_action('init', 'my_remove_support');

/**
 * Nav menus
 */
add_action('after_setup_theme', 'ex_register_my_menu');
function ex_register_my_menu()
{
    register_nav_menu('topbar', 'Nawigacja główna');
}

function ex_set_content_type()
{
    return "text/html";
}

add_filter('wp_mail_content_type', 'ex_set_content_type');

/**
 * Add CORS Support
 */
function add_cors_http_header()
{
    header("Access-Control-Allow-Origin: *");
}

add_action('init', 'add_cors_http_header');


// Allow SVG Media
add_filter('wp_check_filetype_and_ext', function ($data, $file, $filename, $mimes) {

    global $wp_version;
    if ($wp_version !== '4.7.1') {
        return $data;
    }

    $filetype = wp_check_filetype($filename, $mimes);

    return [
        'ext' => $filetype['ext'],
        'type' => $filetype['type'],
        'proper_filename' => $data['proper_filename']
    ];

}, 10, 4);

function cc_mime_types($mimes)
{
    $mimes['svg'] = 'image/svg+xml';
    return $mimes;
}

add_filter('upload_mimes', 'cc_mime_types');

function fix_svg()
{
    echo
    '<style type="text/css">.attachment-266x266, .thumbnail img {
      width: 100% !important;
      height: auto !important;
    }
  </style>';
}

add_action('admin_head', 'fix_svg');

function my_show_extra_profile_fields($user) {
    $policy_agreed = get_user_meta($user->ID, 'policy_agreed', true);

    ?>
    <h3 style="margin-top: 40px;">Regulaminy</h3>
    <table class="form-table" style="margin-top: -20px; margin-bottom: 10px;">
        <tr>
            <th><label for="policy_agreed">Regulamin strony i polityka prywatności</label></th>
            <td>
                <input type="checkbox" name="policy_agreed" id="policy_agreed" <?php checked($policy_agreed, true); ?> />
            </td>
        </tr>
    </table>
    <?php
}
add_action('show_user_profile', 'my_show_extra_profile_fields');
add_action('edit_user_profile', 'my_show_extra_profile_fields');

function update_custom_user_profile_fields($user_id) {
    if (!current_user_can('edit_user', $user_id)) {
        return false;
    }
    $policy_agreed = isset($_POST['policy_agreed']) ? true : false;

    update_user_meta($user_id, 'policy_agreed', $policy_agreed);
}
add_action('personal_options_update', 'update_custom_user_profile_fields');
add_action('edit_user_profile_update', 'update_custom_user_profile_fields');

add_filter( 'preview_post_link', 'the_preview_fix' );
/**
 * Native WordPress preview. The previous value pointed at the Next.js
 * route FRONT_DOMAIN/preview?postId=, which this theme no longer serves.
 * Public mail links still use FRONT_DOMAIN (set it to the WP host).
 */
function the_preview_fix($link) {
    return $link;
}

function callback_get_articles_sorted($request)
{
    $args = array(
        'post_type' => 'article',
        'meta_key' => 'article_date',
        'orderby' => [
            'meta_value' => 'DESC',
            'post_date' => 'DESC',
        ],
        'order' => 'DESC',
        'posts_per_page' => $request->get_param('per_page'),
        'paged' =>  $request->get_param('page'),
    );
    $articles = get_posts($args);

    return array_map(function ($art)
    {
        $art->acf = get_all_fields($art->ID);
        return $art;
    }, $articles);
}

function callback_get_seo()
{
	$argsPosts = array(
		'post_type' => ['article', 'events', 'magazine'],
		'numberposts' => -1,
	);
	
	$argsPages = array(
		'post_type' => ['page'],
		'post_parent' => 0,
		'posts_per_page' => -1
	);
	
	$pages = get_posts($argsPages);
	$posts = get_posts($argsPosts);
    
    $pagesUrl = [];
	
	foreach ($pages as $page) {
		$url = $page->post_name;
		$pagesUrl[] = array(
			'url' => $url,
			'type' => 'page',
		);
		constructPageUrl($page->ID, $url, $pagesUrl);
	}

    foreach ($posts as $post) {
        $postUrl = '';

        if ($post->post_type === 'events') {
            $is_archival = get_field('is_archival', $post->ID);
            
            if(!$is_archival) {
	            $postUrl .= 'wydarzenia/nadchodzace-wydarzenia/' . $post->post_name;
            } else {
	            $postUrl .= 'wydarzenia/archiwalne-wydarzenia/' . $post->post_name;
            }

        } else if ($post->post_type === 'article') {
            $postUrl .= 'artykuly/' . $post->post_name;
        } else if ($post->post_type === 'magazine') {
	        $postUrl .= 'o-czasopismie/wszystkie-wydania/' . $post->post_name;
        }
        
        if($post->post_type === 'article') {
	        $acf_name  = get_field('name', $post->ID);
	        $acf_lang  = get_field('language', $post->ID);
	        $acf_date  = get_field('publication_date', $post->ID);
	        $acf_title = get_field('title', $post->ID);
	        
	        $acf_name  = $acf_name ?: $post->post_title;
	        $acf_lang  = $acf_lang ?: 'pl';
	        $acf_date  = $acf_date ?: date('c');
	        $acf_title = $acf_title ?: $post->post_title;
        }
        
        $pagesUrl[] = array(
	        'url'                => $postUrl,
	        'type'               => $post->post_type,
	        'news_name'          => $acf_name,
	        'news_language'      => $acf_lang,
	        'news_publication_date' => $acf_date,
	        'news_title'         => $acf_title
        );
    }
    
    return $pagesUrl;
}

function constructPageUrl($parentId, $parentUrl, &$pagesUrl) {
    $subpages = get_pages([
		'parent' => $parentId,
    ]);
		
    if (!empty($subpages)) {
        foreach ($subpages as $item) {
            $url = $parentUrl . '/' . $item->post_name;
            $pagesUrl[] = array(
	            'url' => $url,
	            'type' => 'page',
            );
            constructPageUrl($item->ID, $url, $pagesUrl);
        }
    }
}
