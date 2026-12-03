<?php
$variant = (string) get_sub_field('slider_variant');
$slides = array();
if (have_rows('slider_article')) {
    while (have_rows('slider_article')) {
        the_row();
        $slides[] = array(
            'img' => oo_img(get_sub_field('slider_img')),
            'heading' => (string) get_sub_field('slider_heading'),
            'title' => (string) get_sub_field('slider_title'),
            'desc' => (string) get_sub_field('slider_desc'),
            'link' => oo_link(get_sub_field('slider_link')),
        );
    }
}
if (have_rows('slider_articles')) {
    while (have_rows('slider_articles')) {
        the_row();
        $link = array('url' => '', 'title' => (string) get_sub_field('slider_button_more'));
        if (have_rows('slider_article_button_more')) {
            while (have_rows('slider_article_button_more')) {
                the_row();
                $link = oo_link(get_sub_field('slider_article_link'));
                if (!$link['title']) {
                    $link['title'] = (string) get_sub_field('slider_button_more');
                }
            }
        }
        $slides[] = array(
            'img' => oo_img(get_sub_field('slider_article_img')),
            'heading' => '',
            'title' => (string) get_sub_field('slider_ariticle_title'),
            'desc' => (string) get_sub_field('slider_article_desc'),
            'link' => $link,
        );
    }
}
$full = oo_img(get_sub_field('full_slider_img'));
$video = get_sub_field('full_slider_video');
$video_url = is_array($video) ? ($video['url'] ?? '') : (string) $video;
$overlay = in_array($variant, array('common_picture', 'common_video'), true);
?>
<section class="oo-slider<?php echo $overlay ? ' oo-slider--overlay' : ''; ?>" data-slider>
    <?php if ($variant === 'common_video' && $video_url) : ?>
        <video id="background-video" autoplay muted loop playsinline src="<?php echo esc_url($video_url); ?>"></video>
    <?php elseif ($full['url'] && $variant === 'common_picture') : ?>
        <img class="oo-slider__bg" src="<?php echo esc_url($full['url']); ?>" alt="<?php echo esc_attr($full['alt']); ?>">
    <?php endif; ?>
    <div class="oo-slider__track">
        <?php foreach ($slides as $i => $slide) : ?>
            <article class="oo-slider__slide<?php echo $i === 0 ? ' is-active' : ''; ?>">
                <?php if ($slide['img']['url'] && !$overlay) : ?><img src="<?php echo esc_url($slide['img']['url']); ?>" alt="<?php echo esc_attr($slide['img']['alt']); ?>"><?php endif; ?>
                <div class="oo-wrap">
                    <?php if ($slide['heading']) : ?><p class="oo-kicker"><?php echo esc_html($slide['heading']); ?></p><?php endif; ?>
                    <?php if ($slide['title']) : ?><h2><?php echo esc_html($slide['title']); ?></h2><?php endif; ?>
                    <?php if ($slide['desc']) : ?><p><?php echo esc_html($slide['desc']); ?></p><?php endif; ?>
                    <?php if ($slide['link']['url']) : ?><a class="oo-btn" href="<?php echo esc_url($slide['link']['url']); ?>"><span></span><?php echo esc_html($slide['link']['title'] ? $slide['link']['title'] : 'Więcej'); ?></a><?php endif; ?>
                </div>
            </article>
        <?php endforeach; ?>
    </div>
    <?php if (count($slides) > 1) : ?>
        <button class="oo-slider__prev" type="button" data-slider-prev aria-label="Poprzedni">‹</button>
        <button class="oo-slider__next" type="button" data-slider-next aria-label="Następny">›</button>
    <?php endif; ?>
</section>
