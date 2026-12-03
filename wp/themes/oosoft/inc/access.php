<?php
if (!defined('ABSPATH')) {
    exit;
}

function oo_request_token()
{
    if (!empty($_COOKIE['oo_jwt'])) {
        return sanitize_text_field(wp_unslash($_COOKIE['oo_jwt']));
    }
    $header = isset($_SERVER['HTTP_AUTHORIZATION']) ? $_SERVER['HTTP_AUTHORIZATION'] : '';
    if (!$header && function_exists('getallheaders')) {
        $headers = getallheaders();
        if (!empty($headers['Authorization'])) {
            $header = $headers['Authorization'];
        }
    }
    if (stripos($header, 'Bearer ') === 0) {
        return sanitize_text_field(substr($header, 7));
    }
    return '';
}

function oo_current_viewer()
{
    static $resolved = false;
    static $user = null;
    if ($resolved) {
        return $user;
    }
    $resolved = true;
    if (is_user_logged_in()) {
        $user = wp_get_current_user();
        return $user;
    }
    $token = oo_request_token();
    if ($token === '' || !class_exists('WP_REST_Request')) {
        return $user;
    }
    static $busy = false;
    if ($busy) {
        return $user;
    }
    $busy = true;
    $request = new WP_REST_Request('POST', '/jwt-auth/v1/token/validate');
    $request->set_header('Authorization', 'Bearer ' . $token);
    $response = rest_do_request($request);
    $busy = false;
    if (is_wp_error($response) || $response->is_error() || (int) $response->get_status() >= 400) {
        return $user;
    }
    $parts = explode('.', $token);
    if (count($parts) < 2) {
        return $user;
    }
    $json = base64_decode(strtr($parts[1], '-_', '+/'));
    $payload = json_decode((string) $json, true);
    $id = 0;
    if (is_array($payload) && !empty($payload['data']['user']['id'])) {
        $id = (int) $payload['data']['user']['id'];
    }
    if ($id) {
        $found = get_user_by('id', $id);
        if ($found) {
            $user = $found;
        }
    }
    return $user;
}

function oo_subscription_valid($user = null)
{
    if ($user === null) {
        $user = oo_current_viewer();
    }
    if (!$user instanceof WP_User) {
        return false;
    }
    $data = get_user_meta($user->ID, 'user_subscription_data', true);
    if (!is_array($data) || empty($data['subscription_end_time'])) {
        return false;
    }
    $end = strtotime($data['subscription_end_time']);
    return $end && $end > time();
}

function oo_article_unlocked($post_id)
{
    $access = function_exists('get_field') ? get_field('article_access', $post_id) : 'all';
    if (!$access || $access === 'all') {
        return true;
    }
    $user = oo_current_viewer();
    if ($access === 'loggedin') {
        return $user instanceof WP_User;
    }
    if ($access === 'subscribers') {
        return oo_subscription_valid($user);
    }
    return true;
}

function oo_magazine_unlocked($post_id)
{
    $access = function_exists('get_field') ? get_field('magazine_access', $post_id) : 'all';
    if (!$access || $access === 'all') {
        return true;
    }
    if ($access === 'subscribers') {
        return oo_subscription_valid();
    }
    return true;
}

function oo_block_visible($layout)
{
    if (!is_singular('article')) {
        return true;
    }
    if (oo_article_unlocked(get_the_ID())) {
        return true;
    }
    if ($layout === 'horizontal_advert') {
        return true;
    }
    if (!function_exists('get_sub_field')) {
        return false;
    }
    $access = get_sub_field('content_access');
    if ($access === 'Publiczny') {
        return true;
    }
    if (is_array($access) && in_array('Publiczny', $access, true)) {
        return true;
    }
    return false;
}

function oo_video_allowed($available_for)
{
    $available_for = $available_for ? $available_for : 'subscribers';
    if ($available_for === 'all') {
        return true;
    }
    if ($available_for === 'registered') {
        return oo_current_viewer() instanceof WP_User;
    }
    return oo_subscription_valid();
}
