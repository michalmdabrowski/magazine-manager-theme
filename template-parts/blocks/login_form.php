<?php
$form = get_sub_field('form');
$header = is_array($form) ? ($form['header'] ?? 'Logowanie') : 'Logowanie';
$reg = is_array($form) ? oo_link($form['register_link'] ?? '') : array('url' => home_url('/strona-rejestracji'), 'title' => 'Załóż konto');
$img = oo_img(get_sub_field('image'));
?>
<section class="oo-auth oo-wrap">
    <form class="oo-form" data-login-form>
        <h1 class="oo-h1"><?php echo esc_html($header); ?></h1>
        <label>E-mail<input type="email" name="username" required autocomplete="username"></label>
        <label>Hasło<input type="password" name="password" required autocomplete="current-password"></label>
        <button class="oo-btn" type="submit"><span></span>Zaloguj się</button>
        <p><a href="<?php echo esc_url(home_url('/resetowanie-hasla')); ?>">Nie pamiętam hasła</a></p>
        <?php if ($reg['url']) : ?><p><a href="<?php echo esc_url($reg['url']); ?>"><?php echo esc_html($reg['title'] ? $reg['title'] : 'Rejestracja'); ?></a></p><?php endif; ?>
        <p class="oo-form__msg" data-form-msg></p>
    </form>
    <div>
        <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('paragraph')); ?></div>
        <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"><?php endif; ?>
    </div>
</section>
