<?php
$form = get_sub_field('form');
$header = is_array($form) ? ($form['header'] ?? 'Rejestracja') : 'Rejestracja';
$login = is_array($form) ? oo_link($form['login_link'] ?? '') : array('url' => home_url('/strona-logowania'), 'title' => 'Zaloguj się');
$regulations = is_array($form) ? oo_link($form['regulations_link'] ?? '') : array('url' => '', 'title' => 'regulamin');
$privacy = is_array($form) ? oo_link($form['privacy_policy_link'] ?? '') : array('url' => '', 'title' => 'politykę prywatności');
$img = oo_img(get_sub_field('image'));
?>
<section class="oo-auth oo-wrap">
    <form class="oo-form" data-register-form>
        <h1 class="oo-h1"><?php echo esc_html($header); ?></h1>
        <label>Imię<input name="name" required></label>
        <label>Nazwisko<input name="lastname" required></label>
        <label>E-mail<input type="email" name="email" required></label>
        <label>Hasło<input type="password" name="password" required minlength="8"></label>
        <label class="oo-check"><input type="checkbox" name="acceptRegulations" required> Akceptuję
            <?php if ($regulations['url']) : ?><a href="<?php echo esc_url($regulations['url']); ?>"><?php echo esc_html($regulations['title'] ? $regulations['title'] : 'regulamin'); ?></a><?php else : ?>regulamin<?php endif; ?>
            i
            <?php if ($privacy['url']) : ?><a href="<?php echo esc_url($privacy['url']); ?>"><?php echo esc_html($privacy['title'] ? $privacy['title'] : 'politykę prywatności'); ?></a><?php else : ?>politykę prywatności<?php endif; ?>
        </label>
        <label class="oo-check"><input type="checkbox" name="newsletter"> Chcę otrzymywać newsletter</label>
        <button class="oo-btn" type="submit"><span></span>Załóż konto</button>
        <?php if ($login['url']) : ?><p><a href="<?php echo esc_url($login['url']); ?>"><?php echo esc_html($login['title'] ? $login['title'] : 'Mam już konto'); ?></a></p><?php endif; ?>
        <p class="oo-form__msg" data-form-msg></p>
    </form>
    <div>
        <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('paragraph')); ?></div>
        <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"><?php endif; ?>
    </div>
</section>
