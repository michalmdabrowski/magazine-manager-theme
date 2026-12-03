<?php
$table = get_sub_field('table');
if (!is_array($table)) { echo '<div class="oo-wrap oo-prose">' . wp_kses_post((string) $table) . '</div>'; return; }
?>
<div class="oo-wrap oo-table-wrap">
    <table>
        <?php if (!empty($table['header'])) : ?>
            <thead><tr><?php foreach ($table['header'] as $cell) : ?><th><?php echo esc_html(is_array($cell) ? ($cell['c'] ?? '') : $cell); ?></th><?php endforeach; ?></tr></thead>
        <?php endif; ?>
        <tbody>
        <?php foreach (($table['body'] ?? array()) as $row) : ?>
            <tr><?php foreach (($row ?? array()) as $cell) : ?><td><?php echo esc_html(is_array($cell) ? ($cell['c'] ?? '') : $cell); ?></td><?php endforeach; ?></tr>
        <?php endforeach; ?>
        </tbody>
    </table>
</div>
