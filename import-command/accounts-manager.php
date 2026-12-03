<?php
function create_user_account(ImportUser $importUser): array
{
    $username = create_username($importUser->get_full_name());
    $password = substr(str_replace( '-', '', wp_generate_uuid4()), 0, 6);

    if (email_exists($importUser->email)) {
        return array(
            'success' => false,
            'message' => 'Użytkownik został już zarejestrowany.',
            'user_id' => null,
            'user' => $importUser->print_details()
        );
    }

    $user_data = array(
        'user_login' => $username,
        'first_name' => $importUser->firstName,
        'last_name' => $importUser->lastName,
        'user_email' => $importUser->email,
        'user_status' => 2,
        'user_pass' => $password,
        'role' => 'customer',
    );

    $user_id = wp_insert_user($user_data);

    if (is_wp_error($user_id)) {
        return array(
            'success' => false,
            'message' => 'Nie udało się założyć konta',
            'user_id' => $user_id,
            'user' => $importUser->print_details()
        );
    }

    $uuid_token = wp_generate_uuid4();
    update_user_meta($user_id, 'policy_agreed', true);
    update_user_meta($user_id, 'is_subscriber', false);
    update_user_meta($user_id, 'verification_token', $uuid_token);
    update_user_meta($user_id, 'verify_status', false);
    update_billing_address($importUser, $user_id);

    $url = CMS_SITE . '/ex/verify?token=' . $uuid_token;

    $subject = 'Cześć '. $importUser->firstName . ', odkryj nową odsłonę ' . get_magazine_name() .'!';
    $message = create_email($password, $url);
    wp_mail($importUser->email, $subject, $message);

    return array(
        'success' => true,
        'message' => 'Konto założone pomyślnie',
        'user_id' => $user_id,
        'user' => $importUser->print_details()
    );
}

function get_user_with_email(ImportUser $user)
{
    $existing_user = get_user_by('email', $user->email);
    if(!$existing_user) {
        return array(
            'success' => false,
            'message' => 'Nie znaleziono użytkownika o emailu: ' . $user->email,
            'user_id' => null,
            'user' => $user->print_details()
        );
    }
    return array(
        'success' => true,
        'message' => 'Znaleziono użytkownika',
        'user_id' => $existing_user->ID,
        'user' => $user->print_details()
    );
}

function get_magazine_name()
{
    if(APP_NAME == 'Smart Business') {
        return APP_NAME;
    } else {
        return APP_NAME . 'a';
    }
}

function update_billing_address(ImportUser $importUser, $user_id)
{
    if($importUser->firstName != '') {
        update_user_meta($user_id, 'billing_first_name',$importUser->firstName);
    }
    if($importUser->lastName != '') {
        update_user_meta($user_id, 'billing_last_name',$importUser->lastName);
    }
    if($importUser->company != '') {
        update_user_meta($user_id, 'billing_company',$importUser->company);
    }
    if($importUser->addressLine != '') {
        update_user_meta($user_id, 'billing_address_1',$importUser->addressLine);
    }
    if($importUser->zipCode != '') {
        update_user_meta($user_id, 'billing_postcode',$importUser->zipCode);
    }
    if($importUser->city != '') {
        update_user_meta($user_id, 'billing_city',$importUser->city);
    }
}

function create_email(string $password, string $url)
{
    $email = 'Porywamy Cię w podróż po nowej, fascynującej odsłonie cyfrowej wersji „'. get_magazine_name() .'”. To
więcej niż tylko zmiany wizualne – to rewolucja w doświadczeniu korzystania z eksperckich treści
stworzona specjalnie dla Ciebie. <br><br>';

    $email .= 'Co dla Ciebie przygotowaliśmy? <br><ul>';
    $email .= '<li>Nowa strona oferuje intuicyjny i przejrzysty interfejs, dzięki któremu łatwiej odnajdziesz potrzebne informacje</li>
                <li>Będziesz na bieżąco z branżowymi wydarzeniami! Dla prenumeratorów udostępnimy nagrania z konferencji i webinariów</li>
                <li>Dostęp do najnowszych raportów, analiz i materiałów edukacyjnych już na wyciągnięcie ręki.</li></ul><br>';
    $email .= 'Kliknij poniższy link, aby aktywować swoje konto i cieszyć się nowymi możliwościami:<br><br>';
    $email .= '<a href=' . $url . ' target="_blank">Aktywuj konto</a><br><br>';
    $email .= 'Twoje tymczasowe hasło do logowania to: <strong>' . $password . '</strong><br>';
    $email .= 'Dziękujemy, że jesteś z nami. Mamy nadzieję, że nowe możliwości portalu '. APP_NAME .'
przyniosą Ci inspirację i zadowolenie.<br><br>';

    $email .= 'Pozdrawiamy,<br>';
    $email .= 'Zespół magazynu „'. APP_NAME . '”';
    return $email;
}