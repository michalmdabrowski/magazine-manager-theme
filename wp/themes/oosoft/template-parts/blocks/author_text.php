<?php
$text = get_sub_field('text');
$term = get_sub_field('author');
$name = '';
if ($term instanceof WP_Term) {
    $name = trim((string) get_field('author_name', $term) . ' ' . (string) get_field('author_surname', $term));
    if ($name === '') { $name = $term->name; }
}
?>
<aside class="oo-wrap oo-author-note">
    <div class="oo-prose"><?php echo wp_kses_post($text); ?></div>
    <?php if ($name) : ?><p><strong><?php echo esc_html($name); ?></strong></p><?php endif; ?>
</aside>
