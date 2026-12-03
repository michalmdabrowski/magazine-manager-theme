<?php
$group = get_field('article_log_in', get_the_ID());
$title = is_array($group) && !empty($group['login_header']) ? $group['login_header'] : (string) oo_opt('blocked_title');
$sub = is_array($group) && !empty($group['login_subheader']) ? $group['login_subheader'] : (string) oo_opt('blocked_subtitle');
$text = is_array($group) && !empty($group['login_large_text']) ? $group['login_large_text'] : (string) oo_opt('blocked_text');
$img = is_array($group) ? oo_img($group['login_image'] ?? null) : array('url' => '');
if (!$img['url']) {
    $img = oo_img(oo_opt('blocked_image'));
}
?>
<section class="oo-paywall">
    <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt=""><?php endif; ?>
    <div>
        <h2><?php echo esc_html($title ? $title : 'Zaloguj się'); ?></h2>
        <?php if ($sub) : ?><p class="oo-kicker"><?php echo esc_html($sub); ?></p><?php endif; ?>
        <?php if ($text) : ?><p><?php echo esc_html($text); ?></p><?php endif; ?>
        <a class="oo-btn" href="<?php echo esc_url(home_url('/strona-logowania')); ?>"><span></span>Zaloguj się</a>
    </div>
</section>
