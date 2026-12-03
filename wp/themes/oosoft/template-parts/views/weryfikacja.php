<?php
get_header();
$token = isset($_GET['token']) ? sanitize_text_field(wp_unslash($_GET['token'])) : '';
?>
<div class="oo-wrap oo-section oo-narrow" data-verify data-token="<?php echo esc_attr($token); ?>">
    <h1 class="oo-h1">Weryfikacja konta</h1>
    <p data-verify-msg><?php echo $token && $token !== 'false' ? 'Sprawdzamy link…' : 'Link weryfikacyjny jest nieprawidłowy.'; ?></p>
    <p><a href="<?php echo esc_url(home_url('/strona-logowania')); ?>">Przejdź do logowania</a></p>
</div>
<?php
get_footer();
