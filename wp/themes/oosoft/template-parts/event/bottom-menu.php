<?php
$general = get_field('general', get_the_ID());
$buttons = is_array($general) ? ($general['button_join'] ?? array()) : array();
if (!$buttons) {
    return;
}
?>
<nav class="oo-event-bottom" aria-label="Dołącz">
    <?php foreach ($buttons as $row) : ?>
        <?php $link = oo_link($row['link'] ?? ''); ?>
        <?php if ($link['url']) : ?>
            <a class="oo-btn" href="<?php echo esc_url($link['url']); ?>"><span></span><?php echo esc_html($row['button'] ?? $link['title']); ?></a>
        <?php endif; ?>
    <?php endforeach; ?>
</nav>
