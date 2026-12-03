<?php
if (!defined('ABSPATH')) {
    exit;
}

add_action('wp_head', 'oo_head_meta', 1);
function oo_head_meta()
{
    $brand = oo_brand_slug();
    $favicons = array(
        'logistic' => 'favicon.ico',
        'transport' => 'transport-favicon.ico',
        'production' => 'production-favicon.ico',
        'smart' => 'smart-favicon.ico',
    );
    $file = isset($favicons[$brand]) ? $favicons[$brand] : 'favicon.ico';
    echo '<link rel="icon" href="' . esc_url(get_template_directory_uri() . '/assets/' . $file) . '">' . "\n";
    echo '<meta name="google" content="notranslate">' . "\n";

    if (OO_APP_ENV !== 'prod') {
        echo '<meta name="robots" content="noindex,nofollow">' . "\n";
    }

    $title = wp_get_document_title();
    $description = '';
    $image = '';
    $canonical = '';
    $type = 'website';
    $schema = '';

    if (is_singular()) {
        $id = get_queried_object_id();
        $canonical = get_permalink($id);
        $type = get_post_type($id) === 'article' ? 'article' : 'website';
        if (function_exists('get_field')) {
            $description = (string) get_field('article_short_description', $id);
            if ($description === '') {
                $description = (string) get_the_excerpt($id);
            }
            $img = oo_img(get_field('article_img', $id));
            if (!$img['url']) {
                $img = oo_img(get_field('magazine_img', $id));
            }
            if (!$img['url']) {
                $img = oo_img(get_field('img', $id));
            }
            $image = $img['url'];
            $schema = (string) get_field('schema_json', $id);
        }
    } else {
        $canonical = home_url(add_query_arg(array(), $GLOBALS['wp']->request ?? ''));
    }

    $description = trim(wp_strip_all_tags($description));
    if ($description !== '') {
        echo '<meta name="description" content="' . esc_attr(wp_html_excerpt($description, 180, '…')) . '">' . "\n";
    }
    if ($canonical) {
        echo '<link rel="canonical" href="' . esc_url($canonical) . '">' . "\n";
        echo '<meta property="og:url" content="' . esc_attr($canonical) . '">' . "\n";
    }
    echo '<meta property="og:title" content="' . esc_attr($title) . '">' . "\n";
    echo '<meta property="og:type" content="' . esc_attr($type) . '">' . "\n";
    echo '<meta property="og:site_name" content="' . esc_attr(oo_app_name()) . '">' . "\n";
    if ($description !== '') {
        echo '<meta property="og:description" content="' . esc_attr(wp_html_excerpt($description, 180, '…')) . '">' . "\n";
    }
    if ($image) {
        echo '<meta property="og:image" content="' . esc_url($image) . '">' . "\n";
    }
    if ($schema !== '') {
        echo '<script type="application/ld+json">' . $schema . '</script>' . "\n";
    }

    if (OO_APP_ENV === 'prod' && OO_GTM_ID !== '') {
        $gtm = esc_js(OO_GTM_ID);
        echo "<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','{$gtm}');</script>\n";
    }
    if (OO_APP_ENV === 'prod' && oo_brand_slug() === 'transport') {
        echo "<script async src=\"https://www.googletagmanager.com/gtag/js?id=AW-16555749473\"></script>\n";
        echo "<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','AW-16555749473');</script>\n";
    }
    if (OO_APP_ENV === 'prod' && OO_FB_PIXEL !== '') {
        $pixel = esc_js(OO_FB_PIXEL);
        echo "<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','{$pixel}');fbq('track','PageView');</script>\n";
    }
}

add_filter('document_title_parts', 'oo_document_title');
function oo_document_title($parts)
{
    $name = oo_app_name();
    if (strtolower($name) === 'smart business') {
        return $parts;
    }
    $parts['site'] = $name;
    return $parts;
}

add_action('wp_footer', 'oo_gtm_noscript', 1);
function oo_gtm_noscript()
{
    if (OO_APP_ENV === 'prod' && OO_GTM_ID !== '') {
        echo '<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=' . esc_attr(OO_GTM_ID) . '" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>';
    }
}
