<?php
$title = (string) get_sub_field('magazine_title');
?>
<section class="oo-section oo-wrap">
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <?php if (have_rows('contents_table_section')) : ?>
        <?php while (have_rows('contents_table_section')) : the_row(); ?>
            <h3><?php echo esc_html((string) get_sub_field('contents_title')); ?></h3>
            <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('magazine_contents_title')); ?></div>
        <?php endwhile; ?>
    <?php endif; ?>
    <?php if (have_rows('contents_table_magazine')) : ?>
        <?php while (have_rows('contents_table_magazine')) : the_row(); ?>
            <h3><?php echo esc_html((string) get_sub_field('magazine_section_title')); ?></h3>
            <ul class="oo-toc">
                <?php if (have_rows('magazine_contents_section')) : while (have_rows('magazine_contents_section')) : the_row();
                    $link = oo_link(get_sub_field('magazine_link'));
                ?>
                    <li>
                        <?php if ($link['url']) : ?><a href="<?php echo esc_url($link['url']); ?>"><?php endif; ?>
                        <?php echo esc_html((string) get_sub_field('magazine_contents_title')); ?>
                        <?php if ($link['url']) : ?></a><?php endif; ?>
                        <?php $author = (string) get_sub_field('magazine_author'); if ($author) : ?><span><?php echo esc_html($author); ?></span><?php endif; ?>
                    </li>
                <?php endwhile; endif; ?>
            </ul>
        <?php endwhile; ?>
    <?php endif; ?>
</section>
