<?php
$people = oo_opt('contact_person');
$header = oo_opt('header_above_contacts');
if (!$header) {
    $header = oo_opt('header');
}
$agreements = oo_opt('contact_agreements');
?>
<section class="oo-wrap oo-section oo-contact">
    <div>
        <h1 class="oo-h1">Kontakt</h1>
        <?php if ($header) : ?><div class="oo-prose"><?php echo wp_kses_post($header); ?></div><?php endif; ?>
        <?php if (is_array($people)) : ?>
            <ul class="oo-people">
                <?php foreach ($people as $person) : ?>
                    <?php $img = oo_img($person['img'] ?? null); ?>
                    <li>
                        <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt=""><?php endif; ?>
                        <div>
                            <strong><?php echo esc_html($person['name'] ?? ''); ?></strong>
                            <span><?php echo esc_html($person['job'] ?? ''); ?></span>
                            <?php if (!empty($person['email'])) : ?><a href="mailto:<?php echo esc_attr($person['email']); ?>"><?php echo esc_html($person['email']); ?></a><?php endif; ?>
                            <?php if (!empty($person['phone'])) : ?><a href="tel:<?php echo esc_attr($person['phone']); ?>"><?php echo esc_html($person['phone']); ?></a><?php endif; ?>
                        </div>
                    </li>
                <?php endforeach; ?>
            </ul>
        <?php endif; ?>
    </div>
    <form class="oo-form" data-contact-form>
        <h2>Napisz do nas</h2>
        <label>Imię<input name="name" required></label>
        <label>E-mail<input type="email" name="email" required></label>
        <label>Wiadomość<textarea name="message" required></textarea></label>
        <?php if (is_array($agreements)) : ?>
            <?php foreach ($agreements as $i => $row) : ?>
                <label class="oo-check"><input type="checkbox" name="agreement-<?php echo (int) $i; ?>" required> <?php echo esc_html($row['agreement'] ?? ''); ?></label>
            <?php endforeach; ?>
        <?php endif; ?>
        <button class="oo-btn" type="submit"><span></span>Wyślij</button>
        <p class="oo-form__msg" data-form-msg></p>
    </form>
</section>
