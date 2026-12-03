<?php
get_header();
$order_id = isset($_GET['orderId']) ? absint($_GET['orderId']) : 0;
$product_id = isset($_GET['product']) ? absint($_GET['product']) : 0;
$existing = null;
if ($order_id && function_exists('wc_get_order')) {
    $order = wc_get_order($order_id);
    if ($order && in_array($order->get_status(), array('pending', 'on-hold', 'failed'), true)) {
        $existing = array(
            'id' => $order->get_id(),
            'total' => (float) $order->get_total(),
            'email' => $order->get_billing_email(),
            'firstName' => $order->get_billing_first_name(),
            'lastName' => $order->get_billing_last_name(),
            'address' => $order->get_billing_address_1(),
            'zip' => $order->get_billing_postcode(),
            'city' => $order->get_billing_city(),
            'company' => $order->get_billing_company(),
            'tin' => (string) $order->get_meta('tin'),
        );
        if (!$product_id) {
            foreach ($order->get_items() as $item) {
                $product_id = $item->get_product_id();
                break;
            }
        }
    }
}
$product = ($product_id && function_exists('wc_get_product')) ? wc_get_product($product_id) : null;
?>
<div class="oo-wrap oo-section" data-checkout
    data-product="<?php echo esc_attr($product ? $product->get_id() : ''); ?>"
    data-order="<?php echo esc_attr($existing['id'] ?? ''); ?>"
    data-total="<?php echo esc_attr($existing['total'] ?? ($product ? $product->get_price() : '')); ?>">
    <h1 class="oo-h1">Zamówienie</h1>
    <?php if (!$product && !$existing) : ?>
        <p>Wybierz bilet albo prenumeratę, aby złożyć zamówienie.</p>
    <?php else : ?>
        <div class="oo-checkout">
            <section>
                <h2><?php echo esc_html($product ? $product->get_name() : 'Zamówienie ' . ($existing['id'] ?? '')); ?></h2>
                <p class="oo-price" data-price><?php echo $existing ? esc_html(number_format((float) $existing['total'], 2, ',', ' ') . ' zł') : ''; ?></p>
                <label>Ilość <input type="number" min="1" value="1" data-qty <?php echo $existing ? 'readonly' : ''; ?>></label>
                <?php if (!$existing) : ?>
                    <form class="oo-coupon" data-coupon-form>
                        <label>Kupon<input name="coupon" data-coupon></label>
                        <button class="oo-btn" type="submit"><span></span>Dodaj</button>
                    </form>
                <?php endif; ?>
                <p data-coupon-msg></p>
            </section>
            <form class="oo-form" data-pay-form>
                <h2>Dane rozliczeniowe</h2>
                <label>Imię<input name="first_name" required value="<?php echo esc_attr($existing['firstName'] ?? ''); ?>"></label>
                <label>Nazwisko<input name="last_name" required value="<?php echo esc_attr($existing['lastName'] ?? ''); ?>"></label>
                <label>E-mail<input type="email" name="email" required value="<?php echo esc_attr($existing['email'] ?? ''); ?>"></label>
                <label>Firma<input name="company" value="<?php echo esc_attr($existing['company'] ?? ''); ?>"></label>
                <label>NIP<input name="tin" value="<?php echo esc_attr($existing['tin'] ?? ''); ?>"></label>
                <label>Ulica<input name="address_1" required value="<?php echo esc_attr($existing['address'] ?? ''); ?>"></label>
                <label>Kod pocztowy<input name="postcode" required value="<?php echo esc_attr($existing['zip'] ?? ''); ?>"></label>
                <label>Miasto<input name="city" required value="<?php echo esc_attr($existing['city'] ?? ''); ?>"></label>
                <button class="oo-btn" type="submit"><span></span>Zapłać</button>
                <p class="oo-form__msg" data-form-msg></p>
            </form>
        </div>
    <?php endif; ?>
</div>
<?php
get_footer();
