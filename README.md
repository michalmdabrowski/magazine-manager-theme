# Motyw Expansja — klasyczny frontend WordPress

To jest motyw WordPress (w panelu: **Expansja**). Korzeń repozytorium jest korzeniem motywu: `style.css` i `functions.php` leżą na górze, więc klon wchodzi wprost do `wp-content/themes/`. Nie ma już katalogów `wp/` ani `wp/themes/`. Szablony czytają te same pola przez `get_field` / `have_rows` / opcje ACF. Pliki w `acf-export/` to dawne `wp/acf/*.json`, przeniesione bez zmiany treści. PHP ich nie ładuje — importuje się je ręcznie w ACF.

Cztery marki z jednego kodu: Logistic Manager, Transport Manager, Production Manager, Smart Business.

## Instalacja

1. Sklonuj repozytorium do `wp-content/themes/oosoft` (albo innej nazwy katalogu motywu) i włącz je w panelu.
2. Wtyczki, bez których serwis nie wstanie: **Advanced Custom Fields Pro**, **WooCommerce**, **JWT Auth**, **GetResponse**, **Flexible Invoices (inspire)**.
3. Skopiuj `config.sample.php` jako `config.php` obok `functions.php`. Plik jest w `.gitignore`. Bez niego motyw wstaje z pustymi stałymi (płatności i newsletter nie zadziałają), a `FRONT_DOMAIN` spada do `home_url()`.
4. Ustawienia → Bezpośrednie odnośniki: zapisz strukturę, żeby weszły reguły z `inc/rewrites.php` (magazyn, wydarzenia archiwalne, profil, zamówienie, reset, weryfikacja, wyszukiwarka).
5. Strona statyczna jako strona główna, menu w lokalizacji `topbar`. Grupy ACF importuj z `acf-export/` tylko jeśli na instancji ich nie ma. Nie nadpisuj produkcji tym JSON-em bez porównania.

## Wybór marki

W `config.php`:

```php
define('OO_APP_NAME', 'Logistic Manager');
define('APP_NAME', OO_APP_NAME);
```

Dozwolone wartości, jak dawne `NEXT_PUBLIC_APP_NAME`:

| `OO_APP_NAME` | Klasa `body` | Akcent |
|---|---|---|
| `Logistic Manager` | `brand-logistic` | `#F58232` |
| `Transport Manager` | `brand-transport` | `#3E86CE` |
| `Production Manager` | `brand-production` | `#ff2259` |
| `Smart Business` | `brand-smart` | `#0798F2` |

Palety są zmiennymi CSS w `assets/css/theme.css`. Filtr `oo_app_name` może nadpisać stałą. Favicony leżą w `assets/`.

`OO_APP_ENV=prod` włącza indeksację, GTM (`OO_GTM_ID`) i piksel (`OO_FB_PIXEL`). Inna wartość dodaje `noindex`. Dla Transport Managera w produkcji zostaje też dotychczasowy tag `AW-16555749473`. `OO_PAYMENT_URL` to publiczny adres bramki (sandbox albo produkcja), bez kluczy Przelewy24.

## Zmiany w oryginalnym PHP

Reszta plików z zipa (CPT, REST `v2`/`ex`, Woo, maile, ACF JSON, `next.php`) nie była przepisywana.

| Plik | Zmiana |
|---|---|
| `index.php` | Usunięte `wp_redirect` na `wp-admin`. Jest pętla awaryjna. |
| `functions.php` | `config.php` ładuje się tylko, gdy plik istnieje (`__DIR__ . '/config.php'`). Potem `inc/config-defaults.php` uzupełnia brakujące stałe pustymi wartościami, żeby brak pliku nie wywracał motywu. Na końcu require `inc/classic.php`. |
| `functions.php` → `the_preview_fix` | Zwraca natywny adres podglądu WordPressa. Wcześniej budował `FRONT_DOMAIN/preview?postId=`. |
| `style.css` | Nagłówek motywu: opis i wersja 2.0.0. |
| `.gitignore` | Ignoruje `/config.php` w korzeniu motywu. |

