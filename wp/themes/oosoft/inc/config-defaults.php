<?php
/**
 * Defaults for constants that live in config.php (not committed).
 * Real values must come from config.php on staging and production.
 */

if (!defined('OO_APP_NAME')) {
    define('OO_APP_NAME', 'Logistic Manager');
}
if (!defined('APP_NAME')) {
    define('APP_NAME', OO_APP_NAME);
}
if (!defined('OO_APP_ENV')) {
    define('OO_APP_ENV', 'dev');
}
if (!defined('OO_GTM_ID')) {
    define('OO_GTM_ID', '');
}
if (!defined('OO_FB_PIXEL')) {
    define('OO_FB_PIXEL', '');
}
if (!defined('OO_PAYMENT_URL')) {
    define('OO_PAYMENT_URL', '');
}

if (!defined('FRONT_DOMAIN')) {
    $oo_front = function_exists('home_url') ? home_url() : '';
    define('FRONT_DOMAIN', $oo_front);
}
if (!defined('CMS_SITE')) {
    $oo_cms = function_exists('home_url') ? home_url() : '';
    define('CMS_SITE', $oo_cms);
}
if (!defined('URL_RETURN') && function_exists('home_url')) {
    define('URL_RETURN', home_url('/potwierdzenie-zamowienia'));
}
if (!defined('URL_STATUS') && function_exists('rest_url')) {
    define('URL_STATUS', rest_url('ex/verify/payment'));
}

foreach (array(
    'REBUILD_HOOK',
    'DEFAULT_GR_CAMPAIGN',
    'DEFAULT_REGISTER_GR_CAMPAIGN',
    'DEFAULT_NEWSLETTER_GR_CAMPAIGN',
    'PRZELEWY24_CRC',
    'PRZELEWY24_API_ENDPOINT',
    'PRZELEWY24_POS_ID',
    'PRZELEWY24_API_KEY',
    'PRZELEWY24_MERCHANT_ID',
    'URL_RETURN',
    'URL_STATUS',
) as $oo_const) {
    if (!defined($oo_const)) {
        define($oo_const, '');
    }
}
