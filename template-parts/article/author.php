<?php
$terms = get_the_terms(get_the_ID(), 'authors');
if (!$terms || is_wp_error($terms)) {
    return;
}
$term = $terms[0];
$tid = 'authors_' . $term->term_id;
$name = trim((string) get_field('author_name', $tid) . ' ' . (string) get_field('author_surname', $tid));
if ($name === '') {
    $name = $term->name;
}
$avatar = oo_img(get_field('author_avatar', $tid));
$social = get_field('social_media', $tid);
?>
<section class="oo-author">
    <?php if ($avatar['url']) : ?><img src="<?php echo esc_url($avatar['url']); ?>" alt="<?php echo esc_attr($name); ?>"><?php endif; ?>
    <div>
        <h2><?php echo esc_html($name); ?></h2>
        <p><?php echo esc_html((string) get_field('author_role', $tid)); ?><?php
            $company = (string) get_field('author_company', $tid);
            echo $company ? ', ' . esc_html($company) : '';
        ?></p>
        <div class="oo-prose"><?php echo esc_html((string) get_field('author_bio', $tid)); ?></div>
        <?php if (is_array($social)) : ?>
            <ul class="oo-social">
                <?php foreach (array('author_linkedin' => 'LinkedIn', 'author_facebook' => 'Facebook', 'author_twitter' => 'X', 'author_instagram' => 'Instagram', 'author_youtube' => 'YouTube', 'author_web_page' => 'WWW') as $key => $label) : ?>
                    <?php if (!empty($social[$key])) : ?><li><a href="<?php echo esc_url($social[$key]); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html($label); ?></a></li><?php endif; ?>
                <?php endforeach; ?>
            </ul>
        <?php endif; ?>
    </div>
</section>
