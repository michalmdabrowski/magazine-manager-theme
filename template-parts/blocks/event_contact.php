<?php $title = (string) get_sub_field('title'); ?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if (get_sub_field('title_above_section')) : ?><p class="oo-kicker"><?php echo esc_html((string) get_sub_field('title_above_section')); ?></p><?php endif; ?>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <?php if (have_rows('header_and_contacts')) : while (have_rows('header_and_contacts')) : the_row(); ?>
        <h3><?php echo esc_html((string) get_sub_field('header')); ?></h3>
        <ul class="oo-people">
            <?php if (have_rows('contacts')) : while (have_rows('contacts')) : the_row(); $img = oo_img(get_sub_field('image')); ?>
                <li>
                    <?php if ($img['url']) : ?><img src="<?php echo esc_url($img['url']); ?>" alt=""><?php endif; ?>
                    <div>
                        <strong><?php echo esc_html((string) get_sub_field('name')); ?></strong>
                        <span><?php echo esc_html((string) get_sub_field('position')); ?></span>
                        <?php if (get_sub_field('email')) : ?><a href="mailto:<?php echo esc_attr((string) get_sub_field('email')); ?>"><?php echo esc_html((string) get_sub_field('email')); ?></a><?php endif; ?>
                        <?php if (get_sub_field('phone_number')) : ?><a href="tel:<?php echo esc_attr((string) get_sub_field('phone_number')); ?>"><?php echo esc_html((string) get_sub_field('phone_number')); ?></a><?php endif; ?>
                    </div>
                </li>
            <?php endwhile; endif; ?>
        </ul>
    <?php endwhile; endif; ?>
</section>
