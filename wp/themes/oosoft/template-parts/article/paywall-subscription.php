<?php
$group = get_field('article_subscription', get_the_ID());
$title = is_array($group) && !empty($group['subscription_header']) ? $group['subscription_header'] : (string) oo_opt('subscription_title');
$sub = is_array($group) && !empty($group['subscription_subheader']) ? $group['subscription_subheader'] : (string) oo_opt('subscription_subtitle');
$text = is_array($group) && !empty($group['subscription_large_text']) ? $group['subscription_large_text'] : (string) oo_opt('subscription_text');
$img = is_array($group) ? oo_img($group['subscription_image'] ?? null) : array('url' => '');
if (!$img['url']) {
    $img = oo_img(oo_opt('subscription_image'));
}
?>
<section class="oo-paywall">
    <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt=""><?php endif; ?>
    <div>
        <h2><?php echo esc_html($title ? $title : 'Prenumerata'); ?></h2>
        <?php if ($sub) : ?><p class="oo-kicker"><?php echo esc_html($sub); ?></p><?php endif; ?>
        <?php if ($text) : ?><p><?php echo esc_html($text); ?></p><?php endif; ?>
        <a class="oo-btn" href="<?php echo esc_url(home_url('/o-czasopismie/zamow-prenumerate/')); ?>"><span></span>Zamów prenumeratę</a>
    </div>
</section>
