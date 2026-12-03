<?php
/**
 * Skopiuj jako config.php obok functions.php. Nie commituj config.php.
 *
 * OO_APP_NAME wybiera markę (paleta, favicon, kategorie artykułów):
 *   Logistic Manager | Transport Manager | Production Manager | Smart Business
 *
 * OO_APP_ENV=prod włącza indeksację, GTM i piksel. Inna wartość dodaje noindex.
 * OO_PAYMENT_URL to publiczny adres bramki (np. https://sandbox.przelewy24.pl), bez kluczy.
 */

define('OO_APP_NAME', 'Logistic Manager');
define('APP_NAME', OO_APP_NAME);
define('OO_APP_ENV', 'dev');
define('OO_GTM_ID', '');
define('OO_FB_PIXEL', '');
define('OO_PAYMENT_URL', '');

define('FRONT_DOMAIN', 'https://example.test');
define('CMS_SITE', 'https://example.test');
define('URL_RETURN', 'https://example.test/potwierdzenie-zamowienia');
define('URL_STATUS', 'https://example.test/wp-json/ex/verify/payment');

define('REBUILD_HOOK', '');
define('DEFAULT_GR_CAMPAIGN', '');
define('DEFAULT_REGISTER_GR_CAMPAIGN', '');
define('DEFAULT_NEWSLETTER_GR_CAMPAIGN', '');

define('PRZELEWY24_CRC', '');
define('PRZELEWY24_API_ENDPOINT', '');
define('PRZELEWY24_POS_ID', '');
define('PRZELEWY24_API_KEY', '');
define('PRZELEWY24_MERCHANT_ID', '');
