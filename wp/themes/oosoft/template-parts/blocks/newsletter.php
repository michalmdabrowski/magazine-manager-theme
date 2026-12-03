<?php
$logo = oo_img(get_sub_field('logo'));
$text = get_sub_field('text');
?>
<section class="oo-section oo-newsletter">
    <div class="oo-wrap oo-newsletter__box">
        <?php if ($logo['url']) : ?><img src="<?php echo esc_url($logo['url']); ?>" alt="<?php echo esc_attr($logo['alt']); ?>"><?php endif; ?>
        <div class="oo-prose"><?php echo wp_kses_post($text); ?></div>
        <form class="oo-form" data-newsletter>
            <label>Imię<input name="name" required></label>
            <label>E-mail<input type="email" name="email" required></label>
            <label>Firma<input name="company"></label>
            <label>Telefon<input name="phone"></label>
            <label>Stanowisko<input name="position"></label>
            <?php if (have_rows('newsletter_agreements')) : while (have_rows('newsletter_agreements')) : the_row(); ?>
                <label class="oo-check"><input type="checkbox" required> <?php echo esc_html((string) get_sub_field('newsletter_agreement')); ?></label>
            <?php endwhile; endif; ?>
            <button class="oo-btn" type="submit"><span></span>Zapisz się</button>
            <p class="oo-form__msg" data-form-msg></p>
        </form>
    </div>
</section>