Nowe pliki (nie ruszają rejestracji CPT):

- `inc/classic.php` — enqueue, `body_class`, szablony wirtualnych adresów, przekierowania kanoniczne.
- `inc/rewrites.php` — kanoniczny URL magazynu `o-czasopismie/wszystkie-wydania/{slug}` (CPT dalej ma slug `czasopismo`; stary adres dostaje 301). Wydarzenie z ACF `is_archival` dostaje `wydarzenia/archiwalne-wydarzenia/{slug}`. Osobne adresy: `/profil`, `/zamowienie`, `/potwierdzenie-zamowienia`, `/resetowanie-hasla`, `/weryfikacja-konta`, `/wyszukiwanie`.
- `inc/store-bridge.php` — `POST /ex/store/quote` i `POST /ex/store/order`. Zamówienie powstaje po stronie serwera (`wc_create_order`). Klucze Woo nie trafiają do JS. Rejestracja płatności zostaje przy `POST /ex/register/transaction`.
- `inc/helpers.php`, `inc/access.php`, `inc/seo.php`, `inc/config-defaults.php`, `config.sample.php`.
- Szablony i `assets/`.

`next.php` zostaje. Usunięcie go wyłączyłoby przycisk przebudowy w kokpicie (`wp_ajax_rebuild_next`, skrypt `js/next-admin-script.js`). Przycisk nic nie zrobi, dopóki `REBUILD_HOOK` jest pusty. Po cutoverze można go wyłączyć w kokpicie; samego pliku nie kasowałem.

Linki w mailach (`user/index.php`, przypomnienie płatności w `woocommerce/index.php`) dalej składają się z `FRONT_DOMAIN`. Ustaw tę stałą na publiczny host WordPressa. Ścieżki (`/resetowanie-hasla`, `/weryfikacja-konta`, `/zamowienie`) są te same co w Next.

## Widoki → szablony

| Widok | Szablon |
|---|---|
| Strona główna | `front-page.php` — bloki strony z `page_on_front` |
| Strona i podstrony | `page.php` |
| Kontakt | `page.php` + `template-parts/views/kontakt.php` gdy slug to `kontakt` (osoby i zgody z opcji) |
| Artykuł | `single-article.php` — paywall, reklamy z opcji, autor, polecane |
| Wydanie | `single-magazine.php` — Joomag full albo demo |
| Wydarzenie | `single-events.php` — banner, menu sekcji, dolne przyciski |
| Wyszukiwarka | `search.php` pod `/wyszukiwanie?s=` |
| Profil | `template-parts/views/profil.php` |
| Zamówienie | `template-parts/views/zamowienie.php` |
| Potwierdzenie | `template-parts/views/potwierdzenie.php` |
| Reset hasła | `template-parts/views/reset.php` |
| Weryfikacja konta | `template-parts/views/weryfikacja.php` |
| Logowanie / rejestracja | bloki `login_form` i `register_form` na istniejących stronach (`/strona-logowania`, `/strona-rejestracji`) |
| 404 | `404.php` |
| Podgląd | natywny podgląd WP |

Pętla bloków: `oo_render_blocks()` → `template-parts/blocks/{acf_fc_layout}.php`.

Layouty z `getBlocks.tsx` (w tym te, których nie ma w eksporcie ACF z zipa): `home_page_slider`, `articles_list`, `newest_articles_list`, `events`, `newsletter`, `article_newsletter`, `title_with_text`, `title_with_text_event`, `image_with_text_list`, `title_with_switch_content`, `review_slide`, `image_list`, `events_section`, `banner`, `products_list`, `articles_list_pagination`, `articles_list_pagination_and_switch`, `login_form`, `register_form`, `all_events_archival`, `horizontal_advert`, `newest_magazine`, `all_magazines`, `contents_table`, `title_with_text_image_and_button`, `picture_with_name_title_and_description`, `picture_with_name_title_and_description_frame`, `header`, `text_editor`, `image`, `quoted_text`, `image_gallery`, `margin_block`, `author_text`, `text_and_image`, `table`, `title_with_video`, `schedule_table`, `schedule_table_expand`, `images_with_titles`, `buy_ticket_form`, `location_with_map`, `event_contact`, `photo_gallery`, `video_for_subscribers`, `article_video`, `code`.

