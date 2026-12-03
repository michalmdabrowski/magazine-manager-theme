<?php
$id = get_the_ID();
$images = get_field('images_resolution', $id);
$fallback = oo_img(get_field('img', $id));
$below = is_array($images) ? oo_img($images['resolution_below_600'] ?? null) : array('url' => '');
$mid = is_array($images) ? oo_img($images['resolution_between'] ?? null) : array('url' => '');
$above = is_array($images) ? oo_img($images['resolution_above_1200'] ?? null) : array('url' => '');
$src = $above['url'] ? $above['url'] : $fallback['url'];
$color = (string) get_field('banner_font_color', $id);
$time_color = (string) get_field('banner_font_color_time', $id);
$opacity = get_field('image_opacity', $id);
$button = get_field('button', $id);
$info = get_field('detailed_info', $id);
$place = get_field('banner_place', $id);
$remote = (string) get_field('banner_remote', $id);
$title = (string) get_field('title', $id);
if ($title === '') {
    $title = get_the_title();
}
$style = '';
if ($color) {
    $style .= '--banner-color:' . $color . ';';
}
if ($time_color) {
    $style .= '--banner-time:' . $time_color . ';';
}
?>
<section class="oo-event-banner" id="banner" style="<?php echo esc_attr($style); ?>">
    <?php if ($src) : ?>
        <img src="<?php echo esc_url($src); ?>" alt="" style="<?php echo $opacity !== '' && $opacity !== null ? 'opacity:' . esc_attr((float) $opacity / 100) . ';' : ''; ?>"
            <?php if ($below['url']) : ?> data-src-sm="<?php echo esc_url($below['url']); ?>"<?php endif; ?>
            <?php if ($mid['url']) : ?> data-src-md="<?php echo esc_url($mid['url']); ?>"<?php endif; ?>>
    <?php endif; ?>
    <div class="oo-wrap oo-event-banner__content">
        <h1><?php echo esc_html($title); ?></h1>
        <?php if (is_array($info) && !empty($info['date'])) : ?>
            <p class="oo-event-banner__time"><?php echo esc_html($info['date']); ?>
                <?php
                if (!empty($info['time']['start_hour'])) {
                    echo ' · ' . esc_html($info['time']['start_hour']);
                    if (!empty($info['time']['until_hour'])) {
                        echo '–' . esc_html($info['time']['until_hour']);
                    }
                }
                ?>
            </p>
        <?php endif; ?>
        <?php if ($remote) : ?><p><?php echo esc_html($remote); ?></p><?php endif; ?>
        <?php if (is_array($place) && !empty($place['banner_town'])) : ?>
            <p><?php echo esc_html(trim($place['banner_street'] . ' ' . $place['banner_street_number'] . ', ' . $place['banner_zip_code'] . ' ' . $place['banner_town'])); ?></p>
        <?php endif; ?>
        <?php if (is_array($button) && !empty($button['button_text'])) : ?>
            <a class="oo-btn" href="#bilety" style="<?php echo !empty($button['background_color']) ? 'background:' . esc_attr($button['background_color']) . ';' : ''; ?><?php echo !empty($button['font_color']) ? 'color:' . esc_attr($button['font_color']) . ';' : ''; ?>"><span></span><?php echo esc_html($button['button_text']); ?></a>
        <?php endif; ?>
    </div>
</section>
