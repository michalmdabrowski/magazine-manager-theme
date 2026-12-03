<?php
$tag = (string) get_sub_field('type');
if (!in_array($tag, array('p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'), true)) { $tag = 'h2'; }
?>
<div class="oo-wrap oo-block-header">
    <<?php echo $tag; ?>><?php echo esc_html((string) get_sub_field('header_text')); ?></<?php echo $tag; ?>>
</div>