Interakcje (menu, wyszukiwarka, slidery, galeria, filtry, rotacja reklam, popup, logowanie, profil, checkout) są w `assets/js/theme.js` i wołają istniejące REST (`/jwt-auth/v1/token`, `/ex/*`, `/v2/adverts/click|display`, `/v2/user/orders`). Token JWT ląduje w `localStorage` i w ciasteczku `oo_jwt`, żeby szablon mógł odciąć paywall. Artykuł `loggedin` / `subscribers` nie drukuje zablokowanych bloków w HTML. Blok z `content_access` = Publiczny zostaje. Reklama pozioma zostaje.

## Co sprawdzić na stagingu

Nie było pełnego WordPressa z ACF Pro, WooCommerce, JWT, GetResponse ani Przelewy24. `php -l` przeszedł po wszystkich plikach PHP motywu. Szablony zostały przepuszczone przez lokalny stub funkcji WP/ACF (render bez fatali). Nie sprawdzono:

- prawdziwej płatności Przelewy24 (powrót, status URL, kwota w groszach, sandbox kontra produkcja) — `PRZELEWY24_*`, `URL_RETURN`, `URL_STATUS`, `OO_PAYMENT_URL` muszą pochodzić z brakującego `config.php`;
- świeżego eksportu ACF z produkcji: w zipie nie ma layoutów `picture_with_name_title_and_description_frame`, `schedule_table_expand`, `title_with_text_event`, `article_video`, `code`, ani pól `schema_json` / `meta` / części pól menu (`external_link`, `external_image`, `magazine_menu`), które PHP menu już czyta;
- zgodności slugów kategorii artykułów: eksport logistic ma `management`, `supply-chain`, `storage`… a przełącznik w Next dla innych marek używa innych slugów (`zarzadzanie`, `logistyka`, …). Filtr w motywie zna oba zestawy; na żywej bazie trzeba potwierdzić wartości checkboxa `article_category`;
- kody prenumeraty, faktury inspire, maile i `FRONT_DOMAIN`;
- embed Joomag (pole `magazine_version` jest wstawiane jako HTML redaktora, tak jak wcześniej w React);
- blok `code` (HTML/JS z ACF, zaufana treść redakcji);
- endpoint `/ex/ticket` z frontu Next nie istnieje w PHP — zamówienie biletu idzie przez `POST /ex/store/order` i `/ex/register/transaction`;
- kolizja taksonomii `category` na reklamach z kategorią wpisu — bez zmian, jak w oryginale.

Po cutoverze ustaw `FRONT_DOMAIN` i `CMS_SITE` na host WordPressa i wyłącz przebudowę Next w kokpicie.

## Układ katalogu

Repozytorium jest motywem. `require` i `include` używają `__DIR__` albo `get_template_directory()`, więc przeniesienie z `wp/themes/oosoft/` nie zmienia tych ścieżek. Assety nadal idą przez `get_template_directory_uri()`.

Usunięte przy tym przeniesieniu, bo nie należą do motywu:

- katalog `wp/` (został pusty po `git mv`);
- `.prettierignore` — lista artefaktów prebuildu Next (`menu.json`, `settings.json`), których w motywie nie ma.

Z `.gitignore` wypadły wpisy tylko pod Next (`/.next/`, `/out/`, `app/next-env.d.ts`, Vercel). Zostało ignorowanie `config.php` i zwykłych śmieci lokalnych.
