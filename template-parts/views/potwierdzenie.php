<?php
get_header();
$order_id = isset($_GET['orderId']) ? absint($_GET['orderId']) : (isset($_GET['order']) ? absint($_GET['order']) : 0);
$status = '';
if ($order_id && function_exists('wc_get_order')) {
    $order = wc_get_order($order_id);
    if ($order) {
        $status = $order->get_status();
    }
}
?>
<div class="oo-wrap oo-section">
    <h1 class="oo-h1">Potwierdzenie zamówienia</h1>
    <?php if ($status === 'completed' || $status === 'processing') : ?>
        <p>Płatność została przyjęta. Numer zamówienia: <?php echo esc_html((string) $order_id); ?>.</p>
    <?php elseif ($order_id) : ?>
        <p>Zamówienie <?php echo esc_html((string) $order_id); ?> ma status „<?php echo esc_html($status ? $status : 'oczekujące'); ?>”. Jeśli płatność jeszcze się księguje, odśwież stronę za chwilę.</p>
    <?php else : ?>
        <p>Dziękujemy. Jeśli wracasz z bramki płatności, potwierdzenie pojawi się po zaksięgowaniu transakcji.</p>
    <?php endif; ?>
    <p><a class="oo-btn" href="<?php echo esc_url(home_url('/profil')); ?>"><span></span>Przejdź do profilu</a></p>
</div>
<?php
get_footer();
