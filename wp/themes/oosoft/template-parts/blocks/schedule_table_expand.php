<?php $title = (string) get_sub_field('title'); ?>
<section class="oo-section oo-wrap" id="<?php echo esc_attr(oo_anchor($title)); ?>">
    <?php if (get_sub_field('title_above_section')) : ?><p class="oo-kicker"><?php echo esc_html((string) get_sub_field('title_above_section')); ?></p><?php endif; ?>
    <?php if ($title) : ?><h2 class="oo-h2"><?php echo esc_html($title); ?></h2><?php endif; ?>
    <?php if (have_rows('day')) : while (have_rows('day')) : the_row(); ?>
        <h3><?php echo esc_html((string) get_sub_field('date')); ?></h3>
        <ul class="oo-agenda" data-expand>
            <?php if (have_rows('entry')) : while (have_rows('entry')) : the_row();
                $time = get_sub_field('time');
                $details = get_sub_field('details');
            ?>
                <li><button type="button" class="oo-expand" data-expand-toggle aria-expanded="false">Rozwiń</button>
                    <time><?php echo esc_html(is_array($time) ? trim(($time['start_hour'] ?? '') . '–' . ($time['until_hour'] ?? ''), '–') : ''); ?></time>
                    <div>
                        <div class="oo-prose"><?php echo wp_kses_post(is_array($details) ? ($details['title'] ?? '') : ''); ?></div>
                        <?php if (is_array($details) && !empty($details['participants']) && is_array($details['participants'])) : ?>
                            <ul><?php foreach ($details['participants'] as $person) : ?>
                                <li><?php echo esc_html(($person['name'] ?? '') . (!empty($person['company_name_and_role']) ? ', ' . $person['company_name_and_role'] : '')); ?></li>
                            <?php endforeach; ?></ul>
                        <?php endif; ?>
                        <div class="oo-prose"><?php echo wp_kses_post(get_sub_field('description')); ?></div>
                    </div>
                </li>
            <?php endwhile; endif; ?>
        </ul>
    <?php endwhile; endif; ?>
</section>
