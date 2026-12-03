<?php
$html = (string) get_sub_field('code_html');
$js = (string) get_sub_field('code_js');
if ($html === '' && $js === '') { return; }
?>
<div class="oo-wrap" id="widget"><?php echo $html; ?></div>
<?php if ($js !== '') : ?><script><?php echo $js; ?></script><?php endif; ?>
