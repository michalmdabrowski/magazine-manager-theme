<?php
get_header();
$materials = oo_opt('user_materials');
?>
<div class="oo-wrap oo-section oo-profile" data-profile>
    <h1 class="oo-h1">Profil</h1>
    <p data-profile-gate>Zaloguj się, aby zobaczyć konto. <a href="<?php echo esc_url(home_url('/strona-logowania')); ?>">Strona logowania</a></p>
    <div class="oo-profile__layout" data-profile-app hidden>
        <nav class="oo-tabs" aria-label="Konto">
            <a href="<?php echo esc_url(home_url('/o-czasopismie/wszystkie-wydania/')); ?>">Moje wydania</a>
            <button type="button" data-tab="data" class="is-active">Dane osobowe</button>
            <button type="button" data-tab="password">Zmiana hasła</button>
            <button type="button" data-tab="orders">Historia zakupów</button>
            <button type="button" data-tab="invoices">Faktury</button>
            <button type="button" data-tab="materials">Dodatkowe materiały</button>
            <button type="button" data-tab="code">Aktywacja prenumeraty</button>
            <button type="button" data-logout>Wyloguj się</button>
        </nav>
        <div>
            <form class="oo-form" data-panel="data" data-profile-data>
                <h2>Dane osobowe</h2>
                <label>Imię<input name="firstName" data-field="firstName"></label>
                <label>Nazwisko<input name="lastName" data-field="lastName"></label>
                <label>E-mail<input type="email" name="email" data-field="email"></label>
                <h3>Dane do faktury</h3>
                <label>Firma<input name="company" data-field="company"></label>
                <label>NIP<input name="tin" data-field="tin"></label>
                <label>Ulica<input name="firstAddressLine" data-field="firstAddressLine"></label>
                <label>Kod pocztowy<input name="zipCode" data-field="zipCode"></label>
                <label>Miasto<input name="city" data-field="city"></label>
                <button class="oo-btn" type="submit"><span></span>Zapisz</button>
                <p class="oo-form__msg" data-form-msg></p>
            </form>
            <form class="oo-form" data-panel="password" data-profile-password hidden>
                <h2>Zmiana hasła</h2>
                <label>Nowe hasło<input type="password" name="password" required minlength="8"></label>
                <label>Powtórz hasło<input type="password" name="passwordRepeat" required minlength="8"></label>
                <button class="oo-btn" type="submit"><span></span>Zmień hasło</button>
                <p class="oo-form__msg" data-form-msg></p>
            </form>
            <section data-panel="orders" hidden>
                <h2>Historia zakupów</h2>
                <div data-orders>Ładowanie zamówień…</div>
            </section>
            <section data-panel="invoices" hidden>
                <h2>Faktury</h2>
                <div data-invoices>Ładowanie faktur…</div>
            </section>
            <section data-panel="materials" hidden>
                <h2>Dodatkowe materiały</h2>
                <ul class="oo-materials">
                    <?php if (is_array($materials)) : ?>
                        <?php foreach ($materials as $row) : ?>
                            <?php
                            $url = ($row['user_materials_type'] ?? '') === 'file'
                                ? (is_array($row['user_materials_file'] ?? null) ? ($row['user_materials_file']['url'] ?? '') : '')
                                : ($row['user_materials_link'] ?? '');
                            ?>
                            <?php if ($url) : ?>
                                <li><a href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener"><?php echo esc_html($row['user_materials_name'] ?? 'Materiał'); ?></a></li>
                            <?php endif; ?>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </ul>
            </section>
            <form class="oo-form" data-panel="code" data-profile-code hidden>
                <h2>Aktywacja prenumeraty</h2>
                <label>Kod<input name="code" required></label>
                <button class="oo-btn" type="submit"><span></span>Aktywuj</button>
                <p class="oo-form__msg" data-form-msg></p>
            </form>
        </div>
    </div>
</div>
<?php
get_footer();
