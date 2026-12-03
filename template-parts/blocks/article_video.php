<?php $src = oo_youtube((string) get_sub_field('video_url')); if (!$src) return; ?>
<div class="oo-wrap"><iframe class="oo-video" src="<?php echo esc_url($src); ?>" title="Wideo" allowfullscreen loading="lazy"></iframe></div>
