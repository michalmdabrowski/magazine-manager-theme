<?php
$blocks = function_exists('get_field') ? get_field('blocks', get_the_ID()) : array();
if (!is_array($blocks)) {
    return;
}
$links = array();
foreach ($blocks as $block) {
    if (empty($block['show_in_upper_menu'])) {
        continue;
    }
    $title = '';
    if (!empty($block['title'])) {
        $title = $block['title'];
    } elseif (!empty($block['title_above_section'])) {
        $title = $block['title_above_section'];
    }
    if ($title === '') {
        continue;
    }
    $links[] = array($title, oo_anchor($title));
}
if (!$links) {
    return;
}
?>
<nav class="oo-event-menu" data-event-menu aria-label="Sekcje wydarzenia">
    <ul class="oo-wrap">
        <?php foreach ($links as $link) : ?>
            <li><a href="#<?php echo esc_attr($link[1]); ?>"><?php echo esc_html($link[0]); ?></a></li>
        <?php endforeach; ?>
    </ul>
</nav>
