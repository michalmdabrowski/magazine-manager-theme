<?php
$id = get_the_ID();
$header = get_field('magazine_header', $id);
$img = oo_img(get_field('magazine_img', $id));
$title = get_field('magazine_title', $id);
$version = get_field('magazine_version', $id);
$full = is_array($version) ? ($version['full_version'] ?? '') : '';
$demo = is_array($version) ? ($version['demo_version'] ?? '') : '';
$unlocked = oo_magazine_unlocked($id);
$embed = $unlocked ? $full : $demo;
?>
<section class="oo-magazine oo-wrap">
    <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt="<?php echo esc_attr($img['alt']); ?>"><?php endif; ?>
    <div>
        <?php if (is_array($header) && !empty($header['magazine_header'])) : ?>
            <p class="oo-kicker"><?php echo esc_html($header['magazine_header']); ?><?php echo !empty($header['magazine_header_number']) ? ' ' . esc_html($header['magazine_header_number']) : ''; ?></p>
        <?php endif; ?>
        <h1 class="oo-h1"><?php the_title(); ?></h1>
        <?php if ($title) : ?><div class="oo-prose"><?php echo wp_kses_post($title); ?></div><?php endif; ?>
        <?php if (!$unlocked) : ?>
            <p>Pełne wydanie jest dostępne dla prenumeratorów. Poniżej wersja demonstracyjna.</p>
            <a class="oo-btn" href="<?php echo esc_url(home_url('/o-czasopismie/zamow-prenumerate/')); ?>"><span></span>Zamów prenumeratę</a>
        <?php endif; ?>
    </div>
</section>
<?php if ($embed) : ?>
    <div class="oo-joomag oo-wrap"><?php echo $embed; ?></div>
<?php endif; ?>
