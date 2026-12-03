<?php
$menu_obj = oo_menu_term();
$logo_dark = $menu_obj ? oo_img(oo_menu_field('menu_logo_dark', $menu_obj)) : array('url' => '', 'alt' => '');
$logo_white = $menu_obj ? oo_img(oo_menu_field('menu_logo_white', $menu_obj)) : array('url' => '', 'alt' => '');
if (!$logo_dark['url']) {
    $logo_dark = oo_img(oo_opt('logo'));
}
if (!$logo_white['url']) {
    $logo_white = $logo_dark;
}
$subscribe = $menu_obj ? oo_link(oo_menu_field('link_subscription', $menu_obj)) : array('url' => '', 'title' => '');
if (!$subscribe['url']) {
    $subscribe = array('url' => home_url('/o-czasopismie/zamow-prenumerate/'), 'title' => 'Prenumerata', 'target' => '');
}
$items = array();
if ($menu_obj) {
    $raw = wp_get_nav_menu_items($menu_obj->term_id);
    if (is_array($raw)) {
        foreach ($raw as $item) {
            $items[(int) $item->menu_item_parent][] = $item;
        }
    }
}
$viewer = function_exists('oo_current_viewer') ? oo_current_viewer() : null;
$account = $viewer ? home_url('/profil') : home_url('/strona-logowania');
?>
<header class="oo-header" data-header>
    <div class="oo-header__bar">
        <a class="oo-logo" href="<?php echo esc_url(home_url('/')); ?>" aria-label="<?php echo esc_attr(oo_app_name()); ?>">
            <?php if ($logo_dark['url']) : ?>
                <img class="oo-logo__dark" src="<?php echo esc_url($logo_dark['url']); ?>" alt="<?php echo esc_attr($logo_dark['alt'] ? $logo_dark['alt'] : oo_app_name()); ?>">
            <?php endif; ?>
            <?php if ($logo_white['url']) : ?>
                <img class="oo-logo__light" src="<?php echo esc_url($logo_white['url']); ?>" alt="">
            <?php endif; ?>
        </a>
        <nav class="oo-nav" aria-label="Menu główne" data-nav>
            <?php if (!empty($items[0])) : ?>
                <ul class="oo-nav__list">
                    <?php foreach ($items[0] as $item) : ?>
                        <?php
                        $children = isset($items[(int) $item->ID]) ? $items[(int) $item->ID] : array();
                        $feature = null;
                        if (function_exists('get_field')) {
                            $feature = get_field('event_menu', $item);
                            if (!$feature) {
                                $feature = get_field('article_menu', $item);
                            }
                            if (!$feature) {
                                $feature = get_field('magazine_menu', $item);
                            }
                        }
                        ?>
                        <li class="oo-nav__item<?php echo $children ? ' has-children' : ''; ?>">
                            <a href="<?php echo esc_url($item->url); ?>"><?php echo esc_html($item->title); ?></a>
                            <?php if ($children || ($feature instanceof WP_Post)) : ?>
                                <div class="oo-nav__panel">
                                    <?php if ($children) : ?>
                                        <ul>
                                            <?php foreach ($children as $child) : ?>
                                                <li><a href="<?php echo esc_url($child->url); ?>"><?php echo esc_html($child->title); ?></a></li>
                                            <?php endforeach; ?>
                                        </ul>
                                    <?php endif; ?>
                                    <?php if ($feature instanceof WP_Post) : ?>
                                        <a class="oo-nav__feature" href="<?php echo esc_url(get_permalink($feature)); ?>">
                                            <strong><?php echo esc_html(get_the_title($feature)); ?></strong>
                                        </a>
                                    <?php endif; ?>
                                </div>
                            <?php endif; ?>
                        </li>
                    <?php endforeach; ?>
                </ul>
            <?php endif; ?>
        </nav>
        <div class="oo-header__tools">
            <button class="oo-icon-btn" type="button" data-search-open aria-label="Szukaj">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 16l5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
            </button>
            <a class="oo-icon-btn" href="<?php echo esc_url($account); ?>" aria-label="Konto">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 19c1.4-3 3.8-4.5 7-4.5S17.6 16 19 19" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
            </a>
            <?php if (!empty($subscribe['url'])) : ?>
                <a class="oo-btn oo-btn--subscribe" href="<?php echo esc_url($subscribe['url']); ?>"<?php echo !empty($subscribe['target']) ? ' target="' . esc_attr($subscribe['target']) . '"' : ''; ?>><span></span><?php echo esc_html($subscribe['title'] ? $subscribe['title'] : 'Prenumerata'); ?></a>
            <?php endif; ?>
            <button class="oo-icon-btn oo-burger" type="button" data-nav-toggle aria-label="Menu">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
            </button>
        </div>
    </div>
    <form class="oo-header__search" data-search-form action="<?php echo esc_url(home_url('/wyszukiwanie')); ?>" method="get" hidden>
        <label class="oo-sr" for="oo-header-search">Szukaj</label>
        <input id="oo-header-search" type="search" name="s" placeholder="Szukaj w serwisie">
        <button class="oo-btn" type="submit"><span></span>Szukaj</button>
    </form>
</header>
<div class="oo-header-spacer" data-header-spacer></div>
