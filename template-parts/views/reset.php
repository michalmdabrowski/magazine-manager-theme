<?php
get_header();
$key = isset($_GET['key']) ? sanitize_text_field(wp_unslash($_GET['key'])) : '';
$login = isset($_GET['login']) ? sanitize_text_field(wp_unslash($_GET['login'])) : '';
?>
<div class="oo-wrap oo-section oo-narrow">
    <?php if ($key && $login) : ?>
        <h1 class="oo-h1">Nowe hasło</h1>
        <form class="oo-form" data-new-password data-key="<?php echo esc_attr($key); ?>" data-login="<?php echo esc_attr($login); ?>">
            <label>Nowe hasło<input type="password" name="password" required minlength="8"></label>
            <button class="oo-btn" type="submit"><span></span>Zapisz hasło</button>
            <p class="oo-form__msg" data-form-msg></p>
        </form>
    <?php else : ?>
        <h1 class="oo-h1">Resetowanie hasła</h1>
        <form class="oo-form" data-reset-request>
            <label>E-mail<input type="email" name="email" required></label>
            <button class="oo-btn" type="submit"><span></span>Wyślij link</button>
            <p class="oo-form__msg" data-form-msg></p>
        </form>
    <?php endif; ?>
</div>
<?php
get_footer();
