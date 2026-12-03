<?php
$id = get_the_ID();
$img = oo_img(get_field('article_img', $id));
$cats = get_field('article_category', $id);
if (!is_array($cats)) {
    $cats = $cats ? array($cats) : array();
}
$date = (string) get_field('article_date', $id);
$lead = get_field('article_short_description', $id);
$share = get_field('social_media', $id);
?>
<header class="oo-article-hero oo-wrap">
    <div>
        <?php if ($cats) : ?>
            <p class="oo-card__cats">
                <?php foreach ($cats as $cat) : ?>
                    <span style="color:<?php echo esc_attr(oo_category_color($cat)); ?>"><?php echo esc_html(oo_category_label($cat)); ?></span>
                <?php endforeach; ?>
            </p>
        <?php endif; ?>
        <h1 class="oo-h1"><?php the_title(); ?></h1>
        <?php if ($date) : ?><time><?php echo esc_html($date); ?></time><?php endif; ?>
        <?php if ($lead) : ?><div class="oo-lead"><?php echo wp_kses_post($lead); ?></div><?php endif; ?>
        <?php if ($share) : oo_share_links(get_permalink(), get_the_title()); endif; ?>
    </div>
    <?php if ($img['url']) : ?>
        <img class="oo-article-hero__img" src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>">
    <?php endif; ?>
</header>
