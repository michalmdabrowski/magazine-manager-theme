<?php
if (!defined('ABSPATH')) {
    exit;
}
get_header();
?>
<div class="oo-wrap oo-section oo-404">
    <p class="oo-kicker">404</p>
    <h1 class="oo-h1">Nie znaleziono strony</h1>
    <p>Adres nie istnieje albo został przeniesiony. Wróć na stronę główną albo użyj wyszukiwarki.</p>
    <p><a class="oo-btn" href="<?php echo esc_url(home_url('/')); ?>"><span></span>Strona główna</a></p>
</div>
<?php
get_footer();
