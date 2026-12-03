<?php
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Server-side Woo order bridge. Replaces the Next.js client that called
 * WooCommerce REST with NEXT_PUBLIC_API_COMMERCE_* keys. Those keys are not
 * printed into public JavaScript. Payment registration stays on
 * POST /ex/register/transaction (Przelewy24 secrets remain in config.php).
 */

add_action('rest_api_init', 'oo_register_store_routes');
function oo_register_store_routes()
{
    register_rest_route('ex', '/store/quote', array(
        'methods' => 'POST',
        'callback' => 'oo_rest_store_quote',
        'permission_callback' => '__return_true',
    ));
    register_rest_route('ex', '/store/order', array(
        'methods' => 'POST',
        'callback' => 'oo_rest_store_order',
        'permission_callback' => '__return_true',
    ));
}

function oo_store_ready()
{
    return function_exists('wc_get_product') && function_exists('wc_create_order');
}

function oo_store_price($product_id, $qty, $coupon_code)
{
    $product = wc_get_product($product_id);
    if (!$product) {
        return new WP_Error('oo_no_product', 'Nie znaleziono produktu.', array('status' => 404));
    }
    $qty = max(1, (int) $qty);
    $regular = (float) $product->get_regular_price();
    if ($regular <= 0) {
        $regular = (float) $product->get_price();
    }
    $unit = (float) $product->get_price();
    $subtotal = $regular * $qty;
    $total = $unit * $qty;
    $discount = max(0, $subtotal - $total);
    if ($coupon_code !== '') {
        $coupon = new WC_Coupon($coupon_code);
        if (!$coupon->get_id() || !$coupon->is_valid()) {
            return new WP_Error('oo_coupon', 'Kupon jest już nieaktywny lub nie istnieje.', array('status' => 400));
        }
        $amount = (float) $coupon->get_amount();
        if ($coupon->get_discount_type() === 'percent') {
            $cut = $total * ($amount / 100);
        } else {
            $cut = $amount;
        }
        $cut = min($total, $cut);
        $discount += $cut;
        $total -= $cut;
    }
    return array(
        'productId' => (int) $product_id,
        'name' => $product->get_name(),
        'quantity' => $qty,
        'oldPrice' => round($subtotal, 2),
        'price' => round($unit, 2),
        'discount' => round($discount, 2),
        'total' => round($total, 2),
        'currency' => get_woocommerce_currency(),
    );
}

function oo_rest_store_quote(WP_REST_Request $request)
{
    if (!oo_store_ready()) {
        return new WP_Error('oo_no_woo', 'WooCommerce nie jest aktywne.', array('status' => 500));
    }
    $params = $request->get_json_params();
    $quote = oo_store_price(
        isset($params['productId']) ? (int) $params['productId'] : 0,
        isset($params['quantity']) ? (int) $params['quantity'] : 1,
        isset($params['coupon']) ? sanitize_text_field($params['coupon']) : ''
    );
    if (is_wp_error($quote)) {
        return $quote;
    }
    return $quote;
}

function oo_rest_store_order(WP_REST_Request $request)
{
    if (!oo_store_ready()) {
        return new WP_Error('oo_no_woo', 'WooCommerce nie jest aktywne.', array('status' => 500));
    }
    $params = $request->get_json_params();
    if (!is_array($params)) {
        $params = array();
    }
    $product_id = isset($params['productId']) ? (int) $params['productId'] : 0;
    $qty = isset($params['quantity']) ? (int) $params['quantity'] : 1;
    $coupon = isset($params['coupon']) ? sanitize_text_field($params['coupon']) : '';
    $billing = isset($params['billing']) && is_array($params['billing']) ? $params['billing'] : array();
    $quote = oo_store_price($product_id, $qty, $coupon);
    if (is_wp_error($quote)) {
        return $quote;
    }
    $product = wc_get_product($product_id);
    $order = wc_create_order();
    if (is_wp_error($order)) {
        return $order;
    }
    $viewer = oo_current_viewer();
    if ($viewer instanceof WP_User) {
        $order->set_customer_id($viewer->ID);
    }
    $order->add_product($product, $quote['quantity']);
    $email = isset($billing['email']) ? sanitize_email($billing['email']) : '';
    if (!$email && $viewer instanceof WP_User) {
        $email = $viewer->user_email;
    }
    $address = array(
        'first_name' => sanitize_text_field($billing['first_name'] ?? ''),
        'last_name' => sanitize_text_field($billing['last_name'] ?? ''),
        'company' => sanitize_text_field($billing['company'] ?? ''),
        'address_1' => sanitize_text_field($billing['address_1'] ?? ''),
        'city' => sanitize_text_field($billing['city'] ?? ''),
        'postcode' => sanitize_text_field($billing['postcode'] ?? ''),
        'country' => 'PL',
        'email' => $email,
    );
    $order->set_address($address, 'billing');
    $order->set_address($address, 'shipping');
    $order->set_payment_method('przelewy24');
    $order->set_payment_method_title('Przelewy24');
    if ($coupon !== '') {
        $applied = $order->apply_coupon($coupon);
        if (is_wp_error($applied)) {
            $order->delete(true);
            return new WP_Error('oo_coupon', 'Kupon jest już nieaktywny lub nie istnieje.', array('status' => 400));
        }
    }
    $tin = sanitize_text_field($billing['tin'] ?? '');
    if ($tin !== '') {
        $order->update_meta_data('tin', $tin);
        $order->update_meta_data('_billing_vat_number', $tin);
    }
    $order->calculate_totals();
    $order->set_status('pending');
    $order->save();
    $session = $order->get_id() . '-' . wp_generate_password(8, false);
    $order->update_meta_data('oo_session_id', $session);
    $order->save();

    return array(
        'id' => $order->get_id(),
        'orderKey' => $order->get_order_key(),
        'sessionId' => $session,
        'total' => (float) $order->get_total(),
        'currency' => $order->get_currency(),
        'email' => $email,
    );
}
