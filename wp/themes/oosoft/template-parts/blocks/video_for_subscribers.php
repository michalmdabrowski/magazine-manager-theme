<?php
$title = (string) get_sub_field('title');
$available = (string) get_sub_field('available_for');
if ($available === '') { $available = 'subscribers'; }
$allowed = oo_video_allowed($available);
$src = oo_youtube((string) get_sub_field('video_link'));
$img = oo_img(get_sub_field('image'));
?>
<section class="oo-section oo-wrap oo-tint" id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if (get_sub_field('title_above_section')) : ?><p class="oo-kicker"><?php echo esc_html((string) get_sub_field('title_above_section')); ?></p><?php endif; ?>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <?php if ($allowed && $src) : ?>
        <iframe class="oo-video" src="<?php echo esc_url($src); ?>" title="<?php echo esc_attr($title); ?>" allowfullscreen loading="lazy"></iframe>
    <?php else : ?>
        <div class="oo-paywall">
            <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt=""><?php endif; ?>
            <div>
                <h3>Materiał dla prenumeratorów</h3>
                <a class="oo-btn" href="<?php echo esc_url($available === 'registered' ? home_url('/strona-logowania') : home_url('/o-czasopismie/zamow-prenumerate/')); ?>"><span></span><?php echo $available === 'registered' ? 'Zaloguj się' : 'Zamów prenumeratę'; ?></a>
            </div>
        </div>
    <?php endif; ?>
</section>
