<?php
$crumbs = array(array('Strona główna', home_url('/')));
if (is_singular('article')) {
    $crumbs[] = array('Artykuły', home_url('/artykuly/'));
    $crumbs[] = array(get_the_title(), '');
} elseif (is_singular('events')) {
    $archival = oo_event_is_archival(get_the_ID());
    $crumbs[] = array('Wydarzenia', home_url('/wydarzenia/'));
    $crumbs[] = array($archival ? 'Archiwalne' : 'Nadchodzące', home_url($archival ? '/wydarzenia/archiwalne-wydarzenia/' : '/wydarzenia/nadchodzace-wydarzenia/'));
    $crumbs[] = array(get_the_title(), '');
} elseif (is_singular('magazine')) {
    $crumbs[] = array('O czasopiśmie', home_url('/o-czasopismie/'));
    $crumbs[] = array('Wszystkie wydania', home_url('/o-czasopismie/wszystkie-wydania/'));
    $crumbs[] = array(get_the_title(), '');
} elseif (is_page()) {
    $ancestors = array_reverse(get_post_ancestors(get_the_ID()));
    foreach ($ancestors as $ancestor) {
        $crumbs[] = array(get_the_title($ancestor), get_permalink($ancestor));
    }
    $crumbs[] = array(get_the_title(), '');
}
?>
<nav class="oo-crumbs oo-wrap" aria-label="Okruszki">
    <?php foreach ($crumbs as $i => $crumb) : ?>
        <?php if ($i) : ?><span aria-hidden="true">/</span><?php endif; ?>
        <?php if ($crumb[1] && $i < count($crumbs) - 1) : ?>
            <a href="<?php echo esc_url($crumb[1]); ?>"><?php echo esc_html($crumb[0]); ?></a>
        <?php else : ?>
            <span><?php echo esc_html($crumb[0]); ?></span>
        <?php endif; ?>
    <?php endforeach; ?>
</nav>
